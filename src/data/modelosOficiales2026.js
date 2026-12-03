// Modelos publicados en el índice y los catálogos oficiales de ISD.
// Las imágenes compartidas y los videos de familia se identifican como referencia.
const pdfBase = "/pdfs/equipos";
const videoF = "https://www.youtube.com/embed/St-2RAK3N1g";
const videoTx = "https://www.youtube.com/embed/ozakRqKO8UU";
const videoRhino = "https://www.youtube.com/embed/HJYGS1lU1nc";
const videoSwift = "https://www.youtube.com/embed/qItaPrhDS7M";

const aplicacionesTextiles = [
  { title: "Papel de transferencia", text: "Impresión sobre papel compatible para procesos de sublimación." },
  { title: "Producción textil", text: "Aplicaciones para indumentaria y textiles, según el papel y el proceso de transferencia." },
];
const consultaTextil = ["Ancho y tipo de papel de transferencia.", "Volumen de producción y configuración de tinta.", "Requisitos eléctricos, aire comprimido y espacio de instalación."];

export const nuevosTextiles = [
  ...[
    { model: "F1", id: "flora-f1", speed: 640, image: "f1" },
    { model: "F2", id: "flora-f2", speed: 640, image: "f2" },
    { model: "F4S", id: "flora-f4s", speed: 1300, image: "f4s" },
  ].map(({ model, id, speed, image }) => ({
    id, name: `Flora ${model}`, brand: "Flora", family: "sublimacion", subgroup: "impresion-transferencia",
    shortDescription: `Impresora industrial por sublimación de 2 m de ancho de impresión, con velocidad de hasta ${speed} m²/h en modo express.`,
    longDescription: `La Flora ${model} integra la serie F de impresión digital por sublimación. El catálogo de la serie declara un ancho de impresión de hasta 2 m, 16 cabezales Epson S3200-A1 y una velocidad de hasta ${speed} m²/h en modo express. La configuración de tinta, el modo de trabajo y las condiciones de instalación deben confirmarse para cada proyecto.`,
    metaDescription: `Flora ${model}: impresora industrial por sublimación de 2 m, con 16 cabezales Epson y hasta ${speed} m²/h en modo express.`,
    image: `/images/equipos/textil/daniel-moras-flora-${image}.webp`,
    pdf: `${pdfBase}/daniel-moras-flora-serie-f.pdf`, pdfLabel: "Catálogo de la serie", pdfActionLabel: "Ver catálogo de la serie", video: videoF,
    videoHeading: "Video de la serie Flora F: muestra la Flora F4.",
    pageReady: true, featured: false, applications: aplicacionesTextiles,
    features: [
      { title: "Cabezales", text: "16 cabezales Epson S3200-A1 según el catálogo de la serie." },
      { title: "Ancho", text: "Hasta 2050 mm de material y 2000 mm de impresión." },
      { title: "Velocidad", text: `Hasta ${speed} m²/h en modo express; la producción depende del modo seleccionado.` },
      { title: "Tinta y color", text: "El catálogo indica tinta de sublimación o pigmentada y configuración de hasta 8 colores." },
      { title: "Alimentación", text: "Sistema rollo a rollo; el catálogo indica bobinas de hasta 1000 kg." },
    ],
    consultationNotes: consultaTextil, relatedRubroLinks: ["textil"], order: 70,
  })),
  ...[
    { model: "TX2600EP", id: "flora-tx2600ep", width: "2,60", image: "tx2600ep", speedReference: "900 m²/h a una pasada y 450 m²/h a dos pasadas" },
    { model: "TX3200EP", id: "flora-tx3200ep", width: "3,20", image: "tx3200ep", speedReference: "1100 m²/h a una pasada y 550 m²/h a dos pasadas" },
  ].map(({ model, id, width, image, speedReference }) => ({
    id, name: `Flora ${model}`, brand: "Flora", family: "sublimacion", subgroup: "impresion-transferencia",
    shortDescription: `Impresora de sublimación de ${width} m para papel de transferencia.`,
    longDescription: `La Flora ${model} forma parte de la serie TX de impresión por sublimación sobre papel de transferencia. Un catálogo de otro mercado identifica ${width} m de ancho de impresión y configuraciones de 4 a 8 cabezales Epson S3200. La fotografía es una referencia publicada para este modelo; confirmar el ancho de material, la productividad y la configuración ofrecida localmente.`,
    metaDescription: `Flora ${model}: impresora de sublimación de ${width} m para papel de transferencia.`,
    image: `/images/equipos/textil/daniel-moras-flora-${image}.webp`,
    imageAlt: `Imagen de referencia publicada para la Flora ${model}`,
    pdf: null, video: videoTx, videoHeading: "Video de la serie Flora TX: muestra la TX2000EP.",
    pageReady: true, featured: false, applications: aplicacionesTextiles,
    features: [
      { title: "Ancho", text: `Hasta ${width} m de impresión según un catálogo del modelo de otro mercado; confirmar ancho de material y configuración local.` },
      { title: "Cabezales", text: "Un catálogo del modelo indica configuraciones de 4 a 8 cabezales Epson S3200; confirmar la oferta local." },
      { title: "Velocidad", text: `Un catálogo de otro mercado indica, con ocho cabezales, ${speedReference}. Otras referencias indican 310/620 m²/h sin condiciones comparables; confirmar la productividad de la configuración local.` },
      { title: "Aplicación", text: "Impresión de papel de transferencia para sublimación." },
    ],
    consultationNotes: [...consultaTextil, "Confirmar ancho de material, productividad por modo y ficha técnica de la configuración ofrecida en Argentina."], relatedRubroLinks: ["textil"], order: 71,
  })),
];

