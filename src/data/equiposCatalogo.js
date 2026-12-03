import { equipos as tarjetasCatalogo } from "./equipos.js";
import { equiposTextil } from "./equiposTextil.js";
import { equiposPackaging } from "./equiposPackaging.js";
import { equiposComunicacionVisual } from "./equiposComunicacionVisual.js";
import { equiposEtiquetas } from "./equiposEtiquetas.js";
import { equiposEditorial } from "./equiposEditorial.js";
import { familiasRubros } from "./familiasRubros.js";
import { prepararEquipoPublico } from "./publicacionEquipos.js";

const fuentesPorRubro = [
  { rubro: "textil", equipos: equiposTextil },
  { rubro: "packaging", equipos: equiposPackaging },
  { rubro: "comunicacionVisual", equipos: equiposComunicacionVisual },
  { rubro: "etiquetas", equipos: equiposEtiquetas },
  { rubro: "editorial", equipos: equiposEditorial },
];

const unique = (values) => [...new Set(values.filter(Boolean))];

/**
 * Conserva cada registro tal como llegó desde su archivo de rubro. Los campos
 * contextualizados nunca se mezclan: se exponen en `variantes` del producto.
 */
export const equiposOriginales = fuentesPorRubro.flatMap(({ rubro, equipos }) =>
  equipos.map((equipo) => ({
    ...equipo,
    rubroFuente: rubro,
  })),
);

// La misma selección alimenta fichas, catálogo, filtros y páginas de rubro.
export const equiposContextuales = equiposOriginales.map(prepararEquipoPublico);
export const equiposPorRubroPublicados = Object.fromEntries(
  fuentesPorRubro.map(({ rubro }) => [
    rubro,
    equiposContextuales.filter((equipo) => equipo.rubroFuente === rubro && equipo.pageReady),
  ]),
);

const variantesPorId = new Map();

for (const equipo of equiposContextuales) {
  const variantes = variantesPorId.get(equipo.id) ?? [];
  variantes.push(equipo);
  variantesPorId.set(equipo.id, variantes);
}

const crearEquipoCanonico = ([id, variantes]) => {
  // Mantiene el orden histórico de las fichas como contexto principal para no
  // alterar la presentación aprobada de URLs ya publicadas.
  const principal = variantes[0];
  const rubros = unique(
    variantes.flatMap((variante) => [
      variante.rubroFuente,
      ...(variante.relatedRubroLinks ?? []),
    ]),
  );

  return {
    ...principal,
    id,
    rubro: principal.rubroFuente,
    rubros,
    pageReady: variantes.some((variante) => variante.pageReady),
    variantes,
    imagenesPorRubro: Object.fromEntries(
      variantes.map((variante) => [variante.rubroFuente, variante.image]),
    ),
    recursos: {
      imagenes: unique(variantes.map((variante) => variante.image)),
      pdfs: unique(variantes.map((variante) => variante.pdf)),
      videos: unique(variantes.map((variante) => variante.video)),
    },
  };
};

export const equiposCanonicos = [...variantesPorId.entries()]
  .map(crearEquipoCanonico)
  .sort((a, b) => a.name.localeCompare(b.name, "es"));

export const equiposPorId = new Map(
  equiposCanonicos.map((equipo) => [equipo.id, equipo]),
);

export const equiposPublicados = equiposCanonicos.filter(
  (equipo) => equipo.pageReady,
);

export const getEquipoById = (id) => equiposPorId.get(id);

const destinosEspecialesCatalogo = {
  "allwin-fb2513r-ia": {
    equipoId: "allwin-fb2513r-ia-uv",
    action: "Ver equipo",
    ariaLabel: "Ver Allwin FB2513R IA UV",
  },
  "saga-sg-asc": {
    equipoId: "saga-sg-asc2301",
    action: "Ver equipo",
    ariaLabel: "Ver Saga SG-ASC2301",
  },
  "diji-serie-epa3-plus": {
    href: "/?equipo=DIJI%20Serie%20EPA3%2B#contacto",
    action: "Consultar por la serie",
    ariaLabel: "Consultar por DIJI Serie EPA3+",
  },
  "iecho-serie-tk4s": {
    equipoId: "iecho-tk4s",
    action: "Ver equipo",
    ariaLabel: "Ver iECHO Serie TK4S",
  },
};

export const getDestinoCatalogo = (tarjeta) => {
  const especial = destinosEspecialesCatalogo[tarjeta.id];

  if (especial?.href) {
    return especial;
  }

  const equipoId = especial?.equipoId ?? tarjeta.id;
  const equipo = getEquipoById(equipoId);

  return {
    equipoId: equipo?.id ?? null,
    href: equipo ? `/equipos/${equipo.id}` : `/#contacto?equipo=${encodeURIComponent(tarjeta.name)}`,
    action: especial?.action ?? (equipo ? "Ver equipo" : "Consultar"),
    ariaLabel: especial?.ariaLabel ?? (equipo ? `Ver ${equipo.name}` : `Consultar por ${tarjeta.name}`),
  };
};

/**
 * Conserva la selección comercial de 19 tarjetas y su contenido visual.
 * Los metadatos funcionales se toman del equipo canónico cuando existe.
 */
