import { spawnSync } from "node:child_process";
import { mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const php = process.env.CONTACT_TEST_PHP || "php";
const test = fileURLToPath(new URL("./contact-test.php", import.meta.url));
const shim = fileURLToPath(new URL("./windows-fileperms.php", import.meta.url));
const env = { ...process.env };
let iniDir;
let tempRoot;

try {
  if (process.platform === "win32") {
    tempRoot = await realpath(tmpdir());
    iniDir = await mkdtemp(path.join(tempRoot, "dm-contact-ini-"));
    const safePath = shim.replaceAll("\\", "/").replaceAll('"', '\\"');
    await writeFile(path.join(iniDir, "test.ini"), `disable_functions=fileperms\nauto_prepend_file="${safePath}"\n`);
    env.PHP_INI_SCAN_DIR = iniDir;
    console.log("Prueba Windows: permisos POSIX simulados solo en carpetas temporales; no verifica ACL ni permisos Linux.");
  }
  const result = spawnSync(php, [test], { env, stdio: "inherit" });
  if (result.error) throw new Error(`No se pudo iniciar PHP de prueba: ${result.error.message}`);
  if (result.status !== 0) process.exitCode = result.status || 1;
} finally {
  if (iniDir && path.dirname(iniDir).toLowerCase() === tempRoot.toLowerCase()
      && /^dm-contact-ini-[A-Za-z0-9]+$/.test(path.basename(iniDir))) {
    await rm(iniDir, { recursive: true, force: true });
  }
}
