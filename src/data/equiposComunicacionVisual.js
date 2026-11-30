import { dijiDjE1601 } from "./equiposDijiConfirmados.js";
import { allwinSerieEp1600, sagaSerieAsc } from "./familiasRecuperadas.js";
import { nuevaComunicacionVisual } from "./modelosOficiales2026.js";

const imageBase = "/images/equipos/comunicacion-visual";
const pdfBase = "/pdfs/equipos";

export const sagaFc6290 = {
  id: "saga-fc6290",
  name: "Saga FC6290",
  brand: "Saga",
  family: "plotters-trimmers",
  subgroup: "plotters-corte",
  shortDescription: "Mesa de corte con alimentación en rollo y cámara CCD para transferencias, vinilos y materiales gráficos.",
  longDescription: "La Saga FC6290 es una mesa de corte con alimentación desde rollo para trabajos gráficos y transferencias textiles. Su cámara CCD permite reconocer marcas y códigos QR para el corte de contornos. Puede evaluarse para procesos de personalización, gráfica y terminación que utilicen materiales compatibles.",
  metaDescription: "Saga FC6290: mesa de corte con alimentación en rollo, cámara CCD y área de corte de 640 × 880 mm.",
  image: `${imageBase}/daniel-moras-saga-fc6290.webp`,
  video: null,
  pdf: `${pdfBase}/daniel-moras-saga-fc6290.pdf`,
  pageReady: true,
  featured: false,
  applications: [
    { title: "Transferencias textiles", text: "Corte de contornos de transferencias DTF y materiales compatibles para personalización." },
    { title: "Gráfica y señalización", text: "Procesamiento de vinilos, papel y films compatibles con el sistema de corte." },
  ],
  features: [
    { title: "Área de corte", text: "Área declarada de 640 × 880 mm, con alimentación de rollos de hasta 600 mm de ancho." },
    { title: "Registro óptico", text: "Cámara CCD para reconocer marcas y códigos QR." },
    { title: "Velocidad y presión", text: "Velocidad máxima declarada de 700 mm/s y presión máxima de 750 gf." },
    { title: "Conexiones", text: "Conectividad USB, LAN y Wi-Fi." },
  ],
  consultationNotes: ["Materiales y formatos a cortar.", "Producción estimada y flujo de trabajo requerido."],
  relatedRubroLinks: ["comunicacionVisual", "textil"],
  order: 50,
};