export const equiposCatalogo = tarjetasCatalogo.map((tarjeta) => {
  const destino = getDestinoCatalogo(tarjeta);
  const equipo = destino.equipoId ? getEquipoById(destino.equipoId) : null;

  return {
    ...tarjeta,
    equipoId: equipo?.id ?? null,
    rubros: unique([...(tarjeta.rubros ?? []), ...(equipo?.rubros ?? [])]),
    hasVideo: Boolean(equipo?.recursos.videos.length),
    destino,
  };
});

// El catálogo general usa las mismas familias y datos que las fichas y rubros.
// La selección comercial conserva su orden; una tarjeta de serie no representa
// una ficha individual y se incluye por separado como consulta comercial.
const tarjetasPorEquipo = new Map(
  equiposCatalogo.filter((tarjeta) => tarjeta.equipoId).map((tarjeta) => [tarjeta.equipoId, tarjeta]),
);

// Un video identificado como referencia de una serie u otro modelo sigue en
// la ficha, pero no cumple el filtro de video específico del equipo.
const tieneVideoEspecifico = (equipo) => equipo.variantes.some((variante) =>
  Boolean(variante.video) && !/\b(?:muestra|referencia|otra variante)\b/i.test(variante.videoHeading ?? ""),
);

const tarjetaCanonica = (equipo) => {
  const familia = familiasRubros[equipo.rubro]?.find((item) => item.id === equipo.family);
  const grupo = familia?.subgroups?.find((item) => item.id === equipo.subgroup);
  const contextos = equipo.variantes.map((variante) => {
    const familiaContexto = familiasRubros[variante.rubroFuente]?.find((item) => item.id === variante.family);
    const grupoContexto = familiaContexto?.subgroups?.find((item) => item.id === variante.subgroup);
    return {
      rubro: variante.rubroFuente,
      categoryId: variante.family,
      category: familiaContexto?.title ?? "Sin clasificar",
      subcategory: grupoContexto?.title ?? "",
      technology: grupoContexto?.title ?? familiaContexto?.title ?? "Sin clasificar",
    };
  });
  const comercial = tarjetasPorEquipo.get(equipo.id);
  return {
    ...comercial,
    id: equipo.id,
    equipoId: equipo.id,
    name: equipo.name,
    brand: equipo.brand,
    image: equipo.image,
    imageAlt: equipo.imageAlt ?? equipo.name,
    description: equipo.shortDescription,
    categoryId: equipo.family,
    category: familia?.title ?? "Sin clasificar",
    subcategory: grupo?.title ?? "",
    technology: grupo?.title ?? familia?.title ?? "Sin clasificar",
    contextos,
    rubros: equipo.rubros,
    hasVideo: tieneVideoEspecifico(equipo),
    tags: unique([familia?.title, grupo?.title]),
    destino: { href: `/equipos/${equipo.id}/`, action: "Ver equipo", ariaLabel: `Ver ${equipo.name}` },
  };
};

const porIdPublicado = new Map(equiposPublicados.map((equipo) => [equipo.id, equipo]));
const seleccionPublicada = equiposCatalogo
  .filter((tarjeta) => tarjeta.equipoId && porIdPublicado.has(tarjeta.equipoId))
  .map((tarjeta) => tarjetaCanonica(porIdPublicado.get(tarjeta.equipoId)));
const idsSeleccionados = new Set(seleccionPublicada.map((tarjeta) => tarjeta.id));
export const equiposBusqueda = [
  ...seleccionPublicada,
  ...equiposPublicados.filter((equipo) => !idsSeleccionados.has(equipo.id)).map(tarjetaCanonica),
];

export const equiposLegacyRedirects = Object.fromEntries(
  tarjetasCatalogo
    .map((tarjeta) => [tarjeta.id, getDestinoCatalogo(tarjeta)])
    .filter(([id, destino]) => destino.href !== `/equipos/${id}`)
    .map(([id, destino]) => [id, destino.href]),
);

export const getEquiposRelacionados = (equipo, limit = 3) => {
  const rubrosDelEquipo = new Set(equipo.rubros ?? [equipo.rubro]);

  return equiposPublicados
    .filter((item) => item.id !== equipo.id)
    .map((item) => ({
      item,
      coincidencias: item.rubros.filter((rubro) => rubrosDelEquipo.has(rubro))
        .length,
      mismoProceso: item.variantes.some((variante) =>
        equipo.variantes.some((actual) => actual.rubroFuente === variante.rubroFuente && actual.family === variante.family && actual.subgroup === variante.subgroup),
      ),
      mismaFamilia: item.variantes.some((variante) =>
        equipo.variantes.some((actual) => actual.rubroFuente === variante.rubroFuente && actual.family === variante.family),
      ),
    }))
    .filter(({ coincidencias }) => coincidencias > 0)
    .sort(
      (a, b) =>
        Number(b.mismoProceso) - Number(a.mismoProceso) ||
        Number(b.mismaFamilia) - Number(a.mismaFamilia) ||
        b.coincidencias - a.coincidencias ||
        (a.item.order ?? 999) - (b.item.order ?? 999) ||
        a.item.name.localeCompare(b.item.name, "es"),
    )
    .slice(0, limit)
    .map(({ item }) => item);
};