export const nuevosPackaging = [
  { model: "Rhino 2500", id: "flora-rhino-2500", width: "2500 mm", speed: "120 m/min a 600 × 400 dpi", ink: "pigmentada base agua" },
  { model: "Rhino 1600-A", id: "flora-rhino-1600-a", width: "1600 mm", speed: "120 m/min a 600 × 400 dpi", ink: "pigmentada base agua" },
  { model: "Rhino 1600-U", id: "flora-rhino-1600-u", width: "1600 mm", speed: "60 m/min a 600 × 600 dpi", ink: "UV" },
].map(({ model, id, width, speed, ink }) => ({
  id, name: `Flora ${model}`, brand: "Flora", family: "impresion-packaging", subgroup: "inkjet-hoja-bobina",
  shortDescription: `Impresora single pass para materiales planos, con tinta ${ink}.${id === "flora-rhino-2500" ? "" : " Imagen referencial de la Rhino 1600."}`,
  longDescription: `La Flora ${model} pertenece a la serie Rhino de impresión inkjet single pass sobre materiales planos. El catálogo indica tinta ${ink}, alimentación de material de hasta ${width} y velocidad de hasta ${speed}. ${id === "flora-rhino-2500" ? "La imagen corresponde a la Rhino 2500 publicada por ISD." : "La fotografía muestra una Rhino 1600 como referencia de la serie; el tamaño y la configuración pueden variar."}`,
  metaDescription: `Flora ${model}: impresora single pass para materiales planos, con tinta ${ink} y alimentación de hasta ${width}.`,
  image: id === "flora-rhino-2500" ? "/images/equipos/packaging/daniel-moras-flora-rhino-2500.webp" : "/images/equipos/packaging/daniel-moras-flora-rhino-serie.webp",
  imageAlt: id === "flora-rhino-2500" ? "Flora Rhino 2500" : "Flora Rhino 1600, imagen de referencia de la serie Rhino",
  pdf: `${pdfBase}/daniel-moras-flora-serie-rhino.pdf`, pdfLabel: "Catálogo de la serie", pdfActionLabel: "Ver catálogo de la serie", video: videoRhino,
  videoHeading: "Video de la serie Flora Rhino: muestra la Rhino 2500.",
  pageReady: true, featured: false,
  applications: [
    { title: "Packaging", text: "Impresión sobre cartón y corrugado compatibles con la tinta y la configuración." },
    { title: "Piezas de comunicación", text: "Producción de displays y otras aplicaciones sobre materiales planos compatibles." },
  ],
  features: [
    { title: "Tecnología", text: "Impresión single pass con cabezales piezoeléctricos industriales." },
    { title: "Ancho de alimentación", text: `Hasta ${width}; el ancho de impresión depende de la configuración.` },
    { title: "Velocidad", text: `Hasta ${speed}, según el catálogo de la serie.` },
    { title: "Tinta", text: `Configuración ${ink}; confirmar compatibilidad con cada material.` },
  ],
  consultationNotes: ["Material, espesor y tamaño de hoja.", "Volumen y calidad de impresión requeridos.", "Ancho de impresión, tinta y requisitos de instalación."],
  relatedRubroLinks: ["packaging"], order: 70,
}));

