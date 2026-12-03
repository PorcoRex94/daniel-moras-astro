import { nuevasEtiquetas } from "./modelosOficiales2026.js";

const imageBase = "/images/equipos/etiquetas";
const pdfBase = "/pdfs/equipos";

export const equiposEtiquetas = [
  ...nuevasEtiquetas,
  ...[
    { model: "LC-350", width: 350, familyName: "estándar", imageName: "estandar", mode: "Integra troquelado láser, corte longitudinal y corte en hoja para trabajos desde bobina." },
    { model: "LC-520", width: 520, familyName: "estándar", imageName: "estandar", mode: "Integra troquelado láser, corte longitudinal y corte en hoja para trabajos desde bobina." },
    { model: "LC-350F", width: 350, familyName: "híbrida F", imageName: "hibrida", mode: "Permite alternar entre producción rollo a rollo y rollo a pieza." },
    { model: "LC-520F", width: 520, familyName: "híbrida F", imageName: "hibrida", mode: "Permite alternar entre producción rollo a rollo y rollo a pieza." },
    { model: "LC-350B", width: 350, familyName: "cerrada B", imageName: "cerrada", mode: "Cuenta con una zona de procesamiento cerrada y está orientada a la terminación de etiquetas." },
    { model: "LC-520B", width: 520, familyName: "cerrada B", imageName: "cerrada", mode: "Cuenta con una zona de procesamiento cerrada y está orientada a la terminación de etiquetas." },
  ].map((item) => ({
    id: `golden-laser-${item.model.toLowerCase()}`,
    name: `Golden Laser ${item.model}`,
    brand: "Golden Laser",
    family: "terminacion-etiquetas",
    subgroup: "corte-laser-etiquetas",
    shortDescription: `Sistema de corte láser digital para etiquetas, con banda de hasta ${item.width} mm. Imagen de referencia de la familia ${item.familyName}.`,
    longDescription: `La Golden Laser ${item.model} es una solución de corte láser digital para etiquetas y materiales flexibles en bobina. ${item.mode} Admite un ancho máximo de banda de ${item.width} mm según la documentación comercial. La fotografía es una imagen de referencia de la familia ${item.familyName} y no identifica una variante de ancho específica.`,
    metaDescription: `Golden Laser ${item.model}: sistema láser de la familia ${item.familyName} para etiquetas en banda de hasta ${item.width} mm.`,
    image: `${imageBase}/golden-laser-${item.imageName}-referencia.webp`,
    imageAlt: `Imagen de referencia de la familia ${item.familyName} de Golden Laser`,
    video: null,
    pdf: null,
    pageReady: true,
    featured: false,
    applications: [
      { title: "Etiquetas en bobina", text: "Terminación de etiquetas y materiales autoadhesivos compatibles mediante corte láser digital." },
      { title: "Trabajos de formas variables", text: "Producción de diseños con contornos diversos sin utilizar troqueles físicos." },
    ],
    features: [
      { title: "Ancho de trabajo", text: `ISD indica hasta ${item.width} mm de banda; el fabricante expresa ${item.width} mm como ancho de corte. Confirmar ambas medidas para la configuración ofrecida.` },
      { title: "Familia de equipo", text: item.mode },
      { title: "Corte digital", text: "El proceso láser permite preparar trabajos a partir de archivos digitales." },
      { title: "Configuración", text: "La cantidad de cabezales, la potencia y los módulos disponibles dependen de la configuración a consultar." },
    ],
    consultationNotes: [
      "Tipo de etiquetas, materiales y ancho de bobina.",
      "Modo de producción, volumen y terminación requeridos.",
      "Configuración de cabezales, potencia y módulos opcionales.",
      "Requisitos eléctricos y condiciones de instalación: confirmar para la configuración ofrecida.",
    ],
    relatedRubroLinks: ["etiquetas"],
    order: 50,
  })),
  /* =======================================================
     IMPRESIÓN DIGITAL DE ETIQUETAS
     ======================================================= */

  {
  id: "flora-j-230e",
  name: "Flora J-230E",
  brand: "Flora",
  family: "impresion-etiquetas",
  subgroup: "inkjet-etiquetas",
  shortDescription: "Prensa digital inkjet UV HD para etiquetas en bobina, con ancho de impresión de 230 mm, configuración de cuatro o cinco colores y velocidad de 20 a 75 m/min.",
  longDescription: "La Flora J-230E es una prensa digital inkjet UV HD para la producción de etiquetas en bobina. Utiliza cabezales piezoeléctricos industriales de alta precisión, configuraciones de cuatro o cinco colores y resolución de 600 × 600 o 600 × 1200 dpi. Ofrece un ancho efectivo de impresión de 230 mm, trabaja con papel estucado, papel sintético y films autoadhesivos de PE, PET o PVC, y admite datos variables como códigos QR, códigos de barras, textos e imágenes. Puede evaluarse para convertidores e imprentas que necesitan producir etiquetas de alta calidad, múltiples referencias y tiradas flexibles en un equipo compacto.",
  metaDescription: "Prensa digital inkjet UV Flora J-230E para etiquetas, con cuatro o cinco colores, 230 mm de ancho y hasta 75 m/min.",
  image: `${imageBase}/flora-j-230e.png`,
  video: "https://www.youtube.com/embed/XMxfzk-77Zk",
  videoHeading: "Video de la serie Flora J: muestra la J-350GT.",
  pdf: `${pdfBase}/Flora-J-230e.pdf`,
  pageReady: true,
  featured: true,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Etiquetas autoadhesivas",
  text: "Permite producir etiquetas en bobina sobre papel estucado, papel sintético y films autoadhesivos compatibles.",
  },
  {
  title: "Datos variables",
  text: "Admite códigos QR, códigos de barras, textos variables e imágenes de fondo fijas o totalmente variables.",
  },
  {
  title: "Etiquetas con blanco",
  text: "La configuración con blanco, cuando se incorpora, amplía las posibilidades sobre materiales compatibles.",
  },
  {
  title: "Tiradas flexibles",
  text: "Resulta adecuada para trabajos con múltiples referencias, cambios de diseño y producción ajustada a la demanda.",
  },
  {
  title: "Aplicaciones compactas",
  text: "Su configuración está pensada para integrar una prensa digital de etiquetas en espacios reducidos.",
  },
  ],
  features: [
  {
  title: "Impresión inkjet UV HD",
  text: "Utiliza cabezales piezoeléctricos industriales, impresión en escala de grises y gota mínima de 3 pl.",
  },
  {
  title: "Resolución y velocidad",
  text: "Trabaja a 600 × 600 o 600 × 1200 dpi, con velocidades de 20 a 75 m/min.",
  },
  {
  title: "Configuración de color",
  text: "Ofrece configuraciones de cuatro o cinco colores; el blanco depende de la configuración elegida.",
  },
  {
  title: "Ancho y sustratos",
  text: "Ofrece un ancho efectivo de impresión de 230 mm, admite materiales de hasta 250 mm y espesores de 0,04 a 0,35 mm.",
  },
  {
  title: "Manejo de bobinas",
  text: "Integra accionamiento por servomotor, control de tensión de lazo cerrado y detección de tensión, corte de material y diámetro de bobina.",
  },
  {
  title: "Mantenimiento automatizado",
  text: "Incluye limpieza automática con un solo comando, humidificación en espera y compensación de nozzles.",
  },
  ],
  consultationNotes: [
  "Tipo de etiqueta, aplicación final y volumen mensual estimado.",
  "Materiales, espesor y ancho de bobina requeridos.",
  "Necesidad de blanco, cantidad de colores y exigencias de reproducción de color.",
  "Cantidad de referencias, datos variables y cambios de trabajo.",
  "Espacio disponible, alimentación eléctrica trifásica y aire comprimido para la instalación.",
  ],
  relatedRubroLinks: ["etiquetas"],
  order: 1,
  },

  {
  id: "flora-j350gt",
  name: "Flora J-350GT",
  brand: "Flora",
  family: "impresion-etiquetas",
  subgroup: "inkjet-etiquetas",
  shortDescription: "Prensa inkjet digital UV para etiquetas en bobina, con configuración W + CMYK, alta definición y velocidad de hasta 75 m/min.",
  longDescription: "La Flora J-350GT es una prensa inkjet digital para producción de etiquetas en bobina, equipada con cabezales Epson PrecisionCore y tintas UV en configuración blanco más CMYK. Trabaja con resolución de 1200 x 600 dpi, ampliable hasta 1200 x 1200 dpi, y alcanza velocidades de hasta 75 m/min. Su sistema admite papeles ilustración, papeles sintéticos y films como PE, PET y PVC, con control de tensión, detección de rotura, limpieza de ambas caras del sustrato y desbobinado y rebobinado automáticos. Puede evaluarse para convertidores de etiquetas e imprentas que buscan producir tiradas cortas, datos variables y trabajos de alta calidad con opciones de terminación complementarias.",
  metaDescription: "Prensa inkjet UV Flora J-350GT para etiquetas, W + CMYK, hasta 75 m/min y resolución máxima de 1200 x 1200 dpi.",
  image: `${imageBase}/flora-j350gt-flexo-inkjet-etiquetas.webp`,
  video: "https://www.youtube.com/embed/XMxfzk-77Zk",
  pdf: `${pdfBase}/Flora-J-350GT.pdf`,
  pageReady: true,
  featured: true,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Etiquetas autoadhesivas",
  text: "Permite producir etiquetas en bobina sobre papeles ilustración, papeles sintéticos y distintos films.",
  },
  {
  title: "Etiquetas con blanco",
  text: "La configuración W + CMYK permite imprimir blanco para aplicaciones sobre sustratos transparentes, metalizados o de color.",
  },
  {
  title: "Datos variables",
  text: "Admite impresión de imágenes variables, códigos 2D y códigos de barras dentro del flujo digital.",
  },
  {
  title: "Tiradas cortas y medianas",
  text: "Resulta adecuada para trabajos con cambios frecuentes de diseño, múltiples referencias o reposiciones bajo demanda.",
  },
  {
  title: "Etiquetas para films",
  text: "Puede trabajar con materiales como PE, PET y PVC dentro de los espesores admitidos por el sistema.",
  },
  {
  title: "Producción con terminaciones opcionales",
  text: "Puede configurarse con módulos opcionales de coating, stamping, barniz sectorizado, laminado e inspección de banda.",
  },
  ],
  features: [
  {
  title: "Tecnología Epson PrecisionCore",
  text: "Utiliza cabezales Epson PrecisionCore con impresión en escala de grises y tamaño de gota de 3 pl.",
  },
  {
  title: "Resolución y velocidad",
  text: "Trabaja a 1200 x 600 dpi, con resolución máxima de 1200 x 1200 dpi, y alcanza hasta 75 m/min.",
  },
  {
  title: "Configuración W + CMYK",
  text: "La combinación de blanco y CMYK cubre aproximadamente el 85% del gamut Pantone informado por el fabricante.",
  },
  {
  title: "Manejo de bobinas",
  text: "Admite bobinas de hasta 1000 mm de diámetro, núcleo de 76 mm y ancho máximo de material de 370 mm.",
  },
  {
  title: "Ancho y espesor de impresión",
  text: "Ofrece un ancho máximo de impresión de 350 mm y admite sustratos de 0,04 a 0,35 mm de espesor.",
  },
  {
  title: "Automatización del material",
  text: "Incluye control de tensión, detección de rotura y diámetro de bobina, elevación automática y sistema de retroceso para reducir desperdicio.",
  },
  {
  title: "Limpieza y mantenimiento",
  text: "Incorpora limpieza automática con un solo botón, humidificación en espera, compensación de nozzles y eliminación de polvo en ambas caras.",
  },
  ],
  consultationNotes: [
  "Tipo de etiqueta, aplicación final y volumen mensual estimado.",
  "Materiales a imprimir, espesor y ancho de bobina requerido.",
  "Necesidad de tinta blanca y exigencias de reproducción de color.",
  "Cantidad de referencias, datos variables y cambios de trabajo.",
  "Módulos opcionales de terminación o inspección necesarios.",
  "Espacio, alimentación eléctrica, aire comprimido y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["etiquetas"],
  order: 2,
  },
  {
  id: "flora-orca350",
  name: "Flora Orca 350",
  brand: "Flora",
  family: "impresion-etiquetas",
  subgroup: "inkjet-etiquetas",
  shortDescription: "Solución inkjet digital para etiquetas premium, configurable con módulos flexográficos, barniz digital, laminado y estampado en foil.",
  longDescription: "La Flora Orca 350 es una plataforma integral para la producción de etiquetas premium que combina impresión inkjet digital UV con una arquitectura modular para incorporar procesos flexográficos, laminado, barniz y estampado en foil. Trabaja con configuración CMYK más blanco, resolución de hasta 600 x 1200 dpi y velocidades de impresión de 20 a 70 m/min. Admite papeles estucados, papeles sintéticos y films como PE, PET y PVC, con control servo de tensión, detección de roturas, tratamiento corona y limpieza de banda. Puede evaluarse para convertidores e imprentas que buscan concentrar impresión, embellecimiento y terminación en una misma línea para tiradas cortas o medianas de alto valor agregado.",
  metaDescription: "Flora Orca 350 para etiquetas premium con inkjet UV, CMYK + blanco y módulos opcionales de flexo, barniz, laminado y foil.",
  image: `${imageBase}/flora-orca350-inkjet-etiquetas.webp`,
  video: null,
  pdf: `${pdfBase}/Flora-Orca-350.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Etiquetas premium",
  text: "Está orientada a etiquetas de alto valor visual para vinos, cosmética, bebidas premium y otros productos que requieren acabados diferenciados.",
  },
  {
  title: "Etiquetas autoadhesivas",
  text: "Permite trabajar con papeles estucados, papeles sintéticos y films dentro del rango de materiales admitido.",
  },
  {
  title: "Impresión con blanco",
  text: "La configuración CMYK más blanco amplía las posibilidades sobre materiales transparentes, metalizados o de color.",
  },
  {
  title: "Datos variables",
  text: "Admite impresión variable full color y producción de códigos QR, códigos de barras y textos variables.",
  },
  {
  title: "Barniz y foil digital",
  text: "Puede integrar barniz digital y estampado en foil para generar efectos planos, tridimensionales y metálicos en un solo flujo.",
  },
  {
  title: "Producción híbrida",
  text: "Su configuración modular permite combinar impresión inkjet con procesos flexográficos, laminado y estampado en frío.",
  },
  {
  title: "Tiradas cortas y medianas",
  text: "Resulta adecuada para trabajos con múltiples versiones, cambios frecuentes y necesidades de terminación de alto valor.",
  },
  ],
  features: [
  {
  title: "Impresión inkjet UV",
  text: "Utiliza tecnología piezoeléctrica de alta precisión con tintas UV en configuración CMYK más blanco.",
  },
  {
  title: "Resolución y velocidad",
  text: "Trabaja a 600 x 600 o 600 x 1200 dpi, con una velocidad de impresión de 20 a 70 m/min.",
  },
  {
  title: "Ancho y materiales",
  text: "Admite materiales de hasta 370 mm de ancho, con un ancho de impresión de 60 a 360 mm y espesores de 0,04 a 0,35 mm.",
  },
  {
  title: "Control de bobina",
  text: "Incluye alimentación servo-controlada, detección de tensión y roturas, medición del diámetro y sistema cerrado de control de tensión.",
  },
  {
  title: "Preparación del sustrato",
  text: "Incorpora tratamiento corona, limpiador de banda, dispositivo antiestático y funciones de detección para estabilizar el proceso.",
  },
  {
  title: "Arquitectura modular",
  text: "Puede configurarse con unidades de primer, flexografía, estampado en frío, laminado, monitoreo BST, barniz y foil digital.",
  },
  {
  title: "Automatización y control",
  text: "Dispone de interfaz visual, transmisión por fibra óptica, corrección automática de registro y gestión de trabajos y consumo de tinta.",
  },
  ],
  consultationNotes: [
  "Tipo de etiqueta, mercado de destino y volumen mensual estimado.",
  "Materiales, espesores y ancho de banda requeridos.",
  "Necesidad de tinta blanca, datos variables o colores especiales.",
  "Módulos de flexografía, laminado, barniz o foil necesarios.",
  "Diámetro de bobina y configuración de rebobinado o corte longitudinal.",
  "Espacio, potencia eléctrica, aire comprimido y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["etiquetas"],
  order: 2,
  },
  {
  id: "flora-fp1350",
  name: "Flora FP1350",
  brand: "Flora",
  family: "impresion-etiquetas",
  subgroup: "inkjet-etiquetas",
  shortDescription: "Línea industrial de gran ancho que integra impresión inkjet UV, flexografía y aplicación de barniz para etiquetas y packaging flexible.",
  longDescription: "La Flora FP1350 es una solución industrial que integra impresión digital inkjet, unidades flexográficas y aplicación de barniz en una misma línea. Utiliza cabezales piezoeléctricos industriales, tintas UV en configuración CMYK más blanco y alcanza velocidades de hasta 70 m/min. Su ancho de impresión de 720 a 1350 mm permite trabajar con etiquetas autoadhesivas y materiales de packaging flexible sobre papeles estucados, papeles sintéticos y films de PE, PET o PVC. Puede evaluarse para convertidores e imprentas que necesitan concentrar impresión, colores especiales, primer, barniz, foil en frío o laminado dentro de un flujo industrial de gran formato.",
  metaDescription: "Flora FP1350 con inkjet UV, flexografía y barniz en línea para etiquetas y packaging flexible de hasta 1350 mm de ancho.",
  image: `${imageBase}/flora-fp1350-inkjet-etiquetas.webp`,
  video: "https://www.youtube.com/embed/lKlTTZdQnd0",
  pdf: `${pdfBase}/Flora-FP1350.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Etiquetas autoadhesivas de gran ancho",
  text: "Permite producir etiquetas sobre bobinas de hasta 1400 mm, con un ancho de impresión configurable entre 720 y 1350 mm.",
  },
  {
  title: "Materiales de packaging flexible",
  text: "Puede trabajar con films de PE, PET y PVC para aplicaciones de embalaje flexible dentro de los espesores admitidos.",
  },
  {
  title: "Impresión con blanco",
  text: "La configuración CMYK más blanco amplía las posibilidades de impresión sobre materiales transparentes, metalizados o de color.",
  },
  {
  title: "Datos variables",
  text: "Admite códigos QR, códigos de barras, textos variables, imágenes de fondo fijas y trabajos totalmente variables.",
  },
  {
  title: "Colores especiales y primer",
  text: "Las unidades flexográficas pueden utilizarse para aplicar primer, recubrimientos o colores especiales dentro de la misma línea.",
  },
  {
  title: "Barniz, foil y laminado",
  text: "La configuración permite incorporar barniz brillante o mate, foil en frío y laminado como procesos de terminación.",
  },
  {
  title: "Producción industrial integrada",
  text: "Concentra desbobinado, impresión flexográfica, impresión digital, terminación y rebobinado en un único flujo productivo.",
  },
  ],
  features: [
  {
  title: "Impresión inkjet UV",
  text: "Utiliza cabezales piezoeléctricos industriales de alta precisión y tintas UV en configuración CMYK más blanco.",
  },
  {
  title: "Resolución y productividad",
  text: "Trabaja con resoluciones de 600 x 600 o 1200 x 600 dpi y alcanza una velocidad de impresión de hasta 70 m/min.",
  },
  {
  title: "Gran ancho de impresión",
  text: "Ofrece un ancho de impresión de 720 a 1350 mm y admite materiales de hasta 1400 mm de ancho.",
  },
  {
  title: "Compatibilidad de sustratos",
  text: "Admite papel estucado, papel sintético y films de PE, PET y PVC. El folleto indica un espesor máximo de 0,35 mm; el mínimo debe confirmarse.",
  },
  {
  title: "Control avanzado del material",
  text: "Incorpora alimentación servo AC, control de tensión de circuito cerrado, detección de roturas y medición del diámetro del rollo.",
  },
  {
  title: "Preparación y protección del sustrato",
  text: "Incluye corrección de alineación, tratamiento corona frontal y posterior, eliminación de polvo y sistema antiestático.",
  },
  {
  title: "Flujo de trabajo integrado",
  text: "Utiliza Flora Workflow, admite desarrollos de terceros y transmite datos mediante fibra óptica de alta velocidad y Ethernet.",
  },
  ],
  consultationNotes: [
  "Aplicación principal: etiquetas autoadhesivas, packaging flexible o producción combinada.",
  "Ancho, espesor y tipo de materiales que se procesarán.",
  "Confirmar el espesor mínimo: el folleto indica 0,06 mm en la tabla general y 0,04 mm en la unidad desbobinadora.",
  "Necesidad de tinta blanca, datos variables o reproducción totalmente variable.",
  "Procesos requeridos de primer, flexografía, barniz, foil en frío o laminado.",
  "Diámetro de bobinas, volumen mensual y velocidad productiva esperada.",
  "Espacio, potencia eléctrica, aire comprimido y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["etiquetas"],
  order: 3,
  },
  {
  id: "diji-dj-e330",
  name: "DIJI DJ-E330",
  brand: "DIJI",
  family: "impresion-etiquetas",
  subgroup: "inkjet-etiquetas",
  shortDescription: "Impresora digital UV multifunción para etiquetas en rollo, con impresión, laminado, troquelado, descarte, corte longitudinal y rebobinado integrados.",
  longDescription: "La DIJI DJ-E330 es una solución compacta all in one para producir etiquetas en rollo mediante impresión inkjet UV y terminación digital integrada. Puede configurarse con cabezales Epson i1600-U1 o Epson i3200-U1, impresión CMYK o blanco más CMYK y barniz opcional. En una sola máquina integra impresión, laminado, troquelado digital, descarte de excedente, corte longitudinal y rebobinado final. Puede evaluarse para imprentas, convertidores y empresas que buscan incorporar internamente la producción de etiquetas personalizadas, datos variables y tiradas cortas sin depender de planchas ni de múltiples equipos separados.",
  metaDescription: "Impresora UV DIJI DJ-E330 para etiquetas, con impresión, laminado, troquelado, descarte, corte y rebobinado en línea.",
  image: `${imageBase}/diji-dj-e330.webp`,
  video: "https://www.youtube.com/embed/OlyhvZ3dESk",
  pdf: `${pdfBase}/DIJI-DJ-E330.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Etiquetas autoadhesivas en rollo",
  text: "Permite producir etiquetas sobre papel coteado, papel sintético, papel brillante y films como PP, PET y PE.",
  },
  {
  title: "Tiradas cortas y personalizadas",
  text: "Está orientada a trabajos de cantidades reducidas, múltiples diseños y cambios frecuentes de producción.",
  },
  {
  title: "Etiquetas con datos variables",
  text: "Admite códigos de barras únicos, códigos QR dinámicos, números de serie e información variable para trazabilidad.",
  },
  {
  title: "Etiquetas de alta gama",
  text: "La impresión UV en CMYK o blanco más CMYK, junto con el barniz opcional, permite desarrollar piezas con mayor impacto visual.",
  },
  {
  title: "Producción sin tercerización",
  text: "Resulta útil para empresas que buscan incorporar internamente impresión y terminación de etiquetas en una sola plataforma.",
  },
  {
  title: "Etiquetas para múltiples mercados",
  text: "Puede evaluarse para aplicaciones cosméticas, gastronómicas, logísticas, farmacéuticas y otros productos identificados en rollo.",
  },
  ],
  features: [
  {
  title: "Flujo multifunción integrado",
  text: "Combina impresión UV, laminado, troquelado digital, descarte de excedente, corte longitudinal y rebobinado final.",
  },
  {
  title: "Configuración de impresión",
  text: "Puede utilizar cabezales Epson i1600-U1 o Epson i3200-U1, con configuración CMYK o blanco más CMYK y barniz opcional.",
  },
  {
  title: "Ancho de trabajo",
  text: "Admite materiales de 120 a 350 mm de ancho y ofrece un ancho de impresión de 110 a 330 mm.",
  },
  {
  title: "Velocidades de producción",
  text: "La velocidad de impresión informada es de 0,5 a 1 m/min, mientras que el corte trabaja entre 50 y 200 mm por segundo.",
  },
  {
  title: "Troquelado digital",
  text: "Permite realizar cortes desde aproximadamente 5 mm, según las características y complejidad del diseño.",
  },
  {
  title: "Manejo de bobinas",
  text: "Cuenta con capacidad de alimentación de hasta 1000 metros y rebobinado final de hasta 500 mm de diámetro.",
  },
  {
  title: "Software y conectividad",
  text: "Automatiza el flujo mediante software integrado y dispone de conexión a través de puerto de red Gigabit.",
  },
  ],
  consultationNotes: [
  "Tipo de etiqueta, aplicación final y volumen mensual estimado.",
  "Material, ancho de bobina y diámetro requerido para alimentación y rebobinado.",
  "Necesidad de tinta blanca, barniz, laminado o terminaciones específicas.",
  "Cantidad de diseños, códigos variables y requerimientos de trazabilidad.",
  "Formato, tamaño mínimo y complejidad del troquelado.",
  "Espacio, alimentación eléctrica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["etiquetas"],
  order: 4,
  },
  {
  id: "retrofit-monoprint-colorprint-etiquetas",
  name: "Monoprint | Colorprint",
  brand: "Industrial Inkjet",
  family: "impresion-etiquetas",
  subgroup: "inkjet-etiquetas",
  shortDescription: "Motores inkjet single-pass retrofit para integrar impresión monocromática o CMYK en prensas flexográficas y líneas de producción existentes.",
  longDescription: "Los sistemas Retrofit Monoprint y Colorprint de Industrial Inkjet son motores de impresión inkjet single-pass diseñados para integrarse en prensas flexográficas y líneas industriales existentes. Monoprint permite imprimir en un solo color, incluyendo negro, rojo, blanco, barniz o tintas especiales, mientras que Colorprint ofrece configuración CMYK. La plataforma dispone de módulos con distintos anchos de impresión, resoluciones de 360 o 600 dpi y velocidades de 50 a 300 m/min. Puede evaluarse para convertidores de etiquetas que buscan incorporar datos variables, códigos, impresión a color, blanco sobre materiales transparentes o aplicaciones de seguridad sin reemplazar su prensa actual.",
  metaDescription: "Motores inkjet retrofit Monoprint y Colorprint para etiquetas, con impresión single-pass a un color o CMYK hasta 300 m/min.",
  image: `${imageBase}/retrofit-monoprint-colorprint-motor-impresion.webp`,
  video: "https://www.youtube.com/embed/5D3zmkktIOE",
  videoHeading: "Video de referencia sobre motores de impresión Industrial Inkjet.",
  pdf: `${pdfBase}/Retrofit-Monoprint-y-Colorprint.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Etiquetas con datos variables",
  text: "Permite incorporar numeración, textos variables, códigos de barras y otros contenidos personalizados sobre una prensa existente.",
  },
  {
  title: "Etiquetas a color",
  text: "La configuración Colorprint CMYK permite sumar impresión digital a color dentro de una línea flexográfica.",
  },
  {
  title: "Blanco sobre materiales transparentes",
  text: "Monoprint puede configurarse con tinta blanca para aplicar una capa inferior sobre etiquetas transparentes o fondos oscuros.",
  },
  {
  title: "Impresión de seguridad",
  text: "Puede trabajar con tintas especiales, fluorescentes UV o absorbentes de infrarrojos para aplicaciones de identificación y seguridad.",
  },
  {
  title: "Barniz digital",
  text: "Admite configuraciones para aplicar barniz directo o barniz de alto espesor sobre materiales alimentados por bobina.",
  },
  {
  title: "Actualización de prensas flexográficas",
  text: "Permite agregar capacidades inkjet single-pass a equipos existentes sin incorporar una prensa digital independiente.",
  },
  ],
  features: [
  {
  title: "Configuración Monoprint o Colorprint",
  text: "Monoprint trabaja a un color y Colorprint ofrece impresión en cuatro colores CMYK.",
  },
  {
  title: "Velocidad industrial",
  text: "Los módulos operan en un rango informado de 50 a 300 m/min, según la configuración y la aplicación.",
  },
  {
  title: "Resoluciones disponibles",
  text: "Puede configurarse con resoluciones de impresión de 360 o 600 dpi.",
  },
  {
  title: "Cabezales industriales",
  text: "Está disponible con cabezales KM1024i o KM1800i para integración en sistemas de producción continua.",
  },
  {
  title: "Múltiples anchos de impresión",
  text: "Ofrece módulos pequeños de 72 a 149 mm, medianos de 212 a 371 mm y grandes de 422 a 594 mm.",
  },
  {
  title: "Integración compacta",
  text: "Su diseño está orientado a la instalación sobre prensas flexográficas y otras líneas industriales existentes.",
  },
  {
  title: "Configuración personalizada",
  text: "El sistema puede adaptarse según el ancho, la tinta, el material y los requisitos específicos de cada aplicación.",
  },
  ],
  consultationNotes: [
  "Modelo, ancho de banda y velocidad de la prensa flexográfica existente.",
  "Ancho de impresión requerido y cantidad de carriles de producción.",
  "Necesidad de impresión monocromática, CMYK, blanco, barniz o tinta especial.",
  "Resolución y velocidad necesarias para la aplicación.",
  "Tipo de sustrato, tratamiento superficial y sistema de curado disponible.",
  "Datos variables, códigos o requisitos de seguridad que deberá procesar el sistema.",
  ],
  relatedRubroLinks: ["etiquetas"],
  order: 5,
  },

  /* =======================================================
     CORTE Y TERMINACIÓN DE ETIQUETAS
     ======================================================= */

  {
  id: "iecho-rk",
  name: "iECHO RK",
  brand: "iECHO",
  family: "terminacion-etiquetas",
  subgroup: "corte-etiquetas",
  shortDescription: "Sistema digital rollo a rollo para corte, laminación, hendido, rebobinado y eliminación automática de residuos en etiquetas.",
  longDescription: "La iECHO RK es una solución digital para la terminación de etiquetas autoadhesivas que permite cortar sin troqueles físicos y procesar el material de rollo a rollo. Integra laminación en frío, corte, hendido, rebobinado y eliminación automática de residuos, con posicionamiento mediante cámara CCD y guía de banda controlada por servomotor. Puede trabajar con uno o hasta cuatro cabezales de corte simultáneamente, alcanzando una velocidad máxima de 1,2 m/s por cabezal. Puede evaluarse para imprentas de etiquetas y centros de terminación que necesitan producir tiradas cortas, trabajos variables y múltiples diseños con cambios automáticos de tarea mediante códigos QR.",
  metaDescription: "Sistema iECHO RK para corte digital de etiquetas, con hasta cuatro cabezales, laminación, rebobinado y eliminación de residuos.",
  image: `${imageBase}/iecho-rk-corte-etiquetas.webp`,
  video: "https://www.youtube.com/embed/4ezguVjJic0",
  pdf: `${pdfBase}/iECHO-RK.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Etiquetas autoadhesivas",
  text: "Permite realizar corte digital sobre materiales autoadhesivos sin necesidad de fabricar moldes o troqueles.",
  },
  {
  title: "Etiquetas transparentes",
  text: "Puede procesar etiquetas transparentes mediante posicionamiento por cámara CCD y corte de contornos.",
  },
  {
  title: "Etiquetas de papel y kraft",
  text: "Resulta adecuada para etiquetas de papel autoadhesivo, papel kraft y otros materiales compatibles con el proceso rollo a rollo.",
  },
  {
  title: "Etiquetas de PVC y PET",
  text: "Puede evaluarse para el corte y terminación de etiquetas producidas sobre materiales plásticos como PVC y PET.",
  },
  {
  title: "Laminación y corte en línea",
  text: "Permite aplicar laminación en frío y efectuar el corte dentro de una misma pasada para reducir tiempos de producción.",
  },
  {
  title: "Tiradas cortas y variables",
  text: "El flujo desde archivos digitales facilita cambios de diseño y tareas sin recurrir a herramientas de corte físicas.",
  },
  ],
  features: [
  {
  title: "Cuatro cabezales de corte",
  text: "Puede operar con uno o hasta cuatro cabezales simultáneamente, distribuidos automáticamente según la cantidad de etiquetas.",
  },
  {
  title: "Velocidad de corte",
  text: "Alcanza una velocidad máxima de corte de 1,2 m/s y una velocidad máxima de alimentación de 0,6 m/s.",
  },
  {
  title: "Posicionamiento por cámara CCD",
  text: "Utiliza una cámara CCD para reconocer gráficos y realizar cortes precisos sobre contornos complejos.",
  },
  {
  title: "Cambio automático mediante QR",
  text: "Permite escanear códigos QR para cambiar de tarea sin detener el flujo de procesamiento.",
  },
  {
  title: "Manejo automático de bobinas",
  text: "Incluye guía de banda servo-controlada, dos motores de rebobinado y un rollo dedicado a la recolección de residuos.",
  },
  {
  title: "Capacidad de trabajo",
  text: "Admite etiquetas de hasta 380 mm de ancho; confirmar el diámetro de bobina para la versión ofrecida.",
  },
  {
  title: "Archivos digitales de corte",
  text: "Genera los gráficos de corte directamente desde archivos digitales como AI, PDF y DXF, entre otros.",
  },
  ],
  consultationNotes: [
  "Tipo de material autoadhesivo y aplicación final de las etiquetas.",
  "Ancho de etiqueta, diámetro de bobina y diámetro del núcleo requerido.",
  "Confirmar diámetro máximo de la bobina: documentos del fabricante indican 350 y 400 mm. El núcleo figura como 76 mm.",
  "Cantidad de diseños, tiradas y frecuencia de cambio de tareas.",
  "Necesidad de laminación, hendido, rebobinado y eliminación de residuos.",
  "Complejidad de los contornos y velocidad productiva esperada.",
  "Disponibilidad de suministro eléctrico, aire comprimido y condiciones ambientales de instalación.",
  ],
  relatedRubroLinks: ["etiquetas"],
  order: 6,
  },
  {
  id: "iecho-lct350",
  name: "iECHO LCT350",
  brand: "iECHO",
  family: "terminacion-etiquetas",
  subgroup: "corte-laser-etiquetas",
  shortDescription: "Sistema industrial de corte láser para etiquetas en bobina, con alimentación automática, laminación, corrección de banda y eliminación de desperdicios.",
  longDescription: "La iECHO LCT350 es una solución automatizada de corte láser para la terminación de etiquetas y materiales no metálicos sin necesidad de troqueles tradicionales. Procesa directamente archivos digitales y permite realizar corte completo, medio corte y perforaciones sobre materiales como papel, PET y PVC. Su configuración integra alimentación, laminación, corrección automática de banda, plataforma de corte láser, recolección de desperdicios y recepción del material. Puede evaluarse para convertidores e imprentas que necesitan producir tiradas cortas o medianas, reducir tiempos de preparación y cambiar diseños con rapidez dentro de un flujo continuo de bobina.",
  metaDescription: "Sistema de corte láser iECHO LCT350 para etiquetas, con ancho de corte de 350 mm, velocidad de hasta 8 m/s y operación sin troqueles.",
  image: `${imageBase}/iecho-lct-corte-laser-etiquetas.webp`,
  video: "https://www.youtube.com/embed/ceaPwmyuLZ8",
  pdf: `${pdfBase}/iECHO-LCT350.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Etiquetas autoadhesivas",
  text: "Permite realizar corte completo, medio corte y perforaciones sin utilizar troqueles físicos.",
  },
  {
  title: "Etiquetas transparentes",
  text: "Puede procesar materiales transparentes y diseños de contorno mediante posicionamiento y control automático de banda.",
  },
  {
  title: "Etiquetas de papel",
  text: "Está orientada al corte de etiquetas sobre papel recubierto, papel kraft y otros materiales no metálicos compatibles.",
  },
  {
  title: "Etiquetas de PET y PVC",
  text: "Puede utilizarse para etiquetas plásticas fabricadas con PET, PVC y materiales similares.",
  },
  {
  title: "Etiquetas para botellas y productos",
  text: "Resulta útil para producir etiquetas de formas variables destinadas a botellas, envases y productos comerciales.",
  },
  {
  title: "Tiradas cortas y medianas",
  text: "El trabajo desde archivos digitales facilita cambios rápidos de diseño y pedidos de bajo volumen con plazos reducidos.",
  },
  ],
  features: [
  {
  title: "Corte láser sin troqueles",
  text: "Trabaja directamente desde archivos AI, BMP, PLT, DXF, DS y PDF, eliminando la necesidad de fabricar moldes.",
  },
  {
  title: "Alta velocidad de corte",
  text: "El sistema alcanza una velocidad de corte láser de hasta 8 m/s y una velocidad máxima de alimentación de 1500 mm/s.",
  },
  {
  title: "Área de trabajo",
  text: "Admite materiales de hasta 390 mm de ancho y ofrece un ancho máximo de corte de 350 mm con longitud ilimitada.",
  },
  {
  title: "Manejo de bobinas",
  text: "Puede trabajar con rollos de hasta 700 mm de diámetro dentro de un flujo automático de alimentación y recepción.",
  },
  {
  title: "Control y corrección de banda",
  text: "Incorpora corrección ultrasónica, control de tensión y corrección automática de desviación para mantener estable el material.",
  },
  {
  title: "Automatización inteligente",
  text: "Incluye cambio dinámico de imágenes mediante códigos QR, base de datos de corte, monitoreo inteligente y diagnóstico remoto.",
  },
  {
  title: "Eliminación de humo",
  text: "Utiliza soplado inferior y un sistema de succión para mantener limpia el área de trabajo y proteger los componentes ópticos.",
  },
  ],
  consultationNotes: [
  "Tipo de material, espesor y aplicación final de las etiquetas.",
  "Ancho del material y diámetro máximo de las bobinas.",
  "Tipo de corte requerido: completo, medio corte o perforado.",
  "Complejidad de los contornos y cantidad de diseños por trabajo.",
  "Volumen de producción y velocidad esperada según cada material.",
  "Disponibilidad de alimentación trifásica, aire comprimido y sistema de extracción.",
  ],
  relatedRubroLinks: ["etiquetas"],
  order: 7,
  },
];
