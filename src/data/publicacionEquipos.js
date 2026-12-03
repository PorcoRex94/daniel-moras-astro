// Decisiones de publicación; los registros y documentos originales permanecen intactos.
export const equiposExcluidosPublicacion = new Set([
  "allwin-e5300-uv",
  "flora-x33s-uv",
  "saga-fc6290",
]);

export const aliasesEquipos = {
  "retrofit-monoprint-colorprint-etiquetas": "retrofit-monoprint-colorprint",
};

const consultas = {
  "allwin-c3200-uv": {
    longDescription: "La Allwin C3200 UV es una impresora UV rollo a rollo de 3,20 metros para comunicación visual sobre materiales flexibles. Trabaja con cabezales Konica Minolta KM9888H y admite configuraciones CMYK o CMYK con blanco. Puede evaluarse para vinilo, lona y otros sustratos compatibles. Consultá por la configuración y productividad requeridas.",
    omitFeatures: ["Cabezales KM9888H", "Productividad según configuración"],
  },
  "allwin-hb5300-uv": {
    longDescription: "La Allwin HB5300 UV es una impresora híbrida para materiales rígidos y en rollo, con cabezales Konica Minolta KM1024A. Puede evaluarse para producción gráfica sobre soportes compatibles. Consultá por el ancho de trabajo y la configuración disponible.",
    omitFeatures: ["Ancho"],
  },
  "flora-phenix330": {
    longDescription: "La Flora Phenix 330 es una rotativa inkjet editorial para producción desde bobina, con impresión CMYK en ambas caras. Utiliza cabezales Epson PrecisionCore y tinta pigmentada a base de agua, e integra desenrollado, corte y apilado. Puede evaluarse para libros, manuales y tiradas variables.",
    omitFeatures: ["Papeles y versiones"],
  },
  "flora-phenix440": { omitFeatures: ["Ancho de trabajo"] },
  "flora-roc-880": {
    longDescription: "La Flora ROC 880 es una prensa inkjet digital de alimentación en bobina para impresión a color sobre papel y cartón compatibles. Utiliza tintas pigmentadas a base de agua y puede evaluarse para aplicaciones de packaging y datos variables.",
    omitFeatures: ["Ancho", "Velocidad", "Resolución y tinta"],
    extraFeatures: [{ title: "Tecnología", text: "Impresión inkjet con tintas pigmentadas a base de agua." }],
  },
  "flora-tx2600ep": {
    shortDescription: "Impresora de sublimación para papel de transferencia y producción textil.",
    longDescription: "La Flora TX2600EP es una impresora de sublimación para papel de transferencia. Puede evaluarse para producción textil y aplicaciones compatibles. Consultá el ancho, los cabezales y la productividad de la configuración disponible.",
    metaDescription: "Flora TX2600EP: impresora de sublimación para papel de transferencia y producción textil.",
    omitFeatures: ["Ancho", "Cabezales", "Velocidad"],
  },
  "flora-tx3200ep": {
    shortDescription: "Impresora de sublimación para papel de transferencia y producción textil.",
    longDescription: "La Flora TX3200EP es una impresora de sublimación para papel de transferencia. Puede evaluarse para producción textil y aplicaciones compatibles. Consultá el ancho, los cabezales y la productividad de la configuración disponible.",
    metaDescription: "Flora TX3200EP: impresora de sublimación para papel de transferencia y producción textil.",
    omitFeatures: ["Ancho", "Cabezales", "Velocidad"],
  },
  "flora-x3": {
    longDescription: "La Flora X3 es una impresora textil digital para producción directa sobre tela. Utiliza cabezales Epson S3200 y admite configuraciones de hasta ocho colores, con tintas según el tejido y el proceso. Puede evaluarse para indumentaria, ropa de cama y otras aplicaciones textiles. Consultá el ancho de impresión de la configuración disponible.",
  },
  "flora-x7": {
    longDescription: "La Flora X7 es una estampadora textil digital para producción directa sobre tela. Puede configurarse con hasta 96 cabezales Epson S3200-A3 y hasta 12 colores, con tintas según el tejido y el proceso. Puede evaluarse para indumentaria, ropa de cama y otras aplicaciones textiles. Consultá el ancho de impresión de la configuración disponible.",
  },
  "hd-digital-c200": {
    omitFeatures: ["Flujo de aire", "Requisitos eléctricos", "Formato compacto"],
  },
  "iecho-pk1209-pro": {
    omitFeatures: ["Herramienta oscilante EOT"],
    omitApplications: ["Cartón corrugado y cartulinas", "Materiales plásticos"],
  },
  "flora-x2512ep-pro": {
    longDescription: "La Flora X2512EP Pro es una impresora UV de cama plana para comunicación visual, decoración y personalización de materiales rígidos. Puede evaluarse para cartelería, paneles y piezas promocionales sobre soportes compatibles. Consultá la configuración de cabezales, tintas y opciones disponible.",
    shortDescription: "Impresora UV de cama plana para comunicación visual y materiales rígidos compatibles.",
    metaDescription: "Flora X2512EP Pro: impresora UV de cama plana para comunicación visual y materiales rígidos.",
    omitFeatures: ["Altura automática de hasta 100 mm", "Gestión de tinta blanca", "Control y protección del material"],
    applicationText: {
      "Impresión multicapa": "La impresión en capas puede evaluarse según la configuración de tintas y opciones disponible.",
      "Piezas promocionales": "Puede evaluarse para placas, exhibidores, frentes y otros objetos planos compatibles.",
    },
  },
};

export const equiposConConsultaTecnica = Object.keys(consultas);

export function prepararEquipoPublico(original) {
  const id = aliasesEquipos[original.id] ?? original.id;
  const config = consultas[id];
  const equipo = { ...original, id };

  if (equiposExcluidosPublicacion.has(original.id)) equipo.pageReady = false;
  if (config) {
    for (const field of ["shortDescription", "longDescription", "metaDescription"]) {
      if (config[field]) equipo[field] = config[field];
    }
    equipo.features = (equipo.features ?? []).filter((item) => !config.omitFeatures?.includes(item.title));
    equipo.features.push(...(config.extraFeatures ?? []));
    equipo.applications = (equipo.applications ?? [])
      .filter((item) => !config.omitApplications?.includes(item.title))
      .map((item) => config.applicationText?.[item.title] ? { ...item, text: config.applicationText[item.title] } : item);
    equipo.consultationNotes = ["Material y aplicación prevista.", "Formato y volumen de producción.", "Configuración, opciones y requisitos de instalación."];
    // El folleto original puede contener los datos contradictorios que se omiten.
    equipo.pdf = null;
    delete equipo.pdfLabel;
    delete equipo.pdfActionLabel;
    equipo.contactActionLabel = "Consultar especificaciones";
  }
  return equipo;
}