const aplicacionesEditoriales = [
  { title: "Libros y manuales", text: "Producción editorial desde bobina para libros, manuales y publicaciones compatibles." },
  { title: "Tiradas variables", text: "Flujos de impresión digital para trabajos con cambios de título o cantidad." },
];
const consultaEditorial = ["Ancho, tipo y gramaje del papel.", "Velocidad, calidad y volumen de producción requeridos.", "Configuración de corte y apilado, instalación eléctrica y espacio disponible."];

export const nuevosEditoriales = [
  ...[
    { model: "Swift 440i", id: "flora-swift440i", width: "43,6 cm", speed: 100, image: "440-referencia" },
    { model: "Swift 440s", id: "flora-swift440s", width: "46 cm", speed: 120, image: "440-referencia" },
    { model: "Swift 440 Ultra", id: "flora-swift440-ultra", width: "46 cm", speed: 140, image: "440-ultra-referencia" },
    { model: "Swift 660 Ultra", id: "flora-swift660-ultra", width: "66 cm", speed: 140, image: "660-ultra-referencia" },
  ].map(({ model, id, width, speed, image }) => ({
    id, name: `Flora ${model}`, brand: "Flora", family: "impresion-editorial", subgroup: "inkjet-editorial",
    shortDescription: model.includes("Ultra") ? "Rotativa inkjet monocromática de doble faz. Imagen referencial de la serie Swift." : `Rotativa inkjet monocromática de doble faz, hasta ${speed} m/min. Imagen referencial de la serie Swift.`,
    longDescription: model.includes("Ultra") ? `La Flora ${model} es una rotativa inkjet monocromática para producción editorial desde bobina. El catálogo indica impresión negra en ambas caras y ancho de impresión de hasta ${width}. La tabla técnica indica 140 m/min para este modelo; el texto general menciona hasta 160 m/min sin identificar la variante. Confirmar la velocidad de la configuración ofrecida. La imagen es una referencia de la serie Swift y puede diferir de la configuración ofrecida.` : `La Flora ${model} es una rotativa inkjet monocromática para producción editorial desde bobina. El catálogo indica impresión negra en ambas caras, ancho de impresión de hasta ${width} y velocidad máxima de ${speed} m/min. La imagen es una referencia de la serie Swift y puede diferir de la configuración ofrecida.`,
    metaDescription: model.includes("Ultra") ? `Flora ${model}: rotativa editorial monocromática de doble faz y ${width} de ancho de impresión.` : `Flora ${model}: rotativa editorial monocromática de doble faz, hasta ${speed} m/min y ${width} de ancho de impresión.`,
    image: `/images/equipos/editorial/daniel-moras-flora-swift-${image}.webp`,
    imageAlt: "Imagen de referencia de la serie Flora Swift; la configuración puede variar",
    pdf: `${pdfBase}/daniel-moras-flora-editorial-catalogo.pdf`, pdfLabel: "Catálogo editorial", pdfActionLabel: "Ver catálogo editorial", video: videoSwift,
    videoHeading: "Video de la serie Flora Swift: muestra la Swift 440.",
    pageReady: true, featured: false, applications: aplicacionesEditoriales,
    features: [
      { title: "Impresión", text: "Inkjet monocromática negra en ambas caras, desde bobina." },
      { title: "Ancho de impresión", text: `Hasta ${width} según el modelo.` },
      { title: "Velocidad", text: model.includes("Ultra") ? "La tabla indica 140 m/min para este modelo; el texto general menciona hasta 160 m/min sin identificar variante. Confirmar la configuración." : `Hasta ${speed} m/min según el catálogo de la serie.` },
      { title: "Salida", text: "El catálogo describe corte en línea y apilado; confirmar configuración y opciones." },
    ],
    consultationNotes: model.includes("Ultra")
      ? [...consultaEditorial, "Confirmar velocidad: la tabla indica 140 m/min para Ultra y el texto general del catálogo menciona hasta 160 m/min."]
      : consultaEditorial,
    relatedRubroLinks: ["editorial"], order: 70,
  })),
  {
    id: "flora-phenix440-ultra", name: "Flora Phenix 440 Ultra", brand: "Flora", family: "impresion-editorial", subgroup: "inkjet-editorial",
    shortDescription: "Rotativa inkjet editorial de cuatro colores y doble faz, hasta 140 m/min.",
    longDescription: "La Flora Phenix 440 Ultra integra la serie editorial Phenix, con impresión a cuatro colores en ambas caras. ISD indica hasta 42,8 cm de ancho de impresión y hasta 140 m/min. La imagen y el catálogo editorial publicados por ISD corresponden a la Phenix 440 Ultra. Confirmar la configuración de corte, apilado e instalación antes de definir el proyecto.",
    metaDescription: "Flora Phenix 440 Ultra: rotativa editorial de cuatro colores en ambas caras, hasta 140 m/min y 42,8 cm de impresión.",
    image: "/images/equipos/editorial/daniel-moras-flora-phenix-440-ultra.webp",
    imageAlt: "Flora Phenix 440 Ultra",
    pdf: `${pdfBase}/daniel-moras-flora-editorial-catalogo.pdf`, pdfLabel: "Catálogo editorial", pdfActionLabel: "Ver catálogo editorial", video: "https://www.youtube.com/embed/OW1gARC8MLM",
    videoHeading: "Video de la serie Flora Phenix: muestra la Phenix 440.",
    pageReady: true, featured: false, applications: aplicacionesEditoriales,
    features: [
      { title: "Impresión", text: "Inkjet de cuatro colores en ambas caras, desde bobina." },
      { title: "Ancho de impresión", text: "Hasta 42,8 cm según la ficha de la serie publicada por ISD." },
      { title: "Velocidad", text: "Hasta 140 m/min según la ficha de la serie publicada por ISD." },
      { title: "Configuración", text: "Consultar el catálogo editorial y confirmar corte, apilado y requisitos de instalación." },
    ],
    consultationNotes: consultaEditorial, relatedRubroLinks: ["editorial"], order: 71,
  },
];