export const equiposComunicacionVisual = [
  { ...dijiDjE1601, family: "impresion-flexible", subgroup: "ecosolvente-solvente" },
  ...nuevaComunicacionVisual,
  { ...allwinSerieEp1600, family: "impresion-flexible", subgroup: "ecosolvente-solvente" },
  { ...sagaSerieAsc, family: "plotters-trimmers", subgroup: "plotters-corte" },
  sagaFc6290,
  ...[
    { id: "allwin-aw-3200d-uv", name: "Allwin AW-3200D UV", width: "3,20 m", heads: "Konica Minolta KM1024A, en tres filas", speed: "120 m²/h" },
    { id: "allwin-aw-5300-uv", name: "Allwin AW-5300 UV", width: "5,30 m", heads: "Konica Minolta KM1024i o KM1024A, en cuatro filas", speed: "176 m²/h" },
  ].map((model) => ({
    id: model.id, name: model.name, brand: "Allwin", family: "impresion-uv", subgroup: "uv-rollo-a-rollo",
    shortDescription: `Impresora UV LED rollo a rollo de ${model.width} para gráfica doble faz.`,
    longDescription: `La ${model.name} es una impresora UV LED de la serie AW, orientada a la producción de gráfica en rollo con impresión doble faz. Su ancho de ${model.width} permite evaluarla para trabajos de exhibición y señalización sobre materiales flexibles compatibles.`,
    metaDescription: `${model.name}: impresión UV LED doble faz en rollo de ${model.width}.`,
    image: `${imageBase}/daniel-moras-${model.id}.webp`, video: "https://www.youtube.com/embed/K9vtNXJZ-ao", pdf: `${pdfBase}/daniel-moras-${model.id}.pdf`, pageReady: true, featured: false,
    applications: [
      { title: "Gráfica doble faz", text: "Producción de piezas impresas por ambas caras sobre materiales flexibles compatibles." },
      { title: "Señalización y exhibición", text: "Trabajos en lona, vinilo y películas compatibles con impresión UV." },
    ],
    features: [
      { title: "Ancho de impresión", text: `Hasta ${model.width}.` },
      { title: "Cabezales", text: model.heads + "." },
      { title: "Productividad", text: `Hasta ${model.speed} según el modo de impresión y la configuración.` },
      { title: "Tecnología", text: "Impresión UV LED con capacidad doble faz." },
    ],
    consultationNotes: ["Materiales y ancho de los rollos.", "Configuración y productividad requeridas para impresión doble faz."],
    relatedRubroLinks: ["comunicacionVisual"], order: 50,
  })),
  {
    id: "allwin-hb6600-uv", name: "Allwin HB6600 UV", brand: "Allwin",
    family: "impresion-uv", subgroup: "uv-hibrida",
    shortDescription: "Impresora UV híbrida de 6,60 m para materiales rígidos y flexibles.",
    longDescription: "La Allwin HB6600 UV combina impresión sobre materiales rígidos y flexibles con curado UV LED. Su ancho declarado de 6,60 m y la posibilidad de alimentar dos rollos permiten evaluarla para producción gráfica de gran formato. La configuración de cabezales y colores se define según las necesidades del trabajo.",
    metaDescription: "Allwin HB6600 UV: impresora híbrida UV LED de 6,60 m para producción gráfica de gran formato.",
    image: `${imageBase}/daniel-moras-allwin-hb6600.webp`, video: null, pdf: `${pdfBase}/daniel-moras-allwin-hb6600-uv.pdf`, pageReady: true, featured: false,
    applications: [
      { title: "Gráfica de gran formato", text: "Producción sobre soportes rígidos y materiales flexibles compatibles." },
      { title: "Producción en rollo", text: "Permite trabajar con dos rollos de 1,52 m simultáneamente según la configuración." },
    ],
    features: [
      { title: "Ancho de impresión", text: "Ancho máximo declarado de 6,60 m." },
      { title: "Cabezales y tintas", text: "Cabezales Konica Minolta KM1024A y configuración CMYK; blanco, barniz y colores claros disponibles según configuración." },
      { title: "Productividad", text: "Hasta 235 m²/h en la configuración y modo de impresión indicados por el fabricante." },
      { title: "Espesor", text: "Admite materiales de hasta 25 mm de espesor." },
    ],
    consultationNotes: ["Materiales, espesores y anchos de trabajo.", "Configuración de cabezales, colores y requisitos de instalación."],
    relatedRubroLinks: ["comunicacionVisual"], order: 50,
  },
  {
    id: "allwin-e5300-uv", name: "Allwin E5300 UV", brand: "Allwin",
    family: "impresion-uv", subgroup: "uv-rollo-a-rollo",
    shortDescription: "Impresora UV LED rollo a rollo de 5,30 m para gráfica flexible de gran formato.",
    longDescription: "La Allwin E5300 UV es una impresora rollo a rollo destinada a materiales flexibles de gran formato. Emplea curado UV LED y puede configurarse con cabezales Konica Minolta para producción de gráfica comercial sobre sustratos compatibles.",
    metaDescription: "Allwin E5300 UV: impresión rollo a rollo de 5,30 m con curado UV LED.",
    image: `${imageBase}/daniel-moras-allwin-e5300.webp`, video: null, pdf: null, pageReady: true, featured: false,
    applications: [
      { title: "Gráfica en rollo", text: "Impresión de lonas, vinilos y películas flexibles compatibles." },
      { title: "Comunicación de gran formato", text: "Producción de piezas gráficas para señalización y exhibición." },
    ],
    features: [
      { title: "Ancho de impresión", text: "Hasta 5,30 m de ancho de impresión." },
      { title: "Cabezales", text: "Configuraciones declaradas con 8 o 16 cabezales Konica Minolta KM1024A." },
      { title: "Velocidad", text: "Hasta 212 m²/h en el modo y la configuración indicados por ISD." },
      { title: "Tintas", text: "Curado UV LED y configuración CMYK con blanco." },
    ],
    consultationNotes: ["Materiales y ancho de los rollos.", "Configuración de cabezales, productividad y requisitos de instalación."],
    relatedRubroLinks: ["comunicacionVisual"], order: 50,
  },
  {
    id: "flora-xtra3300h-plus", name: "Flora XTRA3300H Plus", brand: "Flora",
    family: "impresion-uv", subgroup: "uv-hibrida",
    shortDescription: "Impresora híbrida UV LED de 3,30 m para soportes rígidos y flexibles.",
    longDescription: "La Flora XTRA3300H Plus es una impresora híbrida UV LED para producción gráfica sobre materiales rígidos y flexibles. Su ancho de 3,30 m y sus alternativas de cabezales y tintas permiten evaluar distintas configuraciones para señalización, exhibición y trabajos industriales.",
    metaDescription: "Flora XTRA3300H Plus: impresora híbrida UV LED de 3,30 m para soportes rígidos y flexibles.",
    image: `${imageBase}/daniel-moras-flora-xtra3300h-plus.webp`, video: "https://www.youtube.com/embed/tZd1ge0v6m0", pdf: `${pdfBase}/daniel-moras-flora-xtra3300h-plus.pdf`, pageReady: true, featured: false,
    applications: [
      { title: "Gráfica sobre rígidos", text: "Producción de piezas de exhibición y señalización sobre placas compatibles." },
      { title: "Materiales flexibles", text: "Impresión de gráfica en rollo sobre sustratos compatibles." },
    ],
    features: [
      { title: "Ancho y espesor", text: "Ancho de impresión de hasta 3,30 m y materiales de hasta 50 mm de espesor." },
      { title: "Cabezales", text: "Alternativas de cabezales Konica Minolta KM1024A o Epson T3200 según configuración." },
      { title: "Tintas UV LED", text: "Configuraciones de 4 a 10 colores, con blanco y barniz opcionales." },
      { title: "Automatización", text: "Carga y descarga automática disponibles como opción." },
    ],
    consultationNotes: ["Tipo y espesor de materiales.", "Configuración de cabezales, tintas y automatización requerida."],
    relatedRubroLinks: ["comunicacionVisual"], order: 50,
  },
  /* =======================================================
     IMPRESIÓN FLEXIBLE — ECOSOLVENTE / ROLLO A ROLLO
     ======================================================= */
    {
  id: "allwin-ep1601",
  name: "Allwin EP1601",
  brand: "Allwin",
  family: "impresion-flexible",
  subgroup: "ecosolvente-solvente",
  shortDescription: "Impresora R2R de 1,60 m para producción con tintas ecosolventes, a base de agua o de sublimación, orientada a gráficos y textiles flexibles en rollo.",
  longDescription: "La Allwin EP1601 es una impresora rollo a rollo compacta equipada con un cabezal Epson i3200 y configuraciones para tinta ecosolvente, a base de agua o de sublimación. Admite un ancho de impresión de hasta 1,60 m y puede alcanzar velocidades de hasta 25 m²/h, según el modo seleccionado. Está orientada a talleres de comunicación visual, emprendimientos gráficos y productores textiles que necesitan trabajar con vinilos, lonas, papeles, telas no tejidas y otros materiales flexibles en rollo. Su sistema de calefacción en tres etapas, el secado infrarrojo con inyección de aire, el enrollador automático y las funciones de control del material permiten evaluarla para producciones continuas en espacios reducidos.",
  metaDescription: "Impresora Allwin EP1601 de 1,60 m para ecosolvente, base de agua o sublimación, con cabezal Epson i3200 y hasta 25 m²/h.",
  image: `${imageBase}/allwin-ep1601-ecosolvente-sublimacion.webp`,
  video: "https://www.youtube.com/embed/-8FPtWqjsuI",
  pdf: `${pdfBase}/Allwin-EP1601.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Gráfica sobre vinilo",
  text: "Puede utilizarse para producir piezas de comunicación visual sobre vinilos flexibles en rollo, según el tipo de tinta y material seleccionado.",
  },
  {
  title: "Impresión de lonas",
  text: "Resulta apta para trabajos sobre lonas de hasta 1,62 m de ancho de sustrato, con un ancho efectivo de impresión de hasta 1,60 m.",
  },
  {
  title: "Sublimación textil",
  text: "Puede configurarse con tinta de sublimación para imprimir papeles de transferencia y materiales compatibles con procesos textiles.",
  },
  {
  title: "Papeles y materiales flexibles",
  text: "Admite papeles, telas no tejidas y otros sustratos flexibles en rollo de hasta 3 mm de espesor.",
  },
  {
  title: "Producción de gráficos en rollo",
  text: "El enrollador automático facilita trabajos continuos y estables para aplicaciones gráficas de mediano formato.",
  },
  {
  title: "Emprendimientos de comunicación visual",
  text: "Su formato compacto puede evaluarse en talleres con espacio limitado que busquen incorporar producción propia de gráficos y textiles.",
  },
  ],
  features: [
  {
  title: "Cabezal Epson i3200",
  text: "Utiliza un cabezal Epson i3200-A1 para tintas a base de agua o Epson i3200-E1 para aplicaciones ecosolventes, según configuración.",
  },
  {
  title: "Ancho de impresión de 1,60 m",
  text: "Trabaja con sustratos de hasta 1,62 m de ancho y ofrece un ancho máximo de impresión de 1,60 m.",
  },
  {
  title: "Velocidad configurable",
  text: "Alcanza hasta 25 m²/h en 3 pasadas, 20 m²/h en 4 pasadas y 14 m²/h en 6 pasadas.",
  },
  {
  title: "Resolución de hasta 2400 dpi",
  text: "Ofrece modos de impresión de 1200, 1800 y 2400 dpi, con un tamaño de gota de 3,2 pl.",
  },
  {
  title: "Secado y calefacción integrados",
  text: "Combina calefacción en tres etapas, secado por infrarrojos e inyección de aire para favorecer la estabilidad del proceso.",
  },
  {
  title: "Sistema anti-banding",
  text: "El sistema AABS ajusta automáticamente la impresión en la pasada siguiente para reducir líneas marcadas y mejorar la uniformidad.",
  },
  {
  title: "Control y alimentación del material",
  text: "Incluye panel táctil, pinch rollers con tres posiciones de ajuste, sistema anticolisión, ajuste de altura del carro y enrollador automático.",
  },
  ],
  consultationNotes: [
  "Tipo de tinta requerido: ecosolvente, a base de agua o sublimación.",
  "Materiales y ancho máximo de los sustratos a imprimir.",
  "Volumen mensual estimado y velocidad de producción necesaria.",
  "Resolución y cantidad de pasadas requeridas para cada aplicación.",
  "Software RIP disponible o preferido para el flujo de trabajo.",
  "Condiciones de instalación eléctrica, temperatura, humedad y espacio disponible.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "textil"],
  order: 1,
  },
  {
  id: "allwin-ep2000",
  name: "Allwin EP2000",
  brand: "Allwin",
  family: "impresion-flexible",
  subgroup: "ecosolvente-solvente",
  shortDescription: "Impresora R2R de 2 metros para producción con tintas ecosolventes, a base de agua o de sublimación, disponible con 4 u 8 cabezales Epson i3200.",
  longDescription: "La Allwin EP2000 es una impresora rollo a rollo de producción para comunicación visual y aplicaciones textiles por sublimación. Está disponible en las configuraciones EP2004, con 4 cabezales, y EP2008, con 8 cabezales Epson i3200, y admite tintas ecosolventes, a base de agua o de sublimación. Su ancho máximo de impresión de 2 metros, el sistema continuo de suministro de tinta y la capacidad para trabajar con rollos de hasta 150 kg permiten evaluarla en entornos con demanda sostenida. Puede utilizarse sobre vinilos, lonas, papeles, telas no tejidas y otros materiales flexibles en rollo, incluyendo papel de transferencia para procesos de sublimación textil. Su sistema de secado integrado, las funciones de recuperación de boquillas y el control anti-banding están orientados a mantener una producción estable en talleres gráficos y plantas textiles.",
  metaDescription: "Impresora Allwin EP2000 de 2 m con 4 u 8 cabezales Epson i3200 para ecosolvente, base de agua y sublimación.",
  image: `${imageBase}/allwin-ep2000.webp`,
  video: null,
  pdf: `${pdfBase}/Allwin-EP2000.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Gráfica sobre vinilo",
  text: "Permite producir piezas de comunicación visual sobre vinilos flexibles en rollo mediante configuración ecosolvente.",
  },
  {
  title: "Impresión de lonas",
  text: "Su ancho de impresión de hasta 2 metros permite abordar cartelería, señalización y gráficos de gran formato sobre lona.",
  },
  {
  title: "Sublimación textil",
  text: "Puede configurarse para imprimir papel de transferencia destinado a procesos de sublimación sobre textiles.",
  },
  {
  title: "Producción sobre papeles",
  text: "Admite papeles y otros materiales flexibles compatibles con tintas a base de agua o de sublimación.",
  },
  {
  title: "Telas no tejidas",
  text: "Puede utilizarse sobre telas no tejidas y otros sustratos flexibles en rollo de hasta 1 mm de espesor.",
  },
  {
  title: "Producción gráfica de alto volumen",
  text: "La configuración EP2008 con 8 cabezales está orientada a escenarios donde se requiere mayor capacidad productiva.",
  },
  ],
  features: [
  {
  title: "Configuraciones de 4 u 8 cabezales",
  text: "La EP2004 incorpora 4 cabezales y la EP2008 utiliza 8 cabezales Epson i3200-A1 o i3200-E1, según el tipo de tinta.",
  },
  {
  title: "Velocidad de hasta 280 m²/h",
  text: "La EP2008 alcanza hasta 280 m²/h en 3 pasadas y 140 m²/h en 4 pasadas. La EP2004 ofrece hasta 94 m²/h en 3 pasadas.",
  },
  {
  title: "Ancho de impresión de 2 metros",
  text: "Permite trabajar con materiales flexibles en rollo sobre un ancho máximo de impresión de 2 metros.",
  },
  {
  title: "Resolución de hasta 3200 dpi",
  text: "Trabaja con gotas de 3,2 pl y ofrece una resolución máxima informada de 3200 dpi.",
  },
  {
  title: "Suministro continuo de tinta",
  text: "Integra cartuchos secundarios de 400 cc y bidones de 5 litros para sostener producciones prolongadas.",
  },
  {
  title: "Control de impresión y boquillas",
  text: "Los sistemas ANCU y ANRS utilizan un sensor láser para detectar y recuperar boquillas faltantes, mientras que AABS ayuda a reducir el banding.",
  },
  {
  title: "Secado integrado",
  text: "Combina calefactor, secado por infrarrojos e inyección de aire para acelerar el secado del material impreso.",
  },
  ],
  consultationNotes: [
  "Configuración requerida: EP2004 con 4 cabezales o EP2008 con 8 cabezales.",
  "Tipo de tinta y aplicación principal: ecosolvente, base de agua o sublimación.",
  "Materiales, ancho y espesor de los sustratos a utilizar.",
  "Volumen mensual y velocidad de producción requerida.",
  "Peso máximo de los rollos previstos para el trabajo.",
  "Espacio, potencia eléctrica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "textil"],
  order: 2,
  },
  {
  id: "allwin-ep3200",
  name: "Allwin EP3200",
  brand: "Allwin",
  family: "impresion-flexible",
  subgroup: "ecosolvente-solvente",
  shortDescription: "Impresora R2R de 3,20 metros para producción ecosolvente, a base de agua o por sublimación, disponible con 2, 4 u 8 cabezales Epson i3200.",
  longDescription: "La Allwin EP3200 es una impresora rollo a rollo de gran formato orientada a comunicación visual y producción textil por sublimación. Está disponible en las configuraciones EP3202, EP3204 y EP3208, con 2, 4 u 8 cabezales Epson i3200, y admite tintas ecosolventes, a base de agua o de sublimación. Su capacidad de impresión de hasta 3,20 metros de ancho permite trabajar con vinilos, lonas, papeles, telas no tejidas y otros materiales flexibles en rollo. Además, incorpora un sistema de alimentación doble que permite imprimir simultáneamente dos rollos de hasta 1,27 metros cada uno, una función útil para aumentar la productividad en trabajos seriados. Por su rango de configuraciones, velocidad y ancho de trabajo, puede evaluarse en talleres gráficos, plantas de comunicación visual y empresas textiles con producciones medianas o altas.",
  metaDescription: "Impresora Allwin EP3200 de 3,20 m con hasta 8 cabezales Epson i3200 para ecosolvente, base de agua y sublimación.",
  image: `${imageBase}/allwin-ep3208.webp`,
  video: null,
  pdf: `${pdfBase}/Allwin-EP3200.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Gráfica de gran formato",
  text: "Permite producir piezas de comunicación visual sobre materiales flexibles con un ancho de impresión de hasta 3,20 metros.",
  },
  {
  title: "Impresión de lonas",
  text: "Puede utilizarse para cartelería, publicidad y señalización sobre lonas compatibles con tintas ecosolventes.",
  },
  {
  title: "Gráficos sobre vinilo",
  text: "Está orientada a la producción de adhesivos, gráfica vehicular, vidrieras y otras aplicaciones sobre vinilos en rollo.",
  },
  {
  title: "Sublimación textil",
  text: "Puede configurarse para imprimir papel de transferencia destinado a procesos de sublimación sobre textiles.",
  },
  {
  title: "Impresión doble de rollos",
  text: "El sistema de alimentación doble permite trabajar simultáneamente con dos rollos de hasta 1,27 metros cada uno.",
  },
  {
  title: "Telas no tejidas y papeles",
  text: "Admite papeles, telas no tejidas y otros materiales flexibles en rollo de hasta 2 mm de espesor.",
  },
  ],
  features: [
  {
  title: "Tres configuraciones de cabezales",
  text: "Está disponible como EP3202 con 2 cabezales, EP3204 con 4 cabezales y EP3208 con 8 cabezales Epson i3200.",
  },
  {
  title: "Velocidad de hasta 280 m²/h",
  text: "La EP3208 alcanza hasta 280 m²/h en 3 pasadas y 140 m²/h en 4 pasadas, según la configuración de trabajo.",
  },
  {
  title: "Impresión de hasta 3,20 metros",
  text: "Permite trabajar con rollos de hasta 3,20 metros de ancho, 2 mm de espesor y 120 kg de peso.",
  },
  {
  title: "Resolución de hasta 3200 dpi",
  text: "Utiliza cabezales Epson i3200 con tamaño de gota de 3,2 pl y resolución máxima informada de 3200 dpi.",
  },
  {
  title: "Calefacción inteligente en tres etapas",
  text: "Integra calentamiento antes, durante y después de la impresión para mejorar la estabilidad de la tinta sobre el material.",
  },
  {
  title: "Control de boquillas y anti-banding",
  text: "Los sistemas ANCU y ANRS detectan y recuperan boquillas faltantes, mientras que AABS ayuda a reducir el bandeo.",
  },
  {
  title: "Secado y operación integrados",
  text: "Combina calefactor, secado por infrarrojos, inyección de aire, panel táctil, limpieza automática y sistema anticolisión.",
  },
  ],
  consultationNotes: [
  "Configuración requerida: EP3202, EP3204 o EP3208.",
  "Aplicación principal: comunicación visual, sublimación textil o producción mixta.",
  "Tipo de tinta y materiales que se utilizarán.",
  "Necesidad de imprimir un rollo ancho o dos rollos en simultáneo.",
  "Volumen mensual y velocidad de producción esperada.",
  "Espacio, potencia eléctrica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "textil"],
  order: 3,
  },
  {
  id: "allwin-ep1603-ep1606",
  name: "Allwin EP1603 | EP1606",
  brand: "Allwin",
  family: "impresion-flexible",
  subgroup: "ecosolvente-solvente",
  shortDescription: "Impresoras R2R de 1,60 metros con 3 o 6 cabezales Epson i3200, configurables para ecosolvente, base de agua o sublimación y producción en hasta 6 colores.",
  longDescription: "Las Allwin EP1603 y EP1606 son impresoras rollo a rollo de 1,60 metros orientadas a comunicación visual y producción textil por sublimación. La EP1603 incorpora 3 cabezales Epson i3200 y alcanza hasta 35 m²/h, mientras que la EP1606 utiliza 6 cabezales y llega hasta 70 m²/h, según el modo de impresión. Pueden configurarse con tintas ecosolventes, a base de agua o de sublimación y trabajar en CMYK o con una configuración de 6 colores que incorpora cian claro y magenta claro. Admiten vinilos, lonas, papeles, telas no tejidas y otros materiales flexibles en rollo. Sus sistemas de recuperación de boquillas, control anti-banding, calefacción en tres etapas y recolección automática están pensados para talleres gráficos y productores textiles que requieren mayor estabilidad, variedad cromática y continuidad de trabajo.",
  metaDescription: "Allwin EP1603 y EP1606 de 1,60 m con 3 o 6 cabezales Epson i3200 para ecosolvente, base de agua y sublimación.",
  image: `${imageBase}/allwin-ep1606-impresora-r2r.webp`,
  video: "https://www.youtube.com/embed/ttFbYh2qAu0",
  pdf: `${pdfBase}/Allwin-EP1603-EP1606.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Gráficos sobre vinilo",
  text: "Permiten producir adhesivos, señalización, gráfica para vidrieras y otras piezas sobre vinilos flexibles en rollo.",
  },
  {
  title: "Impresión de lonas",
  text: "Pueden utilizarse para cartelería y comunicación visual sobre lonas compatibles con tintas ecosolventes.",
  },
  {
  title: "Sublimación textil",
  text: "Admiten configuración con tinta de sublimación para imprimir papeles de transferencia destinados a procesos textiles.",
  },
  {
  title: "Producción en seis colores",
  text: "La configuración CMYK, cian claro y magenta claro permite evaluar trabajos que requieran transiciones tonales más suaves y una gama cromática ampliada.",
  },
  {
  title: "Papeles y telas no tejidas",
  text: "Trabajan con papeles, telas no tejidas y otros materiales flexibles en rollo de hasta 3 mm de espesor.",
  },
  {
  title: "Producción gráfica continua",
  text: "El recolector automático ayuda a mantener una alimentación estable y facilita trabajos prolongados sobre materiales en rollo.",
  },
  ],
  features: [
  {
  title: "Configuraciones de 3 o 6 cabezales",
  text: "La EP1603 incorpora 3 cabezales y la EP1606 utiliza 6 cabezales Epson i3200-A1 o i3200-E1, según el tipo de tinta.",
  },
  {
  title: "Velocidad de hasta 70 m²/h",
  text: "La EP1603 alcanza 35 m²/h en 3 pasadas, mientras que la EP1606 llega a 70 m²/h en el mismo modo de impresión.",
  },
  {
  title: "Impresión CMYK o de 6 colores",
  text: "Puede trabajar con CMYK o incorporar cian claro y magenta claro para completar una configuración de seis colores.",
  },
  {
  title: "Resolución de hasta 2400 dpi",
  text: "Ofrece modos de 1200, 1800 y 2400 dpi con un tamaño de gota de 3,2 pl.",
  },
  {
  title: "Ancho de impresión de 1,60 metros",
  text: "Admite sustratos de hasta 1,62 metros y un ancho efectivo de impresión de hasta 1,60 metros.",
  },
  {
  title: "Control de boquillas y anti-banding",
  text: "Los sistemas ANCU y ANRS detectan y recuperan boquillas faltantes, mientras que AABS ayuda a reducir el bandeo entre pasadas.",
  },
  {
  title: "Calefacción y secado integrados",
  text: "Combina calefacción antes, durante y después de la impresión con secado por infrarrojos e inyección de aire.",
  },
  ],
  consultationNotes: [
  "Modelo requerido: EP1603 con 3 cabezales o EP1606 con 6 cabezales.",
  "Tipo de tinta y aplicación principal: ecosolvente, base de agua o sublimación.",
  "Necesidad de trabajar en CMYK o con configuración de seis colores.",
  "Materiales, ancho, espesor y peso de los rollos a utilizar.",
  "Volumen mensual y velocidad de producción esperada.",
  "Software RIP, espacio y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "textil"],
  order: 4,
  },
  {
  id: "allwin-ep1602-ep1604",
  name: "Allwin EP1602 | EP1604",
  brand: "Allwin",
  family: "impresion-flexible",
  subgroup: "ecosolvente-solvente",
  shortDescription: "Impresoras R2R de 1,60 metros con 2 o 4 cabezales Epson i3200, configurables para ecosolvente, base de agua o sublimación.",
  longDescription: "Las Allwin EP1602 y EP1604 son impresoras rollo a rollo de 1,60 metros orientadas a comunicación visual y producción textil por sublimación. La EP1602 incorpora 2 cabezales Epson i3200 y alcanza hasta 40 m²/h, mientras que la EP1604 utiliza 4 cabezales y llega hasta 82 m²/h, según el modo de impresión. Admiten tintas ecosolventes, a base de agua o de sublimación y permiten trabajar con configuraciones de 4 u 8 colores. Pueden imprimir sobre vinilos, lonas, papeles, telas no tejidas y otros materiales flexibles en rollo de hasta 3 mm de espesor. Sus sistemas de detección y recuperación de boquillas, control anti-banding, calefacción en tres etapas y recolección automática están pensados para talleres gráficos y productores textiles que buscan estabilidad, versatilidad y continuidad productiva.",
  metaDescription: "Allwin EP1602 y EP1604 de 1,60 m con 2 o 4 cabezales Epson i3200 para ecosolvente, base de agua y sublimación.",
  image: `${imageBase}/allwin-ep1604-impresora-gran-formato.webp`,
  video: "https://www.youtube.com/embed/ttFbYh2qAu0",
  pdf: `${pdfBase}/Allwin-EP1602-EP1604.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Gráficos sobre vinilo",
  text: "Permiten producir adhesivos, señalización, gráfica para vidrieras y otras piezas sobre vinilos flexibles en rollo.",
  },
  {
  title: "Impresión de lonas",
  text: "Pueden utilizarse para cartelería y comunicación visual sobre lonas compatibles con tintas ecosolventes.",
  },
  {
  title: "Sublimación textil",
  text: "Admiten configuración con tinta de sublimación para imprimir papeles de transferencia destinados a procesos textiles.",
  },
  {
  title: "Producción en 4 u 8 colores",
  text: "La configuración de color puede adaptarse a trabajos CMYK o ampliarse con colores claros, negro claro u otras combinaciones disponibles.",
  },
  {
  title: "Papeles y telas no tejidas",
  text: "Trabajan con papeles, telas no tejidas y otros materiales flexibles en rollo de hasta 3 mm de espesor.",
  },
  {
  title: "Producción gráfica continua",
  text: "El recolector automático facilita trabajos prolongados y ayuda a mantener una alimentación estable del material.",
  },
  ],
  features: [
  {
  title: "Configuraciones de 2 o 4 cabezales",
  text: "La EP1602 incorpora 2 cabezales y la EP1604 utiliza 4 cabezales Epson i3200-A1 o i3200-E1, según el tipo de tinta.",
  },
  {
  title: "Velocidad de hasta 82 m²/h",
  text: "La EP1602 alcanza hasta 40 m²/h en 3 pasadas, mientras que la EP1604 llega hasta 82 m²/h en el mismo modo.",
  },
  {
  title: "Configuración flexible de colores",
  text: "Puede trabajar con 4 u 8 colores, incluyendo CMYK, cian claro, magenta claro, negro claro y otras combinaciones configurables.",
  },
  {
  title: "Resolución de hasta 2400 dpi",
  text: "Ofrece modos de 1200, 1800 y 2400 dpi con un tamaño de gota de 3,2 pl.",
  },
  {
  title: "Ancho de impresión de 1,60 metros",
  text: "Admite sustratos de hasta 1,62 metros y un ancho efectivo de impresión de hasta 1,60 metros.",
  },
  {
  title: "Recuperación de boquillas y anti-banding",
  text: "Los sistemas ANCU y ANRS detectan y recuperan boquillas faltantes, mientras que AABS ayuda a reducir el bandeo.",
  },
  {
  title: "Calefacción y secado integrados",
  text: "Combina calefacción antes, durante y después de la impresión con secado por infrarrojos e inyección de aire.",
  },
  ],
  consultationNotes: [
  "Modelo requerido: EP1602 con 2 cabezales o EP1604 con 4 cabezales.",
  "Tipo de tinta y aplicación principal: ecosolvente, base de agua o sublimación.",
  "Configuración de colores necesaria para los trabajos previstos.",
  "Materiales, ancho, espesor y peso de los rollos a utilizar.",
  "Volumen mensual y velocidad de producción esperada.",
  "Software RIP, espacio y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "textil"],
  order: 5,
  },

  /* =======================================================
     IMPRESIÓN FLEXIBLE — SOLVENTE ALTA PRODUCCIÓN
     ======================================================= */

  {
  id: "allwin-c9888h",
  name: "Allwin C9888H",
  brand: "Allwin",
  family: "impresion-flexible",
  subgroup: "solvente-alta-produccion",
  shortDescription: "Impresora solvente rollo a rollo de 3,25 metros con hasta 4 cabezales Konica Minolta KM9888H, orientada a producción semi industrial.",
  longDescription: "La Allwin C9888H es una impresora solvente rollo a rollo de gran formato orientada a producción semi industrial para comunicación visual. Puede configurarse con hasta 4 cabezales Konica Minolta KM9888H y alcanzar velocidades de hasta 180 m²/h, con un ancho máximo de impresión de 3,25 metros según la ficha técnica disponible. La página comercial de ISD indica 3,20 m; confirmar la medida de la configuración ofrecida. Está diseñada para trabajar sobre lonas, vinilos, papeles y otros materiales flexibles en rollo, por lo que puede evaluarse en empresas gráficas que producen cartelería, publicidad exterior y piezas de gran formato en volúmenes medios o altos. Su sistema de alimentación optimizado, el secado infrarrojo con inyección de aire y el suministro de tinta por presión negativa están orientados a sostener una operación continua y estable en jornadas prolongadas.",
  metaDescription: "Impresora solvente Allwin C9888H de 3,25 m con hasta 4 cabezales KM9888H y velocidad de hasta 180 m²/h.",
  image: `${imageBase}/allwin-c9888h-plotter-solvente.webp`,
  video: "https://www.youtube.com/embed/wFlCmKBE0Y8",
  pdf: `${pdfBase}/Allwin-C9888H.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Cartelería de gran formato",
  text: "Permite producir piezas publicitarias y señalización sobre lonas y otros materiales flexibles de hasta 3,25 metros de ancho.",
  },
  {
  title: "Publicidad exterior",
  text: "Está orientada a trabajos solventes para aplicaciones expuestas en exteriores, según el material y la tinta utilizados.",
  },
  {
  title: "Gráficos sobre vinilo",
  text: "Puede utilizarse para producir gráfica adhesiva, decoración de superficies y otras aplicaciones sobre vinilos en rollo.",
  },
  {
  title: "Impresión sobre lonas oscuras",
  text: "El sensor fotoeléctrico reflectivo permite detectar automáticamente el borde de materiales oscuros, incluyendo lonas negras.",
  },
  {
  title: "Producción gráfica continua",
  text: "Su arquitectura de alimentación y secado puede evaluarse en entornos que requieren tiradas prolongadas y operación estable.",
  },
  {
  title: "Papeles y flexibles en rollo",
  text: "Admite papeles y otros sustratos flexibles compatibles con impresión solvente.",
  },
  ],
  features: [
  {
  title: "Hasta 4 cabezales KM9888H",
  text: "Puede configurarse con hasta 4 cabezales industriales Konica Minolta KM9888H para producción de gran formato.",
  },
  {
  title: "Velocidad de hasta 180 m²/h",
  text: "La configuración de cuatro cabezales permite alcanzar una velocidad informada de hasta 180 m²/h.",
  },
  {
  title: "Ancho de impresión de 3,25 metros",
  text: "La ficha técnica indica 3,25 m y la página de ISD 3,20 m; confirmar la configuración ofrecida.",
  },
  {
  title: "Gota variable de 5, 10 y 15 pl",
  text: "Los cabezales KM9888H trabajan con gota variable y ofrecen una resolución física de 600 dpi con 8 niveles de escala de grises.",
  },
  {
  title: "Secado infrarrojo inteligente",
  text: "Integra secado por infrarrojos con inyección de aire y control automático de encendido y apagado durante la impresión.",
  },
  {
  title: "Suministro por presión negativa",
  text: "El sistema mantiene una alimentación continua de tinta para reducir interrupciones asociadas a pérdida de presión o burbujas de aire.",
  },
  {
  title: "Alimentación y protección del cabezal",
  text: "Incluye sistema de alimentación optimizado, sensor reflectivo para materiales oscuros y sistema anticolisión de cabezal.",
  },
  ],
  consultationNotes: [
  "Volumen mensual y velocidad de producción requerida.",
  "Tipos de lona, vinilo, papel u otros materiales a utilizar.",
  "Ancho máximo y peso de los rollos previstos.",
  "Software RIP disponible dentro del flujo de trabajo.",
  "Requisitos eléctricos de 220 V, 60 A y consumo máximo del equipo.",
  "Espacio, ventilación y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 1,
  },
  {
  id: "allwin-c512i",
  name: "Allwin C512i",
  brand: "Allwin",
  family: "impresion-flexible",
  subgroup: "solvente-alta-produccion",
  shortDescription: "Impresora solvente rollo a rollo de 3,30 metros con 4 u 8 cabezales KM512i, orientada a producción semi industrial de gran formato.",
  longDescription: "La Allwin C512i es una impresora solvente rollo a rollo de 3,30 metros orientada a producción semi industrial para comunicación visual. Puede configurarse con 4 u 8 cabezales KM512i de 30 pl y alcanzar velocidades de hasta 280 m²/h, según la resolución y cantidad de pasadas seleccionadas. Está diseñada para imprimir sobre lona, vinilo, papel y otros materiales flexibles en rollo, por lo que puede evaluarse en talleres gráficos y plantas de producción que realizan cartelería, publicidad exterior y gigantografías. Su sistema de presión negativa, los rodillos de presión, el secado infrarrojo con inyección de aire y la protección anticolisión están orientados a mantener una alimentación estable del material y una operación continua en jornadas de trabajo exigentes.",
  metaDescription: "Impresora solvente Allwin C512i de 3,30 m con 4 u 8 cabezales KM512i y velocidad de hasta 280 m²/h.",
  image: `${imageBase}/allwin-c512i-plotter-solvente-2026.webp`,
  video: "https://www.youtube.com/embed/iZjvz8A0ePE",
  pdf: `${pdfBase}/Allwin-C512i.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Gigantografías",
  text: "Permite producir gráficos de gran formato sobre lona, vinilo y otros materiales flexibles con un ancho de impresión de hasta 3,30 metros.",
  },
  {
  title: "Cartelería publicitaria",
  text: "Puede utilizarse para piezas promocionales, señalización y carteles destinados a aplicaciones de comunicación visual.",
  },
  {
  title: "Publicidad exterior",
  text: "Está orientada a trabajos solventes sobre materiales compatibles para campañas y gráficos expuestos en exteriores.",
  },
  {
  title: "Impresión sobre vinilo",
  text: "Puede emplearse para gráfica adhesiva, decoración de superficies y otras aplicaciones sobre vinilos en rollo.",
  },
  {
  title: "Impresión sobre lona",
  text: "Admite lonas flexibles para cartelería, banners y piezas de gran formato, según el tipo de material utilizado.",
  },
  {
  title: "Producción continua",
  text: "Su configuración de hasta 8 cabezales y el sistema de alimentación estable permiten evaluarla para volúmenes de producción medios y altos.",
  },
  ],
  features: [
  {
  title: "Configuración de 4 u 8 cabezales",
  text: "Puede equiparse con 4 u 8 cabezales KM512i, según el nivel de productividad requerido.",
  },
  {
  title: "Velocidad de hasta 280 m²/h",
  text: "Alcanza hasta 280 m²/h en 2 pasadas a 360 x 360 dpi y ofrece otros modos de 240, 180 y 140 m²/h.",
  },
  {
  title: "Ancho de impresión de 3,30 metros",
  text: "Permite trabajar con materiales flexibles en rollo sobre un ancho máximo de impresión de 3,30 metros.",
  },
  {
  title: "Cabezales de 30 pl",
  text: "Los cabezales KM512i trabajan con un tamaño de gota de 30 pl y configuración de color CMYK.",
  },
  {
  title: "Secado infrarrojo con aire",
  text: "Integra un sistema de secado por infrarrojos con inyección de aire mediante ventiladores.",
  },
  {
  title: "Sistema de presión negativa",
  text: "Mantiene una alimentación continua y estable de tinta para reducir pérdidas e interrupciones durante la impresión.",
  },
  {
  title: "Alimentación y protección",
  text: "Incluye rodillos de presión para estabilizar el paso del sustrato y un sistema anticolisión para proteger los cabezales.",
  },
  ],
  consultationNotes: [
  "Cantidad de cabezales requerida: 4 u 8 unidades.",
  "Volumen mensual y velocidad de producción esperada.",
  "Tipos de lona, vinilo, papel u otros materiales a utilizar.",
  "Resolución y cantidad de pasadas necesarias para cada trabajo.",
  "Software RIP disponible dentro del flujo de producción.",
  "Requisitos eléctricos, ventilación, espacio y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 2,
  },
  {
  id: "allwin-c1024i-pro",
  name: "Allwin C1024i Pro",
  brand: "Allwin",
  family: "impresion-flexible",
  subgroup: "solvente-alta-produccion",
  shortDescription: "Impresora solvente rollo a rollo de 3,30 metros con 4 u 8 cabezales KM1024i de 13 pl, orientada a producción semi industrial de alta velocidad.",
  longDescription: "La Allwin C1024i Pro es una impresora solvente rollo a rollo de 3,30 metros diseñada para producción semi industrial en comunicación visual. Está disponible en configuraciones de 4 u 8 cabezales KM1024i y puede alcanzar hasta 600 m²/h con la versión de 8 cabezales, según la resolución y cantidad de pasadas seleccionadas. Trabaja con tinta solvente en configuración CMYK y admite lona, vinilo, papel y otros materiales flexibles en rollo. Su combinación de velocidad, ancho de impresión y sistemas de alimentación, presión negativa y secado infrarrojo permite evaluarla en plantas gráficas que producen gigantografías, cartelería y publicidad exterior en volúmenes elevados. Está orientada a entornos donde se priorizan la continuidad operativa, la estabilidad del sustrato y la productividad por jornada.",
  metaDescription: "Impresora solvente Allwin C1024i Pro de 3,30 m con 4 u 8 cabezales KM1024i y velocidad de hasta 600 m²/h.",
  image: `${imageBase}/c1024i-pro-impresora-solvente.webp`,
  video: "https://www.youtube.com/embed/Eqv45h6qCtI",
  pdf: `${pdfBase}/Allwin-C1024i-Pro.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Gigantografías",
  text: "Permite producir gráficos de gran formato sobre lona, vinilo y otros materiales flexibles con hasta 3,30 metros de ancho.",
  },
  {
  title: "Cartelería publicitaria",
  text: "Puede utilizarse para señalización, banners y piezas promocionales de grandes dimensiones.",
  },
  {
  title: "Publicidad exterior",
  text: "Está orientada a trabajos solventes sobre materiales compatibles para campañas y aplicaciones expuestas en exteriores.",
  },
  {
  title: "Gráficos sobre vinilo",
  text: "Puede emplearse para gráfica adhesiva, decoración de superficies y otras aplicaciones sobre vinilos en rollo.",
  },
  {
  title: "Impresión sobre lona",
  text: "Admite lonas flexibles para cartelería y comunicación visual, según el material y el proceso seleccionado.",
  },
  {
  title: "Producción gráfica de alto volumen",
  text: "La configuración de 8 cabezales puede evaluarse en plantas que requieren una elevada capacidad de impresión por jornada.",
  },
  ],
  features: [
  {
  title: "Configuraciones de 4 u 8 cabezales",
  text: "Está disponible como C1024i Pro 4H con 4 cabezales o C1024i Pro 8H con 8 cabezales KM1024i.",
  },
  {
  title: "Velocidad de hasta 600 m²/h",
  text: "La configuración de 8 cabezales alcanza hasta 600 m²/h en una pasada a 360 x 360 dpi.",
  },
  {
  title: "Ancho de impresión de 3,30 metros",
  text: "Permite trabajar con materiales flexibles en rollo sobre un ancho máximo de impresión de 3,30 metros.",
  },
  {
  title: "Cabezales de 13 pl",
  text: "Utiliza cabezales KM1024i, también identificados como KM-HS1000, con un tamaño de gota de 13 pl.",
  },
  {
  title: "Modos de producción configurables",
  text: "Ofrece diferentes combinaciones de velocidad, resolución y pasadas, desde 120 hasta 600 m²/h según la cantidad de cabezales.",
  },
  {
  title: "Secado infrarrojo con inyección de aire",
  text: "Integra secado por infrarrojos y circulación de aire mediante ventiladores para acompañar la producción a alta velocidad.",
  },
  {
  title: "Estabilidad y protección durante la impresión",
  text: "Incluye sistema de presión negativa, rodillos de presión para el avance del sustrato y protección anticolisión de los cabezales.",
  },
  ],
  consultationNotes: [
  "Configuración requerida: 4 u 8 cabezales.",
  "Volumen mensual y velocidad de producción esperada.",
  "Resolución y cantidad de pasadas necesarias para cada aplicación.",
  "Tipos de lona, vinilo, papel u otros materiales a utilizar.",
  "Software RIP disponible dentro del flujo de trabajo.",
  "Requisitos eléctricos, ventilación, espacio y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 3,
  },

  /* =======================================================
     IMPRESIÓN UV — CAMA PLANA
     ======================================================= */

  {
  id: "allwin-fb2513r-ia-uv",
  name: "Allwin FB2513R IA UV",
  brand: "Allwin",
  family: "impresion-uv",
  subgroup: "uv-cama-plana",
  shortDescription: "Impresora UV cama plana de 240 × 120 cm con reconocimiento visual por cámara, cabezales Ricoh y configuración flexible de tintas para impresión sobre materiales rígidos.",
  longDescription: "La Allwin FB2513R IA UV es una impresora UV cama plana de última generación, diseñada para impresión directa sobre materiales rígidos y objetos de formas variadas. Incorpora un sistema de reconocimiento visual por cámara que permite detectar contornos, alinear imágenes y dividir la mesa en distintas áreas de trabajo, reduciendo la intervención manual en piezas precortadas o irregulares. Puede configurarse con cabezales Ricoh G5, G6 o G5S y entre 2 y 12 unidades, según la necesidad productiva. Su área de impresión de 240 × 120 cm, la altura ajustable de hasta 100 mm y la posibilidad de trabajar con CMYK, colores claros, blanco y barniz permiten evaluarla para señalización, objetos decorativos, piezas promocionales, packaging personalizado y aplicaciones industriales sobre metal, vidrio, acrílico, plástico, madera y PVC.",
  metaDescription: "Impresora UV Allwin FB2513R IA de 240 × 120 cm con cámara de reconocimiento, cabezales Ricoh y tintas CMYK, blanco y barniz.",
  image: `${imageBase}/allwin-fb2513r-ia-uv.webp`,
  video: null,
  pdf: `${pdfBase}/Allwin-FB2513RIA.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Señalización rígida",
  text: "Permite imprimir directamente sobre placas de acrílico, PVC, plástico, metal, vidrio y madera para cartelería y señalética.",
  },
  {
  title: "Objetos decorativos",
  text: "Puede utilizarse sobre piezas planas o de formas irregulares para producir artículos decorativos y personalizados.",
  },
  {
  title: "Packaging personalizado",
  text: "Resulta útil para cajas, estuches, prototipos y envases rígidos que requieran impresión directa, barniz o efectos especiales.",
  },
  {
  title: "Fundas y accesorios",
  text: "El sistema de reconocimiento visual facilita la impresión sobre fundas para teléfonos móviles y otras piezas precortadas.",
  },
  {
  title: "Medallas y placas metálicas",
  text: "Puede evaluarse para producir placas, medallas, identificadores y elementos promocionales sobre superficies metálicas.",
  },
  {
  title: "Impresión con relieve y barniz",
  text: "La configuración con tinta blanca y barniz permite generar efectos visuales, táctiles y acabados de mayor impacto.",
  },
  ],
  features: [
  {
  title: "Reconocimiento visual por cámara",
  text: "Integra una cámara Wide Linear Array para escaneo, identificación de contornos y alineación automática de las imágenes.",
  },
  {
  title: "Área de impresión de 240 × 120 cm",
  text: "La mesa plana permite trabajar sobre materiales rígidos dentro de un área máxima de 2400 × 1200 mm.",
  },
  {
  title: "Hasta 12 cabezales Ricoh",
  text: "Puede configurarse con 2 a 12 cabezales Ricoh G5, G6 o G5S, según el nivel de calidad y productividad requerido.",
  },
  {
  title: "Altura ajustable de hasta 100 mm",
  text: "El carro incorpora elevación automática o manual con detección inteligente para materiales de hasta 100 mm de altura.",
  },
  {
  title: "Tintas UV de configuración flexible",
  text: "Admite CMYK, cian claro, magenta claro, blanco y barniz, con circulación automática de tinta blanca.",
  },
  {
  title: "Resolución de hasta 720 × 1800 dpi",
  text: "Ofrece modos de 720 × 900, 720 × 1200 y 720 × 1800 dpi, con gota variable de 5 a 35 pl.",
  },
  {
  title: "Velocidad configurable",
  text: "Según los cabezales y el modo seleccionado, alcanza hasta 52 m²/h en 4 pasadas con dos filas de cabezales Ricoh G6.",
  },
  ],
  consultationNotes: [
  "Tipos, dimensiones y altura de los materiales u objetos a imprimir.",
  "Necesidad de reconocimiento automático para piezas precortadas o irregulares.",
  "Configuración de tintas requerida: CMYK, colores claros, blanco y barniz.",
  "Cantidad y modelo de cabezales según calidad y velocidad esperadas.",
  "Volumen mensual y modo de producción previsto.",
  "Espacio, potencia eléctrica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 1,
  },
  {
  id: "allwin-fb9060-uv",
  name: "Allwin FB9060 UV",
  brand: "Allwin",
  family: "impresion-uv",
  subgroup: "uv-cama-plana",
  shortDescription: "Impresora UV cama plana de 90 × 60 cm con 3 cabezales Epson i3200-U1, tinta blanca y barniz, apta para materiales rígidos y objetos de hasta 18 cm de altura.",
  longDescription: "La Allwin FB9060 UV es una impresora UV cama plana compacta orientada a personalización, comunicación visual y producción de objetos promocionales. Incorpora 3 cabezales Epson i3200-U1, alcanza velocidades de hasta 16 m²/h y ofrece un área de impresión de 90 × 60 cm. Puede imprimir directamente sobre vidrio, acrílico, cerámica, metal, aluminio, madera, cuero, plásticos, cartón, PVC y otros materiales compatibles. Su configuración CMYK, blanco y barniz permite producir fondos cubritivos, capas de realce y terminaciones especiales. El ajuste automático de altura, la mesa con succión por vacío, el sistema continuo de tinta y el curado UV LED están pensados para facilitar trabajos variados, mientras que el eje rotativo opcional permite ampliar la producción hacia botellas, termos, tazas, tubos y otros objetos cilíndricos.",
  metaDescription: "Impresora UV Allwin FB9060 de 90 × 60 cm con 3 cabezales Epson i3200, tinta blanca, barniz y eje rotativo opcional.",
  image: `${imageBase}/allwin-uv6090-impresora-cama-plana.webp`,
  video: "https://www.youtube.com/embed/D0tnqf0D6GA",
  pdf: `${pdfBase}/Allwin-FB9060-UV.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Cartelería y señalización",
  text: "Permite imprimir directamente sobre acrílico, PVC, cartón, metal, aluminio y otros soportes rígidos para señalética y piezas promocionales.",
  },
  {
  title: "Objetos personalizados",
  text: "Puede utilizarse sobre madera, cuero, plástico, cerámica y otros materiales para producir artículos decorativos y promocionales.",
  },
  {
  title: "Vidrio y superficies transparentes",
  text: "La tinta blanca permite generar fondos cubritivos y capas de apoyo para impresión sobre vidrio, acrílico y otros materiales transparentes.",
  },
  {
  title: "Acabados con barniz",
  text: "La configuración con barniz permite incorporar brillo selectivo, realces y efectos visuales sobre las piezas impresas.",
  },
  {
  title: "Objetos cilíndricos",
  text: "Con el eje rotativo opcional puede imprimir sobre botellas, termos, tazas, tubos, velas y otras superficies curvas.",
  },
  {
  title: "Packaging y piezas promocionales",
  text: "Puede evaluarse para cajas, estuches, placas, prototipos y elementos personalizados de formato reducido.",
  },
  ],
  features: [
  {
  title: "Área de impresión de 90 × 60 cm",
  text: "La cama plana admite piezas dentro de un área máxima de impresión de 900 × 600 mm.",
  },
  {
  title: "Tres cabezales Epson i3200-U1",
  text: "Incorpora 3 cabezales Epson i3200-U1 y alcanza una velocidad máxima informada de 16 m²/h.",
  },
  {
  title: "Resolución de hasta 720 × 3600 dpi",
  text: "Ofrece distintos modos de resolución, desde 360 × 720 hasta 720 × 3600 dpi.",
  },
  {
  title: "Altura de impresión de hasta 18 cm",
  text: "El ajuste automático detecta el material y adapta la altura para trabajar con objetos de hasta 180 mm.",
  },
  {
  title: "Configuración CMYK, blanco y barniz",
  text: "Utiliza tinta UV LED en seis canales con capacidad de 500 ml por color.",
  },
  {
  title: "Mesa de vacío y tinta continua",
  text: "La plataforma con succión ayuda a fijar el material, mientras que el sistema continuo mantiene un suministro estable de tinta.",
  },
  {
  title: "Curado UV LED por aire",
  text: "Las lámparas UV LED con enfriamiento por aire permiten el secado inmediato y reducen la exposición térmica del material.",
  },
  ],
  consultationNotes: [
  "Tipos, dimensiones y altura de los materiales u objetos a imprimir.",
  "Necesidad de tinta blanca, barniz o ambas configuraciones.",
  "Interés en incorporar el eje rotativo para objetos cilíndricos.",
  "Volumen mensual y nivel de detalle requerido.",
  "Compatibilidad y preparación superficial de los materiales previstos.",
  "Espacio, voltaje y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 2,
  },
  {
  id: "allwin-fb2513-uv-fb3225-uv",
  name: "Allwin FB2513 UV | FB3225 UV",
  brand: "Allwin",
  family: "impresion-uv",
  subgroup: "uv-cama-plana",
  shortDescription: "Impresoras UV cama plana industriales con áreas de 250 × 130 cm y 320 × 250 cm, configurables con 4 a 16 cabezales Konica Minolta.",
  longDescription: "Las Allwin FB2513 UV y FB3225 UV son impresoras UV cama plana orientadas a producción industrial sobre materiales rígidos. La FB2513 ofrece un área de impresión de 250 × 130 cm, mientras que la FB3225 amplía la superficie a 320 × 250 cm y permite imprimir simultáneamente dos placas de 120 × 240 cm. Pueden configurarse con entre 4 y 16 cabezales Konica Minolta KM1024A o KM9888H, tinta UV en CMYK, colores claros, blanco y barniz, y distintas disposiciones de cabezales según el nivel de velocidad, calidad y efectos requerido. Están preparadas para imprimir sobre acrílico, madera, cuero, plástico, cerámica, vidrio, metal, PVC y otros soportes rígidos. Por su productividad, automatización y variedad de configuraciones, pueden evaluarse en plantas de comunicación visual, decoración, mobiliario, fabricación de placas y producción de piezas rígidas en volúmenes medios o altos.",
  metaDescription: "Impresoras UV Allwin FB2513 y FB3225 con hasta 16 cabezales Konica Minolta, blanco, barniz y áreas de hasta 320 × 250 cm.",
  image: `${imageBase}/FB2513-UV-FB3225-UV-impresora-cama-plana.webp`,
  video: "https://www.youtube.com/embed/jFnVHhakBFA",
  pdf: `${pdfBase}/Allwin-FB2513-UV-FB3225.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Cartelería rígida",
  text: "Permiten imprimir directamente sobre placas de PVC, acrílico, metal y otros soportes para señalización y comunicación visual.",
  },
  {
  title: "Decoración sobre madera y vidrio",
  text: "Pueden utilizarse para paneles decorativos, mobiliario, frentes y piezas personalizadas sobre madera, vidrio y materiales similares.",
  },
  {
  title: "Producción sobre plástico y cerámica",
  text: "Admiten impresión directa sobre plásticos, cerámica y otros materiales rígidos compatibles con tinta UV.",
  },
  {
  title: "Efectos con blanco y barniz",
  text: "La configuración de tinta permite producir fondos cubritivos, relieves, texturas y acabados con barniz.",
  },
  {
  title: "Placas de gran formato",
  text: "La FB3225 permite trabajar sobre superficies de hasta 320 × 250 cm para aplicaciones industriales de mayor tamaño.",
  },
  {
  title: "Impresión simultánea de placas",
  text: "La FB3225 puede imprimir dos placas de 120 × 240 cm en simultáneo para optimizar la producción y los tiempos de carga.",
  },
  ],
  features: [
  {
  title: "Dos formatos de cama plana",
  text: "La FB2513 ofrece un área de 250 × 130 cm y la FB3225 trabaja sobre una superficie de hasta 320 × 250 cm.",
  },
  {
  title: "Hasta 16 cabezales Konica Minolta",
  text: "Pueden configurarse con 4 a 16 cabezales KM1024A o KM9888H y distintas disposiciones de filas según la aplicación.",
  },
  {
  title: "Velocidad de hasta 250 m²/h",
  text: "Con 16 cabezales KM1024A, la configuración informada alcanza hasta 250 m²/h en dos pasadas.",
  },
  {
  title: "Resolución de hasta 2160 dpi",
  text: "Ofrecen resoluciones de impresión de 1440 y 2160 dpi, según el modo y la configuración seleccionada.",
  },
  {
  title: "Altura ajustable de impresión",
  text: "El ajuste automático de cabezales admite hasta 100 mm y puede personalizarse para alcanzar hasta 450 mm.",
  },
  {
  title: "Transporte magnético y control del material",
  text: "El carro utiliza tecnología maglev e incorpora sensores anticolisión, eliminación de estática y pines de registro para facilitar el posicionamiento.",
  },
  {
  title: "Gestión de tinta y curado UV",
  text: "Incluyen circulación automática de tinta blanca, control de presión negativa, purga independiente y lámparas LED de alta potencia.",
  },
  ],
  consultationNotes: [
  "Modelo requerido según el área de impresión: FB2513 UV o FB3225 UV.",
  "Dimensiones, espesor y tipo de los materiales rígidos a imprimir.",
  "Configuración de color necesaria: CMYK, colores claros, blanco y barniz.",
  "Cantidad y modelo de cabezales según productividad y calidad esperadas.",
  "Necesidad de impresión simultánea de dos placas en la FB3225.",
  "Espacio, potencia eléctrica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 3,
  },
  {
  id: "flora-x33s-uv",
  name: "Flora X33S UV",
  brand: "Flora",
  family: "impresion-uv",
  subgroup: "uv-cama-plana",
  shortDescription: "Impresora UV rollo a rollo de 3,30 metros, con tintas de 4 o 6 colores más blanco y velocidades de hasta 140 m²/h.",
  longDescription: "La Flora X33S UV es una impresora UV rollo a rollo de 3,30 metros orientada a la producción de comunicación visual en materiales flexibles. Trabaja con lámparas LED UV, configuraciones de 4 o 6 colores más blanco y tecnología de gota variable en escala de grises. Admite materiales de hasta 3,35 metros de ancho, incluyendo vinilo, lona, papel sintético, film flexible, papel tapiz y otros sustratos compatibles en rollo. Sus modos de impresión permiten equilibrar velocidad y calidad, con una productividad informada de hasta 140 m²/h. El sistema de alimentación puede trabajar con uno o dos rollos y combina control de tensión, presión negativa, protección anticolisión y refrigeración de la plataforma para sostener una operación estable en plantas gráficas de mediana y alta producción.",
  metaDescription: "Impresora UV R2R Flora X33S de 3,30 m, con blanco, gota variable y velocidad de hasta 140 m²/h para materiales flexibles.",
  image: `${imageBase}/flora-x33s-uv-impresora.webp`,
  video: null,
  pdf: `${pdfBase}/Flora-X33S-UV.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Gráfica sobre vinilo",
  text: "Permite producir piezas de comunicación visual, decoración y señalización sobre vinilos flexibles compatibles con tinta UV.",
  },
  {
  title: "Lonas y banners",
  text: "Puede utilizarse para cartelería, publicidad y gráficos de gran formato sobre lonas y otros materiales flexibles en rollo.",
  },
  {
  title: "Papeles tapiz y revestimientos",
  text: "Resulta útil para imprimir diseños decorativos sobre papeles tapiz, wallcoverings y materiales similares.",
  },
  {
  title: "Films flexibles",
  text: "Admite films, papeles sintéticos y otros sustratos flexibles compatibles con impresión UV LED.",
  },
  {
  title: "Impresión con tinta blanca",
  text: "La configuración con blanco permite trabajar sobre materiales transparentes, coloreados u oscuros, según la aplicación.",
  },
  {
  title: "Producción con doble rollo",
  text: "El sistema de alimentación admite configuraciones de uno o dos rollos para optimizar trabajos seriados sobre materiales de menor ancho.",
  },
  ],
  features: [
  {
  title: "Ancho de material de hasta 3,35 metros",
  text: "Permite trabajar con medios flexibles en rollo de hasta 3350 mm de ancho y rollos de hasta 400 mm de diámetro.",
  },
  {
  title: "Velocidad de hasta 140 m²/h",
  text: "Ofrece velocidades informadas de 140 m²/h en 4 pasadas, 92 m²/h en 6 pasadas y 70 m²/h en 8 pasadas.",
  },
  {
  title: "Configuración de color flexible",
  text: "Puede trabajar con 4 o 6 colores más blanco y admite distintos modos de impresión multicapa.",
  },
  {
  title: "Gota variable en escala de grises",
  text: "Utiliza tecnología de gota variable de 6 a 18 pl y ofrece resolución de impresión de hasta 1440 dpi.",
  },
  {
  title: "Curado LED UV",
  text: "Integra lámparas LED UV con sistema dinámico de curado para acompañar diferentes velocidades y materiales.",
  },
  {
  title: "Alimentación de uno o dos rollos",
  text: "Incluye modos de alimentación simple o doble, control de torque y sincronización para mantener la tensión del material.",
  },
  {
  title: "Control y protección del proceso",
  text: "Incorpora sistema anticolisión, amortiguación hidráulica, presión negativa ajustable, control antiestático y refrigeración de la plataforma.",
  },
  ],
  consultationNotes: [
  "Tipo, ancho y diámetro de los materiales flexibles a utilizar.",
  "Necesidad de trabajar con tinta blanca y modos de impresión multicapa.",
  "Volumen mensual y velocidad de producción requerida.",
  "Interés en alimentación de uno o dos rollos simultáneos.",
  "Resolución y cantidad de pasadas previstas para cada aplicación.",
  "Espacio, ventilación, potencia eléctrica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 4,
  },
  {
  id: "flora-x2512ep-pro",
  name: "X2512EP Pro",
  brand: "Flora",
  family: "impresion-uv",
  subgroup: "uv-cama-plana",
  shortDescription: "Impresora UV cama plana de 254 × 130 cm, configurable con cabezales EP o G6 y tintas CMYK, blanco y barniz.",
  longDescription: "La Flora X2512EP Pro es una impresora UV cama plana orientada a comunicación visual, decoración y personalización de materiales rígidos. Ofrece un área máxima de impresión de 254 × 130 cm y admite piezas de hasta 100 mm de espesor, con detección automática del material y ajuste de altura del carro. Puede configurarse con cabezales EP o G6 en disposiciones de dos o tres filas, alcanzando hasta 82 m²/h según la configuración seleccionada. Su sistema de impresión admite CMYK, tinta blanca y barniz, incluyendo producción multicapa en una sola operación. Puede trabajar sobre madera, aluminio, PVC, vidrio, cerámica, acrílico, cartón, cuero y otros materiales compatibles, por lo que resulta adecuada para empresas que producen cartelería rígida, paneles decorativos, piezas promocionales y aplicaciones personalizadas.",
  metaDescription: "Impresora UV Flora X2512EP Pro de 254 × 130 cm, con blanco, barniz, impresión multicapa y configuraciones EP o G6.",
  image: `${imageBase}/X2512EP-Pro.webp`,
  video: "https://www.youtube.com/embed/pCz863sPmWY",
  pdf: `${pdfBase}/X2512Pro-EP.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Cartelería rígida",
  text: "Permite imprimir directamente sobre PVC, acrílico, aluminio, cartón y otros soportes para señalización y comunicación visual.",
  },
  {
  title: "Paneles decorativos",
  text: "Puede utilizarse sobre madera, vidrio, cerámica y materiales similares para producir revestimientos y piezas de decoración.",
  },
  {
  title: "Impresión con tinta blanca",
  text: "La tinta blanca permite trabajar sobre materiales transparentes, coloreados u oscuros y generar fondos cubritivos.",
  },
  {
  title: "Acabados con barniz",
  text: "La configuración con barniz permite incorporar brillo selectivo, realces y efectos visuales sobre la superficie impresa.",
  },
  {
  title: "Impresión multicapa",
  text: "Admite impresión simultánea de color, blanco y barniz para resolver aplicaciones de tres capas en una sola operación.",
  },
  {
  title: "Piezas promocionales",
  text: "Puede evaluarse para placas, exhibidores, frentes, objetos planos y otros elementos personalizados de hasta 100 mm de espesor.",
  },
  ],
  features: [
  {
  title: "Área de impresión de 254 × 130 cm",
  text: "La cama plana permite trabajar sobre materiales dentro de una superficie máxima de 2540 × 1300 mm.",
  },
  {
  title: "Configuraciones EP o G6",
  text: "Puede equiparse con cabezales EP o G6 en configuraciones de dos o tres filas, según la calidad y productividad requeridas.",
  },
  {
  title: "Velocidad de hasta 82 m²/h",
  text: "La configuración de tres filas con 6 cabezales EP alcanza una productividad informada de hasta 82 m²/h.",
  },
  {
  title: "Altura automática de hasta 100 mm",
  text: "Detecta el espesor del material y ajusta automáticamente la altura del carro para piezas de hasta 100 mm.",
  },
  {
  title: "Curado dinámico LED UV",
  text: "Integra lámparas LED UV con control dinámico para adaptar el curado al modo de impresión y al material.",
  },
  {
  title: "Gestión de tinta blanca",
  text: "Incorpora recirculación de tinta blanca y sistemas independientes de presión negativa para estabilizar el suministro.",
  },
  {
  title: "Control y protección del material",
  text: "Incluye sistema anticolisión, localización automática del sustrato, barra antiestática y mesa de vacío dividida en seis zonas.",
  },
  ],
  consultationNotes: [
  "Tipo, dimensiones y espesor de los materiales rígidos a imprimir.",
  "Configuración de cabezales EP o G6 requerida.",
  "Necesidad de utilizar tinta blanca, barniz e impresión multicapa.",
  "Volumen mensual y velocidad de producción esperada.",
  "Nivel de detalle y calidad requerido para cada aplicación.",
  "Espacio, potencia eléctrica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 5,
  },

  /* =======================================================
     IMPRESIÓN UV — HÍBRIDA
     ======================================================= */

  {
  id: "allwin-hb3200-uv",
  name: "Allwin HB3200 UV",
  brand: "Allwin",
  family: "impresion-uv",
  subgroup: "uv-hibrida",
  shortDescription: "Impresora UV híbrida de 3,20 metros para materiales rígidos y flexibles, configurable con hasta 24 cabezales KM1024A y producción de hasta 145 m²/h.",
  longDescription: "La Allwin HB3200 UV es una impresora híbrida de alta producción diseñada para trabajar tanto con materiales rígidos como con sustratos flexibles en rollo. Su ancho máximo de impresión de 3,20 metros, el ajuste automático de altura para materiales de hasta 25 mm y la posibilidad de incorporar mesas extensibles permiten adaptarla a una amplia variedad de aplicaciones de comunicación visual. Puede configurarse con entre 4 y 24 cabezales Konica Minolta KM1024A, tintas UV LED en CMYK, colores claros, blanco y barniz, y alcanzar hasta 145 m²/h con cuatro filas de cabezales. Está orientada a empresas que buscan concentrar en un solo equipo la producción sobre lona, vinilo, papel, película flexible, PVC, cartón, vidrio, cerámica, metal, cuero y otros soportes compatibles, con foco en versatilidad, continuidad productiva y cambio ágil entre trabajos.",
  metaDescription: "Impresora UV híbrida Allwin HB3200 de 3,20 m para rígidos y rollos, con hasta 24 cabezales KM1024A y 145 m²/h.",
  image: `${imageBase}/hb3200uv-impresora-hibrida.webp`,
  video: "https://www.youtube.com/embed/VhIMvjX7MjA",
  pdf: `${pdfBase}/Allwin-HB3200-UV.pdf`,
  pageReady: true,
  featured: true,
  featuredLabel: "Equipo destacado",
  featuredText: "Una alternativa destacada para comunicación visual cuando se busca combinar versatilidad de materiales, formato y producción UV.",
  applications: [
  {
  title: "Cartelería rígida",
  text: "Permite imprimir directamente sobre PVC, cartón, vidrio, cerámica, metal y otros soportes rígidos para señalización y comunicación visual.",
  },
  {
  title: "Gráfica sobre vinilo y lona",
  text: "Puede trabajar en modo rollo a rollo sobre vinilos, lonas, papeles y películas flexibles de hasta 3,20 metros de ancho.",
  },
  {
  title: "Aplicaciones backlight",
  text: "El panel LED integrado permite realizar pruebas sobre materiales retroiluminados y reducir reimpresiones en lonas backlight.",
  },
  {
  title: "Decoración y revestimientos",
  text: "Puede evaluarse para paneles decorativos, superficies personalizadas y aplicaciones sobre cuero, metal, vidrio y materiales similares.",
  },
  {
  title: "Impresión con blanco y barniz",
  text: "La configuración opcional con tinta blanca y barniz permite generar fondos cubritivos, capas especiales y efectos de terminación.",
  },
  {
  title: "Producción mixta en un solo equipo",
  text: "Su diseño híbrido facilita alternar entre placas rígidas y materiales en rollo sin requerir dos sistemas de impresión separados.",
  },
  ],
  features: [
  {
  title: "Producción de hasta 145 m²/h",
  text: "La configuración CMYK con cuatro filas de cabezales alcanza una productividad informada de hasta 145 m²/h.",
  },
  {
  title: "Hasta 24 cabezales KM1024A",
  text: "Puede configurarse con entre 4 y 24 cabezales Konica Minolta KM1024A de gota variable entre 6 y 24 pl.",
  },
  {
  title: "Ancho de impresión de 3,20 metros",
  text: "Admite materiales rígidos y flexibles sobre un ancho máximo de impresión de 3,20 metros.",
  },
  {
  title: "Altura automática de hasta 25 mm",
  text: "El carro ajusta automáticamente su posición según el espesor del material, dentro de un rango de 0 a 25 mm.",
  },
  {
  title: "Movimiento lineal magnético",
  text: "El sistema de desplazamiento magnético con guía metálica está orientado a mejorar la precisión, estabilidad y durabilidad del equipo.",
  },
  {
  title: "Gestión de tinta y vacío sectorizado",
  text: "Integra suministro automático por presión negativa, recirculación de tinta blanca, tanque con alarma y sistema de vacío sectorizado.",
  },
  {
  title: "Protección y control del proceso",
  text: "Incluye sistema anticolisión, control antiestático, panel LED para pruebas backlight y mesas extensibles opcionales.",
  },
  ],
  consultationNotes: [
  "Tipo de producción prevista: materiales rígidos, rollos o flujo mixto.",
  "Dimensiones, espesor y tipo de los sustratos a imprimir.",
  "Configuración de cabezales requerida según velocidad y volumen mensual.",
  "Necesidad de incorporar tinta blanca, barniz y colores claros.",
  "Uso de mesas extensibles para placas rígidas de mayor longitud.",
  "Espacio, potencia eléctrica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 1,
  },
  {
  id: "allwin-hb2200-uv",
  name: "Allwin HB2200 UV",
  brand: "Allwin",
  family: "impresion-uv",
  subgroup: "uv-hibrida",
  shortDescription: "Impresora UV híbrida de 2,20 metros para materiales rígidos y flexibles, configurable con cabezales KM1024A y producción de hasta 105 m²/h.",
  longDescription: "La Allwin HB2200 UV es una impresora híbrida de alta producción diseñada para trabajar tanto con materiales rígidos como con sustratos flexibles en rollo. Ofrece un ancho máximo de impresión de 2,20 metros, ajuste automático de altura para materiales de hasta 25 mm y mesas extensibles opcionales para facilitar la carga de placas. Utiliza cabezales Konica Minolta KM1024A de 6 pl y admite configuraciones con CMYK, colores claros, blanco y barniz. Puede imprimir sobre lona, vinilo, vidrio, cerámica, metal, cartón, cuero, papel, películas flexibles, PVC, PP, PE y otros materiales compatibles. Por su formato híbrido, su sistema industrial de alimentación y recolección y su velocidad de hasta 105 m²/h, puede evaluarse en empresas de comunicación visual que necesitan combinar producción sobre rollos y placas en un mismo equipo.",
  metaDescription: "Impresora UV híbrida Allwin HB2200 de 2,20 m para rígidos y rollos, con cabezales KM1024A y hasta 105 m²/h.",
  image: `${imageBase}/allwin-hb2200-impresora-hibrida-digital-uv.webp`,
  video: null,
  pdf: `${pdfBase}/Allwin-HB2200-UV.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Cartelería rígida",
  text: "Permite imprimir directamente sobre PVC, cartón, vidrio, cerámica, metal y otros soportes rígidos para señalización y comunicación visual.",
  },
  {
  title: "Gráfica sobre vinilo y lona",
  text: "Puede trabajar en modo rollo a rollo sobre vinilos, lonas, papeles y películas flexibles de hasta 2,20 metros de ancho.",
  },
  {
  title: "Aplicaciones backlight",
  text: "El panel LED integrado permite realizar pruebas sobre materiales retroiluminados y reducir reimpresiones en trabajos backlight.",
  },
  {
  title: "Decoración y personalización",
  text: "Puede utilizarse sobre vidrio, cerámica, metal, cuero y otros materiales para producir paneles y piezas decorativas.",
  },
  {
  title: "Impresión con blanco y barniz",
  text: "Las configuraciones con tinta blanca y barniz permiten generar fondos cubritivos, capas especiales y efectos de terminación.",
  },
  {
  title: "Producción híbrida",
  text: "Su diseño permite alternar entre placas rígidas y materiales flexibles en rollo dentro de un mismo flujo productivo.",
  },
  ],
  features: [
  {
  title: "Producción de hasta 105 m²/h",
  text: "Ofrece modos informados de 105 m²/h en Express, 97 m²/h en Producción y 67 m²/h en Calidad.",
  },
  {
  title: "Cabezales KM1024A",
  text: "Utiliza cabezales Konica Minolta KM1024A de 6 pl, con configuración estándar de 4 unidades y opciones ampliables según el proyecto.",
  },
  {
  title: "Ancho de impresión de 2,20 metros",
  text: "Admite materiales rígidos y flexibles sobre un ancho máximo de impresión de 2,20 metros.",
  },
  {
  title: "Resolución de hasta 2800 dpi",
  text: "La ficha informa una resolución máxima de impresión de 2800 dpi.",
  },
  {
  title: "Altura automática de hasta 25 mm",
  text: "El carro ajusta automáticamente su posición según el espesor del material dentro de un rango de 0 a 25 mm.",
  },
  {
  title: "Movimiento lineal magnético",
  text: "El encoder metálico y el sistema de movimiento lineal magnético están orientados a mejorar la estabilidad y precisión de impresión.",
  },
  {
  title: "Control del material y protección",
  text: "Incluye sistema anticolisión, barra neumática de alineación, rodillos de presión para placas, vacío sectorizado y alimentación industrial.",
  },
  ],
  consultationNotes: [
  "Tipo de producción prevista: placas rígidas, materiales en rollo o flujo mixto.",
  "Dimensiones, espesor y composición de los sustratos a imprimir.",
  "Configuración de cabezales requerida según velocidad y volumen mensual.",
  "Necesidad de tinta blanca, barniz y colores claros.",
  "Uso de mesas extensibles para materiales rígidos.",
  "Espacio, potencia eléctrica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 2,
  },
  {
  id: "allwin-hb1800-uv",
  name: "Allwin HB1800 UV",
  brand: "Allwin",
  family: "impresion-uv",
  subgroup: "uv-hibrida",
  shortDescription: "Impresora UV híbrida de 1,80 metros para materiales rígidos y flexibles, configurable con hasta 6 cabezales Epson i3200-U1.",
  longDescription: "La Allwin HB1800 UV es una impresora híbrida de entrada orientada a comunicación visual, personalización y producción sobre materiales rígidos y flexibles en rollo. Está disponible en las configuraciones HB1804 UV y HB1806 UV, con hasta 6 cabezales Epson i3200-U1, y alcanza velocidades de hasta 47 m²/h en 6 pasadas según el modelo. Su ancho máximo de impresión es de 1,80 metros y admite materiales de hasta 30 mm de espesor mediante ajuste automático de altura. Puede trabajar sobre lona, vinilo, vidrio, cerámica, metal, cartón, cuero, papel, películas flexibles, PVC, PP, PE y otros sustratos compatibles. La posibilidad de incorporar blanco, barniz y colores especiales, junto con las mesas extensibles opcionales, permite evaluarla para empresas que buscan ampliar aplicaciones sin separar la producción rígida y rollo a rollo en dos equipos.",
  metaDescription: "Impresora UV híbrida Allwin HB1800 de 1,80 m, con hasta 6 cabezales Epson i3200-U1 para materiales rígidos y flexibles.",
  image: `${imageBase}/allwin-hb1800-uv-impresora-hibrida.webp`,
  video: "https://www.youtube.com/embed/SPorCwZVbkw",
  pdf: `${pdfBase}/Allwin-HB1800-UV.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Cartelería rígida",
  text: "Permite imprimir sobre PVC, cartón, vidrio, cerámica, metal y otros soportes rígidos para señalización y comunicación visual.",
  },
  {
  title: "Gráfica sobre vinilo y lona",
  text: "Puede trabajar en modo rollo a rollo sobre vinilos, lonas, papeles y películas flexibles de hasta 1,80 metros de ancho.",
  },
  {
  title: "Impresión con blanco y barniz",
  text: "La configuración opcional con tinta blanca y barniz permite generar fondos cubritivos, efectos multicapa y terminaciones especiales.",
  },
  {
  title: "Colores especiales",
  text: "Puede configurarse con magenta flúo, amarillo flúo, naranja, verde, violeta y rojo para aplicaciones que requieran una gama ampliada.",
  },
  {
  title: "Aplicaciones backlight",
  text: "El panel LED integrado facilita las pruebas sobre materiales retroiluminados y ayuda a reducir reimpresiones.",
  },
  {
  title: "Producción híbrida compacta",
  text: "Su formato permite combinar trabajos sobre placas y materiales en rollo dentro de un mismo flujo productivo.",
  },
  ],
  features: [
  {
  title: "Modelos HB1804 y HB1806",
  text: "La HB1804 UV trabaja con configuración CMYK, mientras que la HB1806 UV admite CMYK, blanco y barniz opcionales.",
  },
  {
  title: "Hasta 6 cabezales Epson i3200-U1",
  text: "Puede configurarse con hasta 6 cabezales Epson i3200-U1, con una configuración estándar informada de 2 unidades.",
  },
  {
  title: "Velocidad de hasta 47 m²/h",
  text: "La HB1804 UV alcanza hasta 30 m²/h y la HB1806 UV hasta 47 m²/h en modo de 6 pasadas.",
  },
  {
  title: "Resolución de hasta 2400 dpi",
  text: "Ofrece modos de impresión de 1200, 1800 y 2400 dpi.",
  },
  {
  title: "Altura automática de hasta 30 mm",
  text: "El carro ajusta automáticamente su altura para materiales de entre 2 y 30 mm de espesor.",
  },
  {
  title: "Vacío sectorizado y alimentación industrial",
  text: "Integra tres secciones de vacío regulable y un sistema industrial de alimentación y recolección para estabilizar el sustrato.",
  },
  {
  title: "Protección y expansión para rígidos",
  text: "Incluye sistema anticolisión y admite mesas extensibles delanteras y traseras para facilitar el trabajo con placas.",
  },
  ],
  consultationNotes: [
  "Modelo requerido: HB1804 UV o HB1806 UV.",
  "Tipo de producción prevista: materiales rígidos, rollos o flujo mixto.",
  "Necesidad de tinta blanca, barniz o colores especiales.",
  "Dimensiones y espesor de los materiales a imprimir.",
  "Volumen mensual y velocidad de producción esperada.",
  "Espacio, potencia eléctrica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 3,
  },
  {
  id: "flora-x20uv",
  name: "Flora X20UV",
  brand: "Flora",
  family: "impresion-uv",
  subgroup: "uv-hibrida",
  shortDescription: "Impresora UV híbrida de 2 metros para materiales rígidos y flexibles, configurable con cabezales Epson o Konica Minolta y velocidad de hasta 100 m²/h.",
  longDescription: "La Flora X20UV es una impresora UV híbrida orientada a comunicación visual, decoración y producción publicitaria sobre materiales rígidos y flexibles. Admite placas de hasta 2000 × 2000 mm y materiales en rollo de hasta 2000 mm de ancho, con ajuste automático para espesores de hasta 51 mm. Puede configurarse con cabezales Epson o Konica Minolta, tecnología de escala de grises con gota variable de 6 a 18 pl y hasta 12 cabezales según la configuración. Trabaja con tintas UV LED de 4 o 6 colores más blanco y permite impresión en tres capas para aplicaciones con color, blanco y barniz. Su sistema de vacío ajustable, alimentación y recogida automáticas, doble presión negativa y caja de luz integrada permiten evaluarla en empresas que buscan combinar cartelería, paneles, gráficos retroiluminados, exhibidores y materiales en rollo dentro de un mismo flujo productivo.",
  metaDescription: "Impresora UV híbrida Flora X20UV de 2 m para rígidos y rollos, con blanco, impresión multicapa y hasta 100 m²/h.",
  image: `${imageBase}/tx20-uv-flora-hibrido.webp`,
  video: "https://www.youtube.com/embed/JBziA9heJfo",
  pdf: `${pdfBase}/Flora-X20UV.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Cartelería rígida",
  text: "Permite imprimir directamente sobre acrílico, PVC, paneles y otros materiales rígidos de hasta 2000 × 2000 mm.",
  },
  {
  title: "Gráfica sobre vinilo y lona",
  text: "Puede trabajar con vinilos, lonas, papeles y otros sustratos flexibles en rollo de hasta 2 metros de ancho.",
  },
  {
  title: "Gráficos retroiluminados",
  text: "La caja de luz LED integrada permite previsualizar trabajos backlight durante la impresión.",
  },
  {
  title: "Exhibidores y material POP",
  text: "Puede utilizarse para producir displays, stands, paneles promocionales y piezas para puntos de venta.",
  },
  {
  title: "Decoración interior y exterior",
  text: "Resulta útil para paneles decorativos, revestimientos, señalización y aplicaciones gráficas sobre diferentes materiales.",
  },
  {
  title: "Impresión multicapa",
  text: "Admite configuraciones de tres capas con color, blanco y barniz para aplicaciones sobre materiales transparentes o con efectos especiales.",
  },
  ],
  features: [
  {
  title: "Velocidad de hasta 100 m²/h",
  text: "Con cabezales Konica Minolta alcanza hasta 100 m²/h en 4 pasadas, 73 m²/h en 6 pasadas y 54 m²/h en 8 pasadas.",
  },
  {
  title: "Configuraciones Epson o Konica Minolta",
  text: "Puede utilizar cabezales Epson o Konica Minolta con escala de grises y gota variable de 6 a 18 pl.",
  },
  {
  title: "Resolución de hasta 726 × 1440 dpi",
  text: "Ofrece modos Express, Producción y Alta Calidad para equilibrar velocidad, definición y volumen de trabajo.",
  },
  {
  title: "Hasta 12 cabezales",
  text: "Admite configuraciones de hasta 12 cabezales con 4 o 6 colores, cian claro, magenta claro y tinta blanca.",
  },
  {
  title: "Altura automática de hasta 51 mm",
  text: "Detecta el grosor del material y ajusta automáticamente la altura del cabezal para trabajar con diferentes sustratos.",
  },
  {
  title: "Control del material",
  text: "Integra posicionamiento automático, plataforma de vacío ajustable y alimentación y recogida con ejes de aire.",
  },
  {
  title: "Gestión de tinta y protección",
  text: "Incluye doble presión negativa, limpieza y purga mediante solenoide y sistema anticolisión del cabezal.",
  },
  ],
  consultationNotes: [
  "Tipo de producción prevista: materiales rígidos, rollos o flujo mixto.",
  "Dimensiones, espesor y tipo de los sustratos a imprimir.",
  "Configuración de cabezales Epson o Konica Minolta requerida.",
  "Necesidad de tinta blanca, colores claros y modos multicapa.",
  "Volumen mensual y velocidad de producción esperada.",
  "Espacio, potencia eléctrica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 4,
  },

  /* =======================================================
     IMPRESIÓN UV — ROLLO A ROLLO
     ======================================================= */

  {
  id: "allwin-e3200-uv",
  name: "Allwin E3200 UV",
  brand: "Allwin",
  family: "impresion-uv",
  subgroup: "uv-rollo-a-rollo",
  shortDescription: "Impresora UV rollo a rollo de 3,20 metros para materiales flexibles, configurable con 4 a 14 cabezales Konica Minolta y velocidad de hasta 169 m²/h.",
  longDescription: "La Allwin E3200 UV es una impresora UV rollo a rollo de alta producción orientada a comunicación visual sobre materiales flexibles. Está especialmente preparada para trabajar con vinilos, lonas, papeles, films y otros sustratos blandos, incluso materiales de hasta 0,18 mm de espesor. Puede configurarse con cabezales Konica Minolta KM1024i o KM1024a, entre 4 y 14 unidades, y alcanzar velocidades de hasta 169 m²/h. Su plataforma refrigerada por agua, los rodillos de goma y el sistema de tensión están diseñados para reducir arrugas, estiramientos y deformaciones en medios sensibles al calor. Con un ancho máximo de impresión de 3,20 metros, tinta UV Soft y configuración CMYK más blanco, resulta adecuada para empresas de comunicación visual que producen gráficos de gran formato, materiales retroiluminados y aplicaciones flexibles en rollo.",
  metaDescription: "Impresora UV R2R Allwin E3200 de 3,20 m para vinilos, lonas y films, con hasta 14 cabezales y velocidad de 169 m²/h.",
  image: `${imageBase}/equipo-allwin-e3200-uv.webp`,
  video: null,
  pdf: `${pdfBase}/Allwin-E3200-UV.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Gráfica sobre vinilo",
  text: "Permite producir piezas de comunicación visual, decoración y señalización sobre vinilos flexibles en rollo.",
  },
  {
  title: "Lonas y banners",
  text: "Puede utilizarse para cartelería, publicidad exterior y gráficos de gran formato sobre lonas compatibles.",
  },
  {
  title: "Films flexibles",
  text: "Está especialmente orientada a películas delgadas y otros materiales blandos que requieren control de tensión y temperatura.",
  },
  {
  title: "Aplicaciones retroiluminadas",
  text: "Puede evaluarse para películas flexibles y materiales perlados destinados a cajas de luz y gráficos backlight.",
  },
  {
  title: "Impresión con tinta blanca",
  text: "La configuración CMYK más blanco permite trabajar sobre materiales transparentes, coloreados u oscuros.",
  },
  {
  title: "Producción continua en rollo",
  text: "El sistema de alimentación y recolección permite imprimir rollos completos en una sola tirada.",
  },
  ],
  features: [
  {
  title: "Velocidad de hasta 169 m²/h",
  text: "La configuración con cabezales Konica Minolta Atom KM1024a alcanza una productividad informada de hasta 169 m²/h.",
  },
  {
  title: "Configuración de 4 a 14 cabezales",
  text: "Admite cabezales KM1024i de 6 o 13 pl y KM1024a, con distintas configuraciones según velocidad y calidad requeridas.",
  },
  {
  title: "Ancho de impresión de 3,20 metros",
  text: "Permite trabajar con materiales flexibles en rollo sobre un ancho máximo de impresión de 3,20 metros.",
  },
  {
  title: "Sustratos desde 0,18 mm",
  text: "Puede imprimir materiales blandos con espesores comprendidos entre 0,18 y 2 mm.",
  },
  {
  title: "Plataforma refrigerada por agua",
  text: "El sistema de enfriamiento ayuda a evitar deformaciones, estiramientos y arrugas en materiales sensibles al calor.",
  },
  {
  title: "Tensión mediante rodillos de goma",
  text: "Los rodillos de goma mantienen el material estable y favorecen una alimentación precisa durante la impresión.",
  },
  {
  title: "Curado LED y tinta UV Soft",
  text: "Utiliza lámparas LED para el curado y tinta UV Soft en configuración CMYK más blanco.",
  },
  ],
  consultationNotes: [
  "Tipo, ancho y espesor de los materiales flexibles a imprimir.",
  "Configuración y cantidad de cabezales según productividad requerida.",
  "Necesidad de tinta blanca para materiales transparentes u oscuros.",
  "Volumen mensual y velocidad de producción esperada.",
  "Software RIP disponible dentro del flujo de trabajo.",
  "Espacio, refrigeración, potencia eléctrica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 1,
  },
  {
  id: "allwin-c3200-uv-pro",
  name: "Allwin C3200 UV Pro",
  brand: "Allwin",
  family: "impresion-uv",
  subgroup: "uv-rollo-a-rollo",
  shortDescription: "Impresora UV rollo a rollo de 3,20 metros con hasta 3 cabezales Konica Minolta KM9888H, preparada para producción sobre materiales flexibles.",
  longDescription: "La Allwin C3200 UV Pro es una impresora UV rollo a rollo de 3,20 metros orientada a comunicación visual y producción sobre materiales flexibles. Puede configurarse con hasta 3 cabezales industriales Konica Minolta KM9888H de 5 pl y alcanzar velocidades de hasta 35 m²/h. Trabaja con tintas UV LED en CMYK y blanco opcional, sobre lona, vinilo, papel, películas blandas, PVC, PP, PE y otros sustratos compatibles. Su sistema de alimentación con tensión constante, la distribución uniforme de los rodillos de presión y el suministro continuo de tinta por presión negativa están diseñados para mantener un avance estable del material. Además, admite la impresión simultánea de dos rollos, una función útil para talleres gráficos que producen tiradas cortas, trabajos personalizados y aplicaciones de diferentes anchos.",
  metaDescription: "Impresora UV R2R Allwin C3200 UV Pro de 3,20 m, con hasta 3 cabezales KM9888H, blanco opcional e impresión de doble rollo.",
  image: `${imageBase}/impresora-r2r-allwin-c320-uv-pro.webp`,
  video: "https://www.youtube.com/embed/50QMKyZDW9M",
  pdf: `${pdfBase}/Allwin-C3200-UV-PRO.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Gráfica sobre vinilo",
  text: "Permite producir adhesivos, señalización, decoración y otras piezas de comunicación visual sobre vinilos en rollo.",
  },
  {
  title: "Lonas y materiales backlight",
  text: "Puede utilizarse para banners, cartelería y gráficos retroiluminados sobre lonas y materiales flexibles compatibles.",
  },
  {
  title: "Películas flexibles",
  text: "El sistema de tensión constante está preparado para trabajar con films blandos y otros materiales sensibles al avance.",
  },
  {
  title: "Impresión con tinta blanca",
  text: "La configuración opcional CMYK más blanco permite imprimir sobre materiales transparentes, coloreados u oscuros.",
  },
  {
  title: "Producción de doble rollo",
  text: "Puede imprimir dos bobinas simultáneamente para optimizar trabajos seriados sobre materiales de menor ancho.",
  },
  {
  title: "Tiradas cortas y personalizadas",
  text: "Su configuración puede evaluarse para pedidos de menor volumen y trabajos variables que requieran cambios frecuentes de material.",
  },
  ],
  features: [
  {
  title: "Hasta 3 cabezales KM9888H",
  text: "Puede configurarse con hasta 3 cabezales Konica Minolta KM9888H de 5 pl, 1776 boquillas y resolución física de 600 dpi.",
  },
  {
  title: "Velocidad de hasta 35 m²/h",
  text: "La ficha informa una productividad máxima de hasta 35 m²/h, según la configuración y el modo de impresión.",
  },
  {
  title: "Ancho de impresión de 3,20 metros",
  text: "Permite trabajar con materiales flexibles sobre un ancho máximo de impresión de 3,20 metros.",
  },
  {
  title: "Resolución de hasta 2400 dpi",
  text: "Ofrece modos de impresión de 1200 y 2400 dpi.",
  },
  {
  title: "Alimentación con tensión constante",
  text: "El sistema mantiene un avance uniforme en lonas frontlit, backlit, films flexibles y otros sustratos en rollo.",
  },
  {
  title: "Suministro continuo por presión negativa",
  text: "Integra alimentación automática de tinta mediante vacío para mantener un flujo estable durante la producción.",
  },
  {
  title: "Carga y doble rollo optimizados",
  text: "Su diseño facilita el cambio de materiales y permite imprimir dos rollos en simultáneo para mejorar el aprovechamiento productivo.",
  },
  ],
  consultationNotes: [
  "Tipos, anchos y características de los materiales flexibles a imprimir.",
  "Necesidad de tinta blanca para sustratos transparentes u oscuros.",
  "Interés en trabajar con uno o dos rollos simultáneos.",
  "Volumen mensual, velocidad y resolución requeridos.",
  "Software RIP disponible dentro del flujo de producción.",
  "Espacio, potencia eléctrica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 2,
  },
  {
  id: "allwin-c3200-uv",
  name: "Allwin C3200 UV",
  brand: "Allwin",
  family: "impresion-uv",
  subgroup: "uv-rollo-a-rollo",
  shortDescription: "Impresora UV rollo a rollo de 3,20 metros con hasta 3 cabezales Konica Minolta KM9888H, diseñada para materiales flexibles y producción de doble rollo.",
  longDescription: "La Allwin C3200 UV es una impresora UV rollo a rollo de 3,20 metros orientada a comunicación visual sobre materiales flexibles. Puede incorporar hasta 3 cabezales industriales Konica Minolta KM9888H de 5 pl y alcanzar una velocidad de hasta 35 m²/h. Trabaja con tinta UV LED en configuración CMYK o CMYK más blanco y admite lona, vinilo, papel, películas blandas, PVC, PP, PE y otros sustratos compatibles. Su sistema de alimentación con tensión constante, los rodillos de presión distribuidos de forma uniforme y el suministro continuo de tinta por presión negativa están diseñados para mantener un avance estable. Además, permite imprimir dos bobinas simultáneamente, una función útil para talleres que producen trabajos seriados, tiradas cortas y piezas personalizadas de distintos anchos.",
  metaDescription: "Impresora UV R2R Allwin C3200 de 3,20 m con hasta 3 cabezales KM9888H, tinta blanca opcional e impresión de doble rollo.",
  image: `${imageBase}/allwin-c3200uv-r2r-plotter.webp`,
  video: "https://www.youtube.com/embed/-gYyjivJtg8",
  pdf: `${pdfBase}/Allwin-C3200-UV.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Gráfica sobre vinilo",
  text: "Permite producir adhesivos, señalización, decoración y otras aplicaciones de comunicación visual sobre vinilos en rollo.",
  },
  {
  title: "Lonas frontlit y backlit",
  text: "Puede utilizarse para banners, cartelería y gráficos retroiluminados sobre lonas compatibles con impresión UV.",
  },
  {
  title: "Películas flexibles",
  text: "El sistema de tensión constante facilita el trabajo con films blandos y otros materiales sensibles al avance.",
  },
  {
  title: "Impresión con tinta blanca",
  text: "La configuración opcional CMYK más blanco permite trabajar sobre materiales transparentes, coloreados u oscuros.",
  },
  {
  title: "Impresión simultánea de dos rollos",
  text: "Puede imprimir dos bobinas al mismo tiempo para aumentar la productividad en materiales de menor ancho.",
  },
  {
  title: "Tiradas cortas y personalizadas",
  text: "Su estructura puede evaluarse para pedidos variables, series reducidas y trabajos que requieran cambios frecuentes de material.",
  },
  ],
  features: [
  {
  title: "Hasta 3 cabezales KM9888H",
  text: "Puede configurarse con hasta 3 cabezales Konica Minolta KM9888H de 5 pl, 1776 boquillas y resolución física de 600 dpi.",
  },
  {
  title: "Velocidad de hasta 35 m²/h",
  text: "La ficha informa una productividad máxima de hasta 35 m²/h, según la configuración y el modo seleccionado.",
  },
  {
  title: "Ancho de impresión de 3,20 metros",
  text: "Permite trabajar con sustratos flexibles sobre un ancho máximo de impresión de 3,20 metros.",
  },
  {
  title: "Resolución de hasta 2400 dpi",
  text: "Ofrece modos de impresión de 1200 y 2400 dpi.",
  },
  {
  title: "Alimentación con tensión constante",
  text: "El sistema está diseñado para mantener un avance uniforme en lonas, vinilos, papeles y películas flexibles.",
  },
  {
  title: "Suministro por presión negativa",
  text: "Integra alimentación continua y automática de tinta mediante vacío para sostener un flujo estable.",
  },
  {
  title: "Carga y descarga simplificadas",
  text: "El sistema de rodillos facilita el cambio de materiales y reduce el esfuerzo operativo durante la carga y descarga.",
  },
  ],
  consultationNotes: [
  "Tipos, anchos y características de los materiales flexibles a imprimir.",
  "Necesidad de tinta blanca para sustratos transparentes, coloreados u oscuros.",
  "Interés en trabajar con uno o dos rollos simultáneamente.",
  "Volumen mensual, velocidad y resolución requeridos.",
  "Software RIP disponible dentro del flujo de producción.",
  "Espacio, potencia eléctrica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 3,
  },
  {
  id: "allwin-ep1600-uv",
  name: "Allwin EP1600 UV",
  brand: "Allwin",
  family: "impresion-uv",
  subgroup: "uv-rollo-a-rollo",
  shortDescription: "Impresora UV rollo a rollo de 1,60 metros, disponible con 2 o 4 cabezales Epson i3200-U1 y configuraciones con blanco, barniz y colores especiales.",
  longDescription: "La Allwin EP1600 UV es una impresora UV rollo a rollo compacta orientada a comunicación visual y personalización sobre materiales flexibles. Está disponible en las versiones EP1602 UV, con 2 cabezales Epson i3200-U1, y EP1604 UV, con 4 cabezales, alcanzando hasta 42 m²/h según la configuración. Trabaja con tinta UV LED y admite CMYK, blanco, barniz y colores especiales opcionales. Su ancho efectivo de impresión de 1,60 metros permite producir sobre vinilos, lonas, papeles, telas no tejidas y otros flexibles en rollo. La impresión multicapa, los sistemas de detección y recuperación de boquillas, el control anti-banding y la caja de luz para pruebas backlight la convierten en una alternativa para talleres que buscan ampliar aplicaciones UV en un formato contenido.",
  metaDescription: "Impresora UV R2R Allwin EP1600 de 1,60 m con 2 o 4 cabezales Epson i3200, blanco, barniz y hasta 42 m²/h.",
  image: `${imageBase}/allwin-ep1600-uv-impresora-gran-formato.webp`,
  video: "https://www.youtube.com/embed/3ctnPJjiyGc",
  pdf: `${pdfBase}/Allwin-EP1600-UV.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Gráfica sobre vinilo",
  text: "Permite producir adhesivos, señalización, decoración y otras aplicaciones sobre vinilos flexibles en rollo.",
  },
  {
  title: "Lonas y banners",
  text: "Puede utilizarse para cartelería, publicidad y gráficos sobre lonas compatibles con impresión UV LED.",
  },
  {
  title: "Papeles y telas no tejidas",
  text: "Admite papeles, telas no tejidas y otros sustratos flexibles de hasta 3 mm de espesor.",
  },
  {
  title: "Aplicaciones backlight",
  text: "La caja de luz integrada permite visualizar y controlar trabajos retroiluminados durante la producción.",
  },
  {
  title: "Impresión multicapa",
  text: "Puede combinar capas de color, blanco y barniz para generar fondos cubritivos y efectos especiales.",
  },
  {
  title: "Colores especiales",
  text: "Admite configuraciones opcionales con magenta flúo, amarillo flúo, naranja, verde, violeta y rojo.",
  },
  ],
  features: [
  {
  title: "Versiones EP1602 y EP1604 UV",
  text: "La EP1602 UV incorpora 2 cabezales y la EP1604 UV utiliza 4 cabezales Epson i3200-U1.",
  },
  {
  title: "Velocidad de hasta 42 m²/h",
  text: "La EP1602 UV alcanza hasta 21 m²/h y la EP1604 UV llega hasta 42 m²/h en modo de velocidad.",
  },
  {
  title: "Resolución de hasta 2400 dpi",
  text: "Ofrece modos de impresión de 1200, 1800 y 2400 dpi con un tamaño de gota de 3,2 pl.",
  },
  {
  title: "Ancho de impresión de 1,60 metros",
  text: "Admite sustratos de hasta 1,62 metros y un ancho efectivo de impresión de hasta 1,60 metros.",
  },
  {
  title: "Impresión multicapa UV",
  text: "Permite distintas combinaciones de CMYK, blanco y barniz según la versión y la aplicación requerida.",
  },
  {
  title: "Control de boquillas y anti-banding",
  text: "Los sistemas ANCU y ANRS detectan y recuperan boquillas faltantes, mientras que AABS ayuda a reducir el bandeo.",
  },
  {
  title: "Protección y curado",
  text: "Integra limpieza automática, sistema anticolisión y lámpara UV de alto rendimiento para el curado de la tinta.",
  },
  ],
  consultationNotes: [
  "Modelo requerido: EP1602 UV o EP1604 UV.",
  "Tipo de material, ancho, espesor y peso de los rollos.",
  "Necesidad de tinta blanca, barniz o colores especiales.",
  "Aplicaciones previstas: gráfica general, backlight o impresión multicapa.",
  "Volumen mensual y velocidad de producción esperada.",
  "Software RIP, espacio y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 4,
  },

  /* =======================================================
     IMPRESIÓN UV — DTF UV
     ======================================================= */

  {
  id: "hd-digital-u301d",
  name: "HD Digital U301D",
  brand: "HD Digital",
  family: "impresion-uv",
  subgroup: "uv-dtf",
  shortDescription: "Impresora UV DTF de 33 cm con cabezal Epson i3200-U1HD, configuración CMYK, blanco y barniz, apta para etiquetas UV comunes y aplicaciones 3D sobre indumentaria.",
  longDescription: "La HD Digital U301D es una impresora UV DTF compacta de 33 cm diseñada para producir etiquetas transferibles con tinta CMYK, blanco y barniz. Incorpora un cabezal Epson i3200-U1HD y permite trabajar tanto con etiquetas UV comunes para superficies lisas como con etiquetas UV 3D destinadas a prendas y accesorios textiles. En la aplicación 3D, la impresión puede construirse en varias capas para generar relieves ajustables de entre 0,1 y 5 mm, que luego se transfieren mediante plancha térmica. El equipo integra curado UV LED refrigerado por aire, purificador, eliminador de estática, panel táctil LCD y sistema RIP Devstudio o RIIN. Por su formato y enfoque, puede evaluarse en talleres de personalización, indumentaria, merchandising y producción de etiquetas especiales de bajo volumen.",
  metaDescription: "Impresora UV DTF HD Digital U301D de 33 cm con Epson i3200-U1HD, blanco, barniz y etiquetas UV 3D para indumentaria.",
  image: `${imageBase}/hd-digital-dtf-uv-u301d.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-U301D.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Etiquetas UV 3D para indumentaria",
  text: "Permite producir logos y apliques con relieve para prendas, gorras y otros artículos textiles mediante transferencia con plancha térmica.",
  },
  {
  title: "Etiquetas UV comunes",
  text: "Puede generar transferencias adhesivas para tazas, botellas, placas, artículos promocionales y otras superficies lisas.",
  },
  {
  title: "Logos con relieve",
  text: "La impresión multicapa permite crear efectos tridimensionales con espesores ajustables de 0,1 a 5 mm.",
  },
  {
  title: "Personalización de prendas",
  text: "Resulta útil para incorporar insignias, escudos, marcas y diseños especiales sobre telas de indumentaria.",
  },
  {
  title: "Merchandising personalizado",
  text: "Puede utilizarse para decorar objetos promocionales compatibles mediante el proceso de pegar y retirar el film.",
  },
  {
  title: "Series cortas y diseños variables",
  text: "Su formato compacto permite evaluar producciones personalizadas y pedidos de bajo volumen sin necesidad de fabricar moldes.",
  },
  ],
  features: [
  {
  title: "Cabezal Epson i3200-U1HD",
  text: "Incorpora un cabezal Epson i3200-U1HD para imprimir CMYK, blanco y barniz sobre film UV.",
  },
  {
  title: "Ancho de impresión de hasta 33 cm",
  text: "Trabaja con materiales de impresión dentro de un ancho máximo de 330 mm.",
  },
  {
  title: "Resolución de hasta 720 × 2400 dpi",
  text: "Ofrece modos de impresión de 720 × 1200, 720 × 1800 y 720 × 2400 dpi.",
  },
  {
  title: "Relieve ajustable de hasta 5 mm",
  text: "La aplicación UV 3D permite construir capas con un espesor comprendido entre 0,1 y 5 mm.",
  },
  {
  title: "Curado UV LED integrado",
  text: "Incluye un sistema UV LED refrigerado por aire para el curado de la tinta durante el proceso.",
  },
  {
  title: "Control ambiental incorporado",
  text: "Integra purificador y eliminador de estática dentro de la máquina para acompañar la estabilidad del trabajo.",
  },
  {
  title: "Operación mediante panel táctil",
  text: "Dispone de panel LCD táctil, placa Hoson y compatibilidad con los programas RIP Devstudio y RIIN.",
  },
  ],
  consultationNotes: [
  "Aplicación principal: etiquetas UV comunes, etiquetas 3D para textiles o producción mixta.",
  "Tipo de prendas, objetos o superficies sobre los que se realizará la transferencia.",
  "Espesor de relieve requerido para las etiquetas UV 3D.",
  "Volumen mensual y nivel de detalle esperado.",
  "Disponibilidad de plancha térmica para las aplicaciones textiles.",
  "Espacio, voltaje y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "textil"],
  order: 1,
  },
  {
  id: "hd-digital-u604",
  name: "HD Digital U604",
  brand: "HD Digital",
  family: "impresion-uv",
  subgroup: "uv-dtf",
  shortDescription: "Impresora UV DTF de 60 cm con 4 cabezales Epson i3200-U1, preparada para producir transferencias con blanco, barniz y efectos foil dorado o plateado.",
  longDescription: "La HD Digital U604 es una impresora UV DTF de 60 cm orientada a la producción de etiquetas transferibles para personalización, comunicación visual y artículos promocionales. Incorpora 4 cabezales Epson i3200-U1 y trabaja con pegamento, tinta blanca, CMYK, barniz y barniz dorado, permitiendo generar efectos foil dorados o plateados en una sola pasada. Admite film A blanco, film A transparente y film UV PET, con una velocidad informada de hasta 5 m²/h en 8 pasadas. Integra circulación y agitación automática de tinta blanca, mesa de vacío, rodillo de prensado térmico, rebobinado con doble motor, purificador, chiller UV LED y eliminadores de estática. Por su configuración, puede evaluarse en talleres que producen calcomanías UV, logotipos, etiquetas decorativas y transferencias especiales para superficies rígidas o lisas.",
  metaDescription: "Impresora UV DTF HD Digital U604 de 60 cm con 4 cabezales Epson i3200-U1 y efectos foil dorado o plateado.",
  image: `${imageBase}/hd-digital-u604-dtf-uv.webp`,
  video: "https://www.youtube.com/embed/2RE0C0jY9t8",
  pdf: `${pdfBase}/HD-Digital-U604.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Etiquetas UV transferibles",
  text: "Permite producir calcomanías y gráficos transferibles para superficies rígidas o lisas mediante films UV compatibles.",
  },
  {
  title: "Efectos foil dorado y plateado",
  text: "Puede generar acabados metálicos dorados o plateados en una sola pasada para logotipos, marcas y piezas decorativas.",
  },
  {
  title: "Personalización de objetos",
  text: "Resulta útil para decorar botellas, envases, placas, acrílicos, artículos promocionales y otros objetos compatibles.",
  },
  {
  title: "Logotipos y señalización",
  text: "Puede utilizarse para producir marcas, identificadores y elementos gráficos con blanco, color, barniz y efectos metálicos.",
  },
  {
  title: "Etiquetas sobre materiales transparentes",
  text: "El uso de film transparente y tinta blanca permite crear diseños para objetos claros, transparentes o de color.",
  },
  {
  title: "Series cortas y producción variable",
  text: "Su formato permite abordar pedidos personalizados, diseños variables y producciones de volumen medio.",
  },
  ],
  features: [
  {
  title: "Cuatro cabezales Epson i3200-U1",
  text: "Incorpora 4 cabezales Epson i3200-U1 para gestionar pegamento, blanco, CMYK y barnices especiales.",
  },
  {
  title: "Ancho de impresión de hasta 60 cm",
  text: "Trabaja con films UV dentro de un ancho máximo de impresión de 600 mm.",
  },
  {
  title: "Resolución de 720 × 2400 dpi",
  text: "Ofrece una resolución informada de 720 × 2400 dpi para trabajos de detalle y aplicaciones decorativas.",
  },
  {
  title: "Velocidad de hasta 5 m²/h",
  text: "La ficha informa una productividad de 5 m²/h en modo de 8 pasadas.",
  },
  {
  title: "Efecto metálico en una pasada",
  text: "La configuración con barniz dorado permite producir acabados foil dorados o plateados dentro del mismo proceso.",
  },
  {
  title: "Gestión automática de tinta blanca",
  text: "Integra circulación y agitación automática, display de volumen y alarma de nivel para estabilizar el suministro.",
  },
  {
  title: "Sistema integrado de producción",
  text: "Incluye vacío automático, prensado térmico, rebobinado con doble motor, sensor de papel, chiller UV LED y control antiestático.",
  },
  ],
  consultationNotes: [
  "Tipo de etiquetas, objetos y superficies sobre los que se aplicarán las transferencias.",
  "Necesidad de efectos foil dorado, plateado, barniz o tinta blanca.",
  "Tipo y ancho de film UV previsto para la producción.",
  "Volumen mensual y velocidad requerida.",
  "Software RIP disponible dentro del flujo de trabajo.",
  "Espacio, potencia eléctrica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 2,
  },

  /* =======================================================
     MESAS DE CORTE
     ======================================================= */

  {
  id: "iecho-ak4",
  name: "iECHO AK4",
  brand: "iECHO",
  family: "corte-digital",
  subgroup: "mesas-corte",
  shortDescription: "Sistema de corte digital con áreas de trabajo de hasta 2500 × 2100 mm, velocidad máxima de 1500 mm/s y sujeción por vacío.",
  longDescription: "La iECHO AK4 es una mesa de corte digital desarrollada para trabajos que requieren precisión, estabilidad y capacidad para procesar piezas de gran formato. Está disponible en los modelos AK4-2516, con un área de corte de 2500 × 1600 mm, y AK4-2521, con una superficie de 2500 × 2100 mm. Alcanza una velocidad máxima de corte de 1500 mm/s, admite materiales de hasta 50 mm de espesor y ofrece una precisión informada de 0,1 mm. Su sistema de sujeción por vacío ayuda a mantener el material estable durante el proceso. Puede evaluarse en empresas de comunicación visual que necesiten incorporar corte digital para terminación, prototipado y producción de piezas personalizadas.",
  metaDescription: "Mesa de corte digital iECHO AK4 con áreas de hasta 2500 × 2100 mm, velocidad de 1500 mm/s y sujeción por vacío.",
  image: `${imageBase}/iecho-ak4-mesa-corte.webp`,
  video: null,
  pdf: `${pdfBase}/iECHO-AK4.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Terminación de piezas impresas",
  text: "Puede incorporarse al flujo de producción para realizar el corte digital de piezas gráficas después de la impresión.",
  },
  {
  title: "Corte de gran formato",
  text: "Sus áreas de trabajo permiten procesar diseños y piezas de dimensiones amplias dentro de una mesa plana.",
  },
  {
  title: "Prototipos y muestras",
  text: "Resulta útil para producir prototipos, pruebas de diseño y series cortas sin depender de matrices de corte convencionales.",
  },
  {
  title: "Piezas personalizadas",
  text: "Permite abordar trabajos con formas variables y diseños digitales adaptados a cada pedido.",
  },
  {
  title: "Producción seriada",
  text: "Su velocidad y sistema de sujeción pueden evaluarse para trabajos repetitivos que requieran estabilidad durante el corte.",
  },
  {
  title: "Corte de materiales de distinto espesor",
  text: "Admite materiales de hasta 50 mm, sujeto a la herramienta y configuración seleccionadas para cada aplicación.",
  },
  ],
  features: [
  {
  title: "Dos áreas de corte disponibles",
  text: "La AK4-2516 ofrece una superficie de 2500 × 1600 mm y la AK4-2521 amplía el área a 2500 × 2100 mm.",
  },
  {
  title: "Velocidad de hasta 1500 mm/s",
  text: "El sistema alcanza una velocidad máxima de corte informada de 1500 mm por segundo.",
  },
  {
  title: "Espesor de hasta 50 mm",
  text: "Puede trabajar con materiales de hasta 50 mm de espesor, según la herramienta y el proceso requeridos.",
  },
  {
  title: "Precisión de corte de 0,1 mm",
  text: "La ficha técnica informa una precisión de corte de 0,1 mm.",
  },
  {
  title: "Sujeción por vacío",
  text: "La mesa utiliza un sistema de vacío para mantener el material fijo durante el proceso de corte.",
  },
  {
  title: "Compatibilidad DXF y HPGL",
  text: "Admite archivos en formatos DXF y HPGL para integrar diseños digitales al flujo de producción.",
  },
  {
  title: "Bomba de vacío de 9 kW",
  text: "El sistema de sujeción está respaldado por una bomba de vacío con potencia informada de 9 kW.",
  },
  ],
  consultationNotes: [
  "Modelo requerido según el área de corte: AK4-2516 o AK4-2521.",
  "Tipo, dimensiones y espesor de los materiales a procesar.",
  "Herramientas necesarias según el tipo de corte y terminación.",
  "Volumen mensual y velocidad de producción esperada.",
  "Formatos de archivo y software utilizados en el flujo de diseño.",
  "Espacio, alimentación eléctrica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 1,
  },
  {
  id: "iecho-bk4",
  name: "iECHO BK4",
  brand: "iECHO",
  family: "corte-digital",
  subgroup: "mesas-corte",
  shortDescription: "Sistema de corte digital de alta velocidad con áreas de hasta 2500 × 1600 mm, velocidad máxima de 1800 mm/s y múltiples herramientas configurables.",
  longDescription: "La iECHO BK4 es una mesa de corte digital automatizada diseñada para procesar una o varias capas con operaciones de corte completo, medio corte, fresado, ranurado en V, plegado y marcado. Está disponible en cuatro formatos de trabajo, desde 1300 × 1200 mm hasta 2500 × 1600 mm, y alcanza una velocidad máxima de 1800 mm/s con una precisión informada de 0,1 mm. Su sistema modular permite seleccionar herramientas específicas para vinilo, textiles, cuero, cartón corrugado, paneles sándwich, espumas, materiales compuestos y otros sustratos. La mesa de vacío con zonas inteligentes, el sistema de transporte continuo y las opciones de alimentación en rollo permiten evaluarla en empresas de comunicación visual, indumentaria, mobiliario, packaging y producción industrial que requieren flexibilidad y automatización en la terminación.",
  metaDescription: "Mesa de corte digital iECHO BK4 con velocidad de 1800 mm/s, áreas de hasta 2500 × 1600 mm y herramientas modulares.",
  image: `${imageBase}/iecho-bk4-sistema-de-corte.webp`,
  video: "https://www.youtube.com/embed/mvtb1eoyJOc",
  pdf: `${pdfBase}/iECHO-BK4.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Cartelería y gráfica",
  text: "Permite cortar vinilos, materiales impresos, placas y otros sustratos utilizados en señalización y comunicación visual.",
  },
  {
  title: "Textil e indumentaria",
  text: "Puede trabajar con materiales tejidos mediante herramientas rotativas y sistemas de alimentación continua.",
  },
  {
  title: "Packaging y cartón",
  text: "Admite corte, hendido, ranurado en V y procesamiento de cartón corrugado, cartón grueso y paneles tipo sándwich.",
  },
  {
  title: "Cuero y tapicería",
  text: "Puede utilizarse para cortar cuero, materiales para muebles tapizados, bolsos y otras piezas de formas variables.",
  },
  {
  title: "Materiales compuestos",
  text: "Las herramientas disponibles permiten evaluar el corte de fibra de vidrio, aramida, espumas y otros materiales técnicos.",
  },
  {
  title: "Producción continua en rollo",
  text: "El sistema de transporte inteligente coordina el avance, el corte y la recolección para tiradas largas.",
  },
  ],
  features: [
  {
  title: "Cuatro formatos de mesa",
  text: "Está disponible en versiones BK4-1312, BK4-2012, BK4-2513 y BK4-2516, con áreas de hasta 2500 × 1600 mm.",
  },
  {
  title: "Velocidad de hasta 1800 mm/s",
  text: "El módulo de control de movimiento IECHOMC permite alcanzar una velocidad máxima informada de 1800 mm/s.",
  },
  {
  title: "Precisión de corte de 0,1 mm",
  text: "La ficha técnica informa una precisión de corte de 0,1 mm y capacidad para materiales de hasta 50 mm de espesor.",
  },
  {
  title: "Herramientas modulares",
  text: "Admite cuchillas universales, oscilantes, rotativas, herramientas de fresado, medio corte, plegado y ranurado en V.",
  },
  {
  title: "Vacío inteligente",
  text: "La mesa de aluminio incorpora zonas de vacío que ajustan automáticamente la potencia según el tamaño del material.",
  },
  {
  title: "Transporte y desenrollado configurables",
  text: "Puede incorporar distintos sistemas de alimentación y desenrollado para materiales en hojas o rollos.",
  },
  {
  title: "Estructura reforzada",
  text: "El bastidor utiliza acero de 12 mm, refuerzo diagonal en el pórtico y componentes diseñados para mejorar estabilidad y durabilidad.",
  },
  ],
  consultationNotes: [
  "Modelo requerido según el área efectiva de corte.",
  "Tipo, formato, espesor y presentación de los materiales a procesar.",
  "Operaciones necesarias: corte, medio corte, fresado, plegado o ranurado en V.",
  "Herramientas y sistema de alimentación requeridos para cada aplicación.",
  "Volumen mensual y necesidad de producción continua en rollo.",
  "Espacio, alimentación eléctrica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "textil", "packaging"],
  order: 2,
  },
  {
  id: "iecho-tk4s",
  name: "iECHO TK4S",
  brand: "iECHO",
  family: "corte-digital",
  subgroup: "mesas-corte",
  shortDescription: "Sistema de corte digital de gran formato con 11 modelos, áreas de hasta 550 × 320 cm, velocidad máxima de 1500 mm/s y múltiples herramientas configurables.",
  longDescription: "La iECHO TK4S es una plataforma de corte digital de gran formato orientada a procesos automáticos de corte completo, medio corte, grabado, plegado, ranurado y marcado. La serie ofrece 11 modelos con áreas de trabajo desde 150 × 160 cm hasta 550 × 320 cm, configuraciones de viga simple o doble y sistemas de vacío adaptables al tamaño del equipo. Su cámara CCD permite el posicionamiento automático sobre materiales impresos, mientras que el sistema AKI controla la profundidad de las herramientas. Puede incorporar cuchillas universales, oscilantes, rotativas, de medio corte, plegado, corte en V y fresado. Por su escala, modularidad y capacidad para trabajar materiales de hasta 50 mm, puede evaluarse en empresas de comunicación visual, textil, mobiliario, materiales compuestos y packaging con necesidades de corte variable y alta productividad.",
  metaDescription: "Mesa de corte iECHO TK4S con 11 formatos, áreas de hasta 550 × 320 cm, cámara CCD y velocidad de 1500 mm/s.",
  image: `${imageBase}/iecho-tk4s-mesa-corte-digital.webp`,
  video: "https://www.youtube.com/embed/QsCql_SNT68",
  pdf: `${pdfBase}/Serie-TK4S-iecho.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Cartelería y gráfica",
  text: "Permite realizar corte de contorno, medio corte, fresado y marcado sobre piezas impresas, vinilos, placas y otros materiales gráficos.",
  },
  {
  title: "Textil e indumentaria",
  text: "Puede configurarse con herramienta rotativa para cortar telas y otros materiales tejidos con menor fuerza de arrastre.",
  },
  {
  title: "Packaging y materiales corrugados",
  text: "Admite plegado, ranurado en V y corte de cartón, materiales corrugados y paneles tipo sándwich.",
  },
  {
  title: "Muebles y tapicería",
  text: "Puede utilizarse para procesar telas, cuero, espumas y otros materiales empleados en mobiliario y tapicería.",
  },
  {
  title: "Materiales rígidos y compuestos",
  text: "Las opciones de fresado y herramientas oscilantes permiten trabajar con materiales duros, espumosos y compuestos de distinto espesor.",
  },
  {
  title: "Producción continua",
  text: "El sistema de transporte inteligente permite coordinar corte y recolección para trabajos prolongados y materiales en rollo.",
  },
  ],
  features: [
  {
  title: "Once modelos disponibles",
  text: "La serie abarca áreas de corte desde 1500 × 1600 mm hasta 5500 × 3200 mm, con configuraciones de haz único o doble.",
  },
  {
  title: "Velocidad de hasta 1500 mm/s",
  text: "El sistema alcanza una velocidad máxima de corte informada de 1500 mm por segundo.",
  },
  {
  title: "Precisión de corte de 0,1 mm",
  text: "La ficha informa una precisión de 0,1 mm y capacidad para materiales de hasta 50 mm de espesor.",
  },
  {
  title: "Posicionamiento mediante cámara CCD",
  text: "La cámara de alta precisión detecta la posición del material impreso y ayuda a corregir desvíos durante el corte de contorno.",
  },
  {
  title: "Herramientas diversificadas",
  text: "Puede incorporar herramientas UCT, KCT, EOT, POT, PRT, RZ, CTT y V-Cut para distintas operaciones y materiales.",
  },
  {
  title: "Sistema AKI y control de movimiento",
  text: "El sistema AKI ajusta la profundidad de la cuchilla y CUTTERSERVER optimiza los recorridos y movimientos del cabezal.",
  },
  {
  title: "Configuración modular",
  text: "Admite áreas de trabajo ampliables, viga doble, diferentes bombas de vacío y sistemas de transporte según el proyecto.",
  },
  ],
  consultationNotes: [
  "Modelo y área de corte requeridos según el tamaño máximo de las piezas.",
  "Tipo, formato, espesor y presentación de los materiales a procesar.",
  "Operaciones necesarias: corte, medio corte, fresado, plegado, grabado o ranurado en V.",
  "Herramientas y configuración de viga simple o doble necesarias.",
  "Necesidad de cámara CCD y sistema de transporte continuo.",
  "Espacio, alimentación eléctrica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "textil", "packaging"],
  order: 3,
  },
  {
  id: "iecho-bk3",
  name: "iECHO Serie BK3",
  brand: "iECHO",
  family: "corte-digital",
  subgroup: "mesas-corte",
  shortDescription: "Mesa de corte digital de alta velocidad con cámara CCD, transporte continuo y áreas de trabajo de hasta 2500 × 1700 mm.",
  longDescription: "La iECHO Serie BK3 es una plataforma de corte digital orientada a la fabricación de muestras, tiradas cortas y producción continua en comunicación visual y packaging. Puede realizar corte completo, medio corte, fresado, plegado y marcado, con una velocidad máxima de 1500 mm/s y una precisión informada de 0,1 mm. Está disponible en los modelos BK3-1713, BK3-2513 y BK3-2517, con áreas de trabajo de hasta 2500 × 1700 mm. Su cámara CCD permite registrar materiales impresos y compensar desvíos o deformaciones, mientras que el sistema de transporte inteligente coordina alimentación, corte y recolección. La variedad de herramientas disponibles permite procesar vinilos, películas, papeles, cartones, materiales corrugados, telas, espumas y otros sustratos de hasta 50 mm, según la configuración seleccionada.",
  metaDescription: "Mesa de corte digital iECHO BK3 con cámara CCD, velocidad de 1500 mm/s y áreas de hasta 2500 × 1700 mm.",
  image: `${imageBase}/serie-bk3-iecho-mesa-de-corte.webp`,
  video: "https://www.youtube.com/embed/XfZjQzXRLIA",
  pdf: `${pdfBase}/Serie-Bk3-iecho.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Terminación de gráfica impresa",
  text: "Permite realizar corte de contorno y medio corte sobre vinilos, películas, papeles y otras piezas impresas.",
  },
  {
  title: "Packaging y prototipos",
  text: "Puede utilizarse para producir muestras, cajas, exhibidores y piezas estructurales mediante corte, plegado y ranurado.",
  },
  {
  title: "Cartón y materiales corrugados",
  text: "Admite corte, hendido y procesamiento en V sobre cartón, corrugados y tableros tipo sándwich.",
  },
  {
  title: "Corte de telas",
  text: "La herramienta rotativa DRT permite procesar telas y otros materiales flexibles compatibles.",
  },
  {
  title: "Fresado de materiales",
  text: "El router RZ permite trabajar materiales duros y blandos mediante fresado de alta velocidad.",
  },
  {
  title: "Producción continua",
  text: "El sistema de transporte coordina alimentación, corte y recolección para piezas largas y trabajos repetitivos.",
  },
  ],
  features: [
  {
  title: "Tres modelos disponibles",
  text: "La serie incluye los modelos BK3-1713, BK3-2513 y BK3-2517, con áreas de corte de hasta 2500 × 1700 mm.",
  },
  {
  title: "Velocidad de hasta 1500 mm/s",
  text: "Los cabezales alcanzan una velocidad máxima de corte informada de 1500 mm por segundo.",
  },
  {
  title: "Precisión de corte de 0,1 mm",
  text: "La ficha informa una precisión de 0,1 mm y capacidad para materiales de hasta 50 mm de espesor.",
  },
  {
  title: "Posicionamiento con cámara CCD",
  text: "La cámara de alta precisión registra piezas impresas y ayuda a corregir desviaciones o deformaciones del material.",
  },
  {
  title: "Herramientas configurables",
  text: "Admite herramientas EOT, UCT, KCT, RZ, DRT, V-Cut, CTT y POT para distintas operaciones y materiales.",
  },
  {
  title: "Mesa con sujeción por vacío",
  text: "La mesa de aluminio de aviación incorpora succión regional para mantener estable el material durante el corte.",
  },
  {
  title: "Transporte y recolección automáticos",
  text: "El sistema continuo reduce la intervención manual al coordinar la alimentación, el corte y la salida del material.",
  },
  ],
  consultationNotes: [
  "Modelo requerido según el área máxima de corte.",
  "Tipo, formato y espesor de los materiales a procesar.",
  "Operaciones necesarias: corte, medio corte, fresado, plegado o marcado.",
  "Herramientas requeridas para cada aplicación.",
  "Necesidad de cámara CCD y sistema de transporte continuo.",
  "Espacio, potencia eléctrica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "packaging"],
  order: 4,
  },
  {
  id: "kartech-kh1316",
  name: "Kartech KH-1316",
  brand: "Kartech",
  family: "corte-digital",
  subgroup: "prototipado-corte",
  shortDescription: "Plotter de corte cama plana de 1300 × 1600 mm para prototipado, corte de contornos y producción personalizada sin matrices físicas.",
  longDescription: "La Kartech KH-1316 es una mesa de corte compacta orientada a estudios de packaging, imprentas digitales, talleres gráficos y áreas de desarrollo de muestras. Permite realizar prototipos de cajas, corte de contornos impresos, stickers, etiquetas y piezas personalizadas en tiradas pequeñas o medianas sin utilizar troqueles físicos. Su área de corte de 1300 × 1600 mm, el accionamiento por servomotores y la mesa de aluminio en una sola pieza están pensados para ofrecer estabilidad y precisión en trabajos de formato contenido. Puede trabajar con film reflectivo, papeles especiales y otros materiales flexibles compatibles, utilizando mesa de vacío o base adhesiva para la sujeción. Por su formato y prestaciones, resulta adecuada para empresas que buscan incorporar muestreo rápido y terminación digital sin avanzar hacia una línea industrial de mayor escala.",
  metaDescription: "Plotter de corte Kartech KH-1316 de 1300 × 1600 mm para prototipos de packaging, contornos gráficos y producción personalizada.",
  image: `${imageBase}/mesa-corte-kartech-kh1316.webp`,
  video: null,
  pdf: `${pdfBase}/Kartech-KH-1316.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Prototipado de packaging",
  text: "Permite desarrollar muestras y pruebas de cajas personalizadas sin necesidad de fabricar matrices de corte.",
  },
  {
  title: "Corte de contornos gráficos",
  text: "Puede utilizarse para terminar piezas impresas siguiendo formas y recorridos definidos digitalmente.",
  },
  {
  title: "Stickers y etiquetas",
  text: "Resulta útil para el corte de adhesivos, etiquetas y piezas gráficas de tiradas cortas o variables.",
  },
  {
  title: "Cajas personalizadas",
  text: "Puede producir cajas de cartón y muestras estructurales para presentación, validación y series de menor volumen.",
  },
  {
  title: "Papeles y films especiales",
  text: "Admite film reflectivo, papeles especiales y otros materiales flexibles compatibles con su rango de corte.",
  },
  {
  title: "Producción sin troquel",
  text: "Permite resolver trabajos personalizados y cambios frecuentes de diseño sin recurrir a herramientas físicas dedicadas.",
  },
  ],
  features: [
  {
  title: "Área de corte de 1300 × 1600 mm",
  text: "La mesa ofrece una superficie útil de trabajo de 1300 × 1600 mm.",
  },
  {
  title: "Velocidad de hasta 100 m/min",
  text: "La ficha informa una velocidad máxima de corte de 100 metros por minuto.",
  },
  {
  title: "Presión de hasta 600 gf",
  text: "Trabaja con una presión máxima de corte de 600 gf, equivalente a 5,8 N, dividida en ocho niveles.",
  },
  {
  title: "Profundidad de corte de hasta 1 mm",
  text: "El rango de profundidad informado se extiende desde 0,03 hasta 1 mm.",
  },
  {
  title: "Accionamiento por servomotores",
  text: "El sistema servo está orientado a lograr movimientos más suaves, silenciosos y estables durante el corte.",
  },
  {
  title: "Sujeción por vacío o base adhesiva",
  text: "El material puede fijarse mediante mesa de vacío o base adhesiva, según el tipo de trabajo.",
  },
  {
  title: "Dos porta herramientas",
  text: "Incluye un porta cuchilla y un porta lápiz, con compatibilidad para archivos HP-GL y PLT mediante el software K-cut.",
  },
  ],
  consultationNotes: [
  "Tipo, formato y espesor de los materiales a cortar.",
  "Aplicación principal: prototipado, etiquetas, contornos o cajas personalizadas.",
  "Volumen mensual y tamaño habitual de las piezas.",
  "Necesidad de trabajar con mesa de vacío o base adhesiva.",
  "Compatibilidad del flujo de diseño con archivos HP-GL o PLT.",
  "Espacio, alimentación eléctrica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "packaging"],
  order: 1,
  },
  {
  id: "kartech-serie-gk",
  name: "Kartech Serie GK",
  brand: "Kartech",
  family: "corte-digital",
  subgroup: "prototipado-corte",
  shortDescription: "Sistema de corte industrial con transmisión por cremallera, áreas de hasta 3200 × 3000 mm y versiones reforzadas para materiales de hasta 120 mm.",
  longDescription: "La Kartech Serie GK es una línea de mesas de corte industrial desarrollada para procesar materiales gruesos, rígidos y de gran formato. A diferencia de los sistemas de transmisión por correa, utiliza engranaje y cremallera para mejorar la velocidad de desplazamiento, la estabilidad en recorridos largos y la resistencia mecánica en trabajos intensivos. Está disponible en formatos de 1600 × 2500 mm, 2500 × 4000 mm y 3200 × 3000 mm, con versiones estándar para espesores de hasta 50 mm y versiones H con eje Z reforzado para materiales de hasta 120 mm. Puede incorporar cuchilla de arrastre, herramienta oscilante, fresador, medio corte, corte en V, herramienta circular, rueda de hendido y sensor de altura. Por su configuración, puede evaluarse en comunicación visual, prototipado, packaging, fabricación de paneles y procesamiento de MDF, Dibond, PVC rígido, acrílico, materiales compuestos y placas técnicas.",
  metaDescription: "Mesa de corte industrial Kartech Serie GK con transmisión por cremallera, áreas de hasta 3200 × 3000 mm y espesores de hasta 120 mm.",
  image: `${imageBase}/sistema-corte-kartech-serie-gk.webp`,
  video: "https://www.youtube.com/embed/asiB0_u3IQ8",
  pdf: `${pdfBase}/Kartech-Serie-GK.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Corte de placas rígidas",
  text: "Permite procesar MDF, Dibond, PVC rígido, acrílico grueso y otras placas utilizadas en comunicación visual y fabricación.",
  },
  {
  title: "Fresado y mecanizado",
  text: "El spindle de alta potencia permite realizar cortes profundos, rebajes y mecanizados sobre materiales rígidos compatibles.",
  },
  {
  title: "Packaging y estructuras",
  text: "Las herramientas de hendido y corte en V permiten desarrollar cajas, displays y estructuras que requieren plegado posterior.",
  },
  {
  title: "Corte de contornos",
  text: "La cuchilla de arrastre y la cámara CCD permiten trabajar sobre vinilos, films y piezas impresas con registro digital.",
  },
  {
  title: "Textiles y materiales técnicos",
  text: "La herramienta circular puede utilizarse para el corte continuo de lonas, textiles y telas industriales.",
  },
  {
  title: "Paneles y materiales compuestos",
  text: "Las versiones H pueden evaluarse para paneles estructurales y materiales técnicos de hasta 120 mm de espesor.",
  },
  ],
  features: [
  {
  title: "Transmisión por engranaje y cremallera",
  text: "El sistema reemplaza la correa tradicional para mejorar la estabilidad, la precisión en recorridos largos y la durabilidad mecánica.",
  },
  {
  title: "Seis modelos disponibles",
  text: "La serie incluye los modelos GK-1625, GK-1625H, GK-2540, GK-2540H, GK-3230 y GK-3230H.",
  },
  {
  title: "Áreas de hasta 3200 × 3000 mm",
  text: "Está disponible con superficies de corte de 1600 × 2500, 2500 × 4000 y 3200 × 3000 mm.",
  },
  {
  title: "Espesor de hasta 120 mm",
  text: "Las versiones estándar admiten hasta 50 mm y las variantes H incorporan un eje Z reforzado para materiales de hasta 120 mm.",
  },
  {
  title: "Velocidad de hasta 80 m/min",
  text: "La ficha técnica informa una velocidad máxima de corte de 80 metros por minuto.",
  },
  {
  title: "Herramientas configurables",
  text: "Admite cuchilla de arrastre, EOT, fresador, medio corte, V-Cut, herramienta circular, hendido y sensor de altura.",
  },
  {
  title: "Cámara CCD y vacío",
  text: "Integra cámara CCD con precisión informada de 0,1 mm y sistema de sujeción por vacío.",
  },
  ],
  consultationNotes: [
  "Modelo requerido según el área de corte y el espesor máximo del material.",
  "Tipo, formato y composición de las placas o materiales a procesar.",
  "Operaciones necesarias: corte, fresado, medio corte, hendido o corte en V.",
  "Herramientas y cantidad de porta herramientas requeridas.",
  "Necesidad de cámara CCD para corte de contornos impresos.",
  "Espacio, alimentación trifásica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "packaging"],
  order: 2,
  },
  {
  id: "kartech-serie-kf",
  name: "Kartech Serie KF",
  brand: "Kartech",
  family: "corte-digital",
  subgroup: "prototipado-corte",
  shortDescription: "Sistema de corte plano con alimentación automática por vacío, orientado a packaging, displays, cartón y producciones gráficas cortas o medianas.",
  longDescription: "La Kartech Serie KF es una línea de mesas de corte plano desarrollada para packaging, displays, impresión digital, cartón y trabajos artesanales de escala productiva. Está disponible en los modelos KF-0912, con un área de corte de 900 × 1200 mm, y KF-1313, con una superficie de 1300 × 1300 mm. Su sistema de alimentación automática permite cargar pallets, elevar el material mediante vacío, separar hojas y detectar faltantes, reduciendo la intervención manual en trabajos repetitivos. Puede incorporar cuchilla de arrastre, herramienta oscilante eléctrica, fresador, medio corte, corte en V, herramienta circular, rueda de hendido y sensor de altura. Por su combinación de automatización, herramientas modulares y cámara CCD, puede evaluarse en empresas que producen cajas personalizadas, muestras de packaging, displays, tarjetería y piezas gráficas de tiradas cortas o medianas sin matrices físicas.",
  metaDescription: "Mesa de corte Kartech Serie KF con alimentación automática por vacío para packaging, displays y gráficos de hasta 1300 × 1300 mm.",
  image: `${imageBase}/mesa-corte-kartech-serie-kf.webp`,
  video: null,
  pdf: `${pdfBase}/Kartech-Serie-KF.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Cajas personalizadas",
  text: "Permite producir muestras, series cortas y cajas de cartón con corte, hendido y preparación para plegado.",
  },
  {
  title: "Prototipos de packaging",
  text: "Puede utilizarse para desarrollar y validar estructuras sin necesidad de fabricar matrices físicas.",
  },
  {
  title: "Displays publicitarios",
  text: "Admite corte y ranurado sobre cartón corrugado, placas livianas y otros materiales para exhibidores.",
  },
  {
  title: "Tarjetería y papelería",
  text: "La alimentación hoja por hoja permite abordar piezas de papel, cartulina y materiales gráficos en series repetitivas.",
  },
  {
  title: "Etiquetas y stickers",
  text: "La herramienta de medio corte permite procesar vinilos, láminas y materiales autoadhesivos sin atravesar el soporte.",
  },
  {
  title: "Producción automatizada de hojas",
  text: "El sistema de carga por vacío facilita trabajos continuos sobre materiales apilados y reduce la manipulación manual.",
  },
  ],
  features: [
  {
  title: "Dos formatos disponibles",
  text: "La KF-0912 ofrece un área de 900 × 1200 mm y la KF-1313 amplía la superficie a 1300 × 1300 mm.",
  },
  {
  title: "Alimentación automática por vacío",
  text: "El sistema carga hojas desde pallets, eleva el material, realiza la separación automática y detecta faltantes.",
  },
  {
  title: "Velocidad de hasta 80 m/min",
  text: "La ficha técnica informa una velocidad máxima de corte de 80 metros por minuto.",
  },
  {
  title: "Espesor de hasta 120 mm",
  text: "La KF-0912 admite hasta 50 mm y la KF-1313 permite trabajar materiales de hasta 120 mm.",
  },
  {
  title: "Herramientas modulares",
  text: "Puede incorporar cuchilla de arrastre, EOT, fresador, medio corte, V-Cut, herramienta circular, hendido y sensor de altura.",
  },
  {
  title: "Cámara CCD de 0,1 mm",
  text: "Integra cámara CCD con precisión informada de 0,1 mm para registro y corte de contornos.",
  },
  {
  title: "Sistema servo y guías japonesas",
  text: "Utiliza servomotores de alta gama y guías lineales japonesas para mantener estabilidad y precisión durante el trabajo.",
  },
  ],
  consultationNotes: [
  "Modelo requerido según el área y espesor máximo de corte.",
  "Tipo, formato y apilado de los materiales a procesar.",
  "Necesidad de alimentación automática hoja por hoja.",
  "Operaciones requeridas: corte, medio corte, fresado, hendido o V-Cut.",
  "Herramientas y cantidad de porta herramientas necesarias.",
  "Espacio, alimentación trifásica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "packaging"],
  order: 3,
  },
  {
  id: "kartech-serie-kt",
  name: "Kartech Serie KT",
  brand: "Kartech",
  family: "corte-digital",
  subgroup: "prototipado-corte",
  shortDescription: "Sistema de corte digital multifunción con alimentación automática por banda, áreas de hasta 2500 × 1600 mm y corte continuo en longitud ilimitada.",
  longDescription: "La Kartech Serie KT es una línea de mesas de corte digital orientada a talleres que procesan materiales rígidos y flexibles y necesitan combinar precisión, automatización y producción continua. Está disponible en cuatro formatos de trabajo, desde 900 × 1200 mm hasta 2500 × 1600 mm, e incorpora alimentación automática por banda con sistema de vacío para realizar cortes de longitud ilimitada. Puede trabajar con cartón, PVC, foamboard, placas KT, acrílico, aluminio, fibra, vinilos, adhesivos, paneles tipo nido de abeja y otros materiales compatibles. Su configuración estándar incluye herramienta oscilante de alta velocidad, herramienta universal, posicionamiento automático mediante cámara CCD y cursor AKI. Las opciones de medio corte, fresado, hendido, corte en V y procesamiento de foam permiten evaluarla en comunicación visual, packaging, producción textil y fabricación de piezas personalizadas.",
  metaDescription: "Mesa de corte Kartech Serie KT con banda automática, áreas de hasta 2500 × 1600 mm y corte continuo de materiales rígidos y flexibles.",
  image: `${imageBase}/sistema-corte-kartech-serie-kt.webp`,
  video: "https://www.youtube.com/embed/V_Ksb1Yldy4",
  pdf: `${pdfBase}/Kartech-Serie-KT.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Terminación de gráfica impresa",
  text: "Permite realizar corte de contorno y medio corte sobre vinilos, adhesivos, papeles y otras piezas impresas.",
  },
  {
  title: "Cartón y packaging",
  text: "Puede efectuar corte, hendido y ranurado en V sobre cartón, corrugados y placas destinadas a cajas y displays.",
  },
  {
  title: "Placas para comunicación visual",
  text: "Admite foamboard, placa KT, PVC, acrílico, aluminio y otros materiales utilizados en cartelería y exhibidores.",
  },
  {
  title: "Textiles y lonas",
  text: "La herramienta circular opcional permite procesar textiles, lonas y otros materiales técnicos flexibles.",
  },
  {
  title: "Producción continua en rollo",
  text: "La alimentación por banda permite realizar trabajos largos sin limitarse al tamaño físico de la mesa.",
  },
  {
  title: "Fresado y piezas estructurales",
  text: "El kit de fresado opcional permite abordar rebajes y cortes sobre materiales rígidos compatibles.",
  },
  ],
  features: [
  {
  title: "Cuatro áreas de corte disponibles",
  text: "La serie incluye los modelos KT-1625, KT-1325, KT-1313 y KT-0912, con superficies de hasta 2500 × 1600 mm.",
  },
  {
  title: "Velocidad de hasta 1800 mm/s",
  text: "La velocidad de trabajo se configura entre 300 y 1800 mm/s según el tipo de material.",
  },
  {
  title: "Corte de hasta 50 mm",
  text: "Admite materiales de hasta 50 mm de espesor, sujeto a la herramienta y al sustrato seleccionado.",
  },
  {
  title: "Alimentación automática por banda",
  text: "El sistema de vacío y transporte permite realizar corte continuo en longitud ilimitada.",
  },
  {
  title: "Posicionamiento mediante cámara CCD",
  text: "Integra cámara CCD y cursor AKI para registrar piezas impresas y facilitar el corte de contornos.",
  },
  {
  title: "Accionamiento servo",
  text: "Utiliza servomotores de alta gama y guías lineales japonesas para mejorar la estabilidad y precisión del movimiento.",
  },
  {
  title: "Herramientas configurables",
  text: "Puede incorporar lápiz, V-Cut, hendido, fresado, medio corte y herramienta para foam de hasta 50 mm.",
  },
  ],
  consultationNotes: [
  "Modelo requerido según el área máxima de corte.",
  "Tipo, formato, espesor y presentación de los materiales.",
  "Necesidad de producción continua mediante alimentación por banda.",
  "Operaciones requeridas: corte, medio corte, fresado, hendido o V-Cut.",
  "Herramientas y sistema de posicionamiento necesarios.",
  "Espacio, alimentación trifásica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "packaging"],
  order: 4,
  },

  /* =======================================================
     GRABADO Y CORTE LÁSER
     ======================================================= */

  {
  id: "unikonex-serie-ul-gs",
  name: "Unikonex Serie UL-GS",
  brand: "Unikonex",
  family: "laser",
  subgroup: "grabado-corte-laser",
  shortDescription: "Sistema láser CO₂ de 150 W con área de trabajo de 1300 × 900 mm para corte y grabado sobre acrílico, madera, papel, cartón y otros materiales compatibles.",
  longDescription: "La Unikonex Serie UL-GS es una solución de corte y grabado láser CO₂ orientada a comunicación visual, personalización y producción de piezas decorativas. El modelo UL-GS13090 ofrece un área de trabajo de 1300 × 900 mm, potencia de 150 W y una velocidad máxima de hasta 500 mm/s. Puede trabajar sobre acrílico, papel, cartón, madera y otros sustratos compatibles, generando cortes con bordes definidos y grabados de detalle sin utilizar herramientas mecánicas. Incorpora plataforma elevable, autoenfoque y posicionador de luz roja, y puede configurarse con superficie tipo panal o de cuchillas. La cámara CCD opcional permite leer marcas de registro, por lo que puede evaluarse para talleres gráficos, fabricantes de señalización, estudios de diseño y productores de artículos personalizados.",
  metaDescription: "Láser CO₂ Unikonex UL-GS13090 de 150 W y área de 1300 × 900 mm para corte y grabado de acrílico, madera, papel y cartón.",
  image: `${imageBase}/unikonex-serie-ul-gs-corte-laser.webp`,
  video: null,
  pdf: `${pdfBase}/Unikonex-Serie-UL-GS.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Letras y señalización",
  text: "Permite cortar y grabar acrílico, madera y otros materiales para cartelería, letras corpóreas y elementos de señalización.",
  },
  {
  title: "Objetos decorativos",
  text: "Puede utilizarse para producir adornos, figuras, piezas caladas y diseños personalizados en madera o acrílico.",
  },
  {
  title: "Packaging y papelería",
  text: "Resulta útil para cortar y grabar papel, cartón, etiquetas, estuches y piezas de presentación.",
  },
  {
  title: "Regalos personalizados",
  text: "Puede generar nombres, mensajes, imágenes y detalles grabados sobre objetos y materiales compatibles.",
  },
  {
  title: "Llaveros y piezas pequeñas",
  text: "Permite producir series de piezas recortadas o grabadas con formas variables y detalles finos.",
  },
  {
  title: "Corte registrado",
  text: "Con la cámara CCD opcional puede leer marcas de registro para cortar piezas impresas siguiendo su contorno.",
  },
  ],
  features: [
  {
  title: "Láser CO₂ de 150 W",
  text: "Utiliza una fuente láser CO₂ de 150 W, clase de seguridad 4 y certificación CE.",
  },
  {
  title: "Área de trabajo de 1300 × 900 mm",
  text: "La mesa admite materiales dentro de una superficie máxima de 1300 × 900 mm.",
  },
  {
  title: "Velocidad de hasta 500 mm/s",
  text: "El sistema alcanza una velocidad máxima informada de 500 mm por segundo.",
  },
  {
  title: "Posicionamiento de alta precisión",
  text: "La precisión informada es de hasta ±0,01 mm o ±0,05 mm, según la configuración seleccionada.",
  },
  {
  title: "Plataforma elevable y autoenfoque",
  text: "Incluye mesa con elevación, autoenfoque de plataforma y posicionador mediante luz roja.",
  },
  {
  title: "Configuración de uno o dos cabezales",
  text: "Puede configurarse con un eje X y uno o dos cabezales láser, según la productividad requerida.",
  },
  {
  title: "Mesa y cámara configurables",
  text: "Admite superficie tipo panal o de cuchillas y cámara CCD opcional para lectura de marcas de registro.",
  },
  ],
  consultationNotes: [
  "Tipo, espesor y formato de los materiales a cortar o grabar.",
  "Aplicación principal: señalización, decoración, packaging o personalización.",
  "Necesidad de uno o dos cabezales láser.",
  "Interés en incorporar cámara CCD para corte registrado.",
  "Requisitos de extracción o sistema de purificación de aire.",
  "Espacio, refrigeración por agua y alimentación eléctrica disponibles.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "packaging"],
  order: 1,
  },

  /* =======================================================
     LAMINACIÓN Y MONTAJE
     ======================================================= */

  {
  id: "fayon-fy1600da",
  name: "Fayon FY1600DA",
  brand: "Fayon",
  family: "laminacion-montaje",
  subgroup: "laminadoras",
  shortDescription: "Laminadora automática en frío y calor de 1620 mm, diseñada para laminación, montaje, protección de impresiones y aplicación de adhesivos.",
  longDescription: "La Fayon FY1600DA es una laminadora automática multifunción orientada a talleres de comunicación visual, imprentas digitales y áreas de terminación gráfica. Permite laminar en frío o con asistencia térmica, montar impresiones, aplicar cinta de transferencia y trabajar con adhesivos doble faz. Admite materiales de hasta 1620 mm de ancho y 35 mm de espesor, con una velocidad máxima de 10 m/min. Su estructura robusta, los ejes de aluminio de 64 pulgadas y la capacidad para rollos de hasta 165 mm de diámetro están pensados para el uso diario. Puede trabajar con films con liner o sin liner y admite un sistema de corte opcional, por lo que resulta adecuada para terminaciones sobre vinilos, gráficos de exhibición, displays, cartón, materiales backlit y aplicaciones vehiculares.",
  metaDescription: "Laminadora Fayon FY1600DA de 1620 mm para frío y calor, montaje, protección de impresiones y aplicación de adhesivos.",
  image: `${imageBase}/laminadora-fayon-fy1600da.webp`,
  video: "https://www.youtube.com/embed/-Hhb7QUZbzA",
  pdf: `${pdfBase}/Laminadora-Fayon-FY1600DA.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Protección de impresiones",
  text: "Permite aplicar films de laminación para proteger gráficos impresos frente al uso, la manipulación y las condiciones de exposición.",
  },
  {
  title: "Montaje sobre soportes rígidos",
  text: "Puede utilizarse para montar impresiones sobre cartón, displays y otros materiales de hasta 35 mm de espesor.",
  },
  {
  title: "Gráfica para eventos",
  text: "Resulta útil para la terminación de piezas destinadas a exposiciones, ferias, roll ups, pop ups y displays de mesa.",
  },
  {
  title: "Ploteo vehicular y vinilos",
  text: "Puede emplearse para proteger y preparar vinilos destinados a gráfica vehicular, superficies y aplicaciones de piso.",
  },
  {
  title: "Gráficos backlit",
  text: "Admite la terminación de materiales flexibles impresos para cajas de luz y otras aplicaciones retroiluminadas.",
  },
  {
  title: "Aplicación de cinta y doble faz",
  text: "Permite aplicar cinta de transferencia y adhesivos doble faz dentro del flujo de montaje y terminación.",
  },
  ],
  features: [
  {
  title: "Ancho de laminado de 1620 mm",
  text: "Permite trabajar con materiales gráficos dentro de un ancho máximo de 1620 mm.",
  },
  {
  title: "Espesor de hasta 35 mm",
  text: "Admite materiales y soportes con un espesor máximo informado de 35 mm.",
  },
  {
  title: "Velocidad de hasta 10 m/min",
  text: "La velocidad máxima de trabajo informada es de 10 metros por minuto.",
  },
  {
  title: "Laminación en frío y calor",
  text: "Integra calentamiento infrarrojo con temperatura regulable desde ambiente hasta 60 °C.",
  },
  {
  title: "Elevación neumática del rodillo",
  text: "El rodillo principal utiliza un cilindro de aire para facilitar el ajuste y la operación.",
  },
  {
  title: "Rodillos de silicona",
  text: "Los rodillos de silicona están orientados a mantener una presión uniforme durante la laminación.",
  },
  {
  title: "Corte opcional y doble panel",
  text: "Puede incorporar dispositivo de corte y dispone de controles delantero y trasero para facilitar la operación.",
  },
  ],
  consultationNotes: [
  "Tipo y ancho de los materiales a laminar o montar.",
  "Espesor máximo de los soportes rígidos previstos.",
  "Necesidad de laminación en frío, con asistencia térmica o ambas.",
  "Tipo de film: con liner, sin liner o adhesivo doble faz.",
  "Interés en incorporar el sistema de corte opcional.",
  "Espacio, aire comprimido y alimentación eléctrica disponibles.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "packaging"],
  order: 1,
  },
  {
  id: "fayon-fy1600se",
  name: "Fayon FY1600SE",
  brand: "Fayon",
  family: "laminacion-montaje",
  subgroup: "laminadoras",
  shortDescription: "Laminadora automática en frío y calor de 1620 mm, con velocidad de hasta 15 m/min y temperatura regulable hasta 120 °C.",
  longDescription: "La Fayon FY1600SE es una laminadora automática de alto rendimiento orientada a talleres de comunicación visual, imprentas digitales y áreas de terminación con producción intensiva. Permite laminar, montar y proteger impresiones, aplicar cinta de transferencia y trabajar con adhesivos doble faz. Admite materiales de hasta 1620 mm de ancho y soportes de hasta 35 mm de espesor, con una velocidad máxima de 15 m/min y calentamiento infrarrojo regulable hasta 120 °C. Puede operar con films con liner o sin liner y admite un sistema de corte opcional. Sus cinco ejes de aluminio, la capacidad para rollos de hasta 200 mm de diámetro, el control delantero y trasero y el monitoreo de alimentación con parada automática están pensados para mantener una producción ágil y terminaciones uniformes en trabajos exigentes.",
  metaDescription: "Laminadora Fayon FY1600SE de 1620 mm, hasta 15 m/min y 120 °C para laminación, montaje y protección de impresiones.",
  image: `${imageBase}/laminadora-fayon-fy1600se.webp`,
  video: "https://www.youtube.com/embed/-Hhb7QUZbzA",
  pdf: `${pdfBase}/Laminadora-Fayon-FY1600SE.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Protección de impresiones",
  text: "Permite aplicar films de laminación para proteger piezas gráficas frente al uso, la manipulación y las condiciones de exposición.",
  },
  {
  title: "Montaje sobre soportes rígidos",
  text: "Puede utilizarse para montar impresiones sobre cartón, displays y otros soportes de hasta 35 mm de espesor.",
  },
  {
  title: "Gráfica para exposiciones",
  text: "Resulta útil para la terminación de piezas destinadas a eventos, ferias, roll ups, pop ups y exhibidores.",
  },
  {
  title: "Ploteo vehicular y vinilos",
  text: "Puede emplearse para proteger vinilos destinados a gráfica vehicular, pisos y aplicaciones sobre superficies.",
  },
  {
  title: "Gráficos backlit",
  text: "Admite la terminación de materiales impresos para cajas de luz y otras aplicaciones retroiluminadas.",
  },
  {
  title: "Aplicación de cinta y doble faz",
  text: "Permite incorporar cinta de transferencia y adhesivos doble faz dentro del proceso de montaje y acabado.",
  },
  ],
  features: [
  {
  title: "Ancho de laminado de 1620 mm",
  text: "Permite trabajar con materiales gráficos dentro de un ancho máximo de 1620 mm.",
  },
  {
  title: "Velocidad de hasta 15 m/min",
  text: "La velocidad máxima informada es de 15 metros por minuto para acompañar flujos de producción exigentes.",
  },
  {
  title: "Temperatura de hasta 120 °C",
  text: "El calentamiento infrarrojo puede regularse desde temperatura ambiente hasta 120 °C.",
  },
  {
  title: "Espesor de hasta 35 mm",
  text: "Admite impresiones y soportes rígidos con un espesor máximo informado de 35 mm.",
  },
  {
  title: "Cinco ejes de aluminio",
  text: "Los cinco ejes de 64 pulgadas facilitan la carga, descarga y manejo de los rollos durante la operación.",
  },
  {
  title: "Monitoreo con parada automática",
  text: "El sistema controla la alimentación del material y activa el auto-stop ante condiciones que requieren detener el proceso.",
  },
  {
  title: "Corte opcional y doble panel",
  text: "Puede incorporar dispositivo de corte y dispone de paneles de control delantero y trasero para operar desde ambos lados.",
  },
  ],
  consultationNotes: [
  "Tipo y ancho de los materiales a laminar o montar.",
  "Espesor máximo de los soportes rígidos previstos.",
  "Temperatura y velocidad requeridas para los films utilizados.",
  "Tipo de trabajo: con liner, sin liner o aplicación de adhesivo doble faz.",
  "Necesidad de incorporar el sistema de corte opcional.",
  "Espacio, aire comprimido y alimentación eléctrica disponibles.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "packaging"],
  order: 2,
  },

  /* =======================================================
     PLOTTERS Y TRIMMERS
     ======================================================= */

  {
  id: "fayon-smart-table",
  name: "Fayon Smart Table",
  brand: "Fayon",
  family: "laminacion-montaje",
  subgroup: "mesas-montaje",
  shortDescription: "Mesa de montaje y laminación con rodillo neumático de silicona, disponible en áreas de trabajo de 1300 × 2500 mm y 1500 × 3000 mm.",
  longDescription: "La Fayon Smart Table es una mesa de montaje inteligente diseñada para agilizar la terminación de impresiones de gran formato con la intervención de un solo operador. Permite montar gráficos sobre materiales rígidos, laminar en frío o calor y utilizar la superficie como mesa general de trabajo para corte, preparación y terminación. Está disponible en los modelos FY1325, con un área útil de 1300 × 2500 mm, y FY1530, con una superficie de 1500 × 3000 mm. El rodillo neumático de silicona ayuda a aplicar presión uniforme para reducir arrugas y burbujas durante el montaje sobre foamboard, corrugado plástico, placas metálicas, MDF, PVC, vidrio y otros soportes compatibles. Por su formato y operación manual asistida, resulta adecuada para talleres de comunicación visual que buscan mejorar la calidad y eficiencia de sus procesos de montaje y laminación.",
  metaDescription: "Mesa de montaje Fayon Smart Table con rodillo neumático y áreas de hasta 1500 × 3000 mm para montaje y laminación.",
  image: `${imageBase}/fayon-smart-table-mesa-de-montaje.webp`,
  video: null,
  pdf: `${pdfBase}/Smart-Table-Fayon.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Montaje sobre soportes rígidos",
  text: "Permite aplicar impresiones sobre foamboard, MDF, PVC, vidrio, metal y otros soportes rígidos compatibles.",
  },
  {
  title: "Laminación de impresiones",
  text: "Puede utilizarse para laminar gráficos en frío o con asistencia térmica, según el material y el film empleados.",
  },
  {
  title: "Terminación de gran formato",
  text: "Sus áreas de trabajo facilitan el montaje y acabado de piezas gráficas de gran tamaño.",
  },
  {
  title: "Aplicación sin burbujas",
  text: "El rodillo neumático de silicona ayuda a mantener una presión uniforme y reducir arrugas o burbujas.",
  },
  {
  title: "Mesa general de trabajo",
  text: "También puede utilizarse para cortar, preparar, alinear y manipular materiales dentro del taller.",
  },
  {
  title: "Operación con una sola persona",
  text: "Su diseño permite que un único operador realice tareas de montaje y laminación con mayor control.",
  },
  ],
  features: [
  {
  title: "Dos formatos disponibles",
  text: "La FY1325 ofrece un área de trabajo de 1300 × 2500 mm y la FY1530 amplía la superficie a 1500 × 3000 mm.",
  },
  {
  title: "Espesor de hasta 50 mm",
  text: "Admite materiales y soportes con un espesor máximo informado de 50 mm.",
  },
  {
  title: "Rodillo neumático de silicona",
  text: "El rodillo utiliza presión neumática para acompañar el montaje y la laminación de forma uniforme.",
  },
  {
  title: "Rango de presión de hasta 0,8 MPa",
  text: "El sistema trabaja dentro de un rango de presión regulable de 0 a 0,8 MPa.",
  },
  {
  title: "Operación manual asistida",
  text: "La mesa se opera manualmente con asistencia neumática para el movimiento y presión del rodillo.",
  },
  {
  title: "Uso multifunción",
  text: "Puede emplearse para montaje, laminación, corte y preparación general de materiales.",
  },
  {
  title: "Construcción para gran formato",
  text: "Los modelos pesan 380 kg y 500 kg respectivamente, aportando estabilidad durante el trabajo.",
  },
  ],
  consultationNotes: [
  "Modelo requerido según el tamaño máximo de las piezas.",
  "Tipo, formato y espesor de los materiales a montar o laminar.",
  "Necesidad de laminación en frío, con calor o ambas.",
  "Presión de trabajo requerida para los soportes previstos.",
  "Disponibilidad de aire comprimido y espacio operativo.",
  "Flujo de trabajo y cantidad de operadores asignados al área de terminación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 1,
  },
  {
  id: "saga-sg-asc2301",
  name: "Saga SG-ASC2301",
  brand: "Saga",
  family: "plotters-trimmers",
  subgroup: "plotters-corte",
  shortDescription: "Plotter de corte automático por hojas de hasta 530 × 740 mm, con alimentación por vacío, cámara CCD y doble cabezal para corte y hendido.",
  longDescription: "El Saga SG-ASC2301 es un plotter de corte automático por hojas orientado a etiquetas, papelería, packaging y producción gráfica personalizada. Admite formatos de hasta 530 × 740 mm y utiliza un sistema de elevación por vacío con dispositivo antiestático para alimentar hojas de forma automática y reducir atascos. Incorpora cámara CCD para registrar marcas tradicionales o códigos QR, pantalla táctil de 7 pulgadas y dos cabezales que permiten realizar corte y hendido dentro del mismo flujo de trabajo. Puede procesar papel autoadhesivo, cartulina, PVC, PET, papel ilustración, kraft y otros materiales compatibles. Por su capacidad de carga, sus modos de conexión y la posibilidad de trabajar online u offline, puede evaluarse en imprentas digitales, talleres de etiquetas y productores de cajas, bolsas y piezas gráficas de tiradas cortas o medianas.",
  metaDescription: "Plotter Saga SG-ASC2301 con alimentación automática por vacío, corte de hasta 530 × 740 mm, cámara CCD y doble cabezal.",
  image: `${imageBase}/saga-sg-asc2301-plotter-corte.webp`,
  video: "https://www.youtube.com/embed/cLybqKV0AOU",
  pdf: `${pdfBase}/Saga-Serie-SG-ASC.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Etiquetas autoadhesivas",
  text: "Permite realizar medio corte y corte completo sobre papeles autoadhesivos, films y otros materiales para etiquetas.",
  },
  {
  title: "Cajas para packaging",
  text: "Puede cortar y hendir cartulina y papeles gruesos para producir cajas, estuches y muestras de packaging.",
  },
  {
  title: "Bolsas y sobres de papel",
  text: "Resulta útil para preparar piezas troqueladas destinadas a bolsas, sobres y productos de papelería personalizada.",
  },
  {
  title: "Cupones y piezas troqueladas",
  text: "Permite producir cupones, tarjetas y piezas gráficas con formas variables y corte registrado.",
  },
  {
  title: "Carteles y etiquetas de mesa",
  text: "Puede utilizarse para cortar y hendir piezas autoportantes, señalización de mesa y material promocional.",
  },
  {
  title: "Series cortas personalizadas",
  text: "La alimentación automática y la lectura de códigos QR facilitan trabajos variables sin necesidad de troqueles físicos.",
  },
  ],
  features: [
  {
  title: "Área de corte de hasta 530 × 740 mm",
  text: "Admite hojas desde 330 × 270 mm hasta un tamaño máximo de corte de 530 × 740 mm.",
  },
  {
  title: "Velocidad de hasta 1050 mm/s",
  text: "La velocidad de corte puede configurarse entre 15 y 1050 mm por segundo.",
  },
  {
  title: "Doble cabezal para corte y hendido",
  text: "Integra dos cabezales y tres herramientas para cuchilla, hendido y dibujo con lapicera.",
  },
  {
  title: "Alimentación automática por vacío",
  text: "El sistema eleva las hojas mediante vacío e incorpora control antiestático para mejorar la estabilidad de alimentación.",
  },
  {
  title: "Cámara CCD y lectura de códigos QR",
  text: "Puede registrar marcas de corte tradicionales o códigos QR, con un tiempo de escaneo aproximado de cinco segundos.",
  },
  {
  title: "Presión diferenciada",
  text: "Ofrece hasta 750 gf para corte y hasta 1900 gf para hendido.",
  },
  {
  title: "Pantalla táctil y conectividad múltiple",
  text: "Incluye pantalla táctil de 7 pulgadas y conexiones USB, Disco U, LAN y Wi-Fi, con operación online u offline.",
  },
  ],
  consultationNotes: [
  "Formato mínimo y máximo de las hojas a procesar.",
  "Tipo, gramaje y espesor de los materiales.",
  "Aplicaciones requeridas: medio corte, corte completo, hendido, dibujo o corte en puntos.",
  "Necesidad de lectura por marcas tradicionales o códigos QR.",
  "Volumen mensual y cantidad de hojas por trabajo.",
  "Compatibilidad del flujo con CutStudio, Corel Draw o Illustrator.",
  ],
  relatedRubroLinks: ["comunicacionVisual", "packaging"],
  order: 1,
  },
 {
  id: "saga-sg-sc2310",
  name: "Saga SG-SC2310",
  brand: "Saga",
  family: "plotters-trimmers",
  subgroup: "plotters-corte",
  shortDescription: "Plotter de corte por hojas A3+ con cámara CCD, lectura de códigos QR, hendido integrado y alimentación automática de hasta 100 hojas.",
  longDescription: "El Saga SG-SC2310 es un plotter de corte de escritorio orientado a etiquetas, vinilos, papelería y trabajos gráficos de formato A3+. Ofrece un área máxima de corte de 330 × 483 mm y puede realizar corte completo, medio corte, corte en puntos y hendido sobre papel, vinilo, PVC, PET y otros materiales compatibles. Incorpora una cámara CCD para registrar marcas de corte o códigos QR, un panel táctil de 4,3 pulgadas y conectividad mediante USB, Disco U, LAN y Wi-Fi. Su alimentación admite hasta 100 hojas, según el gramaje, y su servomotor permite alcanzar velocidades de hasta 1200 mm/s. Por su tamaño compacto y automatización, puede evaluarse en imprentas digitales, talleres de etiquetas, estudios de diseño y emprendimientos que producen series cortas o personalizadas.",
  metaDescription: "Plotter Saga SG-SC2310 A3+ con cámara CCD, código QR, hendido integrado, hasta 100 hojas y velocidad de 1200 mm/s.",
  image: `${imageBase}/saga-sg-sc2310-plotter-corte.webp`,
  video: "https://www.youtube.com/embed/tPxzxzC0QAE",
  pdf: `${pdfBase}/Saga-SG-SC2310.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Etiquetas autoadhesivas",
  text: "Permite realizar medio corte y corte completo sobre papeles adhesivos, vinilos y otros materiales para etiquetas.",
  },
  {
  title: "Papelería personalizada",
  text: "Puede utilizarse para producir tarjetas, invitaciones, etiquetas y piezas gráficas en papel común o especial.",
  },
  {
  title: "Vinilos especiales",
  text: "Admite vinilos comunes, metalizados, cepillados y otros materiales compatibles dentro del formato A3+.",
  },
  {
  title: "PVC y PET",
  text: "Puede procesar hojas delgadas de PVC y PET para etiquetas, identificadores y piezas promocionales.",
  },
  {
  title: "Corte registrado",
  text: "La cámara CCD permite seguir marcas impresas o códigos QR para cortar diseños con posicionamiento automático.",
  },
  {
  title: "Series cortas automatizadas",
  text: "La alimentación de hasta 100 hojas ayuda a producir trabajos repetitivos con menor intervención manual.",
  },
  ],
  features: [
  {
  title: "Área máxima de 330 × 483 mm",
  text: "Trabaja con piezas dentro de un formato máximo de corte A3+ de 330 × 483 mm.",
  },
  {
  title: "Velocidad de hasta 1200 mm/s",
  text: "El servomotor permite alcanzar una velocidad máxima informada de 1200 mm por segundo.",
  },
  {
  title: "Cámara CCD y códigos QR",
  text: "Lee marcas de corte y códigos QR con un tiempo de escaneo aproximado de cinco segundos.",
  },
  {
  title: "Hendido integrado",
  text: "El portaherramientas incorpora cuchilla de corte y función de hendido para marcas de pliegue.",
  },
  {
  title: "Alimentación de hasta 100 hojas",
  text: "Admite hasta 100 hojas, dependiendo del gramaje y las características del material.",
  },
  {
  title: "Presión de hasta 900 gf",
  text: "Ofrece una presión de corte regulable de 0 a 900 gf.",
  },
  {
  title: "Operación y conectividad",
  text: "Incluye pantalla táctil de 4,3 pulgadas y conexiones USB, Disco U, LAN y Wi-Fi.",
  },
  ],
  consultationNotes: [
  "Tipo, formato y gramaje de los materiales a procesar.",
  "Aplicación principal: etiquetas, vinilos, papelería o piezas de PVC y PET.",
  "Necesidad de corte completo, medio corte, corte en puntos o hendido.",
  "Cantidad de hojas por trabajo y volumen mensual estimado.",
  "Uso de marcas tradicionales o códigos QR para el registro.",
  "Compatibilidad del flujo con CutArtist, Corel Draw o Illustrator.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 2,
  },
  {
  id: "saga-sg-sc30ii-pro",
  name: "Saga SG-SC30II Pro",
  brand: "Saga",
  family: "plotters-trimmers",
  subgroup: "plotters-corte",
  shortDescription: "Plotter de corte por hojas A3+ con cámara CCD, lectura de códigos QR, doble cabezal y alimentación automática de hasta 100 hojas.",
  longDescription: "El Saga SG-SC30II Pro es un plotter de corte por hojas compacto, orientado a etiquetas, papelería, packaging y producción gráfica personalizada. Trabaja con hojas de hasta 330 × 483 mm y ofrece un área efectiva de corte de hasta 325 × 473 mm. Incorpora dos cabezales y tres herramientas para realizar medio corte, corte completo, corte en puntos, hendido y dibujo. Su cámara CCD permite reconocer marcas tradicionales y códigos QR, mientras que la alimentación automática por fricción admite hasta 100 hojas según el gramaje. Puede procesar cartón, papeles especiales, vinilos, PVC, PET y otros materiales compatibles. Por su formato de escritorio, velocidad de hasta 1500 mm/s y conectividad mediante USB, Disco U, WLAN y Wi-Fi, resulta adecuado para imprentas digitales, talleres de etiquetas y emprendimientos que necesitan producir series cortas o variables sin troqueles físicos.",
  metaDescription: "Plotter Saga SG-SC30II Pro A3+ con cámara CCD, código QR, doble cabezal, hasta 100 hojas y velocidad de 1500 mm/s.",
  image: `${imageBase}/saga-sg-sc30ii-pro-plotter-corte.webp`,
  video: "https://www.youtube.com/embed/JmWPnVBaEBI",
  pdf: `${pdfBase}/Saga-SG-SC30II-PRO.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Etiquetas autoadhesivas",
  text: "Permite realizar medio corte y corte completo sobre papeles adhesivos, vinilos y otros materiales para etiquetas.",
  },
  {
  title: "Packaging y cartón",
  text: "Puede cortar y hendir cartón y papeles especiales para desarrollar cajas, estuches y muestras de packaging.",
  },
  {
  title: "Vinilos especiales",
  text: "Admite vinilos comunes, transparentes, plateados, dorados y otros materiales compatibles dentro del formato A3+.",
  },
  {
  title: "Papelería personalizada",
  text: "Puede utilizarse para tarjetas, invitaciones, etiquetas, cupones y otras piezas gráficas de tiradas cortas.",
  },
  {
  title: "Corte registrado",
  text: "La cámara CCD permite seguir marcas de corte o códigos QR para posicionar automáticamente los trabajos impresos.",
  },
  {
  title: "Producción automatizada por hojas",
  text: "La alimentación automática de hasta 100 hojas ayuda a reducir la intervención manual en trabajos repetitivos.",
  },
  ],
  features: [
  {
  title: "Área de trabajo A3+",
  text: "Admite hojas de hasta 330 × 483 mm y un área máxima efectiva de corte de 325 × 473 mm.",
  },
  {
  title: "Velocidad de hasta 1500 mm/s",
  text: "La velocidad puede ajustarse entre 10 y 1500 mm por segundo.",
  },
  {
  title: "Doble cabezal y tres herramientas",
  text: "Integra dos cabezales para cuchilla, hendido y dibujo con lapicera.",
  },
  {
  title: "Cámara CCD y código QR",
  text: "Reconoce registros impresos y códigos QR con un tiempo de escaneo aproximado de cinco segundos.",
  },
  {
  title: "Alimentación de hasta 100 hojas",
  text: "El sistema por fricción admite hasta 100 hojas, dependiendo del gramaje y las características del material.",
  },
  {
  title: "Presión de corte de hasta 900 gf",
  text: "Ofrece una presión regulable de 0 a 900 gf para diferentes tipos de papel, cartón y films.",
  },
  {
  title: "Formato compacto y conectividad",
  text: "Incluye pantalla táctil de 4,3 pulgadas y conexiones USB, Disco U, WLAN y Wi-Fi.",
  },
  ],
  consultationNotes: [
  "Tipo, formato y gramaje de los materiales a procesar.",
  "Aplicación principal: etiquetas, packaging, papelería o vinilos especiales.",
  "Necesidad de medio corte, corte completo, corte en puntos, hendido o dibujo.",
  "Cantidad de hojas por trabajo y volumen mensual estimado.",
  "Uso de marcas tradicionales o códigos QR para el registro.",
  "Compatibilidad del flujo con CutArtist, Corel Draw o Illustrator.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 3,
  },
  {
  id: "saga-serie-sg-ciip",
  name: "Saga Serie SG-CIIP",
  brand: "Saga",
  family: "plotters-trimmers",
  subgroup: "plotters-corte",
  shortDescription: "Serie de plotters de corte con cámara CCD, anchos de material de 72 a 180 cm y presión máxima de 900 g para vinilos, papeles y termotransferibles.",
  longDescription: "La Saga Serie SG-CIIP reúne plotters de corte en rollo orientados a comunicación visual, personalización textil y producción de gráfica adhesiva. Está disponible en los modelos SG-C720IIP, SG-C1400IIP y SG-C1800IIP, con anchos máximos de material de 72, 140 y 180 cm respectivamente. Incorpora cámara CCD para el registro de marcas impresas, servomotor, rodillos de presión de alta precisión y doble soporte para rollos. Puede trabajar con papel, cartulina, vinilo autoadhesivo, vinilo termotransferible, PVC delgado y otros materiales compatibles. Su velocidad máxima de corte de 700 mm/s, la presión de hasta 900 g y la conectividad USB, Disco U, LAN y Wi-Fi permiten evaluarla para talleres que producen calcomanías, gráfica vehicular, murales, indumentaria personalizada y cortes de film protector.",
  metaDescription: "Plotters Saga Serie SG-CIIP con cámara CCD, anchos de hasta 180 cm, presión de 900 g y corte de vinilos y termotransferibles.",
  image: `${imageBase}/plotter-de-corte-saga-serie-ciip.webp`,
  video: "https://www.youtube.com/embed/pwtZIquQAGE",
  pdf: `${pdfBase}/Saga-Serie-SG-CIIP.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Vinilo autoadhesivo",
  text: "Permite producir calcomanías, señalización, decoración y gráfica para superficies mediante corte de vinilos en rollo.",
  },
  {
  title: "Gráfica vehicular",
  text: "Puede utilizarse para cortar diseños, textos y elementos destinados a rotulación y personalización de vehículos.",
  },
  {
  title: "Vinilo termotransferible",
  text: "Resulta apta para preparar diseños que luego se aplican sobre prendas y textiles mediante transferencia térmica.",
  },
  {
  title: "Murales y decoración",
  text: "Los modelos de mayor ancho permiten producir vinilos decorativos, murales y piezas de comunicación visual de gran formato.",
  },
  {
  title: "Corte de papel y cartulina",
  text: "Puede procesar papeles y cartulinas compatibles para piezas gráficas, plantillas y aplicaciones promocionales.",
  },
  {
  title: "Films protectores",
  text: "Admite el corte de films delgados para protección, personalización y otras aplicaciones técnicas.",
  },
  ],
  features: [
  {
  title: "Tres anchos disponibles",
  text: "La serie incluye los modelos SG-C720IIP, SG-C1400IIP y SG-C1800IIP para materiales de hasta 72, 140 y 180 cm.",
  },
  {
  title: "Cámara CCD integrada",
  text: "El sistema de posicionamiento mediante cámara digital permite registrar marcas de corte sobre piezas impresas.",
  },
  {
  title: "Velocidad de hasta 700 mm/s",
  text: "La velocidad máxima de corte lineal informada es de 700 mm por segundo.",
  },
  {
  title: "Presión de corte de hasta 900 g",
  text: "El cabezal ofrece una presión máxima de 900 g para adaptarse a diferentes papeles, vinilos y films.",
  },
  {
  title: "Servomotor y pinch rollers",
  text: "El accionamiento servo y los rodillos de presión ayudan a mantener el avance estable en rollos largos.",
  },
  {
  title: "Doble soporte para rollos",
  text: "El sistema facilita la carga, descarga y manipulación de materiales en rollo.",
  },
  {
  title: "Conectividad múltiple",
  text: "Incluye conexiones USB, Disco U, LAN y Wi-Fi, con compatibilidad para CutStudio, Corel Draw e Illustrator.",
  },
  ],
  consultationNotes: [
  "Modelo requerido según el ancho máximo del material.",
  "Tipo de aplicación: gráfica adhesiva, vehicular, mural o termotransferible.",
  "Tipo, ancho y espesor de los materiales a cortar.",
  "Necesidad de cámara CCD para trabajos impresos con marcas de registro.",
  "Volumen mensual y longitud habitual de los rollos.",
  "Compatibilidad del flujo con CutStudio, Corel Draw o Illustrator.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 4,
  },
  {
  id: "saga-tm1600b",
  name: "Saga TM1600B",
  brand: "Saga",
  family: "plotters-trimmers",
  subgroup: "trimmers",
  shortDescription: "Trimmer automático de 1600 mm con cámara CCD, doble cuchilla circular autoafilable y modos de corte por marcas o largo fijo.",
  longDescription: "La Saga TM1600B es una cortadora automática orientada a la terminación de materiales flexibles impresos en rollo. Trabaja con un ancho máximo de 1600 mm y puede procesar vinilos, lonas, papeles, PVC, PET, materiales backlight y otros sustratos delgados de hasta 0,5 mm. Incorpora cámara CCD para detectar marcas de registro, dos cuchillas circulares autoafilables para corte transversal y un sistema de rodillos de presión que mantiene estable el material durante el avance. Puede operar en modo automático por marcas o en modo de largo fijo, definiendo el ancho y la cantidad de cortes. Además, admite entre 4 y 11 cuchillas opcionales para realizar cortes verticales simultáneos. Por su automatización, velocidad y capacidad de trabajo, puede evaluarse en talleres de comunicación visual e imprentas que buscan reducir tareas manuales en el acabado de rollos impresos.",
  metaDescription: "Trimmer automático Saga TM1600B de 1600 mm con cámara CCD, doble cuchilla autoafilable y corte por marcas o largo fijo.",
  image: `${imageBase}/saga-tm1600b-trimmer.webp`,
  video: "https://www.youtube.com/embed/PbzC-OmzeuY",
  pdf: `${pdfBase}/Saga-TM-1600B.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Corte de vinilos impresos",
  text: "Permite terminar vinilos autoadhesivos y transparentes mediante corte automático transversal y longitudinal.",
  },
  {
  title: "Lonas y banners",
  text: "Puede utilizarse para cortar lonas y otros materiales flexibles impresos dentro de un ancho máximo de 1600 mm.",
  },
  {
  title: "Papeles fotográficos",
  text: "Resulta útil para fraccionar impresiones fotográficas, posters y otros trabajos realizados sobre papel en rollo.",
  },
  {
  title: "Materiales backlight",
  text: "Admite films y sustratos retroiluminados delgados para cajas de luz y aplicaciones de comunicación visual.",
  },
  {
  title: "Empapelados",
  text: "Puede realizar cortes repetitivos por largo fijo para preparar paños de papel mural y revestimientos impresos.",
  },
  {
  title: "Producción con múltiples cortes",
  text: "La instalación opcional de varias cuchillas permite dividir el material en diferentes anchos dentro de una misma pasada.",
  },
  ],
  features: [
  {
  title: "Ancho máximo de 1600 mm",
  text: "Permite cortar materiales flexibles en rollo dentro de un ancho máximo de 1600 mm.",
  },
  {
  title: "Velocidad de hasta 1000 mm/s",
  text: "La velocidad de trabajo puede regularse entre 200 y 1000 mm por segundo.",
  },
  {
  title: "Cámara CCD para registro",
  text: "Detecta marcas impresas para ejecutar cortes automáticos con posicionamiento sobre el trabajo.",
  },
  {
  title: "Dos cuchillas autoafilables",
  text: "Utiliza dos cuchillas circulares de acero de alta velocidad con una vida útil informada superior a 50.000 cortes en materiales convencionales.",
  },
  {
  title: "Modo automático o largo fijo",
  text: "Puede cortar por marcas de registro o mediante medidas y cantidades programadas por el operador.",
  },
  {
  title: "Corte vertical configurable",
  text: "Admite la instalación de entre 4 y 11 cuchillas para realizar varios cortes longitudinales en simultáneo.",
  },
  {
  title: "Avance con servomotor y pinch rollers",
  text: "El servomotor y los rodillos de presión ayudan a mantener una alimentación estable y continua del material.",
  },
  ],
  consultationNotes: [
  "Tipo, ancho y espesor de los materiales a cortar.",
  "Necesidad de corte automático por marcas o producción por largos fijos.",
  "Cantidad de divisiones longitudinales requeridas.",
  "Volumen mensual y velocidad esperada para la terminación.",
  "Compatibilidad de las marcas impresas con el sistema de cámara CCD.",
  "Espacio, alimentación eléctrica y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["comunicacionVisual"],
  order: 1,
  },
];
