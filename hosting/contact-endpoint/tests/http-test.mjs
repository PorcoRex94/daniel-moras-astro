import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { spawn, spawnSync } from "node:child_process";
import { request } from "node:http";
import { createServer } from "node:net";
import { copyFile, mkdir, readFile, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Servidor y PHPMailer simulados, exclusivamente en localhost y con datos ficticios.
const php = process.env.CONTACT_TEST_PHP || "php";
const available = spawnSync(php, ["-v"], { encoding: "utf8" });
if (available.error) throw new Error(`No se pudo iniciar PHP de prueba: ${available.error.message}`);
if (available.status !== 0) throw new Error("PHP no respondió correctamente; revisá CONTACT_TEST_PHP.");

const port = await new Promise((resolve, reject) => {
  const socket = createServer();
  socket.on("error", reject);
  socket.listen(0, "127.0.0.1", () => {
    const address = socket.address();
    socket.close(() => resolve(address.port));
  });
});
const tempRoot = await realpath(tmpdir());
const testDir = path.join(tempRoot, `dm-contact-test-${randomBytes(8).toString("hex")}`);
const publicDir = path.join(testDir, "public");
const apiDir = path.join(publicDir, "api");
const vendorDir = path.join(testDir, "private", "contact-deps", "vendor");
const configFile = path.join(testDir, "contact.config.php");
const outputFile = path.join(testDir, "mock-deliveries.jsonl");
const url = `http://127.0.0.1:${port}/api/contact.php`;
const sourceDir = fileURLToPath(new URL("..", import.meta.url));
const fakeMailer = fileURLToPath(new URL("./fake-phpmailer.php", import.meta.url));
const windowsShim = fileURLToPath(new URL("./windows-fileperms.php", import.meta.url));
const testPayload = {
  name: "María Núñez", email: "maria@example.test", phone: "+54 11 5555 1234",
  company: "", category: "", message: "", website: "", requestId: "request-http-valid-123456",
};
let server;

function safeTempDirectory(candidate) {
  const sameParent = path.dirname(candidate).toLowerCase() === tempRoot.toLowerCase();
  return sameParent && /^dm-contact-test-[a-f0-9]{16}$/.test(path.basename(candidate));
}

async function writeConfig({ directory = testDir, maxRequests = 100 } = {}) {
  const config = {
    recipientEmail: "destino@example.test", fromEmail: "remitente@example.test", fromName: "Prueba local",
    allowedOrigins: [`http://127.0.0.1:${port}`],
    smtp: { host: "127.0.0.1", port: 465, encryption: "ssl", username: "fake", password: "fake" },
    rateLimit: { directory, salt: "local-test-secret-".repeat(3), maxRequests, windowSeconds: 900 },
  };
  const encoded = Buffer.from(JSON.stringify(config)).toString("base64");
  await writeFile(configFile, `<?php return json_decode(base64_decode('${encoded}'), true, 512, JSON_THROW_ON_ERROR);\n`);
}

async function post(payload, headers = {}) {
  return fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(payload) });
}

async function deliveries() {
  try { return (await readFile(outputFile, "utf8")).trim().split("\n").filter(Boolean).map(JSON.parse); }
  catch (error) { if (error.code === "ENOENT") return []; throw error; }
}