export const nuevasEtiquetas = [{
  id: "flora-j350-ultra", name: "Flora J-350 Ultra", brand: "Flora", family: "impresion-etiquetas", subgroup: "inkjet-etiquetas",
  shortDescription: "Prensa inkjet UV para etiquetas en bobina, con hasta 120 m/min. Imagen referencial de J-350GT.",
  longDescription: "La Flora J-350 Ultra es una prensa digital inkjet UV para etiquetas en bobina. El catálogo de la serie indica velocidad de 50 a 120 m/min, resolución de hasta 1200 × 1200 dpi y ancho de impresión de hasta 324 mm, con 360 mm opcionales. La fotografía muestra la J-350GT como referencia de la serie; la configuración de la Ultra puede diferir.",
  metaDescription: "Flora J-350 Ultra: prensa inkjet UV para etiquetas en bobina, hasta 120 m/min y 324 mm de impresión, con opción de 360 mm.",
  image: "/images/equipos/etiquetas/flora-j350gt-flexo-inkjet-etiquetas.webp",
  imageAlt: "Flora J-350GT, imagen de referencia de la serie J",
  pdf: `${pdfBase}/daniel-moras-flora-serie-j.pdf`, pdfLabel: "Catálogo de la serie", pdfActionLabel: "Ver catálogo de la serie", video: "https://www.youtube.com/embed/XMxfzk-77Zk",
  videoHeading: "Video de la serie Flora J: muestra la J-350GT.",
  pageReady: true, featured: false,
  applications: [
    { title: "Etiquetas en bobina", text: "Producción sobre papeles y films compatibles con tinta UV." },
    { title: "Datos variables", text: "Aplicaciones con textos, códigos e imágenes variables según el flujo de trabajo." },
  ],
  features: [
    { title: "Velocidad", text: "De 50 a 120 m/min según el catálogo; la velocidad de diseño indicada es de 150 m/min." },
    { title: "Ancho de impresión", text: "Hasta 324 mm, con 360 mm opcionales según el catálogo." },
    { title: "Resolución", text: "Hasta 1200 × 1200 dpi, según la configuración." },
    { title: "Tinta", text: "Tinta UV con CMYK y blanco; el catálogo menciona configuraciones de 5 u 8 colores." },
  ],
  consultationNotes: ["Material, ancho de bobina y volumen de etiquetas.", "Configuración de colores, blanco y terminaciones.", "Requisitos de instalación y ficha de la configuración ofrecida."],
  relatedRubroLinks: ["etiquetas"], order: 70,
}];

