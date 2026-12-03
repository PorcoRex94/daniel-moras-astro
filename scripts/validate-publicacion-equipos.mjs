import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { equiposPublicados } from "../src/data/equiposCatalogo.js";
import { aliasesEquipos, equiposConConsultaTecnica, equiposExcluidosPublicacion } from "../src/data/publicacionEquipos.js";

const dist = join(process.cwd(), "dist");
const read = (path) => readFileSync(join(dist, path), "utf8");
const unpublished = [...equiposExcluidosPublicacion, ...Object.keys(aliasesEquipos)];
const sitemap = read("sitemap.xml");
const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);

for (const id of unpublished) {
  assert(!existsSync(join(dist, "equipos", id, "index.html")), `${id}: se generó una ficha excluida`);
  assert(!sitemapPaths.includes(`/equipos/${id}/`), `${id}: figura en sitemap`);
}
for (const equipo of equiposPublicados) {
  assert(sitemapPaths.includes(`/equipos/${equipo.id}/`), `${equipo.id}: falta en sitemap`);
}
for (const id of equiposConConsultaTecnica) {
  const html = read(`equipos/${id}/index.html`);
  assert(html.includes("Consultar especificaciones"), `${id}: falta el CTA`);
  assert(!html.includes('href="/pdfs/equipos/'), `${id}: contiene un enlace a folleto pendiente`);
}
for (const rubro of ["packaging", "etiquetas"]) {
  const html = read(`rubros/${rubro}/index.html`);
  assert(html.includes("/equipos/retrofit-monoprint-colorprint"), `${rubro}: falta la ficha unificada`);
}
function checkHtml(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) checkHtml(path);
    else if (entry.name.endsWith(".html")) {
      const html = readFileSync(path, "utf8");
      for (const id of unpublished) assert(!html.includes(`/equipos/${id}`), `${path}: enlace a ${id}`);
    }
  }
}
checkHtml(dist);
console.log(`Publicación validada: ${equiposPublicados.length} fichas, ${equiposConConsultaTecnica.length} CTA y ${unpublished.length} rutas retiradas.`);