try {
  assert.ok(safeTempDirectory(testDir), "Directorio temporal fuera del ámbito de pruebas");
  await mkdir(testDir, { mode: 0o700 });
  await mkdir(apiDir, { recursive: true, mode: 0o700 });
  await mkdir(vendorDir, { recursive: true, mode: 0o700 });
  await Promise.all([
    copyFile(path.join(sourceDir, "contact.php"), path.join(apiDir, "contact.php")),
    copyFile(path.join(sourceDir, "contact-core.php"), path.join(apiDir, "contact-core.php")),
    copyFile(fakeMailer, path.join(vendorDir, "autoload.php")),
    writeConfig(),
  ]);
  const env = { ...process.env, DANIEL_MORAS_CONTACT_CONFIG: configFile, CONTACT_TEST_OUTPUT: outputFile };
  if (process.platform === "win32") {
    const iniDir = path.join(testDir, "ini");
    await mkdir(iniDir, { mode: 0o700 });
    const escapedShim = windowsShim.replaceAll("\\", "/").replaceAll('"', '\\"');
    await writeFile(path.join(iniDir, "test.ini"), `disable_functions=fileperms\nauto_prepend_file="${escapedShim}"\n`);
    env.PHP_INI_SCAN_DIR = iniDir;
    env.CONTACT_TEST_POSIX_SIMULATION = "1";
  }
  server = spawn(php, ["-S", `127.0.0.1:${port}`, "-t", publicDir], { stdio: "ignore", env });
  let ready = false;
  for (let i = 0; i < 50; i++) {
    try { await fetch(url); ready = true; break; } catch { await new Promise((resolve) => setTimeout(resolve, 100)); }
  }
  assert.ok(ready, "El servidor PHP de prueba no respondió");
  const method = await fetch(url);
  assert.equal(method.status, 405, `Método: ${await method.text()}`);
  assert.equal(method.headers.get("allow"), "POST");
  assert.equal((await fetch(url, { method: "POST", headers: { "Content-Type": "text/plain" }, body: "{}" })).status, 415);
  assert.equal((await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{" })).status, 400);
  assert.equal((await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: "x".repeat(16385) })).status, 413);
  const chunkedStatus = await new Promise((resolve, reject) => {
    const req = request(url, { method: "POST", headers: { "Content-Type": "application/json", "Transfer-Encoding": "chunked" } }, (response) => {
      response.resume();
      response.on("end", () => resolve(response.statusCode));
    });
    req.on("error", reject);
    req.end("x".repeat(16385));
  });
  assert.equal(chunkedStatus, 413, "Lectura acotada sin Content-Length");
  assert.equal((await post(testPayload, { Origin: "https://origen-no-autorizado.example" })).status, 403);

  const sent = await post(testPayload);
  assert.equal(sent.status, 200);
  assert.deepEqual(await sent.json(), { ok: true, code: "sent" });
  const [record] = await deliveries();
  assert.equal(record.recipient, "destino@example.test");
  assert.equal(record.replyTo, "maria@example.test");
  assert.equal(record.subject, "Nueva consulta web — Daniel Moras");
  assert.match(record.body, /María Núñez/);
  const duplicate = await post(testPayload);
  assert.equal(duplicate.status, 200);
  assert.equal((await duplicate.json()).duplicate, true);
  assert.equal((await deliveries()).length, 1);
  assert.equal((await post({ ...testPayload, message: "cambio" })).status, 409);
  const required = await post({ ...testPayload, name: "", email: "", phone: "", requestId: "request-http-required-12345" });
  assert.equal(required.status, 422);
  const requiredErrors = (await required.json()).errors;
  assert.ok(requiredErrors.name && requiredErrors.email && requiredErrors.phone);
  const invalid = await post({ ...testPayload, email: "invalido", requestId: "request-http-invalid-12345" });
  assert.equal(invalid.status, 422);
  assert.ok((await invalid.json()).errors.email);
  const controls = await post({ ...testPayload, phone: "+54\n1155551234", company: "Empresa\nTeléfono: otro", requestId: "request-http-controls-12345" });
  assert.equal(controls.status, 422);
  const controlErrors = (await controls.json()).errors;
  assert.ok(controlErrors.phone && controlErrors.company);
  assert.equal((await post({ ...testPayload, website: "bot", requestId: "request-http-honey-123456" })).status, 400);

  const failedPayload = { ...testPayload, message: "SMTP_SIMULADO", requestId: "request-http-smtp-failure-123" };
  const failed = await post(failedPayload);
  assert.equal(failed.status, 503);
  assert.equal((await failed.json()).code, "delivery_unknown");
  const uncertain = await post(failedPayload);
  assert.equal(uncertain.status, 409);
  assert.equal((await uncertain.json()).code, "delivery_unknown");
  assert.equal((await deliveries()).length, 1);

  await writeConfig({ maxRequests: 1 });
  assert.equal((await post({ ...testPayload, requestId: "request-http-rate-limit-123" })).status, 429);
  await writeConfig({ directory: path.join(testDir, "inexistente") });
  assert.equal((await post({ ...testPayload, requestId: "request-http-storage-fail-123" })).status, 503);
  assert.equal((await deliveries()).length, 1);

  const html = await readFile(new URL("../../../dist/index.html", import.meta.url), "utf8");
  assert.match(html, /<button[^>]*type="button"[^>]*data-contact-submit[^>]*disabled/);
  assert.match(html, /<noscript>.*?activar JavaScript/s);
  console.log("OK: HTTP, límites, origen, Unicode, opcionales, validación, honeypot, rate limit, idempotencia, SMTP simulado, almacenamiento y HTML sin JavaScript.");
  if (process.platform === "win32") console.log("Nota: permisos POSIX simulados solo en la carpeta temporal; no verifica ACL ni permisos Linux.");
} finally {
  if (server && server.exitCode === null) {
    const exited = new Promise((resolve) => server.once("exit", resolve));
    server.kill();
    await exited;
  }
  if (safeTempDirectory(testDir)) await rm(testDir, { recursive: true, force: true });
}