export const nuevaComunicacionVisual = [{
  id: "allwin-hb5300-uv", name: "Allwin HB5300 UV", brand: "Allwin", family: "impresion-uv", subgroup: "uv-hibrida",
  shortDescription: "Impresora UV híbrida para materiales rígidos y en rollo, con configuraciones industriales de cabezales.",
  longDescription: "La Allwin HB5300 UV es una impresora híbrida para materiales rígidos y en rollo, con cabezales Konica Minolta KM1024A. ISD informa hasta 220 m²/h en configuración CMYK ×3 con seis filas. La página comercial indica 5,30 m de ancho de impresión y el catálogo PDF 5,20 m; confirmar la medida de la configuración ofrecida antes de planificar la producción.",
  metaDescription: "Allwin HB5300 UV: impresora híbrida para materiales rígidos y en rollo, con cabezales Konica Minolta y hasta 220 m²/h.",
  image: "/images/equipos/comunicacion-visual/daniel-moras-allwin-hb5300-uv.webp",
  imageAlt: "Allwin HB5300 UV en una exposición",
  pdf: `${pdfBase}/daniel-moras-allwin-serie-hb-uv.pdf`, pdfLabel: "Catálogo de la serie", pdfActionLabel: "Ver catálogo de la serie", video: null,
  pageReady: true, featured: false,
  applications: [
    { title: "Rígidos", text: "Aplicaciones sobre materiales compatibles como PVC y acrílico." },
    { title: "Materiales en rollo", text: "Producción sobre lona, vinilo y otros materiales flexibles compatibles." },
  ],
  features: [
    { title: "Tecnología", text: "Impresión UV híbrida con cabezales Konica Minolta KM1024A." },
    { title: "Velocidad", text: "Hasta 220 m²/h en CMYK ×3 con seis filas de cabezales, según ISD." },
    { title: "Ancho", text: "La página indica 5,30 m y el PDF 5,20 m de impresión; confirmar antes de la compra." },
    { title: "Configuración", text: "La cantidad de cabezales y las opciones de tinta dependen de la versión ofrecida." },
  ],
  consultationNotes: ["Ancho útil de impresión y materiales previstos.", "Configuración de cabezales, tinta blanca y barniz.", "Espacio e instalación eléctrica requeridos."],
  relatedRubroLinks: ["comunicacionVisual"], order: 70,
}];
