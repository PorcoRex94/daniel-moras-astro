import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

// Comprueba el HTML inicial, antes de que se ejecute JavaScript.
const html = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
const form = html.match(/<form\b[^>]*data-contact-form[^>]*>[\s\S]*?<\/form>/)?.[0];
assert.ok(form, "No se encontró el formulario generado.");
assert.match(form, /<button\b[^>]*type="button"[^>]*data-contact-submit[^>]*disabled/);
assert.match(form, /<noscript>[\s\S]*?activar JavaScript[\s\S]*?<\/noscript>/);
for (const name of ["name", "email", "phone", "company", "category", "message", "website"]) {
  const tag = [...form.matchAll(/<(?:input|select|textarea)\b[^>]*>/g)].map((match) => match[0]).find((value) => value.includes(`name="${name}"`));
  assert.ok(tag && /\bdisabled(?:\s|>|=)/.test(tag), `${name} debe estar deshabilitado sin JavaScript`);
}
assert.doesNotMatch(form.match(/^<form\b[^>]*>/)[0], /\baction=/);
console.log("HTML inicial validado: sin JavaScript no se envían los datos y se explican alternativas.");
