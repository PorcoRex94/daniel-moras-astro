import fs from "node:fs";
import path from "node:path";
import {
  equiposCatalogo,
  equiposBusqueda,
  equiposCanonicos,
  equiposOriginales,
  equiposPorRubroPublicados,
  equiposPublicados,
  getDestinoCatalogo,
  getEquipoById,
  getEquiposRelacionados,
  equiposLegacyRedirects,
} from "../src/data/equiposCatalogo.js";
import { aliasesEquipos, equiposExcluidosPublicacion } from "../src/data/publicacionEquipos.js";
import { familiasRubros } from "../src/data/familiasRubros.js";

const errors = [];
const publicDirectory = path.join(process.cwd(), "public");
const assetPath = (url) => path.join(publicDirectory, url.replace(/^\//, ""));
const isFile = (url) => Boolean(url) && fs.existsSync(assetPath(url));

const ids = equiposCanonicos.map((equipo) => equipo.id);

if (new Set(ids).size !== ids.length) {
  errors.push("La colección canónica contiene IDs duplicados.");
}

const preservedRecords = equiposCanonicos.flatMap((equipo) => equipo.variantes);

if (preservedRecords.length !== equiposOriginales.length) {
  errors.push("La colección canónica no conserva todos los registros originales.");
}

for (const original of equiposOriginales) {
  const canonical = getEquipoById(aliasesEquipos[original.id] ?? original.id);
  const preserved = canonical?.variantes.some((item) => item.rubroFuente === original.rubroFuente && item.id === canonical.id);

  if (!preserved) {
    errors.push(`Se perdió una variante de ${original.id} (${original.rubroFuente}).`);
  }

  const declaredRubros = [original.rubroFuente, ...(original.relatedRubroLinks ?? [])];

  if (!declaredRubros.every((rubro) => canonical?.rubros.includes(rubro))) {
    errors.push(`Se perdió una relación de rubro en ${original.id} (${original.rubroFuente}).`);
  }

  const familia = familiasRubros[original.rubroFuente]?.find((item) => item.id === original.family);
  if (!familia || !familia.subgroups?.some((item) => item.id === original.subgroup)) {
    errors.push(`${original.id}: familia o subgrupo inexistente en ${original.rubroFuente}.`);
  }
  if (declaredRubros.some((rubro) => !familiasRubros[rubro])) {
    errors.push(`${original.id}: relación de rubro desconocida.`);
  }
}

for (const equipment of equiposCanonicos) {
  if (!equipment.rubros.length) {
    errors.push(`${equipment.id} no tiene rubros asociados.`);
  }

  for (const image of equipment.recursos.imagenes) {
    if (!isFile(image)) {
      errors.push(`${equipment.id} referencia una imagen inexistente: ${image}`);
    }
  }

  for (const pdf of equipment.recursos.pdfs) {
    if (!isFile(pdf) || fs.readFileSync(assetPath(pdf)).subarray(0, 5).toString() !== "%PDF-") {
      errors.push(`${equipment.id} referencia un PDF inválido: ${pdf}`);
    }
  }

  for (const related of getEquiposRelacionados(equipment)) {
    if (related.id === equipment.id || !getEquipoById(related.id)) {
      errors.push(`${equipment.id} tiene un relacionado inválido.`);
    }
  }
}

for (const card of equiposCatalogo) {
  const destination = getDestinoCatalogo(card);

  if (destination.equipoId && !getEquipoById(destination.equipoId)) {
    errors.push(`${card.id} apunta a un equipo inexistente: ${destination.equipoId}`);
  }

  if (!destination.href.startsWith("/")) {
    errors.push(`${card.id} contiene una URL interna inválida.`);
  }
}

const searchIds = equiposBusqueda.map((equipo) => equipo.id);
if (new Set(searchIds).size !== searchIds.length || searchIds.length !== equiposPublicados.length || equiposPublicados.some((equipo) => !searchIds.includes(equipo.id))) {
  errors.push("El catálogo filtrable debe contener una tarjeta por ficha publicada.");
}
for (const card of equiposBusqueda) {
  const equipo = getEquipoById(card.id);
  if (!equipo || card.categoryId !== equipo.family || card.description !== equipo.shortDescription || card.destino.href !== `/equipos/${equipo.id}/`) {
    errors.push(`${card.id}: datos o enlace inconsistentes con la ficha canónica.`);
  }
  if (equipo && (card.contextos.length !== equipo.variantes.length || equipo.variantes.some((variante) => !card.contextos.some((contexto) => contexto.rubro === variante.rubroFuente && contexto.categoryId === variante.family)))) {
    errors.push(`${card.id}: faltan contextos de rubro en los filtros.`);
  }
}
for (const id of ["flora-x3", "flora-x5", "flora-x7"]) {
  const equipo = getEquipoById(id);
  if (equipo?.family !== "impresion-directa" || equipo?.subgroup !== "rollo-a-rollo-directo") errors.push(`${id}: clasificación textil incorrecta.`);
}
if (getEquipoById("allwin-dtf6002")?.subgroup !== "dtf-integrado") errors.push("Allwin DTF6002 debe figurar como sistema integrado.");
if (getEquipoById("hd-digital-hc606")?.subgroup !== "impresoras-dtf") errors.push("HD Digital HC606 debe figurar como impresora DTF según su folleto.");
if (equiposBusqueda.find((card) => card.id === "flora-j-230e")?.hasVideo) errors.push("El video de referencia de J-350GT no debe filtrarse como video específico de J-230E.");
for (const id of ["flora-phenix440-e", "flora-j-230e", "flora-j350gt"]) {
  if (!getEquipoById(id)?.featured) errors.push(`${id}: debe permanecer destacado.`);
}

const staticEquipmentPaths = [
  ...equiposPublicados.map((equipment) => `/equipos/${equipment.id}`),
  ...Object.keys(equiposLegacyRedirects).map((id) => `/equipos/${id}`),
];

if (new Set(staticEquipmentPaths).size !== staticEquipmentPaths.length) {
  errors.push("La generación estática contiene rutas de fichas duplicadas.");
}

if (equiposPublicados.length !== equiposCanonicos.filter((item) => item.pageReady).length) {
  errors.push("La publicación de fichas no coincide con la colección canónica.");
}

for (const id of equiposExcluidosPublicacion) {
  if (getEquipoById(id)?.pageReady || equiposBusqueda.some((item) => item.id === id) || Object.values(equiposPorRubroPublicados).some((items) => items.some((item) => item.id === id))) {
    errors.push(`${id}: la ficha excluida sigue en una salida pública.`);
  }
}

const retrofit = getEquipoById("retrofit-monoprint-colorprint");
if (!retrofit?.rubros.includes("packaging") || !retrofit?.rubros.includes("etiquetas") || retrofit.variantes.length !== 2 || getEquipoById("retrofit-monoprint-colorprint-etiquetas")) {
  errors.push("Monoprint/Colorprint debe conservar ambos rubros en una única ficha.");
}

for (const id of ["allwin-c3200-uv", "allwin-hb5300-uv", "flora-phenix330", "flora-phenix440", "flora-roc-880", "flora-tx2600ep", "flora-tx3200ep", "flora-x3", "flora-x7", "hd-digital-c200", "iecho-pk1209-pro", "flora-x2512ep-pro"]) {
  const equipo = getEquipoById(id);
  if (!equipo?.pageReady || equipo.contactActionLabel !== "Consultar especificaciones" || equipo.pdf) {
    errors.push(`${id}: la ficha de consulta debe estar publicada, con CTA y sin folleto contradictorio.`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `Validación correcta: ${equiposOriginales.length} registros originales, ${equiposCanonicos.length} fichas con identificador distinto y ${equiposCatalogo.length} tarjetas comerciales.`,
  );
}
