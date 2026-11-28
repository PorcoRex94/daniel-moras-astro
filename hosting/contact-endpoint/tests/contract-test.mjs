import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { validateContactPayload } from "../../../src/lib/contact-form-validation.js";

const base = { name: "María Núñez", email: "maria@example.test", phone: "+54 11 5555-1234", company: "", category: "", message: "" };
const cases = [
  base,
  { ...base, name: "", email: "", phone: "" },
  { ...base, name: "Niño Ñandú 😀", company: "Compañía", category: "Textil", message: "línea uno\nlínea dos" },
  { ...base, name: "😀".repeat(51) },
  { ...base, email: "a..b@example.test" },
  { ...base, email: `${"a".repeat(65)}@example.test` },
  { ...base, phone: "+54\n1155551234" },
  { ...base, company: "Empresa\nTeléfono: otro", category: "uno\tdos", message: "Hola\u0000mundo" },
  { ...base, message: "😀".repeat(1000) },
  { ...base, message: "😀".repeat(1001) },
  { ...base, name: " \u00a0\ufeff " },
];
const php = process.env.CONTACT_TEST_PHP || "php";
const script = fileURLToPath(new URL("./contract-test.php", import.meta.url));
const result = spawnSync(php, [script], { encoding: "utf8", input: JSON.stringify(cases) });
if (result.error) throw new Error(`No se pudo iniciar PHP de prueba: ${result.error.message}`);
if (result.status !== 0) throw new Error(`Falló la prueba PHP: ${result.stderr}`);
const serverErrors = JSON.parse(result.stdout);
for (let i = 0; i < cases.length; i++) {
  // PHP codifica un array vacío como []; ambos representan ausencia de errores.
  const phpErrors = Array.isArray(serverErrors[i]) && serverErrors[i].length === 0 ? {} : serverErrors[i];
  assert.deepEqual(phpErrors, validateContactPayload(cases[i]), `El caso ${i + 1} difiere entre navegador y servidor.`);
}
console.log(`Contrato validado entre JavaScript y PHP en ${cases.length} casos de campos, Unicode y límites.`);
