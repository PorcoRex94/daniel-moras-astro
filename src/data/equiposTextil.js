import { dijiDjE1601 } from "./equiposDijiConfirmados.js";
import { sagaFc6290 } from "./equiposComunicacionVisual.js";
import { allwinSerieEp1600 } from "./familiasRecuperadas.js";
import { nuevosTextiles } from "./modelosOficiales2026.js";

const defaultImage = "/images/rubros/textil.webp";

const imageBase = "/images/equipos/textil";
const pdfBase = "/pdfs/equipos";

export const equiposTextil = [
  { ...dijiDjE1601, family: "sublimacion", subgroup: "impresion-transferencia" },
  ...nuevosTextiles,
  { ...allwinSerieEp1600, family: "sublimacion", subgroup: "impresion-transferencia" },
  {
    ...sagaFc6290,
    family: "preparacion-corte",
    subgroup: "corte-transferencias",
    relatedRubroLinks: ["textil", "comunicacionVisual"],
  },
  {
    id: "flora-dtgs1950-3m", name: "Flora DTGS1950-3M", brand: "Flora",
    family: "impresion-directa", subgroup: "fijado-textil",
    shortDescription: "Sistema de termofijado para el tratamiento posterior de textiles impresos.",
    longDescription: "El Flora DTGS1950-3M es un sistema de tratamiento térmico para procesos de impresión textil. Puede evaluarse para el fijado de tejidos compatibles luego de la impresión, de acuerdo con la tinta, el material y los parámetros requeridos por cada aplicación.",
    metaDescription: "Flora DTGS1950-3M: sistema de termofijado para el tratamiento posterior de textiles impresos.",
    image: `${imageBase}/daniel-moras-flora-dtgs1950-3m.webp`, video: null, pdf: `${pdfBase}/daniel-moras-flora-dtgs1950-3m.pdf`, pageReady: true, featured: false,
    applications: [
      { title: "Tratamiento de textiles impresos", text: "Fijado térmico de tejidos compatibles según la tinta y el proceso de impresión." },
      { title: "Producción textil", text: "Integración de una etapa de tratamiento posterior en flujos de impresión sobre tela." },
    ],
    features: [
      { title: "Temperatura de trabajo", text: "Temperatura máxima declarada de 190 °C." },
      { title: "Alimentación", text: "Potencia declarada de 45 kW y alimentación de 380 V / 50 Hz." },
      { title: "Tejidos", text: "ISD menciona algodón, poliéster, seda, lycra y nylon; la compatibilidad depende de las condiciones del proceso." },
    ],
    consultationNotes: ["Tejido, tinta y temperatura requeridos.", "Instalación eléctrica y condiciones de integración de la línea."],
    relatedRubroLinks: ["textil"], order: 50,
  },
  /* =======================================================
     HD DIGITAL — IMPRESORAS DTF
     ======================================================= */

  {
  id: "hd-digital-hc606",
  name: "HD Digital HC606",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "impresoras-dtf",
  shortDescription: "Aplicador de polvo y horno DTF de 60 cm, desarrollado para acompañar impresoras de 6 cabezales con una velocidad de trabajo de hasta 30 m²/h.",
  longDescription: "El HD Digital HC606 es un sistema automático de aplicación de polvo y curado para líneas de impresión DTF de 60 cm y 6 cabezales. Ajusta su funcionamiento a la velocidad de impresión y está preparado para acompañar producciones de hasta 30 m²/h. Integra control de peso del polvo por gravedad, alarma por falta de polvo, placa metálica inferior de calentamiento y funciones de seguridad como protección antiincendio y pausa automática al abrir la tapa. Puede evaluarse para talleres textiles y centros de producción que busquen estabilizar el proceso posterior a la impresión, reducir la intervención del operador y sostener un flujo continuo de trabajo.",
  metaDescription: "Aplicador de polvo y horno DTF de 60 cm para impresoras de 6 cabezales, con velocidad de hasta 30 m²/h y control automático del proceso.",
  image: `${imageBase}/hd-digital-dtf-hc606.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-HC606.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Producción de transfers DTF",
  text: "Permite aplicar polvo adhesivo y realizar el calentamiento del film impreso dentro de una línea de producción DTF de 60 cm.",
  },
  {
  title: "Líneas DTF de 6 cabezales",
  text: "Está orientado a trabajar junto con impresoras DTF de seis cabezales, acompañando automáticamente su velocidad de impresión.",
  },
  {
  title: "Producción continua",
  text: "Puede integrarse en entornos que requieren un flujo estable de impresión, aplicación de polvo y curado con menor intervención manual.",
  },
  {
  title: "Talleres de personalización textil",
  text: "Resulta útil para empresas que producen transfers destinados a prendas, indumentaria personalizada y otros trabajos textiles mediante tecnología DTF.",
  },
  {
  title: "Producción de hasta 30 m²/h",
  text: "Está diseñado para acompañar velocidades de impresión de hasta 30 m²/h, según la configuración y las condiciones del proceso.",
  },
  ],
  features: [
  {
  title: "Ancho de film de hasta 62 cm",
  text: "Admite films con un ancho máximo de 62 cm para su integración con impresoras DTF de formato de 60 cm.",
  },
  {
  title: "Control automático de polvo",
  text: "Incorpora sensor de peso por gravedad, control de suministro y alarma por falta de polvo para mejorar la estabilidad del proceso.",
  },
  {
  title: "Sistema de calentamiento",
  text: "Cuenta con placa metálica inferior de calentamiento y nueve tubos de lámpara de 750 W.",
  },
  {
  title: "Funciones de seguridad",
  text: "Incluye función antiincendio y pausa automática al abrir la tapa para aportar mayor control durante la operación.",
  },
  {
  title: "Pantalla táctil inteligente",
  text: "Integra una pantalla táctil a color mejorada para controlar y supervisar las funciones del equipo.",
  },
  {
  title: "Alimentación y potencia",
  text: "Puede operar con alimentación de 220 V o 380 V y tiene una potencia declarada de 9000 W.",
  },
  {
  title: "Dimensiones industriales",
  text: "El equipo mide 350 × 97 × 117 cm y tiene un peso aproximado de 318 kg.",
  },
  ],
  consultationNotes: [
  "Modelo y cantidad de cabezales de la impresora DTF a integrar.",
  "Velocidad habitual de producción requerida.",
  "Ancho de film utilizado en la línea de impresión.",
  "Disponibilidad eléctrica de 220 V o 380 V.",
  "Espacio disponible para un equipo de 350 × 97 × 117 cm.",
  "Condiciones ambientales y sistema de extracción disponibles.",
  ],
  relatedRubroLinks: ["textil"],
  order: 1,
  },
  {
  id: "hd-digital-hc604",
  name: "HD Digital HC604",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "impresoras-dtf",
  shortDescription: "Impresora DTF de 62 cm con 4 cabezales EPSON i3200-A1, impresión CMYK + blanco y velocidades de hasta 20 m²/h.",
  longDescription: "La HD Digital HC604 es una impresora DTF de 62 cm desarrollada para producciones textiles que requieren mayor velocidad, estabilidad y continuidad de trabajo. Su configuración incorpora cuatro cabezales EPSON i3200-A1 para imprimir en CMYK + blanco sobre film DTF, con resoluciones de hasta 720 × 2400 dpi y velocidades declaradas de 16 m²/h en 6 pasadas y 20 m²/h en 4 pasadas. Integra circulación y agitación de tinta blanca, mesa de vacío automática, sensor de alimentación y falta de papel, humectación automática para el cabezal blanco y limpieza automática. Puede evaluarse para talleres de personalización, productores de transfers y empresas textiles que necesiten aumentar su capacidad de impresión con un flujo de trabajo automatizado.",
  metaDescription: "Impresora DTF de 62 cm con 4 cabezales EPSON i3200-A1, CMYK + blanco y velocidad de hasta 20 m²/h.",
  image: `${imageBase}/hd-digital-dtf-hc604.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-HC604.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Indumentaria personalizada",
  text: "Permite producir transfers DTF para remeras, buzos, camperas y otras prendas textiles.",
  },
  {
  title: "Accesorios textiles",
  text: "Puede utilizarse para generar diseños destinados a bolsos, guantes, fundas y productos de tela.",
  },
  {
  title: "Producción comercial de transfers",
  text: "Está orientada a talleres y proveedores que imprimen transfers DTF para aplicación posterior mediante prensa térmica.",
  },
  {
  title: "Series cortas y producción continua",
  text: "Su configuración de cuatro cabezales resulta útil para combinar trabajos personalizados con volúmenes sostenidos de producción.",
  },
  {
  title: "Impresión sobre film DTF",
  text: "Trabaja con film DTF de hasta 62 cm de ancho para producir gráficos transferibles a diferentes artículos textiles.",
  },
  {
  title: "Gráficos en CMYK + blanco",
  text: "La configuración de color permite preparar diseños para su transferencia sobre prendas claras y oscuras.",
  },
  ],
  features: [
  {
  title: "Cuatro cabezales EPSON i3200-A1",
  text: "Incorpora cuatro cabezales de impresión EPSON i3200-A1 para sostener velocidad y capacidad de producción.",
  },
  {
  title: "Velocidad de hasta 20 m²/h",
  text: "Alcanza una velocidad declarada de 20 m²/h en 4 pasadas y 16 m²/h en 6 pasadas.",
  },
  {
  title: "Resolución configurable",
  text: "Ofrece modos de impresión de 720 × 1200, 720 × 1800 y 720 × 2400 dpi.",
  },
  {
  title: "Gestión de tinta blanca",
  text: "Integra circulación, agitación y humectación automática para mejorar la estabilidad del circuito de tinta blanca.",
  },
  {
  title: "Automatización del soporte",
  text: "Cuenta con mesa de vacío automática y sensores de alimentación y falta de papel para controlar el avance del film.",
  },
  {
  title: "Limpieza automática",
  text: "Incluye un sistema automático de limpieza de los cabezales de impresión para facilitar el mantenimiento operativo.",
  },
  {
  title: "Compatibilidad de software",
  text: "Es compatible con software RIP Devstudio, Flexi y RIIN, y con Windows 7, Windows 10 y Windows 11.",
  },
  ],
  consultationNotes: [
  "Volumen diario o mensual estimado de producción DTF.",
  "Velocidad y resolución requeridas para los trabajos habituales.",
  "Ancho de film utilizado y formatos de producción previstos.",
  "Software RIP y sistema operativo disponibles.",
  "Disponibilidad eléctrica de 110 V o 220 V.",
  "Espacio de instalación para un equipo de 185 × 90 × 164 cm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 2,
  },
  {
  id: "hd-digital-hc303g",
  name: "HD Digital HC303G",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "impresoras-dtf",
  shortDescription: "Impresora DTF de 30 cm con 3 cabezales EPSON i1600-A1 para producir aplicaciones con foil dorado o plateado.",
  longDescription: "La HD Digital HC303G es una impresora DTF de 30 cm orientada a producciones que buscan incorporar terminaciones metalizadas con foil dorado o plateado. Su configuración con tres cabezales EPSON i1600-A1 permite trabajar en CMYK + blanco + pegamento sobre material PET, con resoluciones de hasta 720 × 1800 dpi. Integra circulación y agitación de tinta blanca, humectación automática del cabezal blanco, mesa de vacío automática, sensores de alimentación y falta de material, y placas de precalentamiento frontal y trasera. Puede evaluarse para talleres textiles, emprendimientos de personalización y productores de transfers que necesiten ampliar su oferta con efectos especiales en formatos de hasta 30 cm.",
  metaDescription: "Impresora DTF de 30 cm con 3 cabezales EPSON i1600-A1 para aplicaciones con foil dorado y plateado.",
  image: `${imageBase}/hd-digital-dtf-hc303g.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-HC303G.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Transfers con foil dorado",
  text: "Permite preparar aplicaciones DTF con terminación metalizada dorada para prendas y productos personalizados.",
  },
  {
  title: "Transfers con foil plateado",
  text: "Está orientada a trabajos que requieren acabados plateados sobre diseños impresos en film PET.",
  },
  {
  title: "Indumentaria personalizada",
  text: "Puede utilizarse para producir gráficos destinados a remeras, buzos, prendas promocionales y otros artículos textiles.",
  },
  {
  title: "Series cortas con acabados especiales",
  text: "Resulta útil para pedidos personalizados y producciones de bajo o mediano volumen que buscan diferenciarse mediante efectos metalizados.",
  },
  {
  title: "Producción sobre PET",
  text: "Trabaja con material PET de hasta 30 cm de ancho para generar transfers DTF con blanco, color y capa de pegamento.",
  },
  {
  title: "Productos promocionales",
  text: "Puede evaluarse para desarrollar diseños decorativos con foil en artículos textiles y piezas promocionales compatibles con transferencia térmica.",
  },
  ],
  features: [
  {
  title: "Tres cabezales EPSON i1600-A1",
  text: "Incorpora tres cabezales de impresión EPSON i1600-A1 para gestionar las capas de CMYK, blanco y pegamento.",
  },
  {
  title: "Resolución de hasta 720 × 1800 dpi",
  text: "Ofrece modos de impresión de 720 × 900, 720 × 1200 y 720 × 1800 dpi.",
  },
  {
  title: "Velocidad configurable",
  text: "Alcanza 4 m²/h en 6 pasadas y 3 m²/h en 8 pasadas, según la configuración seleccionada.",
  },
  {
  title: "Gestión de tinta blanca",
  text: "Integra circulación, agitación y humectación automática para mejorar la estabilidad del cabezal de blanco.",
  },
  {
  title: "Control del material",
  text: "Cuenta con mesa de vacío automática y sensores de alimentación y falta de papel para controlar el avance del soporte.",
  },
  {
  title: "Precalentamiento frontal y trasero",
  text: "Incluye placas de precalentamiento en ambos sectores para acompañar el proceso de impresión y preparación del transfer.",
  },
  {
  title: "Monitoreo y seguridad",
  text: "Incorpora display a color con alarma de nivel de tinta, sensor de apertura de tapa y medidor de temperatura y humedad.",
  },
  ],
  consultationNotes: [
  "Tipo de acabado requerido: foil dorado, plateado o ambos.",
  "Volumen diario o mensual estimado de producción.",
  "Ancho máximo de los diseños a imprimir.",
  "Software RIP y sistema operativo disponibles.",
  "Disponibilidad eléctrica de 110 V o 220 V.",
  "Condiciones ambientales y espacio de instalación para un equipo de 1549 × 900 × 1640 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 3,
  },
  {
  id: "hd-digital-hc602",
  name: "HD Digital HC602",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "impresoras-dtf",
  shortDescription: "Impresora DTF de 60 cm con 2 cabezales EPSON i3200, sistema de circulación de tinta blanca y resolución de hasta 720 × 2400 dpi.",
  longDescription: "La HD Digital HC602 es una impresora DTF de 60 cm equipada con dos cabezales EPSON i3200 para trabajar en CMYK + blanco sobre film PET. Está orientada a talleres textiles, emprendimientos de personalización y productores de transfers que necesitan una solución de formato medio con operación estable. Incorpora circulación automática de tinta blanca, sistema automático de vacío, humidificación automática, guía frontal con calentamiento integrado y pantalla LCD para supervisar niveles de tinta y parámetros de trabajo. Sus modos de resolución alcanzan hasta 720 × 2400 dpi y ofrece velocidades recomendadas de 9,5 m²/h en 6 pasadas y 7,5 m²/h en 8 pasadas.",
  metaDescription: "Impresora DTF de 60 cm con 2 cabezales EPSON i3200, tinta CMYK + blanco y velocidad de hasta 9,5 m²/h.",
  image: `${imageBase}/hd-digital-dtf-hc602.webp`,
  video: "https://www.youtube.com/embed/scMALthjFJU",
  pdf: `${pdfBase}/HD-Digital-HC602.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Indumentaria personalizada",
  text: "Permite producir transfers DTF para remeras, buzos, camperas y otras prendas textiles.",
  },
  {
  title: "Producción sobre film PET",
  text: "Trabaja con film PET de hasta 60 cm de ancho para generar diseños transferibles mediante calor.",
  },
  {
  title: "Prendas claras y oscuras",
  text: "La configuración CMYK + blanco permite preparar gráficos para su aplicación sobre textiles de diferentes colores.",
  },
  {
  title: "Series cortas y medianas",
  text: "Puede evaluarse para pedidos personalizados, tiradas variables y producciones comerciales de volumen intermedio.",
  },
  {
  title: "Transfers para terceros",
  text: "Resulta útil para proveedores que imprimen films DTF destinados a talleres de estampación y marcas de indumentaria.",
  },
  {
  title: "Productos promocionales textiles",
  text: "Puede utilizarse para desarrollar gráficos destinados a bolsos, accesorios y artículos promocionales compatibles con transferencia DTF.",
  },
  ],
  features: [
  {
  title: "Dos cabezales EPSON i3200",
  text: "Incorpora dos cabezales EPSON i3200 para imprimir en CMYK + blanco sobre film PET.",
  },
  {
  title: "Ancho de impresión de 60 cm",
  text: "Admite un ancho máximo de impresión de hasta 60 cm para trabajos textiles de formato medio.",
  },
  {
  title: "Resolución de hasta 720 × 2400 dpi",
  text: "Ofrece configuraciones de 720 × 1200, 720 × 1800 y 720 × 2400 dpi.",
  },
  {
  title: "Velocidad de hasta 9,5 m²/h",
  text: "Alcanza una velocidad recomendada de 9,5 m²/h en 6 pasadas y 7,5 m²/h en 8 pasadas.",
  },
  {
  title: "Gestión automática de tinta blanca",
  text: "Integra circulación automática de tinta blanca y tecnología de humidificación para mejorar la estabilidad operativa.",
  },
  {
  title: "Control y alimentación del material",
  text: "Cuenta con sistema automático de vacío, riel guía silencioso, sensor anticolisión y placa frontal con calentamiento integrado.",
  },
  {
  title: "Pantalla LCD de control",
  text: "Permite visualizar niveles de tinta y parámetros de funcionamiento desde un panel integrado.",
  },
  ],
  consultationNotes: [
  "Volumen diario o mensual estimado de producción DTF.",
  "Resolución y velocidad requeridas para los trabajos habituales.",
  "Ancho máximo de los diseños a imprimir.",
  "Software RIP y sistema operativo disponibles.",
  "Disponibilidad eléctrica de 220 V, 50-60 Hz y 5 A.",
  "Espacio de instalación para un equipo de 1336 × 658 × 1440 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 4,
  },
  {
  id: "hd-digital-hc602l",
  name: "HD Digital HC602L",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "impresoras-dtf",
  shortDescription: "Impresora DTF de 60 cm con 2 cabezales EPSON y configuración de 9 colores para mayor amplitud cromática y definición.",
  longDescription: "La HD Digital HC602L es una impresora DTF de 60 cm orientada a producciones que requieren mejor transición tonal, mayor detalle y una gama cromática ampliada. Su configuración combina un cabezal EPSON i3200-HD y un cabezal EPSON i3200-A1 para trabajar con CMYK, blanco, LC, LM, LK y LLK sobre material PET. Integra circulación y agitación de tinta blanca, humectación automática del cabezal blanco, mesa de vacío automática, sensores de alimentación y falta de material, precalentamiento frontal y trasero, y limpieza automática. Puede evaluarse para talleres textiles, marcas de indumentaria y productores de transfers que priorizan calidad visual y terminaciones profesionales en formatos de hasta 60 cm.",
  metaDescription: "Impresora DTF de 60 cm con 2 cabezales EPSON y 9 colores para mayor gama cromática, definición y transiciones tonales.",
  image: `${imageBase}/hd-digital-dtf-hc602l.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-HC602L.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Indumentaria de alta definición",
  text: "Permite producir transfers DTF para prendas que requieren mayor detalle, precisión visual y transiciones tonales suaves.",
  },
  {
  title: "Diseños con gradientes complejos",
  text: "La incorporación de colores light resulta útil para gráficos con degradados, sombras y variaciones tonales exigentes.",
  },
  {
  title: "Reproducción fotográfica",
  text: "Puede evaluarse para trabajos textiles con imágenes y composiciones que necesitan una reproducción cromática más amplia.",
  },
  {
  title: "Prendas claras y oscuras",
  text: "La configuración con tinta blanca permite preparar transfers para textiles de diferentes colores.",
  },
  {
  title: "Producción sobre film PET",
  text: "Trabaja con material PET de hasta 60 cm de ancho para generar transfers destinados a aplicación térmica.",
  },
  {
  title: "Series cortas y producción especializada",
  text: "Resulta adecuada para pedidos personalizados y producciones donde la calidad de color tiene prioridad sobre la velocidad.",
  },
  ],
  features: [
  {
  title: "Configuración de 9 colores",
  text: "Imprime en CMYK + blanco + LC, LM, LK y LLK para ampliar la gama cromática y mejorar las transiciones tonales.",
  },
  {
  title: "Dos cabezales EPSON",
  text: "Combina un cabezal EPSON i3200-HD con un cabezal EPSON i3200-A1.",
  },
  {
  title: "Resolución de hasta 720 × 2400 dpi",
  text: "Ofrece modos de impresión de 720 × 1200, 720 × 1800 y 720 × 2400 dpi.",
  },
  {
  title: "Velocidad configurable",
  text: "Alcanza 5 m²/h en 6 pasadas y 4 m²/h en 8 pasadas, según el modo seleccionado.",
  },
  {
  title: "Gestión automática de tinta blanca",
  text: "Incorpora circulación, agitación y humectación automática para mantener estable el circuito de tinta blanca.",
  },
  {
  title: "Control del material y precalentamiento",
  text: "Cuenta con mesa de vacío automática, sensores de alimentación y falta de material, y placas de precalentamiento frontal y trasera.",
  },
  {
  title: "Software y control de impresión",
  text: "Integra control Hoson y es compatible con los software RIP Devstudio y Flexi.",
  },
  ],
  consultationNotes: [
  "Nivel de exigencia cromática y tipo de diseños a producir.",
  "Volumen diario o mensual estimado de impresión.",
  "Resolución y cantidad de pasadas requeridas.",
  "Ancho máximo de los trabajos y tipo de film PET utilizado.",
  "Software RIP y sistema operativo disponibles.",
  "Disponibilidad eléctrica de 110 V o 220 V y espacio para un equipo de 1336 × 658 × 1440 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 5,
  },
  {
  id: "hd-digital-hc602s",
  name: "HD Digital HC602S",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "impresoras-dtf",
  shortDescription: "Impresora DTF de 60 cm con 2 cabezales EPSON y configuración de 9 colores para obtener tonos más vivos y una reproducción cromática ampliada.",
  longDescription: "La HD Digital HC602S es una impresora DTF de 60 cm orientada a producciones textiles que buscan ampliar la intensidad y variedad del color. Combina un cabezal EPSON i3200-HD con un cabezal EPSON i3200-A1 para imprimir en CMYK + blanco + rojo, verde, azul y naranja sobre film PET. Esta configuración permite trabajar con colores más vivos y una gama cromática extendida en diseños de alto impacto visual. El equipo incorpora circulación y agitación automática de tinta blanca, humectación automática del cabezal blanco, mesa de vacío, sensores de alimentación y falta de material, precalentamiento delantero y trasero, y protección por apertura de tapa. Puede evaluarse para talleres de personalización, marcas de indumentaria y productores de transfers que necesiten diferenciar sus trabajos mediante una reproducción de color más intensa.",
  metaDescription: "Impresora DTF de 60 cm con 2 cabezales EPSON y 9 colores, incluidos rojo, verde, azul y naranja, para tonos más vivos.",
  image: `${imageBase}/hd-digital-hc602s.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-HC602S.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Indumentaria de alto impacto visual",
  text: "Permite producir transfers DTF para prendas con colores intensos y diseños que buscan destacarse visualmente.",
  },
  {
  title: "Gráficos con gama cromática ampliada",
  text: "La incorporación de rojo, verde, azul y naranja resulta útil para trabajos que requieren una reproducción de color más amplia.",
  },
  {
  title: "Prendas claras y oscuras",
  text: "La configuración con tinta blanca permite preparar transfers para textiles de diferentes colores.",
  },
  {
  title: "Marcas y colecciones textiles",
  text: "Puede evaluarse para líneas de indumentaria que necesitan mantener colores vivos y consistentes en diseños comerciales.",
  },
  {
  title: "Producción sobre film PET",
  text: "Trabaja con film PET de hasta 60 cm de ancho para generar transfers destinados a aplicación térmica.",
  },
  {
  title: "Series personalizadas y comerciales",
  text: "Resulta útil para combinar pedidos personalizados con producciones de volumen medio.",
  },
  ],
  features: [
  {
  title: "Configuración de 9 colores",
  text: "Imprime en CMYK + blanco + rojo, verde, azul y naranja para ampliar la gama cromática disponible.",
  },
  {
  title: "Dos cabezales EPSON",
  text: "Combina un cabezal EPSON i3200-HD con un cabezal EPSON i3200-A1.",
  },
  {
  title: "Resolución de hasta 720 × 2400 dpi",
  text: "Ofrece modos de impresión de 720 × 1200, 720 × 1800 y 720 × 2400 dpi.",
  },
  {
  title: "Velocidad configurable",
  text: "Alcanza 7 m²/h en 4 pasadas, 5 m²/h en 6 pasadas y 4 m²/h en 8 pasadas.",
  },
  {
  title: "Gestión automática de tinta blanca",
  text: "Incorpora circulación, agitación y humectación automática para mantener estable el circuito de tinta blanca.",
  },
  {
  title: "Control del material",
  text: "Cuenta con mesa de vacío automática, sensores de alimentación y falta de papel, y placas de precalentamiento delanteras y traseras.",
  },
  {
  title: "Panel táctil y software RIP",
  text: "Integra un panel de control táctil LCD y es compatible con los software RIP Devstudio y Flexi.",
  },
  ],
  consultationNotes: [
  "Tipo de diseños y nivel de intensidad cromática requerido.",
  "Volumen diario o mensual estimado de producción.",
  "Resolución y cantidad de pasadas necesarias.",
  "Ancho máximo de los trabajos y tipo de film PET utilizado.",
  "Software RIP y sistema operativo disponibles.",
  "Disponibilidad eléctrica de 110 V o 220 V y espacio para un equipo de 133 × 65 × 144 cm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 6,
  },
  {
  id: "hd-digital-hc602f",
  name: "HD Digital HC602F",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "impresoras-dtf",
  shortDescription: "Impresora DTF de 60 cm con 2 cabezales EPSON y configuración de 9 colores para aplicaciones fluorescentes de alto impacto visual.",
  longDescription: "La HD Digital HC602F es una impresora DTF de 60 cm desarrollada para producciones que buscan incorporar colores fluorescentes y ampliar las posibilidades creativas de la impresión textil. Combina un cabezal EPSON i3200-HD con un cabezal EPSON i3200-A1 para trabajar con CMYK + blanco + FO, FM, FG y FY sobre material PET. Esta configuración permite producir diseños intensos, incluyendo gráficos que brillan bajo luz ultravioleta. El equipo integra circulación y agitación de tinta blanca, humectación automática del cabezal blanco, mesa de vacío automática, sensores de alimentación y falta de material, y placas de precalentamiento frontal y trasera. Puede evaluarse para talleres de personalización, marcas de indumentaria, eventos y producciones textiles que buscan diferenciarse mediante efectos fluorescentes.",
  metaDescription: "Impresora DTF de 60 cm con 2 cabezales EPSON y 4 colores fluorescentes para diseños que brillan bajo luz ultravioleta.",
  image: `${imageBase}/hc602f.webp`,
  video: "https://www.youtube.com/embed/Eu9lkQWE3WI",
  pdf: `${pdfBase}/HD-Digital-HC602F.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Indumentaria fluorescente",
  text: "Permite producir transfers DTF para prendas con colores intensos y efectos visuales especiales.",
  },
  {
  title: "Diseños bajo luz ultravioleta",
  text: "Está orientada a gráficos que buscan generar brillo y contraste bajo iluminación UV.",
  },
  {
  title: "Merchandising y eventos",
  text: "Puede evaluarse para prendas promocionales, festivales, espectáculos y acciones de marca con estética fluorescente.",
  },
  {
  title: "Colecciones textiles diferenciadas",
  text: "Resulta útil para marcas que buscan sumar colores especiales y ampliar su propuesta visual.",
  },
  {
  title: "Producción sobre film PET",
  text: "Trabaja con material PET de hasta 60 cm de ancho para generar transfers destinados a aplicación térmica.",
  },
  {
  title: "Series personalizadas y comerciales",
  text: "Permite combinar pedidos especiales con producciones de volumen medio orientadas a nichos creativos.",
  },
  ],
  features: [
  {
  title: "Configuración de 9 colores",
  text: "Imprime en CMYK + blanco + FO, FM, FG y FY para incorporar cuatro colores fluorescentes.",
  },
  {
  title: "Dos cabezales EPSON",
  text: "Combina un cabezal EPSON i3200-HD con un cabezal EPSON i3200-A1.",
  },
  {
  title: "Resolución de hasta 720 × 2400 dpi",
  text: "Ofrece modos de impresión de 720 × 1200, 720 × 1800 y 720 × 2400 dpi.",
  },
  {
  title: "Velocidad configurable",
  text: "Alcanza 5 m²/h en 6 pasadas y 4 m²/h en 8 pasadas.",
  },
  {
  title: "Gestión automática de tinta blanca",
  text: "Integra circulación, agitación y humectación automática para mantener estable el circuito de tinta blanca.",
  },
  {
  title: "Control del material",
  text: "Cuenta con mesa de vacío automática, sensores de alimentación y falta de papel, y placas de precalentamiento frontal y trasera.",
  },
  {
  title: "Software y control de impresión",
  text: "Incorpora control Hoson y es compatible con los software RIP Devstudio y Flexi.",
  },
  ],
  consultationNotes: [
  "Tipo de aplicación fluorescente y efecto visual requerido.",
  "Uso previsto bajo luz natural o iluminación ultravioleta.",
  "Volumen diario o mensual estimado de producción.",
  "Resolución y cantidad de pasadas necesarias.",
  "Software RIP y sistema operativo disponibles.",
  "Disponibilidad eléctrica de 110 V o 220 V y espacio para un equipo de 1336 × 658 × 1440 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 7,
  },
  {
  id: "allwin-dtf6002",
  name: "Allwin DTF6002",
  brand: "Allwin",
  family: "dtf",
  subgroup: "impresoras-dtf",
  shortDescription: "Sistema DTF all in one de 60 cm con 2 cabezales Epson i3200, impresión de hasta 2400 dpi y velocidad de hasta 12 m²/h.",
  longDescription: "La Allwin DTF6002 es una solución DTF all in one que integra impresora, aplicador y agitador de polvo, horno de curado y purificador en un único sistema. Equipada con dos cabezales Epson i3200, imprime en CMYK + blanco sobre film con un ancho máximo de 600 mm, resolución de hasta 2400 dpi y velocidad de hasta 12 m²/h. Su automatización del espolvoreado, secado y curado permite reducir intervenciones manuales y sostener un flujo continuo de producción. Puede evaluarse para talleres textiles, centros de personalización y empresas que trabajan con prendas, cuero, mochilas, calzado, gorras y otros productos compatibles con transferencia DTF.",
  metaDescription: "Sistema DTF all in one de 60 cm con 2 cabezales Epson i3200, curado y purificación integrados, y velocidad de hasta 12 m²/h.",
  image: `${imageBase}/allwin-dtf6002.webp`,
  video: null,
  pdf: `${pdfBase}/Allwin-DTF6002.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Indumentaria personalizada",
  text: "Permite producir transfers DTF para remeras, buzos, camperas y otras prendas textiles.",
  },
  {
  title: "Accesorios y marroquinería",
  text: "Puede utilizarse para desarrollar gráficos destinados a mochilas, bolsos y artículos de cuero compatibles con transferencia.",
  },
  {
  title: "Calzado y gorras",
  text: "Resulta útil para personalizar zapatos, gorras y otros productos con superficies aptas para procesos DTF.",
  },
  {
  title: "Producción continua de transfers",
  text: "Su configuración all in one permite integrar impresión, aplicación de polvo, curado y purificación en un flujo automatizado.",
  },
  {
  title: "Pedidos personalizados y series comerciales",
  text: "Puede evaluarse tanto para trabajos unitarios como para producciones sostenidas de volumen medio.",
  },
  {
  title: "Artículos promocionales",
  text: "Está orientada a la producción de transfers para juguetes y otros objetos promocionales compatibles con el proceso.",
  },
  ],
  features: [
  {
  title: "Sistema all in one",
  text: "Integra impresora, agitador de polvo, horno de curado y purificador para centralizar el proceso DTF.",
  },
  {
  title: "Dos cabezales Epson i3200",
  text: "Incorpora dos cabezales Epson i3200 para imprimir en CMYK + blanco.",
  },
  {
  title: "Velocidad de hasta 12 m²/h",
  text: "Ofrece una velocidad declarada de impresión de hasta 12 m²/h.",
  },
  {
  title: "Resolución de hasta 2400 dpi",
  text: "Permite trabajar con una resolución máxima de 2400 dpi para obtener detalles definidos.",
  },
  {
  title: "Aplicación automática de polvo",
  text: "Dosifica y distribuye polvo de poliamida sobre la tinta recién impresa para favorecer una cobertura uniforme.",
  },
  {
  title: "Secado, curado y calefacción",
  text: "Integra curado automático y una plataforma calefaccionada frontal para mantener una temperatura controlada durante el proceso.",
  },
  {
  title: "Purificador integrado",
  text: "Incluye un sistema de eliminación de humo para filtrar los vapores generados durante el curado.",
  },
  ],
  consultationNotes: [
  "Volumen diario o mensual estimado de producción DTF.",
  "Tipos de productos y materiales a personalizar.",
  "Ancho máximo requerido para los diseños.",
  "Software RIP y sistema operativo disponibles.",
  "Disponibilidad eléctrica de 220 V, 50-60 Hz.",
  "Espacio de instalación para un equipo de 2240 × 1585 × 1420 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 8,
  },

  /* =======================================================
     HD DIGITAL — SISTEMAS DTF INTEGRADOS
     ======================================================= */

  {
  id: "hd-digital-yt302",
  name: "HD Digital YT302",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "dtf-integrado",
  shortDescription: "Sistema DTF all in one de 33 cm con 2 cabezales EPSON i1600-A1, impresión CMYK + blanco y purificador incorporado.",
  longDescription: "La HD Digital YT302 es una solución DTF all in one de 33 cm que integra impresión y procesamiento en un equipo compacto. Incorpora dos cabezales EPSON i1600-A1 para trabajar en CMYK + blanco sobre film DTF, con resoluciones de hasta 720 × 1800 dpi y velocidades de hasta 3,5 m²/h. Cuenta con circulación y agitación de tinta blanca, humectación automática del cabezal blanco, limpieza automática, mesa de vacío, placa de precalentamiento frontal y sensores de alimentación y falta de material. Su purificador incorporado ayuda a centralizar el flujo de trabajo y puede evaluarse para talleres textiles, emprendimientos de personalización y producciones que necesitan una solución integrada de formato compacto.",
  metaDescription: "Sistema DTF all in one de 33 cm con 2 cabezales EPSON i1600-A1, CMYK + blanco y purificador incorporado.",
  image: `${imageBase}/hd-digital-dtf-yt302.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-YT302.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Indumentaria personalizada",
  text: "Permite producir transfers DTF para remeras, buzos, camperas y otras prendas textiles.",
  },
  {
  title: "Accesorios textiles",
  text: "Puede utilizarse para preparar gráficos destinados a bolsos, guantes, almohadones y otros artículos de tela.",
  },
  {
  title: "Producción compacta integrada",
  text: "Su formato all in one resulta útil para espacios donde se busca centralizar el proceso DTF en un único equipo.",
  },
  {
  title: "Prendas claras y oscuras",
  text: "La impresión en CMYK + blanco permite preparar transfers para textiles de diferentes colores.",
  },
  {
  title: "Series cortas y personalizadas",
  text: "Puede evaluarse para emprendimientos que trabajan con pedidos unitarios, diseños variables y tiradas de bajo volumen.",
  },
  {
  title: "Producción sobre film DTF",
  text: "Trabaja con film DTF de hasta 33 cm de ancho para generar transfers destinados a aplicación térmica.",
  },
  ],
  features: [
  {
  title: "Dos cabezales EPSON i1600-A1",
  text: "Incorpora dos cabezales EPSON i1600-A1 para imprimir en CMYK + blanco.",
  },
  {
  title: "Formato all in one",
  text: "Integra las funciones principales del flujo DTF en una solución compacta con purificador incorporado.",
  },
  {
  title: "Resolución de hasta 720 × 1800 dpi",
  text: "Ofrece modos de impresión de 720 × 900, 720 × 1200 y 720 × 1800 dpi.",
  },
  {
  title: "Velocidad configurable",
  text: "Alcanza 3,5 m²/h en 8 pasadas y 2,5 m²/h en 12 pasadas.",
  },
  {
  title: "Gestión automática de tinta blanca",
  text: "Cuenta con circulación, agitación y humectación automática para mejorar la estabilidad del cabezal blanco.",
  },
  {
  title: "Control del material",
  text: "Integra mesa de vacío automática, placa de precalentamiento frontal y sensores de alimentación y falta de material.",
  },
  {
  title: "Control y mantenimiento",
  text: "Incorpora panel táctil LCD, limpieza automática de cabezales y protección por apertura de tapa.",
  },
  ],
  consultationNotes: [
  "Volumen diario o mensual estimado de producción DTF.",
  "Ancho máximo requerido para los diseños.",
  "Resolución y cantidad de pasadas necesarias.",
  "Software RIP y sistema operativo disponibles.",
  "Disponibilidad eléctrica de 220 V o 380 V.",
  "Espacio de instalación para un equipo de 90 × 99 × 115 cm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 1,
  },
  {
  id: "hd-digital-yt602",
  name: "HD Digital YT602",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "dtf-integrado",
  shortDescription: "Sistema DTF all in one de 62 cm con 2 cabezales EPSON i3200-A1, impresión CMYK + blanco y purificador incorporado.",
  longDescription: "La HD Digital YT602 es una solución DTF all in one de 62 cm pensada para producciones que requieren mayor ancho de trabajo y un flujo integrado. Equipada con dos cabezales EPSON i3200-A1, imprime en CMYK + blanco sobre film DTF con resoluciones de hasta 720 × 2400 dpi y velocidades de 9,5 m²/h en 6 pasadas y 7,5 m²/h en 8 pasadas. Incorpora circulación y agitación de tinta blanca, humectación automática del cabezal blanco, limpieza automática, mesa de vacío, placa de precalentamiento frontal, sensores de alimentación y falta de material, y purificador integrado. Puede evaluarse para talleres textiles, centros de personalización y productores de transfers que buscan concentrar la impresión y el procesamiento DTF en un equipo de 62 cm.",
  metaDescription: "Sistema DTF all in one de 62 cm con 2 cabezales EPSON i3200-A1, hasta 9,5 m²/h y purificador incorporado.",
  image: `${imageBase}/hd-digital-dtf-yt602.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-YT602.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Indumentaria personalizada",
  text: "Permite producir transfers DTF para remeras, buzos, camperas y otras prendas textiles.",
  },
  {
  title: "Accesorios y productos textiles",
  text: "Puede utilizarse para preparar gráficos destinados a bolsos, guantes, almohadones y artículos promocionales de tela.",
  },
  {
  title: "Producción integrada de 62 cm",
  text: "Su formato all in one resulta útil para centralizar el flujo DTF en trabajos de hasta 62 cm de ancho.",
  },
  {
  title: "Prendas claras y oscuras",
  text: "La configuración CMYK + blanco permite preparar transfers para textiles de diferentes colores.",
  },
  {
  title: "Series comerciales",
  text: "Puede evaluarse para producciones de volumen medio que necesitan continuidad y menor intervención manual.",
  },
  {
  title: "Producción sobre film DTF",
  text: "Trabaja con film DTF para generar transfers destinados a aplicación térmica sobre productos compatibles.",
  },
  ],
  features: [
  {
  title: "Dos cabezales EPSON i3200-A1",
  text: "Incorpora dos cabezales EPSON i3200-A1 para imprimir en CMYK + blanco.",
  },
  {
  title: "Ancho de impresión de hasta 62 cm",
  text: "Admite film DTF con un ancho máximo de impresión de 62 cm.",
  },
  {
  title: "Resolución de hasta 720 × 2400 dpi",
  text: "Ofrece modos de impresión de 720 × 1200, 720 × 1800 y 720 × 2400 dpi.",
  },
  {
  title: "Velocidad configurable",
  text: "Alcanza 9,5 m²/h en 6 pasadas y 7,5 m²/h en 8 pasadas.",
  },
  {
  title: "Gestión automática de tinta blanca",
  text: "Cuenta con circulación, agitación y humectación automática para mejorar la estabilidad del cabezal blanco.",
  },
  {
  title: "Control del material y precalentamiento",
  text: "Integra mesa de vacío automática, placa frontal de precalentamiento y sensores de alimentación y falta de material.",
  },
  {
  title: "Operación integrada",
  text: "Incluye panel táctil LCD, limpieza automática de cabezales, protección por apertura de tapa y purificador incorporado.",
  },
  ],
  consultationNotes: [
  "Volumen diario o mensual estimado de producción DTF.",
  "Ancho máximo requerido para los diseños.",
  "Resolución y cantidad de pasadas necesarias.",
  "Software RIP y sistema operativo disponibles.",
  "Disponibilidad eléctrica de 220 V o 380 V.",
  "Espacio de instalación para un equipo de 133 × 105 × 154 cm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 2,
  },
  {
  id: "hd-digital-yt600",
  name: "HD Digital YT600",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "dtf-integrado",
  shortDescription: "Sistema DTF all in one de 60 cm con 2 cabezales EPSON i3200-A1, aplicación de polvo y secado integrados.",
  longDescription: "La HD Digital YT600 es una solución DTF all in one de 60 cm que integra impresión, aplicación de polvo y secado en un único equipo de formato compacto dentro de su categoría. Incorpora dos cabezales EPSON i3200-A1 para imprimir en CMYK + blanco sobre film PET, con resoluciones de hasta 720 × 2400 dpi y una velocidad declarada de 7,5 m²/h en 8 pasadas. Cuenta con circulación de tinta blanca, humectación automática del cabezal blanco, calentamiento frontal de placa curva, doble succión para sujetar el film y transmisión mediante cinta transportadora. Puede evaluarse para talleres textiles y productores de transfers que buscan centralizar el proceso DTF y reducir la manipulación entre etapas.",
  metaDescription: "Sistema DTF all in one de 60 cm con 2 cabezales EPSON i3200-A1, impresión, aplicación de polvo y secado integrados.",
  image: `${imageBase}/hd-digital-yt600.webp`,
  video: "https://www.youtube.com/embed/NWrPI3mAEns",
  pdf: `${pdfBase}/HD-Digital-YT600.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Producción integrada de transfers DTF",
  text: "Permite concentrar la impresión, la aplicación de polvo y el secado dentro de un mismo sistema.",
  },
  {
  title: "Indumentaria personalizada",
  text: "Puede utilizarse para producir transfers destinados a remeras, buzos, camperas y otras prendas textiles.",
  },
  {
  title: "Prendas claras y oscuras",
  text: "La configuración CMYK + blanco permite preparar diseños para textiles de diferentes colores.",
  },
  {
  title: "Producción sobre film PET",
  text: "Trabaja con film PET de hasta 60 cm de ancho para generar transfers destinados a aplicación térmica.",
  },
  {
  title: "Series comerciales",
  text: "Resulta útil para talleres que necesitan sostener producciones de volumen medio con menor intervención entre etapas.",
  },
  {
  title: "Productos textiles personalizados",
  text: "Puede evaluarse para desarrollar gráficos destinados a accesorios y artículos textiles compatibles con transferencia DTF.",
  },
  ],
  features: [
  {
  title: "Dos cabezales EPSON i3200-A1",
  text: "Incorpora dos cabezales EPSON i3200-A1 para imprimir en CMYK + blanco.",
  },
  {
  title: "Proceso all in one",
  text: "Integra impresión, aplicación de polvo y secado dentro de un solo equipo.",
  },
  {
  title: "Resolución de hasta 720 × 2400 dpi",
  text: "Ofrece modos de impresión de 720 × 1200, 720 × 1800 y 720 × 2400 dpi.",
  },
  {
  title: "Velocidad de 7,5 m²/h",
  text: "Alcanza una velocidad declarada de 7,5 m²/h en configuración de 8 pasadas.",
  },
  {
  title: "Control y transporte del film",
  text: "Cuenta con doble succión, sensor de revisión de film con doble lente y transmisión por cinta transportadora.",
  },
  {
  title: "Gestión de tinta blanca",
  text: "Integra circulación de tinta blanca y humectación automática para el cabezal blanco.",
  },
  {
  title: "Control de operación",
  text: "Incorpora panel táctil, monitor a color para la aplicadora de polvo y sensor de protección por apertura de tapa.",
  },
  ],
  consultationNotes: [
  "Volumen diario o mensual estimado de producción DTF.",
  "Ancho máximo requerido para los diseños.",
  "Resolución y cantidad de pasadas necesarias.",
  "Software RIP y sistema operativo disponibles.",
  "Disponibilidad eléctrica de 220 V o 380 V.",
  "Espacio de instalación para un equipo de 2150 × 1400 × 1400 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 3,
  },
  {
  id: "hd-digital-yt370c",
  name: "HD Digital YT370C",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "dtf-integrado",
  shortDescription: "Sistema DTF all in one de 37 cm con 2 cabezales EPSON i1600, impresión, aplicación de polvo y secado integrados.",
  longDescription: "La HD Digital YT370C es una solución DTF all in one de 37 cm que integra impresión, aplicación de polvo y secado dentro de un mismo equipo. Incorpora dos cabezales EPSON i1600 para trabajar en CMYK + blanco sobre film PET, con resoluciones de hasta 720 × 1800 dpi y una velocidad recomendada de 3,5 m²/h en 8 pasadas. Cuenta con circulación automática de tinta blanca, sistema automático de vacío, calentamiento frontal, pantalla táctil para la aplicación de polvo y recolección y descarga automáticas. Puede evaluarse para talleres textiles y emprendimientos de personalización que necesitan una solución compacta para centralizar el flujo DTF y reducir la manipulación entre etapas.",
  metaDescription: "Sistema DTF all in one de 37 cm con 2 cabezales EPSON i1600, impresión, aplicación de polvo y secado integrados.",
  image: `${imageBase}/hd-digital-yt370c-dtf.webp`,
  video: "https://www.youtube.com/embed/bIz5j7T4O08",
  pdf: `${pdfBase}/HD-Digital-YT370C.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Producción integrada de transfers DTF",
  text: "Permite realizar impresión, aplicación de polvo y secado dentro de un único sistema.",
  },
  {
  title: "Indumentaria personalizada",
  text: "Puede utilizarse para producir transfers destinados a remeras, buzos, camperas y otras prendas textiles.",
  },
  {
  title: "Prendas claras y oscuras",
  text: "La configuración CMYK + blanco permite preparar diseños para textiles de diferentes colores.",
  },
  {
  title: "Producción sobre film PET",
  text: "Trabaja con film PET de hasta 37 cm de ancho para generar transfers destinados a aplicación térmica.",
  },
  {
  title: "Series cortas y personalizadas",
  text: "Resulta útil para pedidos variables, trabajos unitarios y producciones de bajo o mediano volumen.",
  },
  {
  title: "Talleres con espacio limitado",
  text: "Su integración multifunción puede aportar valor en entornos que necesitan concentrar varias etapas del proceso DTF.",
  },
  ],
  features: [
  {
  title: "Dos cabezales EPSON i1600",
  text: "Incorpora dos cabezales EPSON i1600 para imprimir en CMYK + blanco.",
  },
  {
  title: "Proceso all in one",
  text: "Integra impresión, aplicación de polvo, secado, recolección y descarga automática.",
  },
  {
  title: "Resolución de hasta 720 × 1800 dpi",
  text: "Ofrece modos de impresión de 720 × 900, 720 × 1200 y 720 × 1800 dpi.",
  },
  {
  title: "Velocidad de 3,5 m²/h",
  text: "Alcanza una velocidad recomendada de 3,5 m²/h en configuración de 8 pasadas.",
  },
  {
  title: "Gestión de tinta blanca",
  text: "Cuenta con un sistema automático de circulación de tinta blanca para mejorar la estabilidad operativa.",
  },
  {
  title: "Control del film",
  text: "Integra sistema automático de vacío, riel guía silencioso y sensor anticolisión.",
  },
  {
  title: "Control de aplicación de polvo",
  text: "Incorpora una pantalla táctil inteligente para supervisar la etapa de aplicación de polvo.",
  },
  ],
  consultationNotes: [
  "Volumen diario o mensual estimado de producción DTF.",
  "Ancho máximo requerido para los diseños.",
  "Resolución y cantidad de pasadas necesarias.",
  "Software RIP y sistema operativo disponibles.",
  "Disponibilidad eléctrica de 220 V o 380 V, 50-60 Hz y 20 A.",
  "Espacio de instalación para un equipo de 2100 × 1112 × 1209 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 4,
  },

  /* =======================================================
     HD DIGITAL — APLICACIÓN DE POLVO Y CURADO
     ======================================================= */

  {
  id: "hd-digital-sh606",
  name: "HD Digital SH606",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "curado-dtf",
  shortDescription: "Aplicadora de polvo y horno DTF de 60 cm para impresoras de 6 cabezales, con velocidad de trabajo de hasta 30 m²/h.",
  longDescription: "La HD Digital SH606 es una aplicadora de polvo con horno DTF de 60 cm, diseñada para acompañar impresoras de 6 cabezales en entornos de producción continua. Ajusta automáticamente su funcionamiento a la velocidad de impresión y puede trabajar hasta 30 m²/h. Incorpora control de peso del polvo por gravedad, alarma por falta de polvo, placa metálica inferior de calentamiento y nueve tubos de lámpara de 750 W. También integra funciones de seguridad como sistema antiincendio y pausa automática al abrir la tapa. Puede evaluarse para talleres textiles y centros de producción DTF que necesitan automatizar la aplicación de adhesivo y el curado del film con mayor control del proceso.",
  metaDescription: "Aplicadora de polvo y horno DTF de 60 cm para impresoras de 6 cabezales, con velocidad de hasta 30 m²/h.",
  image: `${imageBase}/hd-digital-dtf-sh606.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-SH606.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Aplicación automática de polvo DTF",
  text: "Permite distribuir el polvo adhesivo sobre el film recién impreso dentro de una línea DTF de 60 cm.",
  },
  {
  title: "Curado de transfers DTF",
  text: "Integra calentamiento para acompañar la fijación del polvo y preparar el film para la transferencia térmica.",
  },
  {
  title: "Líneas DTF de 6 cabezales",
  text: "Está diseñada para trabajar junto con impresoras DTF de 60 cm configuradas con seis cabezales.",
  },
  {
  title: "Producción continua",
  text: "Ajusta automáticamente su funcionamiento a la velocidad de impresión para sostener un flujo estable.",
  },
  {
  title: "Producción de hasta 30 m²/h",
  text: "Puede acompañar velocidades de trabajo de hasta 30 m²/h, según la configuración de la línea.",
  },
  {
  title: "Reducción de tareas manuales",
  text: "Automatiza etapas posteriores a la impresión y ayuda a disminuir la manipulación del film y del polvo.",
  },
  ],
  features: [
  {
  title: "Ancho de film de hasta 62 cm",
  text: "Admite film con un ancho máximo de 62 cm para integrarse con líneas DTF de formato de 60 cm.",
  },
  {
  title: "Control de polvo por gravedad",
  text: "Incorpora un sensor de peso para controlar el suministro y la disponibilidad de polvo.",
  },
  {
  title: "Alarma por falta de polvo",
  text: "Emite una alerta cuando el nivel de polvo requiere reposición.",
  },
  {
  title: "Sistema de calentamiento",
  text: "Cuenta con placa metálica inferior y nueve tubos de lámpara de 750 W.",
  },
  {
  title: "Funciones de seguridad",
  text: "Incluye sistema antiincendio y pausa automática al abrir la tapa.",
  },
  {
  title: "Control táctil e indicador visual",
  text: "Integra una pantalla táctil inteligente a color y un indicador luminoso de tres colores.",
  },
  {
  title: "Potencia y alimentación",
  text: "Opera con 220 V o 380 V y tiene una potencia declarada de 9000 W.",
  },
  ],
  consultationNotes: [
  "Modelo, ancho y cantidad de cabezales de la impresora DTF a integrar.",
  "Velocidad máxima de producción requerida.",
  "Ancho habitual del film utilizado.",
  "Disponibilidad eléctrica de 220 V o 380 V.",
  "Condiciones ambientales y sistema de extracción disponibles.",
  "Espacio de instalación para un equipo de 350 × 97 × 117 cm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 1,
  },
  {
  id: "hd-digital-sh600lr",
  name: "HD Digital SH600LR",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "curado-dtf",
  shortDescription: "Aplicadora de polvo y horno DTF de 60 cm con retorno de polvo por vacío, para líneas de 3 a 5 cabezales.",
  longDescription: "La HD Digital SH600LR es una aplicadora de polvo con horno DTF de 60 cm, diseñada para trabajar junto con impresoras de 3 a 5 cabezales. Está preparada para acompañar velocidades de producción de entre 6 y 20 m²/h e incorpora un sistema de retorno de polvo por vacío que permite recuperar y recircular el adhesivo dentro del proceso. Cuenta con curado y secado superior, panel táctil inteligente, protección por apertura de tapa, función antiincendio e indicador luminoso de tres colores. Puede evaluarse para talleres textiles y centros de producción DTF que buscan automatizar el espolvoreado y curado, reducir el desperdicio de polvo y mantener un flujo de trabajo estable.",
  metaDescription: "Aplicadora de polvo y horno DTF de 60 cm con retorno por vacío, para impresoras de 3 a 5 cabezales y hasta 20 m²/h.",
  image: `${imageBase}/hd-digital-dtf-sh600lr.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-SH600LR.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Aplicación automática de polvo DTF",
  text: "Permite distribuir el polvo adhesivo sobre film impreso dentro de líneas DTF de hasta 60 cm.",
  },
  {
  title: "Recuperación y recirculación de polvo",
  text: "El sistema de retorno por vacío ayuda a recuperar el polvo excedente y reincorporarlo al proceso.",
  },
  {
  title: "Curado y secado de transfers",
  text: "Integra calentamiento superior para acompañar la fijación del adhesivo sobre el film.",
  },
  {
  title: "Líneas DTF de 3 a 5 cabezales",
  text: "Está orientada a trabajar con impresoras DTF de 60 cm configuradas con entre tres y cinco cabezales.",
  },
  {
  title: "Producción de ritmo medio a alto",
  text: "Puede acompañar velocidades de impresión de entre 6 y 20 m²/h, según la configuración de la línea.",
  },
  {
  title: "Reducción de tareas manuales",
  text: "Automatiza etapas posteriores a la impresión y ayuda a disminuir la manipulación del film y del polvo.",
  },
  ],
  features: [
  {
  title: "Retorno de polvo por vacío",
  text: "Incorpora un sistema para recuperar y recircular el polvo DTF durante la producción.",
  },
  {
  title: "Ancho de film de hasta 60 cm",
  text: "Admite film con un ancho máximo de 60 cm para integrarse con líneas DTF de formato medio.",
  },
  {
  title: "Velocidad de 6 a 20 m²/h",
  text: "Está diseñada para acompañar producciones de ritmo medio a alto dentro de ese rango de trabajo.",
  },
  {
  title: "Curado y secado superior",
  text: "Utiliza siete tubos de lámpara de 750 W para realizar el calentamiento del material.",
  },
  {
  title: "Funciones de seguridad",
  text: "Incluye protección por apertura de tapa y una función antiincendio integrada.",
  },
  {
  title: "Control táctil e indicador visual",
  text: "Cuenta con pantalla táctil mejorada e indicador luminoso de tres colores para supervisar el proceso.",
  },
  {
  title: "Potencia y alimentación",
  text: "Opera con 220 V o 380 V y tiene una potencia declarada de 6700 W.",
  },
  ],
  consultationNotes: [
  "Modelo, ancho y cantidad de cabezales de la impresora DTF a integrar.",
  "Velocidad habitual de producción requerida.",
  "Ancho del film utilizado en la línea.",
  "Necesidad de recuperación y recirculación de polvo.",
  "Disponibilidad eléctrica de 220 V o 380 V.",
  "Espacio de instalación para un equipo de 274 × 97 × 117 cm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 2,
  },
  {
  id: "hd-digital-sh600l",
  name: "HD Digital SH600L",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "curado-dtf",
  shortDescription: "Aplicadora de polvo y horno DTF de 60 cm para impresoras de 3 a 5 cabezales, con velocidad de trabajo de hasta 20 m²/h.",
  longDescription: "La HD Digital SH600L es una aplicadora de polvo con horno DTF de 60 cm, diseñada para trabajar junto con impresoras de 3 a 5 cabezales. Está orientada a producciones de ritmo medio y alto, con capacidad para acompañar velocidades de impresión de hasta 20 m²/h. Integra calentamiento con lámparas mejorado, alarma por falta de polvo, sistema de filtrado de humo, pantalla táctil inteligente y protección por apertura de tapa. Puede evaluarse para talleres textiles y centros de producción DTF que buscan automatizar la aplicación de adhesivo y el curado del film, mejorar el control operativo y reducir la intervención manual entre etapas.",
  metaDescription: "Aplicadora de polvo y horno DTF de 60 cm para impresoras de 3 a 5 cabezales, con filtrado de humo y hasta 20 m²/h.",
  image: `${imageBase}/hd-digital-dtf-sh600l.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-SH600L.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Aplicación automática de polvo DTF",
  text: "Permite distribuir polvo adhesivo sobre film recién impreso dentro de líneas DTF de hasta 60 cm.",
  },
  {
  title: "Curado y secado de transfers",
  text: "Integra calentamiento con lámparas para acompañar la fijación del polvo sobre el film.",
  },
  {
  title: "Líneas DTF de 3 a 5 cabezales",
  text: "Está diseñada para trabajar con impresoras DTF de 60 cm configuradas con entre tres y cinco cabezales.",
  },
  {
  title: "Producción de hasta 20 m²/h",
  text: "Puede acompañar velocidades de impresión de hasta 20 m²/h, según la configuración de la línea.",
  },
  {
  title: "Producción continua",
  text: "Resulta útil para talleres que necesitan sostener un flujo estable entre impresión, aplicación de polvo y curado.",
  },
  {
  title: "Reducción de tareas manuales",
  text: "Automatiza etapas posteriores a la impresión y ayuda a disminuir la manipulación del film y del adhesivo.",
  },
  ],
  features: [
  {
  title: "Ancho de film de hasta 60 cm",
  text: "Admite film con un ancho máximo de 60 cm para integrarse con líneas DTF de formato medio.",
  },
  {
  title: "Velocidad de hasta 20 m²/h",
  text: "Está preparada para acompañar producciones de mayor ritmo dentro de ese rango de trabajo.",
  },
  {
  title: "Calentamiento con lámparas",
  text: "Incorpora siete tubos de lámpara de 750 W para lograr un calentamiento más uniforme.",
  },
  {
  title: "Filtrado de humo incorporado",
  text: "Cuenta con un sistema integrado para filtrar el humo generado durante el proceso de curado.",
  },
  {
  title: "Alarma por falta de polvo",
  text: "Emite una alerta cuando el nivel de polvo requiere reposición.",
  },
  {
  title: "Control y seguridad",
  text: "Integra pantalla táctil inteligente, protección por apertura de tapa e indicador luminoso de tres colores.",
  },
  {
  title: "Potencia y alimentación",
  text: "Opera con 220 V o 380 V y tiene una potencia declarada de 6100 W.",
  },
  ],
  consultationNotes: [
  "Modelo, ancho y cantidad de cabezales de la impresora DTF a integrar.",
  "Velocidad máxima de producción requerida.",
  "Ancho habitual del film utilizado.",
  "Necesidad de filtrado de humo en el área de trabajo.",
  "Disponibilidad eléctrica de 220 V o 380 V.",
  "Espacio de instalación para un equipo de 251 × 97 × 117 cm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 3,
  },
  {
  id: "hd-digital-sh600",
  name: "HD Digital SH600",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "curado-dtf",
  shortDescription: "Aplicador de polvo y horno DTF de 62 cm con purificador de humo integrado, doble calentamiento y capacidad de hasta 10 m²/h.",
  longDescription: "La HD Digital SH600 es una unidad para procesos DTF que integra aplicación de polvo, secado y purificación de humo en un solo equipo. Está diseñada para acompañar impresoras con film de hasta 62 cm de ancho y velocidades de producción de hasta 10 m²/h. Incorpora doble sistema de calentamiento, enfriamiento por aire, filtrado de humo, control de gravedad, doble succión para sujetar el film y un sistema de recolección con doble motor. También incluye funciones de seguridad y control como protección por apertura de tapa, función antiincendio, alarma por falta de polvo y panel táctil a color. Puede evaluarse para talleres textiles y centros de producción que buscan automatizar las etapas posteriores a la impresión y mejorar el control ambiental del proceso.",
  metaDescription: "Aplicador de polvo y horno DTF de 62 cm con purificador, doble calentamiento y velocidad de hasta 10 m²/h.",
  image: `${imageBase}/hd-digital-dtf-sh600.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-SH600.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Aplicación automática de polvo DTF",
  text: "Permite distribuir el polvo adhesivo sobre films impresos de hasta 62 cm de ancho.",
  },
  {
  title: "Secado y curado de transfers",
  text: "Integra doble calentamiento para acompañar la fijación del polvo sobre la tinta.",
  },
  {
  title: "Purificación de humo",
  text: "Filtra el humo generado durante el proceso de secado y curado dentro de la misma unidad.",
  },
  {
  title: "Producción de hasta 10 m²/h",
  text: "Está preparada para acompañar líneas de impresión DTF con velocidades de hasta 10 m²/h.",
  },
  {
  title: "Procesamiento de múltiples materiales",
  text: "Puede integrarse en flujos destinados a nylon, algodón, cuero, neoprene, PVC, EVA y otros materiales indicados en la ficha.",
  },
  {
  title: "Producción continua",
  text: "Automatiza etapas posteriores a la impresión y ayuda a reducir la manipulación manual del film y del polvo.",
  },
  ],
  features: [
  {
  title: "Ancho de film de hasta 62 cm",
  text: "Admite films con un ancho máximo de 62 cm para integrarse con impresoras DTF de formato medio.",
  },
  {
  title: "Doble sistema de calentamiento",
  text: "Incorpora cinco tubos de 750 W y dos tubos de 400 W para el proceso térmico.",
  },
  {
  title: "Filtrado y enfriamiento",
  text: "Cuenta con purificador de humo integrado y sistema de enfriamiento por aire.",
  },
  {
  title: "Control del polvo",
  text: "Integra bandeja de polvo, dos bandejas receptoras, control de gravedad y alarma por falta de material.",
  },
  {
  title: "Control y transporte del film",
  text: "Incluye doble succión, sensor de revisión con doble lente y sistema de recolección con doble motor.",
  },
  {
  title: "Funciones de seguridad",
  text: "Cuenta con función antiincendio, pausa automática y protección por apertura de tapa.",
  },
  {
  title: "Potencia y alimentación",
  text: "Opera con 220 V o 380 V y tiene una potencia declarada de 5500 W.",
  },
  ],
  consultationNotes: [
  "Modelo y ancho de la impresora DTF a integrar.",
  "Velocidad máxima de producción requerida.",
  "Tipos de materiales o aplicaciones a procesar.",
  "Necesidad de filtrado de humo en el área de trabajo.",
  "Disponibilidad eléctrica de 220 V o 380 V.",
  "Espacio de instalación para un equipo de 1971 × 976 × 1176 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 4,
  },
  {
  id: "hd-digital-sh600r",
  name: "HD Digital SH600R",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "curado-dtf",
  shortDescription: "Aplicadora de polvo y horno DTF de 60 cm con retorno de polvo por vacío, doble calentamiento y velocidad de 6 a 10 m²/h.",
  longDescription: "La HD Digital SH600R es una aplicadora de polvo con horno DTF de 60 cm, desarrollada para completar las etapas posteriores a la impresión mediante aplicación de polvo, secado, curado y avance automático del film. Está orientada a producciones de entre 6 y 10 m²/h e incorpora un sistema de retorno de polvo por vacío que permite recuperar material dentro del proceso. También cuenta con transmisión por cinta transportadora, doble succión para sujetar el film, enfriamiento por aire y sistema de recolección con doble motor. Puede evaluarse para talleres textiles y centros de producción DTF que buscan automatizar el proceso, reducir la manipulación manual y mantener un flujo estable de trabajo.",
  metaDescription: "Aplicadora de polvo y horno DTF de 60 cm con retorno por vacío, doble calentamiento y velocidad de 6 a 10 m²/h.",
  image: `${imageBase}/hd-digital-horno-dtf-sh600r.webp`,
  video: "https://www.youtube.com/embed/L6ufeeBDW9g",
  pdf: `${pdfBase}/HD-Digital-SH600R.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Aplicación automática de polvo DTF",
  text: "Permite distribuir polvo adhesivo sobre film recién impreso dentro de líneas DTF de hasta 60 cm.",
  },
  {
  title: "Recuperación de polvo",
  text: "El sistema de retorno por vacío ayuda a recuperar y reincorporar el polvo excedente al proceso.",
  },
  {
  title: "Secado y curado de transfers",
  text: "Integra calentamiento superior para acompañar la fijación del adhesivo sobre el film.",
  },
  {
  title: "Producción de 6 a 10 m²/h",
  text: "Está diseñada para acompañar líneas DTF de ritmo medio dentro de ese rango de velocidad.",
  },
  {
  title: "Procesamiento de diversos materiales",
  text: "Puede integrarse en flujos destinados a nylon, algodón, cuero, neoprene, PVC, EVA y otros materiales indicados en la ficha.",
  },
  {
  title: "Producción continua",
  text: "La cinta transportadora y el sistema de recolección ayudan a mantener el avance automático del film.",
  },
  ],
  features: [
  {
  title: "Retorno de polvo por vacío",
  text: "Incorpora un sistema para recuperar el polvo excedente durante la producción.",
  },
  {
  title: "Ancho de film de hasta 60 cm",
  text: "Admite film con un ancho máximo de 60 cm para integrarse con impresoras DTF de formato medio.",
  },
  {
  title: "Doble calentamiento",
  text: "Cuenta con cinco tubos de lámpara de 750 W y dos tubos de 400 W para el proceso térmico.",
  },
  {
  title: "Transporte y sujeción del film",
  text: "Integra cinta transportadora, doble succión y sensor de revisión de film con doble lente.",
  },
  {
  title: "Enfriamiento y recolección",
  text: "Incluye ventiladores de enfriamiento por aire y un sistema de recolección con doble motor.",
  },
  {
  title: "Control y seguridad",
  text: "Cuenta con panel a color, protección por apertura de tapa y posibilidad de actualizar nuevas funciones.",
  },
  {
  title: "Potencia y alimentación",
  text: "Opera con 220 V o 380 V y tiene una potencia declarada de 6200 W.",
  },
  ],
  consultationNotes: [
  "Modelo y ancho de la impresora DTF a integrar.",
  "Velocidad habitual de producción requerida.",
  "Ancho del film utilizado en la línea.",
  "Necesidad de recuperación y recirculación de polvo.",
  "Disponibilidad eléctrica de 220 V o 380 V.",
  "Espacio de instalación para un equipo de 1922 × 912 × 994 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 5,
  },

  /* =======================================================
     HD DIGITAL — PURIFICADORES
     ======================================================= */

  {
  id: "hd-digital-c200",
  name: "HD Digital C200",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "auxiliares-dtf",
  shortDescription: "Purificador de humo para procesos DTF con filtrado multinivel, separación de vapores de aceite y flujo de aire de 240 m³/h.",
  longDescription: "El HD Digital C200 es un purificador de humo desarrollado para mejorar el ambiente de trabajo en procesos de impresión DTF de 30 y 60 cm con equipos de dos cabezales. Integra un sistema de extracción con filtrado de múltiples niveles y separación de vapores de aceite, orientado a capturar el humo generado durante el curado. Su diseño compacto incorpora control del flujo de aire, operación de bajo ruido y ruedas universales para facilitar el desplazamiento dentro del área de producción. Puede evaluarse para talleres textiles y centros de impresión que necesitan complementar su línea DTF con una solución móvil de filtrado y extracción.",
  metaDescription: "Purificador de humo DTF con filtrado multinivel, separación de vapores de aceite y flujo de aire de 240 m³/h.",
  image: `${imageBase}/hd-digital-purificador-dtf-c200.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-C200.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Extracción de humo en procesos DTF",
  text: "Permite capturar el humo generado durante las etapas de calentamiento y curado.",
  },
  {
  title: "Separación de vapores de aceite",
  text: "Incorpora un sistema orientado a separar vapores de aceite presentes en el aire extraído.",
  },
  {
  title: "Líneas DTF de 30 y 60 cm",
  text: "Está diseñado para complementar impresoras DTF de 30 o 60 cm configuradas con dos cabezales.",
  },
  {
  title: "Talleres textiles",
  text: "Puede evaluarse para espacios de producción que necesitan mejorar la extracción localizada junto a equipos DTF.",
  },
  {
  title: "Producción en espacios reducidos",
  text: "Su formato compacto ayuda a incorporar filtrado sin ocupar una superficie excesiva.",
  },
  {
  title: "Uso móvil dentro del taller",
  text: "Las ruedas universales facilitan su traslado y reposicionamiento según la configuración de la línea.",
  },
  ],
  features: [
  {
  title: "Flujo de aire de 240 m³/h",
  text: "Ofrece una capacidad declarada de extracción de 240 m³/h.",
  },
  {
  title: "Filtrado multinivel",
  text: "Integra distintas etapas de filtrado para capturar humo y residuos generados durante el proceso.",
  },
  {
  title: "Separación de vapores de aceite",
  text: "Combina la extracción de humo con un sistema específico para separar vapores de aceite.",
  },
  {
  title: "Control del flujo de aire",
  text: "Cuenta con un interruptor que permite controlar la operación del sistema de extracción.",
  },
  {
  title: "Operación móvil y sencilla",
  text: "Su estructura con ruedas universales facilita el montaje, uso y desplazamiento dentro del taller.",
  },
  {
  title: "Bajo consumo",
  text: "Tiene un consumo declarado de 0,13 kW y alimentación eléctrica de 220 V.",
  },
  {
  title: "Formato compacto",
  text: "El equipo mide 500 × 596 × 953 mm y tiene un peso aproximado de 72 kg.",
  },
  ],
  consultationNotes: [
  "Modelo y ancho de la impresora DTF a complementar.",
  "Cantidad de equipos que requieren extracción.",
  "Volumen diario de producción y tiempo de curado.",
  "Ubicación prevista respecto del horno o aplicador de polvo.",
  "Disponibilidad eléctrica de 220 V.",
  "Espacio disponible para un equipo de 500 × 596 × 953 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 1,
  },
  {
  id: "hd-digital-c300",
  name: "HD Digital C300",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "auxiliares-dtf",
  shortDescription: "Purificador de humo DTF compacto para impresoras de 3 a 4 cabezales con horno independiente y caudal de aire ajustable.",
  longDescription: "El HD Digital C300 es un purificador de humo diseñado para complementar líneas DTF de 3 a 4 cabezales que trabajan con horno independiente. Su formato compacto facilita la instalación en espacios reducidos y su ventilador ajustable permite adaptar el caudal de extracción según las necesidades del proceso. Ofrece una salida de aire regulable de 43 a 202 m³/h, con un consumo eléctrico declarado de 176 W. Puede evaluarse para talleres textiles y centros de impresión que necesitan mejorar la extracción de humo en el área de curado sin incorporar un equipo de gran tamaño.",
  metaDescription: "Purificador de humo DTF compacto para equipos de 3 a 4 cabezales, con caudal ajustable de 43 a 202 m³/h.",
  image: `${imageBase}/hd-digital-purificador-dtf-c300.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-C300.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Extracción de humo en líneas DTF",
  text: "Permite complementar el proceso de curado mediante extracción localizada del humo generado por el horno.",
  },
  {
  title: "Equipos DTF de 3 a 4 cabezales",
  text: "Está orientado a impresoras DTF configuradas con tres o cuatro cabezales y horno independiente.",
  },
  {
  title: "Talleres con espacio reducido",
  text: "Su diseño compacto facilita la incorporación del sistema en áreas de producción con disponibilidad limitada.",
  },
  {
  title: "Caudal adaptable",
  text: "La velocidad del ventilador puede ajustarse para adecuar el flujo de aire a diferentes condiciones de trabajo.",
  },
  {
  title: "Producción textil continua",
  text: "Puede evaluarse para talleres que necesitan mantener una extracción estable durante jornadas de producción DTF.",
  },
  ],
  features: [
  {
  title: "Caudal de aire ajustable",
  text: "Permite regular la salida de aire entre 43 y 202 m³/h.",
  },
  {
  title: "Compatibilidad con hornos independientes",
  text: "Está diseñado para trabajar junto con líneas DTF de 3 a 4 cabezales que utilizan horno separado.",
  },
  {
  title: "Formato compacto",
  text: "Sus dimensiones de 451 × 490 × 1056 mm facilitan la instalación en espacios reducidos.",
  },
  {
  title: "Bajo consumo eléctrico",
  text: "Tiene una potencia declarada de 176 W.",
  },
  {
  title: "Alimentación de 220 V",
  text: "Opera con suministro eléctrico de 220 V.",
  },
  {
  title: "Estructura móvil",
  text: "El equipo incorpora ruedas para facilitar su desplazamiento dentro del área de producción.",
  },
  ],
  consultationNotes: [
  "Cantidad de cabezales de la impresora DTF.",
  "Modelo y capacidad del horno independiente.",
  "Volumen diario de producción y tiempo de curado.",
  "Caudal de extracción requerido.",
  "Disponibilidad eléctrica de 220 V.",
  "Espacio disponible para un equipo de 451 × 490 × 1056 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 2,
  },
  {
  id: "hd-digital-c400",
  name: "HD Digital C400",
  brand: "HD Digital",
  family: "dtf",
  subgroup: "auxiliares-dtf",
  shortDescription: "Purificador de humo DTF de gran capacidad para líneas de 4 cabezales, con filtrado de humos aceitosos y carbón activado.",
  longDescription: "El HD Digital C400 es un purificador de humo de gran capacidad, diseñado para trabajar junto con aplicadoras de polvo en líneas DTF de 4 cabezales. Su sistema ayuda a filtrar humo y residuos de aceite generados durante el proceso de curado, aportando un entorno de trabajo más limpio y controlado. Incorpora cartucho profesional de filtrado, turbina de aire, caja independiente para recolección y drenaje de aceite residual, bolsa de carbón activado para reducir olores y esponja acústica de cobertura completa. Puede evaluarse para centros de producción textil que requieren una solución dedicada de extracción y filtrado para líneas DTF de mayor exigencia.",
  metaDescription: "Purificador de humo DTF de gran capacidad para líneas de 4 cabezales, con filtrado de aceite, carbón activado y 173 m³/h.",
  image: `${imageBase}/hd-digital-purificador-dtf-c400.webp`,
  video: null,
  pdf: `${pdfBase}/HD-Digital-C400.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Extracción de humo en líneas DTF",
  text: "Permite capturar el humo generado durante las etapas de aplicación de polvo y curado.",
  },
  {
  title: "Filtrado de residuos de aceite",
  text: "Está orientado a separar y recolectar residuos aceitosos presentes en el flujo de extracción.",
  },
  {
  title: "Equipos DTF de 4 cabezales",
  text: "Fue diseñado para acompañar impresoras y aplicadoras de polvo utilizadas en líneas DTF de cuatro cabezales.",
  },
  {
  title: "Reducción de olores",
  text: "La bolsa de carbón activado ayuda a disminuir los olores generados durante el proceso.",
  },
  {
  title: "Producción textil continua",
  text: "Puede evaluarse para talleres y centros de impresión que trabajan con jornadas prolongadas de curado DTF.",
  },
  {
  title: "Instalación móvil",
  text: "Las ruedas universales facilitan su ubicación y traslado dentro del área productiva.",
  },
  ],
  features: [
  {
  title: "Volumen de aire de 173 m³/h",
  text: "Ofrece una capacidad declarada de extracción de 173 m³/h.",
  },
  {
  title: "Filtrado profesional",
  text: "Incorpora un cartucho específico para capturar humo y residuos de aceite.",
  },
  {
  title: "Recolección de aceite residual",
  text: "Cuenta con una caja independiente para recolectar y drenar el aceite separado durante el filtrado.",
  },
  {
  title: "Carbón activado",
  text: "Incluye una bolsa de carbón activado destinada a reducir olores en el aire procesado.",
  },
  {
  title: "Operación silenciosa",
  text: "Integra esponja acústica de cobertura completa para disminuir el ruido durante el funcionamiento.",
  },
  {
  title: "Turbina de aire y movilidad",
  text: "Combina una turbina de extracción con ruedas universales para facilitar la operación y el traslado.",
  },
  {
  title: "Potencia y dimensiones",
  text: "Opera con 220 V, tiene una potencia de 900 W y mide 722 × 700 × 1665 mm.",
  },
  ],
  consultationNotes: [
  "Cantidad de cabezales y capacidad de la línea DTF.",
  "Modelo de aplicadora de polvo u horno a complementar.",
  "Volumen diario de producción y tiempo de curado.",
  "Nivel de humo aceitoso y olores generado por el proceso.",
  "Disponibilidad eléctrica de 220 V.",
  "Espacio disponible para un equipo de 722 × 700 × 1665 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 3,
  },

  /* =======================================================
     ALLWIN — SUBLIMACIÓN
     ======================================================= */

  {
  id: "allwin-ep1601",
  name: "Allwin EP1601",
  brand: "Allwin",
  family: "sublimacion",
  subgroup: "impresion-transferencia",
  shortDescription: "Impresora R2R de 1,60 m para sublimación o ecosolvente, con cabezal Epson i3200 y velocidad de hasta 25 m²/h.",
  longDescription: "La Allwin EP1601 es una impresora rollo a rollo de 1,60 m orientada a trabajos de sublimación, impresión ecosolvente y aplicaciones con tintas a base de agua. Puede configurarse con un cabezal Epson i3200-A1 o Epson i3200-E1, según el tipo de tinta utilizado, y ofrece resoluciones de hasta 2400 dpi. Incorpora sistema de secado con calefactor integrado, infrarrojos e inyección de aire, calefacción inteligente en tres etapas, enrollador automático y sistema anticolisión. Puede evaluarse para talleres textiles, centros de comunicación visual y empresas que producen gráficos sobre papel de transferencia, vinilos, lonas, telas no tejidas y otros materiales flexibles en rollo.",
  metaDescription: "Impresora R2R de 1,60 m para sublimación o ecosolvente, con cabezal Epson i3200 y velocidad de hasta 25 m²/h.",
  image: `${imageBase}/allwin-ep1601.webp`,
  video: "https://www.youtube.com/embed/-8FPtWqjsuI",
  pdf: `${pdfBase}/Allwin-EP1601.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Sublimación textil",
  text: "Permite imprimir sobre papel de transferencia para su aplicación posterior en textiles compatibles con sublimación.",
  },
  {
  title: "Gráficos ecosolventes",
  text: "Puede configurarse para producir impresiones sobre vinilos, lonas y otros materiales flexibles en rollo.",
  },
  {
  title: "Papel fotográfico",
  text: "Resulta útil para trabajos gráficos que requieren definición y estabilidad sobre papeles compatibles.",
  },
  {
  title: "Telas no tejidas",
  text: "Puede utilizarse sobre telas no tejidas y otros sustratos flexibles admitidos por el sistema de alimentación.",
  },
  {
  title: "Producción rollo a rollo",
  text: "El enrollador automático permite sostener trabajos continuos y mejorar la organización del material impreso.",
  },
  {
  title: "Aplicaciones de formato ancho",
  text: "Admite sustratos de hasta 1,62 m y un ancho máximo de impresión de 1,60 m.",
  },
  ],
  features: [
  {
  title: "Cabezal Epson i3200",
  text: "Puede configurarse con un Epson i3200-A1 para tintas a base de agua o sublimación, o un Epson i3200-E1 para tinta ecosolvente.",
  },
  {
  title: "Velocidad de hasta 25 m²/h",
  text: "Alcanza 25 m²/h en 3 pasadas, 20 m²/h en 4 pasadas y 14 m²/h en 6 pasadas.",
  },
  {
  title: "Resolución de hasta 2400 dpi",
  text: "Ofrece modos de impresión de 1200, 1800 y 2400 dpi, con tamaño de gota de 3,2 pl.",
  },
  {
  title: "Secado de tres etapas",
  text: "Integra calefacción durante y después de la impresión, secado infrarrojo e inyección de aire.",
  },
  {
  title: "Alimentación y enrollado",
  text: "Cuenta con pinch rollers de tres posiciones y enrollador automático para mejorar la continuidad del material.",
  },
  {
  title: "Control y protección",
  text: "Incorpora panel táctil, ajuste de altura del carro y sistema anticolisión para proteger el cabezal.",
  },
  {
  title: "Sistema anti-banding",
  text: "El sistema AABS ayuda a reducir líneas marcadas entre pasadas y favorece una impresión más estable.",
  },
  ],
  consultationNotes: [
  "Tipo de tinta requerida: sublimación, ecosolvente o base de agua.",
  "Materiales y ancho máximo de los trabajos a producir.",
  "Volumen diario o mensual estimado de impresión.",
  "Resolución y velocidad necesarias para las aplicaciones habituales.",
  "Software RIP previsto y compatibilidad con Windows 10 u 11.",
  "Espacio disponible para un equipo de 2660 × 710 × 1520 mm.",
  ],
  relatedRubroLinks: ["textil", "comunicacionVisual"],
  order: 1,
  },
  {
  id: "allwin-ep2000",
  name: "Allwin EP2000",
  brand: "Allwin",
  family: "sublimacion",
  subgroup: "impresion-transferencia",
  shortDescription: "Impresora R2R de 2 metros para sublimación o ecosolvente, disponible con 4 u 8 cabezales Epson i3200 y velocidades de hasta 280 m²/h.",
  longDescription: "La Allwin EP2000 es una plataforma de impresión rollo a rollo de 2 metros, disponible en configuraciones EP2004 de cuatro cabezales y EP2008 de ocho cabezales. Puede trabajar con tintas de sublimación, a base de agua o ecosolventes mediante cabezales Epson i3200-A1 o i3200-E1, según la aplicación. Está orientada a producción industrial sobre papel de transferencia, vinilos, lonas, telas no tejidas y otros materiales flexibles en rollo. Integra secado mediante calefactor, infrarrojos e inyección de aire, suministro continuo de tinta, sistemas de compensación de boquillas y control anti-banding. Puede evaluarse para plantas textiles y centros de comunicación visual que necesitan alta productividad, formatos de hasta 2 metros y capacidad para trabajar con rollos de hasta 150 kg.",
  metaDescription: "Impresora R2R de 2 m para sublimación o ecosolvente, con 4 u 8 cabezales Epson i3200 y velocidad de hasta 280 m²/h.",
  image: `${imageBase}/allwin-ep2000.webp`,
  video: null,
  pdf: `${pdfBase}/Allwin-EP2000.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Sublimación textil",
  text: "Permite imprimir papel de transferencia para su aplicación posterior sobre textiles compatibles con sublimación.",
  },
  {
  title: "Gráficos ecosolventes",
  text: "Puede configurarse para producir trabajos sobre vinilos, lonas y otros materiales flexibles en rollo.",
  },
  {
  title: "Producción industrial de gran formato",
  text: "Su ancho máximo de impresión de 2 metros resulta útil para trabajos textiles y gráficos de gran escala.",
  },
  {
  title: "Telas no tejidas",
  text: "Admite telas no tejidas y otros sustratos flexibles compatibles con su sistema de alimentación.",
  },
  {
  title: "Series de alta productividad",
  text: "La configuración EP2008 está orientada a producciones que requieren velocidades de hasta 280 m²/h.",
  },
  {
  title: "Producción rollo a rollo",
  text: "Puede trabajar con rollos de hasta 150 kg para sostener tiradas continuas y reducir cambios de material.",
  },
  ],
  features: [
  {
  title: "Configuraciones de 4 u 8 cabezales",
  text: "La EP2004 incorpora cuatro cabezales y la EP2008 utiliza ocho cabezales Epson i3200.",
  },
  {
  title: "Velocidad de hasta 280 m²/h",
  text: "La EP2008 alcanza 280 m²/h en 3 pasadas y 140 m²/h en 4 pasadas; la EP2004 llega a 94 m²/h en 3 pasadas.",
  },
  {
  title: "Resolución de hasta 3200 dpi",
  text: "Trabaja con un tamaño de gota de 3,2 pl y una resolución máxima declarada de 3200 dpi.",
  },
  {
  title: "Sistema de secado integrado",
  text: "Combina calefactor, secado por infrarrojos e inyección de aire para acelerar el secado del material.",
  },
  {
  title: "Tecnologías de control de impresión",
  text: "Integra sistemas ANCU, ANRS y AABS para detectar boquillas faltantes, compensarlas y reducir el banding.",
  },
  {
  title: "Suministro continuo de tinta",
  text: "Cuenta con cartuchos secundarios de 400 cc y bidones de 5 litros para sostener producciones prolongadas.",
  },
  {
  title: "Control y protección",
  text: "Incorpora panel táctil, limpieza automática, sistema anticolisión y rodillos de presión ajustables.",
  },
  ],
  consultationNotes: [
  "Configuración requerida: EP2004 de cuatro cabezales o EP2008 de ocho cabezales.",
  "Tipo de tinta a utilizar: sublimación, base de agua o ecosolvente.",
  "Volumen diario o mensual estimado de producción.",
  "Materiales, ancho y peso de los rollos a procesar.",
  "Software RIP previsto y necesidad de Photoprint o NeoStampa.",
  "Espacio disponible según la configuración seleccionada del equipo.",
  ],
  relatedRubroLinks: ["textil", "comunicacionVisual"],
  order: 2,
  },
  {
  id: "allwin-ep3200",
  name: "Allwin EP3200",
  brand: "Allwin",
  family: "sublimacion",
  subgroup: "impresion-transferencia",
  shortDescription: "Impresora R2R de 3,20 metros para sublimación o ecosolvente, disponible con 2, 4 u 8 cabezales Epson i3200 y velocidades de hasta 280 m²/h.",
  longDescription: "La Allwin EP3200 es una plataforma de impresión rollo a rollo de 3,20 metros, disponible en configuraciones EP3202, EP3204 y EP3208 con dos, cuatro u ocho cabezales Epson i3200. Puede trabajar con tintas de sublimación, a base de agua o ecosolventes, según el modelo de cabezal seleccionado. Su sistema de alimentación doble permite imprimir simultáneamente dos rollos de hasta 1,27 metros cada uno, mientras que el ancho total admite materiales de hasta 3,20 metros. Integra calefacción en tres etapas, secado por infrarrojos, inyección de aire, suministro continuo de tinta y sistemas de compensación de boquillas y reducción de banding. Puede evaluarse para plantas textiles y centros de comunicación visual que necesitan alta productividad, impresión de gran formato y flexibilidad para trabajar con uno o dos rollos.",
  metaDescription: "Impresora R2R de 3,20 m para sublimación o ecosolvente, con 2, 4 u 8 cabezales Epson i3200 y hasta 280 m²/h.",
  image: `${imageBase}/allwin-ep3208.webp`,
  video: null,
  pdf: `${pdfBase}/Allwin-EP3200.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Sublimación textil de gran formato",
  text: "Permite imprimir papel de transferencia de hasta 3,20 metros para su aplicación posterior sobre textiles compatibles.",
  },
  {
  title: "Producción simultánea en doble rollo",
  text: "Puede trabajar con dos rollos de hasta 1,27 metros cada uno para aumentar la capacidad productiva.",
  },
  {
  title: "Gráficos ecosolventes",
  text: "Puede configurarse para imprimir sobre vinilos, lonas y otros materiales flexibles en rollo.",
  },
  {
  title: "Telas no tejidas",
  text: "Admite telas no tejidas y otros sustratos flexibles compatibles con su sistema de alimentación.",
  },
  {
  title: "Producciones medianas y grandes",
  text: "Sus configuraciones de dos, cuatro u ocho cabezales permiten adaptar la capacidad del equipo al volumen requerido.",
  },
  {
  title: "Rollos de gran tamaño",
  text: "Puede procesar materiales de hasta 120 kg y espesores de hasta 2 mm.",
  },
  ],
  features: [
  {
  title: "Configuraciones de 2, 4 u 8 cabezales",
  text: "La EP3202 utiliza dos cabezales, la EP3204 cuatro y la EP3208 ocho cabezales Epson i3200.",
  },
  {
  title: "Velocidad de hasta 280 m²/h",
  text: "La EP3208 alcanza 280 m²/h en 3 pasadas y 140 m²/h en 4 pasadas.",
  },
  {
  title: "Resolución de hasta 3200 dpi",
  text: "Trabaja con cabezales de gota de 3,2 pl y una resolución máxima declarada de 3200 dpi.",
  },
  {
  title: "Impresión doble",
  text: "El sistema de alimentación permite imprimir simultáneamente dos rollos de hasta 1,27 metros.",
  },
  {
  title: "Secado de tres etapas",
  text: "Combina calefacción antes, durante y después de la impresión con infrarrojos e inyección de aire.",
  },
  {
  title: "Sistemas ANCU, ANRS y AABS",
  text: "Integra detección y recuperación de boquillas faltantes y tecnología anti-banding para mejorar la estabilidad de impresión.",
  },
  {
  title: "Control y mantenimiento",
  text: "Cuenta con panel táctil, ajuste de altura de cabezales, limpieza automática, sistema anticolisión y rodillos de presión mejorados.",
  },
  ],
  consultationNotes: [
  "Configuración requerida: EP3202, EP3204 o EP3208.",
  "Tipo de tinta a utilizar: sublimación, base de agua o ecosolvente.",
  "Necesidad de imprimir un rollo de gran formato o dos rollos en simultáneo.",
  "Volumen diario o mensual estimado de producción.",
  "Peso, ancho y espesor de los materiales a procesar.",
  "Espacio disponible para un equipo de 4988 × 968 × 1870 mm.",
  ],
  relatedRubroLinks: ["textil", "comunicacionVisual"],
  order: 3,
  },
  {
  id: "allwin-ep1603-ep1606",
  name: "Allwin EP1603 | EP1606",
  brand: "Allwin",
  family: "sublimacion",
  subgroup: "impresion-transferencia",
  shortDescription: "Impresoras R2R de 1,60 m para sublimación o ecosolvente, disponibles con 3 o 6 cabezales Epson i3200 y velocidades de hasta 70 m²/h.",
  longDescription: "Las Allwin EP1603 y EP1606 son impresoras rollo a rollo de 1,60 m orientadas a trabajos de sublimación, impresión ecosolvente y aplicaciones con tintas a base de agua. La EP1603 incorpora tres cabezales Epson i3200 y alcanza hasta 35 m²/h, mientras que la EP1606 utiliza seis cabezales y llega hasta 70 m²/h. Su configuración de seis colores CMYK + LC + LM está pensada para obtener transiciones tonales más suaves y una reproducción cromática ampliada. Integran calefacción inteligente en tres etapas, secado por infrarrojos, inyección de aire, sistemas de compensación de boquillas y reducción de banding. Pueden evaluarse para talleres textiles y centros de comunicación visual que necesitan mayor productividad sobre papel de transferencia, vinilos, lonas, telas no tejidas y otros materiales flexibles en rollo.",
  metaDescription: "Impresoras R2R de 1,60 m con 3 o 6 cabezales Epson i3200, seis colores y velocidades de hasta 70 m²/h.",
  image: `${imageBase}/allwin-ep1606.webp`,
  video: "https://www.youtube.com/embed/ttFbYh2qAu0",
  pdf: `${pdfBase}/Allwin-EP1603-EP1606.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Sublimación textil",
  text: "Permiten imprimir papel de transferencia para su aplicación posterior sobre textiles compatibles con sublimación.",
  },
  {
  title: "Gráficos ecosolventes",
  text: "Pueden configurarse para producir trabajos sobre vinilos, lonas y otros materiales flexibles en rollo.",
  },
  {
  title: "Impresiones con seis colores",
  text: "La configuración CMYK + LC + LM resulta útil para diseños que requieren gradientes suaves y mayor riqueza tonal.",
  },
  {
  title: "Telas no tejidas",
  text: "Admiten telas no tejidas y otros sustratos flexibles compatibles con el sistema de alimentación.",
  },
  {
  title: "Producción rollo a rollo",
  text: "El sistema automático de recolección permite sostener trabajos continuos y organizar el material impreso.",
  },
  {
  title: "Producciones de volumen medio y alto",
  text: "Las configuraciones de tres o seis cabezales permiten adaptar la capacidad del equipo al ritmo de producción requerido.",
  },
  ],
  features: [
  {
  title: "Configuraciones de 3 o 6 cabezales",
  text: "La EP1603 utiliza tres cabezales Epson i3200 y la EP1606 incorpora seis unidades.",
  },
  {
  title: "Velocidad de hasta 70 m²/h",
  text: "La EP1603 alcanza 35 m²/h en 3 pasadas y la EP1606 llega a 70 m²/h en la misma configuración.",
  },
  {
  title: "Resolución de hasta 2400 dpi",
  text: "Ofrecen modos de impresión de 1200, 1800 y 2400 dpi con tamaño de gota de 3,2 pl.",
  },
  {
  title: "Configuración de seis colores",
  text: "Trabajan con C, M, Y, K, LC y LM para ampliar la gama cromática y mejorar las transiciones.",
  },
  {
  title: "Secado de tres etapas",
  text: "Combinan calefacción previa, durante y posterior a la impresión con infrarrojos e inyección de aire.",
  },
  {
  title: "Sistemas ANCU, ANRS y AABS",
  text: "Incorporan detección y recuperación de boquillas faltantes y tecnología anti-banding para mejorar la estabilidad de impresión.",
  },
  {
  title: "Control y alimentación del material",
  text: "Integran panel táctil, sistema anticolisión, limpieza automática, rodillos de presión ajustables y recolector automático.",
  },
  ],
  consultationNotes: [
  "Configuración requerida: EP1603 de tres cabezales o EP1606 de seis cabezales.",
  "Tipo de tinta a utilizar: sublimación, base de agua o ecosolvente.",
  "Volumen diario o mensual estimado de producción.",
  "Materiales, ancho y espesor de los rollos a procesar.",
  "Software RIP previsto y compatibilidad con Windows 10 u 11.",
  "Espacio y condiciones eléctricas disponibles para la instalación.",
  ],
  relatedRubroLinks: ["textil", "comunicacionVisual"],
  order: 4,
  },
  {
  id: "allwin-ep1602-ep1604",
  name: "Allwin EP1602 | EP1604",
  brand: "Allwin",
  family: "sublimacion",
  subgroup: "impresion-transferencia",
  shortDescription: "Impresoras R2R de 1,60 m para sublimación o ecosolvente, disponibles con 2 o 4 cabezales Epson i3200 y velocidades de hasta 82 m²/h.",
  longDescription: "Las Allwin EP1602 y EP1604 son impresoras rollo a rollo de 1,60 m orientadas a sublimación, impresión ecosolvente y aplicaciones con tintas a base de agua. La EP1602 incorpora dos cabezales Epson i3200 y alcanza hasta 40 m²/h, mientras que la EP1604 utiliza cuatro cabezales y llega hasta 82 m²/h. Admiten configuraciones de cuatro u ocho colores y trabajan sobre vinilos, lonas, papeles, telas no tejidas y otros materiales flexibles en rollo. Integran calefacción inteligente en tres etapas, secado por infrarrojos, inyección de aire, limpieza automática y sistemas de detección y recuperación de boquillas. Pueden evaluarse para talleres textiles y centros de comunicación visual que necesitan combinar calidad, versatilidad y mayor capacidad de producción.",
  metaDescription: "Impresoras R2R de 1,60 m con 2 o 4 cabezales Epson i3200, hasta 82 m²/h y opciones de sublimación o ecosolvente.",
  image: `${imageBase}/allwin-ep1604-impresora-gran-formato.webp`,
  video: "https://www.youtube.com/embed/ttFbYh2qAu0",
  pdf: `${pdfBase}/Allwin-EP1602-EP1604.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Sublimación textil",
  text: "Permiten imprimir papel de transferencia para su aplicación posterior sobre textiles compatibles con sublimación.",
  },
  {
  title: "Gráficos ecosolventes",
  text: "Pueden configurarse para producir trabajos sobre vinilos, lonas y otros materiales flexibles en rollo.",
  },
  {
  title: "Producción con cuatro u ocho colores",
  text: "Admiten configuraciones cromáticas orientadas a trabajos estándar o aplicaciones que requieren una gama tonal ampliada.",
  },
  {
  title: "Telas no tejidas",
  text: "Pueden trabajar con telas no tejidas y otros sustratos flexibles compatibles con el sistema de alimentación.",
  },
  {
  title: "Producción rollo a rollo",
  text: "El recolector automático facilita la impresión continua y la organización del material terminado.",
  },
  {
  title: "Series de volumen medio y alto",
  text: "Las versiones de dos o cuatro cabezales permiten adaptar la inversión y la productividad al ritmo de trabajo requerido.",
  },
  ],
  features: [
  {
  title: "Configuraciones de 2 o 4 cabezales",
  text: "La EP1602 utiliza dos cabezales Epson i3200 y la EP1604 incorpora cuatro unidades.",
  },
  {
  title: "Velocidad de hasta 82 m²/h",
  text: "La EP1602 alcanza 40 m²/h en 3 pasadas y la EP1604 llega a 82 m²/h en la misma configuración.",
  },
  {
  title: "Resolución de hasta 2400 dpi",
  text: "Ofrecen modos de impresión de 1200, 1800 y 2400 dpi con tamaño de gota de 3,2 pl.",
  },
  {
  title: "Configuración cromática flexible",
  text: "Admiten configuraciones de cuatro u ocho colores con C, M, Y, K, LC, LM, LK y LLK.",
  },
  {
  title: "Secado de tres etapas",
  text: "Combinan calefacción previa, durante y posterior a la impresión con infrarrojos e inyección de aire.",
  },
  {
  title: "Sistemas ANCU, ANRS y AABS",
  text: "Incorporan detección y recuperación de boquillas faltantes y tecnología anti-banding para mejorar la estabilidad de impresión.",
  },
  {
  title: "Control y manejo del material",
  text: "Integran panel táctil, ajuste de altura del carro, limpieza automática, sistema anticolisión y rodillos de presión ajustables.",
  },
  ],
  consultationNotes: [
  "Configuración requerida: EP1602 de dos cabezales o EP1604 de cuatro cabezales.",
  "Tipo de tinta a utilizar: sublimación, base de agua o ecosolvente.",
  "Configuración cromática requerida: cuatro u ocho colores.",
  "Volumen diario o mensual estimado de producción.",
  "Materiales, ancho, espesor y peso de los rollos a procesar.",
  "Espacio y condiciones eléctricas disponibles para la instalación.",
  ],
  relatedRubroLinks: ["textil", "comunicacionVisual"],
  order: 5,
  },

  /* =======================================================
     FLORA — SUBLIMACIÓN
     ======================================================= */

  {
  id: "flora-x7",
  name: "Flora X7",
  brand: "Flora",
  family: "sublimacion",
  subgroup: "impresion-transferencia",
  shortDescription: "Estampadora textil digital industrial de hasta 1,90 m, con hasta 96 cabezales Epson S3200-A3 y velocidad de hasta 1620 m²/h.",
  longDescription: "La Flora X7 es una estampadora textil digital de alta velocidad diseñada para producción industrial directa sobre tela. Puede configurarse con hasta 96 cabezales Epson S3200-A3 y una gama de hasta 12 colores, trabajando con tintas reactivas, pigmentadas, ácidas o de dispersión según el tejido y el proceso seleccionado. Su sistema de cinta transportadora admite materiales de hasta 1900 mm de ancho y permite alternar modos para tejidos de punto, telas planas, materiales elásticos y no elásticos. Con velocidades declaradas de hasta 1620 m²/h en modo Draft, puede evaluarse para plantas textiles que producen indumentaria, ropa de cama, cortinas, tapicería y otros artículos en volúmenes industriales.",
  metaDescription: "Estampadora textil industrial de hasta 1,90 m, 96 cabezales Epson, 12 colores y velocidad máxima de 1620 m²/h.",
  image: `${imageBase}/Flora-X7.webp`,
  video: "https://www.youtube.com/embed/EC2Aj8umSu4",
  pdf: `${pdfBase}/Flora-X7.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Indumentaria",
  text: "Permite imprimir directamente tejidos destinados a prendas y colecciones textiles de producción industrial.",
  },
  {
  title: "Ropa de cama",
  text: "Puede utilizarse para producir diseños sobre telas destinadas a sábanas, fundas y otros artículos para el hogar.",
  },
  {
  title: "Cortinas y decoración",
  text: "Está orientada a la impresión de tejidos para cortinas, papel tapiz textil y aplicaciones decorativas.",
  },
  {
  title: "Tapicería y muebles",
  text: "Puede evaluarse para telas destinadas a muebles, revestimientos y productos de decoración interior.",
  },
  {
  title: "Mantelería",
  text: "Permite trabajar sobre tejidos destinados a manteles y otros productos textiles para gastronomía y eventos.",
  },
  {
  title: "Accesorios de moda",
  text: "Resulta útil para producir telas destinadas a pañuelos, complementos y otros artículos de moda.",
  },
  {
  title: "Múltiples tipos de tejido",
  text: "Admite materiales como algodón, seda, poliéster, mezclas, lana, licra, nailon y otras telas compatibles con el proceso.",
  },
  ],
  features: [
  {
  title: "Hasta 96 cabezales Epson",
  text: "Puede configurarse con hasta 96 cabezales industriales Epson S3200-A3 para producción textil de alta velocidad.",
  },
  {
  title: "Velocidad de hasta 1620 m²/h",
  text: "Alcanza 1620 m²/h en modo Draft, 900 m²/h en modo Estándar, 550 m²/h en Producción y 410 m²/h en Calidad.",
  },
  {
  title: "Configuración de hasta 12 colores",
  text: "Admite una gama de hasta 12 colores, con tanques de 15 litros por color.",
  },
  {
  title: "Compatibilidad de tintas",
  text: "Puede trabajar con tintas reactivas, pigmentadas, ácidas o de dispersión según el tejido y el proceso.",
  },
  {
  title: "Cinta transportadora industrial",
  text: "Integra una cinta engomada sin costuras, controlada por software para mantener un avance estable y preciso de la tela.",
  },
  {
  title: "Gestión automática de cabezales",
  text: "Cuenta con sistemas automáticos de limpieza, humectación y circulación de tinta para proteger los cabezales y sostener la producción.",
  },
  {
  title: "Control inteligente del proceso",
  text: "Utiliza control PLC y panel táctil para gestionar la máquina y cambiar modos según el tipo de tejido.",
  },
  ],
  consultationNotes: [
  "Tipo de tejido y composición de los materiales a imprimir.",
  "Tipo de tinta requerida según el proceso textil.",
  "Volumen diario o mensual estimado de producción.",
  "Configuración de cabezales y cantidad de colores necesaria.",
  "Disponibilidad eléctrica trifásica, aire comprimido y secciones de secado.",
  "Espacio de instalación para un equipo industrial de aproximadamente 5,6 × 6,1 × 2,3 m.",
  ],
  relatedRubroLinks: ["textil"],
  order: 6,
  },
 {
  id: "flora-x5",
  name: "Flora X5",
  brand: "Flora",
  family: "sublimacion",
  subgroup: "impresion-transferencia",
  shortDescription: "Estampadora textil digital rollo a rollo de hasta 1,90 m, con cabezales Epson S3200 y velocidad de hasta 510 m²/h.",
  longDescription: "La Flora X5 es una estampadora textil digital rollo a rollo orientada a producción industrial directa sobre tela. Puede configurarse con hasta 48 cabezales Epson S3200 y hasta 12 colores, trabajando con tintas reactivas, pigmentadas, ácidas, dispersas o dye de sublimación según el material y el proceso. Su cinta transportadora adhesiva admite rollos de hasta 195 cm y un ancho máximo de impresión de 190 cm. Con velocidades declaradas de hasta 510 m²/h, puede evaluarse para plantas textiles que producen indumentaria, ropa de cama, cortinas, mantelería, tapicería y accesorios de moda en volúmenes industriales.",
  metaDescription: "Estampadora textil industrial de 1,90 m con cabezales Epson S3200, hasta 12 colores y velocidad máxima de 510 m²/h.",
  image: `${imageBase}/flora-x5.webp`,
  video: "https://www.youtube.com/embed/K62Fdg3dNTc",
  pdf: `${pdfBase}/Flora-X5.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Indumentaria",
  text: "Permite imprimir directamente telas destinadas a prendas, colecciones textiles y producciones de moda.",
  },
  {
  title: "Ropa de cama",
  text: "Puede utilizarse para producir diseños sobre tejidos destinados a sábanas, fundas y otros productos para el hogar.",
  },
  {
  title: "Cortinas y decoración",
  text: "Está orientada a la impresión de telas para cortinas, murales, empapelados textiles y aplicaciones decorativas.",
  },
  {
  title: "Tapicería y muebles",
  text: "Puede evaluarse para tejidos destinados a muebles, revestimientos y decoración interior.",
  },
  {
  title: "Mantelería",
  text: "Permite trabajar con telas destinadas a manteles y otros productos textiles para gastronomía y eventos.",
  },
  {
  title: "Accesorios de moda",
  text: "Resulta útil para producir tejidos destinados a pañuelos, complementos y otros artículos de moda.",
  },
  {
  title: "Múltiples tipos de tela",
  text: "Admite algodón, poliéster, seda, nailon, licra, lana, fibras y tejidos de mezcla, según la tinta y el proceso.",
  },
  ],
  features: [
  {
  title: "Hasta 48 cabezales Epson S3200",
  text: "Puede configurarse con hasta 48 cabezales industriales Epson S3200 para producción textil de alta velocidad.",
  },
  {
  title: "Velocidad de hasta 510 m²/h",
  text: "Alcanza 510 m²/h a 508 × 1200 dpi, 360 m²/h a 508 × 1800 dpi y 270 m²/h a 508 × 2400 dpi.",
  },
  {
  title: "Configuración de hasta 12 colores",
  text: "Admite hasta 12 colores, con una capacidad de tinta de 10 litros por color.",
  },
  {
  title: "Compatibilidad de tintas",
  text: "Puede trabajar con tintas reactivas, pigmentadas, ácidas, dispersas y dye de sublimación.",
  },
  {
  title: "Cinta transportadora adhesiva",
  text: "Integra una cinta engomada industrial para mantener estable el avance de tejidos durante la impresión.",
  },
  {
  title: "Gestión automática de cabezales",
  text: "Cuenta con limpieza, humectación y circulación de tinta para proteger los cabezales y sostener la producción.",
  },
  {
  title: "Control PLC e interfaz por fibra óptica",
  text: "Incorpora control táctil PLC y transferencia de datos mediante fibra óptica.",
  },
  ],
  consultationNotes: [
  "Tipo de tejido y composición de los materiales a imprimir.",
  "Tipo de tinta requerido según el proceso textil.",
  "Volumen diario o mensual estimado de producción.",
  "Configuración de cabezales y cantidad de colores necesaria.",
  "Disponibilidad eléctrica trifásica, aire comprimido y sistema de secado.",
  "Espacio de instalación para un equipo de 4460 × 3120 × 2020 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 7,
  },
  {
  id: "flora-x3",
  name: "Flora X3",
  brand: "Flora",
  family: "sublimacion",
  subgroup: "impresion-transferencia",
  shortDescription: "Impresora textil digital rollo a rollo de hasta 1,90 m, con cabezales Epson S3200, ocho colores y velocidad de hasta 600 m²/h.",
  longDescription: "La Flora X3 es una impresora textil digital rollo a rollo orientada a producción directa sobre tela en formato industrial. Utiliza cabezales Epson S3200 y admite configuraciones de hasta ocho colores, con tintas reactivas, pigmentadas, ácidas, dispersas o dye de sublimación según el tejido y el proceso. Su cinta transportadora adhesiva permite trabajar con rollos de hasta 195 cm y un ancho máximo de impresión de 190 cm. Ofrece cuatro modos de producción, desde 150 m²/h en calidad hasta 600 m²/h en modo Draft. Puede evaluarse para plantas textiles que producen indumentaria, ropa de cama, cortinas, mantelería, tapicería y accesorios de moda.",
  metaDescription: "Impresora textil industrial de 1,90 m con cabezales Epson S3200, ocho colores y velocidad máxima de 600 m²/h.",
  image: `${imageBase}/flora-x3.webp`,
  video: "https://www.youtube.com/embed/do0sOEyV2p0",
  pdf: `${pdfBase}/Flora-X3.pdf`,
  pageReady: true,
  featured: true,
  featuredLabel: "Equipo destacado",
  featuredText: "Una alternativa destacada para evaluar producción textil por sublimación con enfoque productivo.",
  applications: [
  {
  title: "Indumentaria",
  text: "Permite imprimir directamente telas destinadas a prendas, colecciones textiles y producciones de moda.",
  },
  {
  title: "Ropa de cama",
  text: "Puede utilizarse para producir diseños sobre tejidos destinados a sábanas, fundas y otros productos para el hogar.",
  },
  {
  title: "Cortinas y decoración",
  text: "Está orientada a la impresión de telas para cortinas, murales, empapelados textiles y aplicaciones decorativas.",
  },
  {
  title: "Tapicería y muebles",
  text: "Puede evaluarse para tejidos destinados a muebles, revestimientos y decoración interior.",
  },
  {
  title: "Mantelería",
  text: "Permite trabajar con telas destinadas a manteles y otros productos textiles para gastronomía y eventos.",
  },
  {
  title: "Accesorios de moda",
  text: "Resulta útil para producir tejidos destinados a pañuelos, complementos y otros artículos de moda.",
  },
  {
  title: "Múltiples tipos de tela",
  text: "Admite algodón, poliéster, seda, nailon, licra, lana, fibras y tejidos de mezcla, según la tinta y el proceso.",
  },
  ],
  features: [
  {
  title: "Cabezales Epson S3200",
  text: "Incorpora cabezales industriales Epson S3200 para impresión textil de alta productividad.",
  },
  {
  title: "Velocidad de hasta 600 m²/h",
  text: "Alcanza 600 m²/h en modo Draft, 300 m²/h en Express, 200 m²/h en Production y 150 m²/h en Quality.",
  },
  {
  title: "Configuración de ocho colores",
  text: "Admite esquemas de color de ocho canales, con combinaciones que incluyen CMYK, naranja, rojo, azul, negro claro o magenta claro.",
  },
  {
  title: "Compatibilidad de tintas",
  text: "Puede trabajar con tintas reactivas, pigmentadas, ácidas, dispersas y dye de sublimación.",
  },
  {
  title: "Cinta transportadora adhesiva",
  text: "Integra una cinta industrial sin costuras para mantener estable y preciso el avance de la tela.",
  },
  {
  title: "Gestión automática de cabezales",
  text: "Cuenta con sistemas automáticos de limpieza, humectación y circulación de tinta para proteger los cabezales.",
  },
  {
  title: "Control inteligente del proceso",
  text: "Utiliza PLC, pantalla táctil y cambio automático de modos para tejidos de punto, trama, elásticos y no elásticos.",
  },
  ],
  consultationNotes: [
  "Tipo de tejido y composición de los materiales a imprimir.",
  "Tipo de tinta requerido según el proceso textil.",
  "Volumen diario o mensual estimado de producción.",
  "Configuración cromática necesaria para los trabajos habituales.",
  "Disponibilidad eléctrica trifásica, aire comprimido y sistema de secado.",
  "Espacio de instalación para un equipo de 4300 × 2300 × 2000 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 8,
  },
  {
  id: "flora-tx2000ep",
  name: "Flora TX2000EP",
  brand: "Flora",
  family: "sublimacion",
  subgroup: "impresion-transferencia",
  shortDescription: "Impresora industrial para papel de transferencia de hasta 2 metros, configurable con 4 u 8 cabezales Epson S3200 y velocidades de hasta 620 m²/h.",
  longDescription: "La Flora TX2000EP es una impresora industrial para papel de transferencia por sublimación, diseñada para producciones textiles de gran volumen. Puede configurarse con cuatro u ocho cabezales Epson S3200 y ofrece velocidades de hasta 310 m²/h con cuatro cabezales o 620 m²/h con ocho cabezales según la ficha técnica disponible. La página comercial de ISD menciona hasta 640 m²/h; confirmar configuración y modo. Admite impresión en CMYK y configuraciones ampliadas con naranja, azul y colores fluorescentes, sobre materiales de hasta 2050 mm de ancho. Su estructura permite trabajar con rollos de hasta 1200 kg y 1200 mm de diámetro, mientras que el motor lineal, el riel magnético, la limpieza automática y los sistemas de alimentación y recolección favorecen una operación continua. Puede evaluarse para plantas textiles que necesitan alta productividad en indumentaria, decoración y productos sublimados.",
  metaDescription: "Impresora de sublimación de 2 m con 4 u 8 cabezales Epson S3200, rollos de hasta 1200 kg y velocidad de hasta 620 m²/h.",
  image: `${imageBase}/flora-tx2000ep.webp`,
  video: "https://www.youtube.com/embed/ozakRqKO8UU",
  pdf: `${pdfBase}/Flora-TX2000EP.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Indumentaria sublimada",
  text: "Permite producir papel de transferencia para prendas, moda deportiva y colecciones textiles.",
  },
  {
  title: "Textiles para el hogar",
  text: "Puede utilizarse para diseños destinados a almohadones, ropa de cama y otros productos decorativos.",
  },
  {
  title: "Banderas y gráfica textil",
  text: "Resulta útil para producir transferencias destinadas a banderas, señalización textil y aplicaciones promocionales.",
  },
  {
  title: "Accesorios textiles",
  text: "Puede evaluarse para bolsos, complementos y otros productos compatibles con sublimación.",
  },
  {
  title: "Producción industrial continua",
  text: "Su capacidad para rollos de gran peso y diámetro permite sostener tiradas prolongadas con menos interrupciones.",
  },
  {
  title: "Diseños con colores especiales",
  text: "Las configuraciones ampliadas permiten incorporar naranja, azul y colores fluorescentes según la aplicación.",
  },
  ],
  features: [
  {
  title: "Configuración de 4 u 8 cabezales",
  text: "Puede equiparse con cuatro u ocho cabezales industriales Epson S3200.",
  },
  {
  title: "Velocidad de hasta 620 m²/h",
  text: "Alcanza hasta 310 m²/h con cuatro cabezales y hasta 620 m²/h con ocho cabezales.",
  },
  {
  title: "Resolución configurable",
  text: "Ofrece modos de impresión de 300 × 600, 600 × 600 y 1200 × 1200 dpi.",
  },
  {
  title: "Ancho de impresión de 2000 mm",
  text: "Admite materiales de hasta 2050 mm y un ancho máximo de impresión de 2000 mm.",
  },
  {
  title: "Configuración cromática ampliada",
  text: "Trabaja con tinta de sublimación en C, M, Y, K, O, B, FY y FR, según la configuración seleccionada.",
  },
  {
  title: "Manejo de rollos industriales",
  text: "Soporta rollos de hasta 1200 kg y 1200 mm de diámetro, con múltiples rodillos para mejorar alineación y reducir arrugas.",
  },
  {
  title: "Automatización y precisión",
  text: "Integra motor lineal, riel guía magnético, plataforma de alta precisión y limpieza automática de cabezales.",
  },
  ],
  consultationNotes: [
  "Configuración requerida: cuatro u ocho cabezales.",
  "Volumen diario o mensual estimado de producción.",
  "Ancho, gramaje, diámetro y peso de los rollos de transferencia.",
  "Configuración cromática y necesidad de colores fluorescentes.",
  "Disponibilidad eléctrica de 220 V para impresora y sistema de secado.",
  "Espacio de instalación para un equipo de 3965 × 1065 × 1825 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 9,
  },

  /* =======================================================
     FLORA — IMPRESIÓN DIRECTA
     ======================================================= */

  {
  id: "flora-t160ep",
  name: "Flora T160EP",
  brand: "Flora",
  family: "impresion-directa",
  subgroup: "rollo-a-rollo-directo",
  shortDescription: "Impresora textil rollo a rollo de 1,70 m para impresión directa sobre algodón y mezclas, con hasta 16 cabezales Epson S3200.",
  longDescription: "La Flora T160EP es una impresora digital textil rollo a rollo de 1,70 metros, desarrollada para impresión directa sobre algodón y algodón mezcla. Puede configurarse con entre 4 y 16 cabezales industriales Epson S3200 y alcanzar producciones de hasta 300 m²/h, con resolución máxima de 1800 dpi. Trabaja con tintas pigmentadas, reactivas, dispersas, ácidas, dye y otras formulaciones compatibles con el proceso. Incorpora eje neumático, sistema de desenrollado, cinta transportadora, limpieza y humectación automática de cabezales y control de estabilidad del material. Puede evaluarse para plantas textiles que producen indumentaria, decoración y otros artículos sobre tejidos naturales o mezclas.",
  metaDescription: "Impresora textil directa de 1,70 m con 4 a 16 cabezales Epson S3200, hasta 300 m²/h y resolución de 1800 dpi.",
  image: `${imageBase}/flora-t160ep.webp`,
  video: "https://www.youtube.com/embed/iQuJwt9Q4aw",
  pdf: `${pdfBase}/Flora-T160EP.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Indumentaria de algodón",
  text: "Permite imprimir directamente tejidos de algodón destinados a prendas y colecciones textiles.",
  },
  {
  title: "Tejidos de algodón mezcla",
  text: "Puede trabajar con composiciones mixtas compatibles con el tipo de tinta y el proceso seleccionado.",
  },
  {
  title: "Producción textil rollo a rollo",
  text: "Está orientada a tiradas continuas mediante alimentación y recogida automática del material.",
  },
  {
  title: "Decoración textil",
  text: "Puede evaluarse para telas destinadas a cortinas, tapicería, ropa de cama y otros productos para el hogar.",
  },
  {
  title: "Series industriales",
  text: "Su configuración escalable de cabezales permite adaptar la productividad al volumen de trabajo requerido.",
  },
  {
  title: "Diseños de alta definición",
  text: "La resolución de hasta 1800 dpi resulta útil para motivos que requieren detalle y precisión visual.",
  },
  ],
  features: [
  {
  title: "De 4 a 16 cabezales Epson S3200",
  text: "Puede configurarse con entre cuatro y dieciséis cabezales industriales Epson S3200.",
  },
  {
  title: "Velocidad de hasta 300 m²/h",
  text: "Alcanza una producción máxima declarada de 300 m²/h, según la configuración.",
  },
  {
  title: "Resolución de hasta 1800 dpi",
  text: "Permite trabajar con una resolución máxima de 1800 dpi.",
  },
  {
  title: "Compatibilidad de tintas",
  text: "Admite tintas pigmentadas, reactivas, dispersas, ácidas, dye y otras formulaciones compatibles.",
  },
  {
  title: "Manejo estable del material",
  text: "Integra eje neumático, sistema de desenrollado, control de posicionamiento y riel guía doble.",
  },
  {
  title: "Mantenimiento automático",
  text: "Cuenta con limpieza automática, humectación de cabezales y limpieza de cinta transportadora.",
  },
  {
  title: "Configuración industrial",
  text: "Opera con alimentación trifásica de 380 V y requiere circuitos separados para impresora y secado.",
  },
  ],
  consultationNotes: [
  "Composición del tejido y tipo de aplicación final.",
  "Tipo de tinta requerido para el proceso.",
  "Volumen diario o mensual estimado de producción.",
  "Cantidad de cabezales necesaria según productividad.",
  "Disponibilidad eléctrica trifásica y sistema de secado.",
  "Espacio de instalación para un equipo de 4100 × 2150 × 1600 mm.",
  ],
  relatedRubroLinks: ["textil"],
  order: 1,
  },

  /* =======================================================
     IECHO — EXTENDIDO Y CORTE
     ======================================================= */

  {
  id: "iecho-spreading-machine",
  name: "iECHO Spreading Machine",
  brand: "iECHO",
  family: "preparacion-corte",
  subgroup: "extendido",
  shortDescription: "Sistema automático de extendido textil con anchos de trabajo de hasta 3100 mm y configuraciones para rollos de hasta 200 kg.",
  longDescription: "La iECHO Spreading Machine es una solución para automatizar el extendido de telas antes del proceso de corte. Está disponible en versiones AX-ZS y ZM, con anchos de extendido desde 1600 hasta 3100 mm y diferentes capacidades según el tipo de material y el volumen de producción. Las configuraciones AX-ZS admiten rollos de hasta 80 o 110 kg, mientras que la serie ZM está preparada para cargas de hasta 200 kg y diámetros de rollo de hasta 800 mm. Puede evaluarse para talleres de confección, plantas textiles y centros de corte que buscan mejorar la uniformidad de las capas, reducir la manipulación manual y preparar el material para procesos de corte automatizado.",
  metaDescription: "Sistema automático de extendido textil con anchos de hasta 3100 mm, control remoto y capacidad para rollos de hasta 200 kg.",
  image: `${imageBase}/iecho-spreading-machine.webp`,
  video: "https://www.youtube.com/embed/9AeXXQ7noVw",
  pdf: `${pdfBase}/iECHO-Spreading-Machine.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Preparación de telas para corte",
  text: "Permite extender el material sobre la mesa antes de procesos de corte manual o automatizado.",
  },
  {
  title: "Confección industrial",
  text: "Puede integrarse en líneas de producción de indumentaria que requieren preparación uniforme de varias capas de tela.",
  },
  {
  title: "Tejidos de gran ancho",
  text: "Las distintas configuraciones permiten trabajar con anchos de extendido desde 1600 hasta 3100 mm.",
  },
  {
  title: "Rollos textiles pesados",
  text: "La serie ZM está orientada a aplicaciones que requieren manipular rollos de hasta 200 kg.",
  },
  {
  title: "Producción por capas",
  text: "Admite alturas de extendido de hasta 220 mm en configuraciones de tendido simple y hasta 160 mm en doble tendido.",
  },
  {
  title: "Automatización de la preparación",
  text: "Ayuda a reducir la intervención manual y a mantener un avance controlado del material antes del corte.",
  },
  ],
  features: [
  {
  title: "Múltiples anchos disponibles",
  text: "La gama incluye modelos con anchos de extendido de 1600, 1900, 2100, 2200, 2600 y 3100 mm.",
  },
  {
  title: "Velocidad de hasta 110 m/min",
  text: "La serie ZM alcanza una velocidad máxima de desplazamiento de 110 m/min.",
  },
  {
  title: "Capacidad de carga configurable",
  text: "Los modelos AX-ZS admiten rollos de hasta 80 o 110 kg, mientras que los modelos ZM soportan hasta 200 kg.",
  },
  {
  title: "Diámetro de rollo",
  text: "La serie AX-ZS admite rollos de hasta 450 mm de diámetro y la serie ZM hasta 800 mm.",
  },
  {
  title: "Altura de extendido",
  text: "Las configuraciones AX-ZS permiten hasta 220 mm en tendido simple y 160 mm en doble tendido; la serie ZM admite hasta 180 mm.",
  },
  {
  title: "Control remoto",
  text: "El equipo incorpora control remoto para facilitar la operación durante el extendido.",
  },
  {
  title: "Alimentación monofásica",
  text: "Opera con alimentación AC 220 V monofásica, 50 Hz y 15 A.",
  },
  ],
  consultationNotes: [
  "Ancho máximo de las telas a extender.",
  "Peso y diámetro habitual de los rollos.",
  "Altura y cantidad de capas requeridas.",
  "Velocidad de producción esperada.",
  "Modelo de mesa de corte o sistema posterior a integrar.",
  "Espacio disponible y alimentación eléctrica de 220 V.",
  ],
  relatedRubroLinks: ["textil"],
  order: 1,
  },
  {
  id: "iecho-glsc",
  name: "iECHO GLSC",
  brand: "iECHO",
  family: "preparacion-corte",
  subgroup: "corte-multicapa",
  shortDescription: "Sistema automático de corte multicapa con altura de corte de hasta 90 mm, velocidad máxima de 60 m/min y alimentación continua.",
  longDescription: "La iECHO GLSC es una solución industrial de corte multicapa diseñada para trabajar con tejidos y materiales flexibles en procesos de producción continua. Integra corte durante la alimentación, compensación automática de la cuchilla, optimización inteligente de velocidad y ajuste dinámico de la succión. Su cabezal de corte oscilante de alta frecuencia alcanza hasta 6000 rpm y permite procesar capas comprimidas de hasta 90 mm. Está disponible con anchos efectivos de 1,8, 2 y 2,2 metros, por lo que puede evaluarse para plantas de confección, tapicería, automoción y otros entornos que necesitan aumentar la productividad, mejorar el aprovechamiento del material y reducir intervenciones manuales.",
  metaDescription: "Sistema industrial de corte multicapa con hasta 90 mm de altura, 60 m/min de velocidad y anchos de trabajo de hasta 2,2 m.",
  image: `${imageBase}/iecho-glsc.webp`,
  video: "https://www.youtube.com/embed/fEXZlxRLGlM",
  pdf: `${pdfBase}/iECHO-GLSA-GLSC.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Corte multicapa textil",
  text: "Permite cortar múltiples capas de tejido comprimido con una altura máxima de hasta 90 mm.",
  },
  {
  title: "Confección industrial",
  text: "Puede integrarse en líneas de producción de indumentaria que requieren corte automático de patrones complejos.",
  },
  {
  title: "Tapicería y mobiliario",
  text: "Resulta útil para cortar telas y materiales flexibles destinados a muebles y productos tapizados.",
  },
  {
  title: "Piezas de gran longitud",
  text: "La alimentación continua permite procesar patrones largos sin interrumpir el flujo de trabajo.",
  },
  {
  title: "Patrones con múltiples muescas",
  text: "Puede realizar diferentes tipos y tamaños de muescas dentro de una misma operación.",
  },
  {
  title: "Materiales no transpirables",
  text: "El diseño de cabezal flotante ayuda a mantener la precisión de corte sobre materiales con baja permeabilidad.",
  },
  ],
  features: [
  {
  title: "Altura de corte de hasta 90 mm",
  text: "La serie GLSC permite cortar materiales comprimidos con una altura máxima de 90 mm.",
  },
  {
  title: "Velocidad máxima de 60 m/min",
  text: "Alcanza una velocidad de corte declarada de hasta 60 m/min y una aceleración máxima de 0,8 G.",
  },
  {
  title: "Corte continuo durante la alimentación",
  text: "Permite cortar mientras el material avanza, reduciendo tiempos improductivos entre alimentación y proceso.",
  },
  {
  title: "Compensación automática de cuchilla",
  text: "Corrige automáticamente la trayectoria según la deformación de la cuchilla para mantener la precisión.",
  },
  {
  title: "Corte con separación cero",
  text: "La función de corte sin separación puede mejorar el aprovechamiento del material y reducir desperdicios.",
  },
  {
  title: "Succión inteligente",
  text: "Ajusta dinámicamente el efecto de vacío mediante sensores para estabilizar las capas durante el corte.",
  },
  {
  title: "Herramientas y perforado",
  text: "Integra cuchilla oscilante de hasta 6000 rpm, refrigeración de herramienta y opciones de perforado múltiple y térmico.",
  },
  ],
  consultationNotes: [
  "Tipo de tejido o material flexible a cortar.",
  "Cantidad de capas y altura comprimida requerida.",
  "Ancho efectivo necesario: 1,8, 2 o 2,2 metros.",
  "Tipo de muescas, perforaciones y patrones a procesar.",
  "Disponibilidad eléctrica trifásica de 380 V y aire comprimido de al menos 0,6 MPa.",
  "Espacio disponible para un equipo de aproximadamente 5 m de largo.",
  ],
  relatedRubroLinks: ["textil"],
  order: 1,
  },
  {
  id: "iecho-glsa",
  name: "iECHO GLSA",
  brand: "iECHO",
  family: "preparacion-corte",
  subgroup: "corte-multicapa",
  shortDescription: "Sistema automático de corte multicapa con herramienta oscilante EOT, espesores de hasta 75 mm y áreas de trabajo configurables.",
  longDescription: "La iECHO GLSA es una mesa de corte automático multicapa orientada a producción textil en volumen. Equipada con herramienta oscilante eléctrica EOT de alta frecuencia, puede trabajar con materiales suaves de hasta 75 mm de espesor y alcanzar una velocidad máxima de 500 mm/s. Integra detección inteligente de fallas, corrección automática de cuchillas, enfriamiento de herramienta, compensación por desgaste y control de frecuencia del vacío. Puede evaluarse para plantas de confección, tapicería, automoción y otros entornos que buscan reemplazar procesos manuales, reducir mano de obra y mejorar la consistencia del corte.",
  metaDescription: "Mesa de corte multicapa con herramienta EOT, espesores de hasta 75 mm, velocidad de 500 mm/s y áreas configurables.",
  image: `${imageBase}/iecho-glsa-corte-multicapa-textil.webp`,
  video: "https://www.youtube.com/embed/HZ-hMPhNh_o",
  pdf: `${pdfBase}/iECHO-GLSA.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Corte multicapa textil",
  text: "Permite cortar varias capas de materiales suaves con un espesor total de hasta 75 mm.",
  },
  {
  title: "Confección industrial",
  text: "Puede integrarse en líneas de producción de indumentaria que requieren automatización y repetibilidad.",
  },
  {
  title: "Tapicería y mobiliario",
  text: "Resulta útil para cortar telas y materiales destinados a muebles, sillones y productos tapizados.",
  },
  {
  title: "Interior automotriz",
  text: "Puede evaluarse para piezas textiles y materiales flexibles utilizados en asientos y revestimientos interiores.",
  },
  {
  title: "Artículos de cuero y marroquinería",
  text: "Permite procesar materiales blandos empleados en accesorios, bolsos y productos similares.",
  },
  {
  title: "Producción de patrones complejos",
  text: "El control digital facilita el corte preciso de piezas con geometrías variables y repetitivas.",
  },
  ],
  features: [
  {
  title: "Herramienta oscilante EOT",
  text: "Utiliza una herramienta oscilante eléctrica de alta frecuencia para cortar materiales suaves con precisión.",
  },
  {
  title: "Espesor de hasta 75 mm",
  text: "Está preparada para procesar capas de material con un espesor máximo declarado de 75 mm.",
  },
  {
  title: "Velocidad máxima de 500 mm/s",
  text: "Alcanza una velocidad de corte de hasta 500 mm/s.",
  },
  {
  title: "Áreas de corte configurables",
  text: "Ofrece anchos de 160, 200 o 220 cm y largos de 180 o 250 cm, con opciones personalizables.",
  },
  {
  title: "Corrección y compensación automática",
  text: "Ajusta el modo de corte y compensa el desgaste de la cuchilla para mantener la precisión.",
  },
  {
  title: "Vacío de frecuencia variable",
  text: "Regula automáticamente la fuerza de succión para estabilizar el material y reducir el consumo energético.",
  },
  {
  title: "Diagnóstico inteligente",
  text: "Inspecciona el funcionamiento de las cuchillas y permite almacenar datos para revisión técnica.",
  },
  ],
  consultationNotes: [
  "Tipo de material y aplicación final.",
  "Cantidad de capas y espesor total requerido.",
  "Área de corte necesaria en ancho y largo.",
  "Volumen diario de producción.",
  "Disponibilidad eléctrica monofásica de 220 V y trifásica de 380 V.",
  "Necesidad de integración con software y flujo de preparación de archivos.",
  ],
  relatedRubroLinks: ["textil"],
  order: 2,
  },

  /* =======================================================
     UNIKONEX — CORTE LÁSER
     ======================================================= */

  {
  id: "unikonex-serie-ul-vd",
  name: "Unikonex Serie UL-VD",
  brand: "Unikonex",
  family: "preparacion-corte",
  subgroup: "corte-laser-textil",
  shortDescription: "Serie de equipos láser textiles con reconocimiento por cámara DSLR, doble eje X y dos cabezales independientes para corte automatizado de piezas impresas.",
  longDescription: "La Unikonex Serie UL-VD está desarrollada para el corte láser de textiles impresos digitalmente. Su sistema de visión mediante cámara DSLR reconoce automáticamente el contorno de las piezas y guía el corte con precisión, reduciendo la intervención manual. La línea utiliza un sistema de movimiento con doble eje X y dos cabezales láser independientes, con modelos adaptados a diferentes niveles de producción. La versión UL-VD180250 Ultra incorpora guías lineales en todos los ejes, transmisión por cremallera y piñón de precisión, lubricación automática y un sistema óptico refrigerado de forma independiente. Puede evaluarse para plantas de indumentaria deportiva, swimwear, ciclismo, running, disfraces y producción de banderas que necesitan automatizar el corte de patrones impresos.",
  metaDescription: "Serie de corte láser textil con cámara DSLR, doble eje X y producción estimada de hasta 300 remeras por hora.",
  image: `${imageBase}/unikonex-ul-vd.webp`,
  video: "https://www.youtube.com/embed/6T3Ehfda31U",
  pdf: `${pdfBase}/Unikonex-Serie-UL-VD.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Indumentaria deportiva",
  text: "Permite cortar automáticamente paneles impresos para conjuntos de fútbol y otras prendas deportivas.",
  },
  {
  title: "Ciclismo y running",
  text: "Puede procesar piezas textiles impresas para indumentaria técnica de ciclismo, atletismo y running.",
  },
  {
  title: "Trajes de baño",
  text: "Resulta útil para cortar patrones impresos destinados a swimwear y prendas textiles ajustadas.",
  },
  {
  title: "Disfraces y vestuario",
  text: "El reconocimiento de contornos facilita el corte de piezas con formas complejas y diseños variables.",
  },
  {
  title: "Banderas y banderines",
  text: "Puede utilizarse para cortar materiales textiles impresos destinados a banderas, banderines y señalización.",
  },
  {
  title: "Producción automatizada de remeras",
  text: "La serie está orientada a líneas que necesitan procesar panel frontal, panel trasero y mangas con menor intervención manual.",
  },
  ],
  features: [
  {
  title: "Reconocimiento por cámara DSLR",
  text: "Detecta automáticamente el contorno de los patrones impresos para guiar el corte.",
  },
  {
  title: "Doble eje X y dos cabezales láser",
  text: "Utiliza dos cabezales independientes para aumentar la productividad y distribuir el trabajo de corte.",
  },
  {
  title: "Tres configuraciones disponibles",
  text: "La serie incluye los modelos UL-VD180150, UL-VD180250 y UL-VD180250 Ultra.",
  },
  {
  title: "Producción de hasta 300 remeras por hora",
  text: "La versión Ultra alcanza una producción estimada de 300 remeras por hora sobre un layout estándar y condiciones estables.",
  },
  {
  title: "Velocidad de hasta 2000 mm/s",
  text: "La versión Ultra ofrece una velocidad máxima de corte de hasta 2000 mm/s y una velocidad recomendada de 600 a 1500 mm/s.",
  },
  {
  title: "Potencia láser configurable",
  text: "Los modelos trabajan con dos tubos de 130 W, 150 W o 200 W, según la configuración seleccionada.",
  },
  {
  title: "Arquitectura industrial en versión Ultra",
  text: "Incorpora guías lineales, transmisión por cremallera y piñón, lubricación centralizada y refrigeración independiente para óptica y tubos láser.",
  },
  ],
  consultationNotes: [
  "Tipo de prenda o aplicación textil a cortar.",
  "Volumen horario estimado de producción.",
  "Área efectiva de corte requerida.",
  "Tipo, espesor y comportamiento del material frente al láser.",
  "Necesidad de reconocimiento automático de contornos impresos.",
  "Espacio, alimentación eléctrica y sistema de extracción disponibles.",
  ],
  relatedRubroLinks: ["textil"],
  order: 1,
  },

  /* =======================================================
     DIJI — SUBLIMACIÓN Y TIZADAS
     ======================================================= */

  {
  id: "diji-serie-tx",
  name: "DIJI Serie TX",
  brand: "DIJI",
  family: "preparacion-corte",
  subgroup: "impresion-tizadas",
  shortDescription: "Serie de plotters inkjet para impresión de tizadas en papel, con anchos de hasta 250 cm, resolución de 600 dpi y velocidad de hasta 90 m/h.",
  longDescription: "La DIJI Serie TX es una familia de plotters desarrollada para imprimir tizadas sobre papel dentro de procesos de confección y corte textil. Está disponible en anchos máximos de 170, 190, 210, 230 y 250 cm, utiliza cabezal HP45 de un color y alcanza una velocidad de hasta 90 m/h con resolución de 600 dpi. Incorpora retoma automática de impresión, cola de archivos, limpieza automática y alimentación frontal con sensor infrarrojo y servocontrol de bucle cerrado. Puede evaluarse para talleres de indumentaria, salas de corte y plantas textiles que necesitan imprimir moldes y marcadas con continuidad, precisión y menor supervisión del operador.",
  metaDescription: "Plotter de tizadas para papel con anchos de hasta 250 cm, resolución de 600 dpi, velocidad de 90 m/h y cabezal HP45.",
  image: `${imageBase}/dj-tx-plotter-tizadas.webp`,
  video: "https://www.youtube.com/embed/8orb3KDsS7Y",
  pdf: `${pdfBase}/DIJI-Serie-TX.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Impresión de tizadas textiles",
  text: "Permite imprimir sobre papel las marcadas utilizadas para organizar el corte de piezas de confección.",
  },
  {
  title: "Preparación para corte manual",
  text: "Puede utilizarse para generar patrones impresos que luego se colocan sobre las capas de tela.",
  },
  {
  title: "Salas de corte industrial",
  text: "Resulta útil para plantas textiles que necesitan producir tizadas de manera continua para diferentes órdenes de trabajo.",
  },
  {
  title: "Patrones de gran ancho",
  text: "La gama ofrece configuraciones de hasta 250 cm para adaptarse a distintos anchos de mesa y material.",
  },
  {
  title: "Producción de moldes en papel",
  text: "Puede evaluarse para imprimir piezas, moldes y referencias de corte en formatos HGPL y HGPL-2.",
  },
  {
  title: "Flujos de trabajo continuos",
  text: "La cola automática y la función de retoma ayudan a sostener la producción sin perder el archivo ante una interrupción.",
  },
  ],
  features: [
  {
  title: "Cinco anchos disponibles",
  text: "La serie incluye los modelos TX-1700, TX-1900, TX-2100, TX-2300 y TX-2500.",
  },
  {
  title: "Velocidad de hasta 90 m/h",
  text: "Alcanza una velocidad declarada de impresión de hasta 90 metros por hora.",
  },
  {
  title: "Resolución de 600 dpi",
  text: "Trabaja con una resolución de 600 dpi para representar líneas y detalles de las tizadas.",
  },
  {
  title: "Cabezal HP45",
  text: "Utiliza cartuchos HP45 de un color e incorpora limpieza automática.",
  },
  {
  title: "Retoma automática",
  text: "Permite continuar la impresión desde el punto de interrupción sin reiniciar el archivo completo.",
  },
  {
  title: "Control inteligente del papel",
  text: "Integra alimentación frontal, posicionamiento por sensor infrarrojo y servocontrol de bucle cerrado.",
  },
  {
  title: "Interfaz y formatos",
  text: "Cuenta con conexión USB 2.0, panel de control simple y compatibilidad con archivos HGPL y HGPL-2.",
  },
  ],
  consultationNotes: [
  "Ancho máximo requerido para las tizadas.",
  "Volumen diario o mensual de archivos a imprimir.",
  "Software de moldería y formatos de salida utilizados.",
  "Tipo y gramaje del papel previsto.",
  "Disponibilidad eléctrica de 110 V o 220 V.",
  "Necesidad de integración con mesas de extendido y corte.",
  ],
  relatedRubroLinks: ["textil"],
  order: 1,
  },

  /* =======================================================
     PENGDA — CALANDRAS
     ======================================================= */

  {
  id: "pengda-serie-s",
  name: "Pengda Serie S",
  brand: "Pengda",
  family: "sublimacion",
  subgroup: "calandras",
  shortDescription: "Serie de calandras compactas con mesa de trabajo, tambor calefaccionado por aceite y anchos de 1200 o 1600 mm.",
  longDescription: "La Pengda Serie S es una línea de calandras para transferencia térmica por sublimación, disponible en los modelos PD-1200S y PD-1600S. Su diseño compacto permite trabajar en configuraciones rollo a rollo, rollo a pieza y pieza a pieza, adaptándose a diferentes flujos de producción textil. El sistema utiliza un tambor calefaccionado por aceite con resistencias eléctricas y ofrece velocidades regulables de 0,5 a 5,4 m/min. Incorpora mesa de trabajo, pantalla táctil, temporizador de enfriamiento automático y controles de velocidad, temperatura, tensión y presión. Puede evaluarse para talleres de sublimación, productores de indumentaria y empresas de decoración textil que necesitan una solución versátil para transferencias de ancho medio.",
  metaDescription: "Calandras de sublimación con mesa, anchos de 1200 o 1600 mm, tambor con aceite y velocidad de hasta 5,4 m/min.",
  image: `${imageBase}/Pengda-serie-s-calandras.webp`,
  video: "https://www.youtube.com/embed/dKm-nwWwlVI",
  pdf: `${pdfBase}/Pengda-Serie-S.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Transferencia rollo a rollo",
  text: "Permite transferir diseños desde un rollo de papel impreso hacia un rollo continuo de tela.",
  },
  {
  title: "Transferencia rollo a pieza",
  text: "Puede utilizarse para transferir desde papel en rollo hacia piezas textiles previamente cortadas.",
  },
  {
  title: "Transferencia pieza a pieza",
  text: "Admite trabajos con piezas individuales de papel impreso y piezas de tela.",
  },
  {
  title: "Indumentaria sublimada",
  text: "Resulta útil para prendas, moda deportiva y otros productos textiles compatibles con sublimación.",
  },
  {
  title: "Textiles para el hogar",
  text: "Puede evaluarse para cortinas, mantelería, almohadones y otros artículos decorativos.",
  },
  {
  title: "Producción textil de formato medio",
  text: "Los modelos de 1200 y 1600 mm permiten adaptarse a diferentes anchos de material y volúmenes de trabajo.",
  },
  ],
  features: [
  {
  title: "Dos anchos de trabajo",
  text: "La serie incluye el modelo PD-1200S de 1200 mm y el PD-1600S de 1600 mm.",
  },
  {
  title: "Velocidad regulable",
  text: "Trabaja en un rango de 0,5 a 5,4 m/min.",
  },
  {
  title: "Tambor calefaccionado por aceite",
  text: "Combina aceite térmico y resistencias eléctricas para mantener una transferencia uniforme.",
  },
  {
  title: "Mesa de trabajo incluida",
  text: "Integra una mesa para facilitar operaciones rollo a pieza y pieza a pieza.",
  },
  {
  title: "Control táctil",
  text: "Permite configurar velocidad, temperatura, tensión y presión desde una pantalla táctil.",
  },
  {
  title: "Enfriamiento automático",
  text: "Incorpora temporizador de enfriamiento para acompañar la detención controlada del equipo.",
  },
  {
  title: "Alineación automática opcional",
  text: "Puede configurarse con sistema automático de alineación del fieltro.",
  },
  ],
  consultationNotes: [
  "Ancho máximo de los materiales a transferir.",
  "Sistema de trabajo requerido: rollo a rollo, rollo a pieza o pieza a pieza.",
  "Volumen diario o mensual estimado de producción.",
  "Velocidad necesaria para el flujo productivo.",
  "Disponibilidad eléctrica trifásica de 220 V.",
  "Espacio disponible según el modelo PD-1200S o PD-1600S.",
  ],
  relatedRubroLinks: ["textil"],
  order: 1,
  },
  {
  id: "pengda-serie-65",
  name: "Pengda Serie 65",
  brand: "Pengda",
  family: "sublimacion",
  subgroup: "calandras",
  shortDescription: "Serie de calandras para sublimación con anchos de 1600 o 1800 mm, tambor calefaccionado por aceite y velocidades de hasta 5 m/min.",
  longDescription: "La Pengda Serie 65 es una familia de calandras para transferencia térmica por sublimación, disponible en los modelos PD-6502, PD-6503 y PD-6506. Está diseñada para trabajar en modalidades rollo a rollo, rollo a pieza y pieza a pieza, adaptándose a producciones textiles de volumen limitado o medio. Utiliza un sistema de calefacción mediante tambor con aceite y resistencias eléctricas, con diámetros de cilindro de 260, 320 o 500 mm y velocidades de hasta 5 m/min según el modelo. Incorpora pantalla táctil y control neumático de tensión y presión. Puede evaluarse para talleres de sublimación, productores de indumentaria y empresas de decoración textil que necesitan una solución modular y configurable.",
  metaDescription: "Calandras de sublimación de 1600 o 1800 mm, con tambor de aceite, control neumático y velocidades de hasta 5 m/min.",
  image: `${imageBase}/pengda-serie-65-recorte.webp`,
  video: "https://www.youtube.com/embed/nIkvc_2jpPg",
  pdf: `${pdfBase}/Pengda-Serie-65.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Transferencia rollo a rollo",
  text: "Permite transferir diseños desde papel impreso en rollo hacia material textil continuo.",
  },
  {
  title: "Transferencia rollo a pieza",
  text: "Puede utilizarse para transferir desde papel en rollo hacia piezas textiles previamente cortadas.",
  },
  {
  title: "Transferencia pieza a pieza",
  text: "Admite trabajos con piezas individuales de papel impreso y piezas textiles, incluso con formas especiales.",
  },
  {
  title: "Indumentaria sublimada",
  text: "Resulta útil para prendas, moda deportiva y otros productos textiles compatibles con sublimación.",
  },
  {
  title: "Accesorios y artículos textiles",
  text: "Puede evaluarse para bolsos, mochilas, complementos y productos personalizados.",
  },
  {
  title: "Producciones de volumen limitado",
  text: "Su diseño compacto y modular resulta adecuado para talleres que necesitan flexibilidad entre diferentes formatos de trabajo.",
  },
  ],
  features: [
  {
  title: "Tres configuraciones disponibles",
  text: "La serie incluye los modelos PD-6502, PD-6503 y PD-6506 con cilindros de 260, 320 y 500 mm.",
  },
  {
  title: "Anchos de 1600 o 1800 mm",
  text: "Está disponible en dos anchos de trabajo para adaptarse a diferentes materiales y aplicaciones.",
  },
  {
  title: "Velocidad de hasta 5 m/min",
  text: "El modelo PD-6506 alcanza hasta 5 m/min, mientras que las otras versiones llegan a 2,6 o 3 m/min.",
  },
  {
  title: "Tambor calefaccionado por aceite",
  text: "Combina aceite térmico y resistencias eléctricas para mantener una transferencia uniforme.",
  },
  {
  title: "Control neumático",
  text: "Permite ajustar tensión y presión con mayor precisión durante el proceso de transferencia.",
  },
  {
  title: "Pantalla táctil",
  text: "Facilita la configuración de velocidad, temperatura, tensión y presión.",
  },
  {
  title: "Opcionales de producción",
  text: "Puede incorporar cinta transportadora, recolección de papel en mesa y sistema de tensión.",
  },
  ],
  consultationNotes: [
  "Ancho máximo de los materiales a transferir.",
  "Sistema de trabajo requerido: rollo a rollo, rollo a pieza o pieza a pieza.",
  "Volumen diario o mensual estimado de producción.",
  "Velocidad y diámetro de cilindro necesarios.",
  "Opcionales requeridos para alimentación, tensión y recolección.",
  "Disponibilidad eléctrica trifásica de 380 V.",
  ],
  relatedRubroLinks: ["textil"],
  order: 2,
  },
];
