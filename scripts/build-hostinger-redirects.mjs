import { readFile, writeFile, stat } from "node:fs/promises";
import { resolve, join } from "node:path";

const base = resolve("hosting/hostinger");
const redirects = JSON.parse(await readFile(join(base, "redirects.json"), "utf8"));
const oldPaths = new Set(
  (await readFile(join(base, "sitemap-anterior-2026-11-29.txt"), "utf8"))
    .split(/\r?\n/).filter(Boolean),
);
const failures = [];
const rules = [];

for (const [source, target] of Object.entries(redirects)) {
  if (!/^\/[A-Za-z0-9/_-]+$/.test(source) || !/^\/[a-z0-9/-]+$/.test(target)) {
    failures.push(`${source}: ruta no admitida.`);
    continue;
  }
  if (!oldPaths.has(source)) failures.push(`${source}: no figura en el inventario anterior.`);
  if (source === target || redirects[target]) failures.push(`${source}: destino circular o con otra redirección.`);
  const destination = resolve("dist", `.${target}`, "index.html");
  try {
    if (!(await stat(destination)).isFile()) throw new Error("not a file");
    const html = await readFile(destination, "utf8");
    if (/http-equiv=["']refresh["']/i.test(html)) failures.push(`${source}: el destino es otra redirección.`);
  } catch {
    failures.push(`${source}: destino inexistente ${target}.`);
  }
  rules.push(`RewriteRule ^${source.slice(1)}/?$ ${target} [R=301,L,NE]`);
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

const unchanged = ["/", "/insumos"];
for (const path of unchanged) {
  const page = resolve("dist", `.${path}`, "index.html");
  try {
    if (!(await stat(page)).isFile()) throw new Error("not a file");
  } catch {
    console.error(`${path}: la ruta que debía conservarse no existe en dist.`);
    process.exit(1);
  }
}
const pending = [...oldPaths].filter((path) => !redirects[path] && !unchanged.includes(path));
const output = [
  "# Redirecciones de la web anterior: integrar antes de cualquier regla general existente.",
  "# No sobrescribir el .htaccess del servidor sin revisar sus reglas y hacer respaldo.",
  "RewriteEngine On",
  ...rules,
  "",
].join("\n");
await writeFile(join(base, "redirects.htaccess"), output, "utf8");
const productionExample = [
  "# Candidato para el dominio actual: revisar y respaldar el archivo real antes de usarlo.",
  "# Redirige a HTTPS y elimina el fallback de la aplicación anterior.",
  "RewriteEngine On",
  "# Variante canónica propuesta para el dominio actual, en una sola redirección.",
  "RewriteCond %{HTTPS} !=on [OR]",
  "RewriteCond %{HTTP_HOST} ^www\\.danielmoras\\.com\\.ar$ [NC]",
  "RewriteRule ^(.*)$ https://danielmoras.com.ar/$1 [R=301,L,NE]",
  ...rules,
  "",
].join("\n");
await writeFile(join(base, "production.htaccess.example"), productionExample, "utf8");
console.log(`${rules.length} redirecciones verificadas; ${unchanged.length} rutas conservadas; ${pending.length} rutas pendientes de equivalencia.`);
for (const path of pending) console.log(`PENDIENTE ${path}`);
