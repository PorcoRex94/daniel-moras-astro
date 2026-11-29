// Fichas de familia para conservar rutas históricas sin dirigirlas a un modelo distinto.
export const allwinSerieEp1600 = {
  id: "allwin-serie-ep1600",
  name: "Allwin Serie EP1600",
  brand: "Allwin",
  shortDescription: "Serie de impresoras rollo a rollo de 1,60 m para aplicaciones ecosolventes o sublimación, según configuración.",
  longDescription: "La serie Allwin EP1600 reúne impresoras rollo a rollo de 1,60 m para comunicación visual y producción textil por sublimación. ISD presenta las variantes EP1601, EP1602, EP1603, EP1604, EP1606 y EP1608, con diferentes cantidades de cabezales Epson i3200. El tipo de tinta, la velocidad y la configuración deben confirmarse para cada modelo y aplicación. La imagen muestra una EP1604 como referencia de la serie.",
  metaDescription: "Allwin Serie EP1600: impresoras de 1,60 m para comunicación visual y sublimación, con distintas configuraciones de cabezales.",
  image: "/images/equipos/comunicacion-visual/allwin-ep1604-impresora-gran-formato.webp",
  pdf: null,
  video: null,
  pageReady: true,
  featured: false,
  applications: [
    { title: "Comunicación visual", text: "Aplicaciones sobre materiales flexibles compatibles, con la configuración ecosolvente correspondiente." },
    { title: "Sublimación textil", text: "Impresión sobre papel de transferencia con la configuración de tinta adecuada." },
    { title: "Distintas escalas de producción", text: "La serie ofrece variantes con diferentes cantidades de cabezales." },
  ],
  features: [
    { title: "Ancho de trabajo", text: "La serie está orientada a materiales en rollo de 1,60 m." },
    { title: "Variantes", text: "ISD presenta las EP1601, EP1602, EP1603, EP1604, EP1606 y EP1608." },
    { title: "Cabezales", text: "Las configuraciones utilizan cabezales Epson i3200; la cantidad depende del modelo." },
    { title: "Configuración de tinta", text: "La aplicación ecosolvente o de sublimación depende de la configuración elegida." },
  ],
  consultationNotes: [
    "Aplicación: comunicación visual o sublimación textil.",
    "Tipo de tinta, material y ancho de rollo a utilizar.",
    "Volumen de producción y configuración de cabezales requerida.",
  ],
  relatedEquipmentIds: ["allwin-ep1601", "allwin-ep1602-ep1604", "allwin-ep1603-ep1606"],
  relatedRubroLinks: ["textil", "comunicacionVisual"],
  order: 99,
};

export const sagaSerieAsc = {
  id: "saga-serie-asc",
  name: "Saga Serie ASC",
  brand: "Saga",
  shortDescription: "Serie de plotters de corte por hoja con alimentación automática para etiquetas, papelería y packaging.",
  longDescription: "La serie Saga ASC reúne plotters de corte por hoja con alimentación automática para etiquetas, papelería y aplicaciones de packaging. ISD presenta los modelos ASC1907A, ASC2301 y ASC2312, con diferentes formatos de trabajo. La imagen muestra el ASC2301 como referencia de la serie; las características y el formato deben confirmarse para cada modelo.",
  metaDescription: "Saga Serie ASC: plotters de corte por hoja con alimentación automática para etiquetas y packaging en distintos formatos.",
  image: "/images/equipos/comunicacion-visual/saga-sg-asc2301-plotter-corte.webp",
  pdf: "/pdfs/equipos/Saga-Serie-SG-ASC.pdf",
  video: null,
  pageReady: true,
  featured: false,
  applications: [
    { title: "Etiquetas y autoadhesivos", text: "Corte de hojas impresas para etiquetas y piezas autoadhesivas compatibles." },
    { title: "Papelería y packaging", text: "Producción de piezas gráficas, muestras y trabajos en hoja según el material y el modelo." },
    { title: "Series variables", text: "La alimentación automática acompaña trabajos con distintos diseños y formatos." },
  ],
  features: [
    { title: "Modelos de la serie", text: "ISD presenta ASC1907A, ASC2301 y ASC2312 en diferentes formatos." },
    { title: "Alimentación automática", text: "El sistema de alimentación y la capacidad se deben confirmar para cada variante." },
    { title: "Corte por hoja", text: "Serie orientada a corte y terminación de materiales compatibles en hoja." },
  ],
  consultationNotes: [
    "Formato máximo y tipo de material a cortar.",
    "Volumen diario y necesidad de alimentación automática.",
    "Modelo, herramientas y terminación requeridos.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "packaging"],
  order: 99,
};
