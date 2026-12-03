import { sagaSerieAsc } from "./familiasRecuperadas.js";
import { nuevosPackaging } from "./modelosOficiales2026.js";

const imageBase = "/images/equipos/packaging";
const pdfBase = "/pdfs/equipos";

export const equiposPackaging = [
  ...nuevosPackaging,
  { ...sagaSerieAsc, family: "troquelado-digital", subgroup: "mesas-carga-automatica" },
  {
    id: "flora-roc-880", name: "Flora ROC 880", brand: "Flora",
    family: "impresion-packaging", subgroup: "inkjet-hoja-bobina",
    shortDescription: "Prensa inkjet digital de bobina para producción de packaging a color.",
    longDescription: "La Flora ROC 880 es una prensa inkjet digital de alimentación en bobina orientada a packaging impreso a color. Trabaja con tintas pigmentadas a base de agua y permite evaluar la producción de estuches y otras aplicaciones compatibles con impresión digital de datos variables.",
    metaDescription: "Flora ROC 880: prensa inkjet digital de bobina para packaging impreso a color.",
    image: `${imageBase}/daniel-moras-flora-roc-880.webp`, video: null, pdf: null, pageReady: true, featured: false,
    applications: [
      { title: "Estuches impresos", text: "Producción de estuches y piezas de packaging sobre papel compatible." },
      { title: "Diseños variables", text: "Impresión digital para trabajos con cambios de diseño y tiradas adaptables." },
    ],
    features: [
      { title: "Ancho", text: "Un distribuidor de Flora indica 916 mm de impresión y hasta 940 mm de banda; confirmar la configuración local." },
      { title: "Velocidad", text: "Publicaciones especializadas informan hasta 160 m/min en modo estándar y 80 m/min en máxima calidad; confirmar las condiciones de la unidad ofrecida." },
      { title: "Resolución y tinta", text: "La documentación disponible indica hasta 1200 × 1200 dpi y tintas pigmentadas a base de agua; confirmar la versión local." },
    ],
    consultationNotes: ["Material, gramaje y ancho de bobina.", "Volumen, calidad y velocidad requeridos."],
    relatedRubroLinks: ["packaging"], order: 50,
  },
  /* =======================================================
     IMPRESIÓN PARA PACKAGING
     ======================================================= */
  {
  id: "flora-c25h-pro",
  name: "Flora C25h Pro",
  brand: "Flora",
  family: "impresion-packaging",
  subgroup: "multi-pass-packaging",
  shortDescription: "Impresora inkjet digital multipass para cartón corrugado, con impresión CMYK, ancho de hasta 2500 mm y productividad de hasta 1200 m²/h.",
  longDescription: "La Flora C25h Pro es una impresora inkjet digital multipass desarrollada para impresión directa sobre cartón corrugado y otros materiales de packaging rígido. Utiliza tecnología inkjet piezoeléctrica DOD con escala de grises de 4 niveles, tintas pigmentadas a base de agua y configuración CMYK. Ofrece un ancho máximo de impresión de 2500 mm y diferentes modos de productividad según la cantidad de pasadas, alcanzando hasta 1200 m²/h en una pasada. Puede evaluarse para fabricantes de cajas, displays, embalajes y convertidores que necesitan producir tiradas cortas, múltiples diseños y trabajos de gran formato sin recurrir a formas impresoras convencionales.",
  metaDescription: "Impresora inkjet Flora C25h Pro para cartón corrugado, hasta 2500 mm de ancho y productividad de hasta 1200 m²/h.",
  image: `${imageBase}/c25h-pro-flora-impresora-packaging.webp`,
  video: "https://www.youtube.com/embed/aeQl3HYUnbc",
  pdf: `${pdfBase}/Flora-C25h-Pro.pdf`,
  pageReady: true,
  featured: true,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Cajas de cartón corrugado",
  text: "Permite imprimir directamente sobre planchas de cartón corrugado para embalajes, cajas de transporte y packaging secundario.",
  },
  {
  title: "Displays y exhibidores",
  text: "Puede utilizarse para producir displays promocionales y estructuras de exhibición impresas a color.",
  },
  {
  title: "Packaging de tiradas cortas",
  text: "Resulta útil para trabajos con múltiples diseños, campañas, versiones regionales o producciones bajo demanda.",
  },
  {
  title: "Cajas promocionales",
  text: "Permite desarrollar embalajes gráficos para lanzamientos, promociones y series limitadas.",
  },
  {
  title: "Impresión sobre distintos cartones",
  text: "Puede trabajar con cartón amarillo, cartón blanco, kraft y cartón plegable dentro de los espesores admitidos.",
  },
  {
  title: "Producción de gran formato",
  text: "Su ancho de trabajo de hasta 2500 mm permite procesar piezas amplias para aplicaciones de packaging y exhibición.",
  },
  ],
  features: [
  {
  title: "Tecnología inkjet multipass",
  text: "Utiliza cabezales piezoeléctricos DOD con escala de grises de 4 niveles para impresión digital sobre cartón corrugado.",
  },
  {
  title: "Productividad configurable",
  text: "Alcanza hasta 1200 m²/h en 1 pasada, 600 m²/h en 2 pasadas, 400 m²/h en 3 pasadas y 300 m²/h en 4 pasadas.",
  },
  {
  title: "Resolución de impresión",
  text: "Ofrece una resolución máxima de hasta 600 x 1200 dpi.",
  },
  {
  title: "Tintas pigmentadas al agua",
  text: "Trabaja con tintas pigmentadas a base de agua en configuración CMYK y tanques de 2,5 litros por color.",
  },
  {
  title: "Formato de material",
  text: "Admite piezas de hasta 2500 x 1350 mm con alimentación automática y hasta 2500 x 2500 mm mediante carga manual.",
  },
  {
  title: "Transporte por vacío",
  text: "Incorpora mesa de vacío y cinta industrial para estabilizar el material durante el avance y la impresión.",
  },
  {
  title: "Automatización de alimentación",
  text: "Puede incorporar alimentación automática para materiales de 500 a 2500 mm y sistema de apilado automático opcional.",
  },
  ],
  consultationNotes: [
  "Tipo de cartón o sustrato y espesor habitual de producción.",
  "Formato máximo de las piezas a imprimir.",
  "Volumen mensual y productividad requerida.",
  "Calidad de impresión esperada y cantidad de pasadas necesarias.",
  "Necesidad de alimentación automática, doble línea o apilado opcional.",
  "Espacio, alimentación trifásica y aire comprimido disponibles para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 1,
  },
  {
  id: "diji-dj-epa3-uv",
  name: "DIJI DJ-EPA3+ UV",
  brand: "DIJI",
  family: "impresion-packaging",
  subgroup: "inkjet-hoja-bobina",
  shortDescription: "Impresora digital UV single-pass para impresión directa sobre plásticos, films, bolsas, sobres y otros materiales rígidos o flexibles.",
  longDescription: "La DIJI DJ-EPA3+ UV es una impresora digital UV single-pass orientada a la impresión directa sobre materiales plásticos, sintéticos, films, bolsas laminadas, sobres y otras aplicaciones de packaging. Utiliza cabezales Ricoh GENS, tintas UV CMYK y una configuración escalable de 2 a 12 cabezales según las necesidades productivas. Su sistema permite trabajar a velocidades de hasta 48 m/min, con curado UV inmediato, mesa de vacío y alimentador automático opcional. Puede evaluarse para empresas de packaging, convertidores y productores que buscan incorporar personalización digital, tiradas variables y producción directa sobre materiales rígidos o flexibles.",
  metaDescription: "Impresora UV single-pass DIJI DJ-EPA3+ UV para plásticos, films y packaging, con velocidades de hasta 48 m/min.",
  image: `${imageBase}/diji-dj-epa3.webp`,
  video: "https://www.youtube.com/embed/hVRwzQ0ziYE",
  pdf: `${pdfBase}/DIJI-DJ-EPA3-UV.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Bolsas plásticas personalizadas",
  text: "Permite imprimir diseños a color directamente sobre bolsas y materiales plásticos compatibles.",
  },
  {
  title: "Envases flexibles y sobres laminados",
  text: "Puede utilizarse para personalizar films, sobres y otros materiales flexibles dentro del formato admitido.",
  },
  {
  title: "Packaging promocional",
  text: "Resulta útil para campañas, ediciones especiales y producciones con diseños variables o personalizados.",
  },
  {
  title: "Etiquetas sintéticas",
  text: "Puede imprimir sobre materiales sintéticos para aplicaciones de identificación y packaging.",
  },
  {
  title: "Productos plásticos personalizados",
  text: "Admite impresión directa sobre piezas y materiales plásticos de hasta 108 mm de altura.",
  },
  {
  title: "Producción digital de alta velocidad",
  text: "El sistema single-pass permite procesar grandes volúmenes con impresión y curado UV en una sola pasada.",
  },
  ],
  features: [
  {
  title: "Tecnología single-pass",
  text: "Imprime en una sola pasada para sostener un flujo continuo de producción y reducir tiempos de proceso.",
  },
  {
  title: "Configuración escalable de cabezales",
  text: "Puede configurarse con entre 2 y 12 cabezales Ricoh GENS según el ancho y las necesidades de producción.",
  },
  {
  title: "Velocidad ajustable",
  text: "Trabaja en rangos de hasta 48 m/min, 24 m/min o 12 m/min según la configuración de resolución.",
  },
  {
  title: "Resoluciones disponibles",
  text: "Ofrece modos de impresión de 300 x 300, 300 x 600 y 300 x 1200 dpi.",
  },
  {
  title: "Ancho de impresión personalizable",
  text: "El ancho de impresión puede configurarse entre 54 y 324 mm, según las necesidades del proyecto.",
  },
  {
  title: "Curado UV inmediato",
  text: "Integra lámparas UV y sistema de refrigeración por agua para fijar la tinta durante el proceso.",
  },
  {
  title: "Automatización y control",
  text: "Incluye sensores de nivel de tinta, conteo de impresiones, limpieza automática, mesa de vacío y control mediante computadora industrial con pantalla táctil.",
  },
  ],
  consultationNotes: [
  "Tipo de material rígido o flexible que se necesita imprimir.",
  "Ancho y altura máxima de los productos o piezas.",
  "Velocidad y resolución requeridas para la producción.",
  "Necesidad de alimentador automático y nivel de automatización esperado.",
  "Volumen mensual, cantidad de diseños y grado de personalización.",
  "Espacio, alimentación eléctrica y condiciones de refrigeración disponibles para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 2,
  },
  {
  id: "diji-dj-epa3-pro",
  name: "DIJI DJ-EPA3+ PRO",
  brand: "DIJI",
  family: "impresion-packaging",
  subgroup: "inkjet-hoja-bobina",
  shortDescription: "Sistema digital single-pass para impresión automática de packaging sobre materiales absorbentes, con alimentación, impresión y recolección en línea.",
  longDescription: "La DIJI DJ-EPA3+ PRO es una solución de impresión digital single-pass orientada a packaging personalizado sobre materiales absorbentes como papel y cartón. Integra alimentación automática por fricción, impresión y recolección en una sola línea, con cabezales Epson A3+, tintas a base de agua o pigmentadas y configuración CMYK. Puede alcanzar velocidades de hasta 48 m/min y resoluciones de hasta 1200 x 1600 dpi, con un ancho de impresión de 329 mm personalizable. Puede evaluarse para empresas que producen bolsas, cajas, vasos, sobres, estuches, material POP y otras piezas de packaging en tiradas cortas o medianas con cambios frecuentes de diseño.",
  metaDescription: "Sistema single-pass DIJI DJ-EPA3+ PRO para packaging en papel y cartón, hasta 48 m/min y resolución de hasta 1200 x 1600 dpi.",
  image: `${imageBase}/diji-dj-epa3-pro.webp`,
  video: "https://www.youtube.com/embed/yC041th5S9c",
  pdf: `${pdfBase}/DIJI-DJ-EPA3-PRO.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Vasos de papel personalizados",
  text: "Permite imprimir diseños directamente sobre vasos y otras piezas absorbentes compatibles con la altura admitida por el sistema.",
  },
  {
  title: "Bolsas de papel o tela",
  text: "Puede utilizarse para personalizar bolsas de compras y otras piezas planas o plegables.",
  },
  {
  title: "Cajas de cartón corrugado",
  text: "Resulta adecuada para impresión digital sobre cajas y piezas de cartón absorbente dentro del formato admitido.",
  },
  {
  title: "Sobres y estuches especiales",
  text: "Permite producir sobres, estuches y piezas de packaging con cambios rápidos de diseño.",
  },
  {
  title: "Material POP",
  text: "Puede evaluarse para producir piezas promocionales y merchandising sobre materiales absorbentes.",
  },
  {
  title: "Series limitadas y packaging personalizado",
  text: "El flujo digital facilita tiradas cortas y medianas sin necesidad de cambiar placas ni clichés entre diseños.",
  },
  ],
  features: [
  {
  title: "Tecnología single-pass",
  text: "Imprime en una sola pasada dentro de un flujo que integra alimentación automática y recolección de las piezas terminadas.",
  },
  {
  title: "Velocidad de producción",
  text: "Trabaja en rangos ajustables de hasta 48 m/min, 24 m/min o 12 m/min según la configuración de calidad.",
  },
  {
  title: "Alta resolución",
  text: "Ofrece modos de impresión de 1200 x 400, 1200 x 800 y hasta 1200 x 1600 dpi.",
  },
  {
  title: "Cabezales Epson A3+",
  text: "Puede configurarse con entre 1 y 10 cabezales Epson A3+ según las necesidades de ancho y producción.",
  },
  {
  title: "Tintas para materiales absorbentes",
  text: "Trabaja con tintas a base de agua o pigmentadas en configuración CMYK para papel, cartón y otros sustratos absorbentes.",
  },
  {
  title: "Altura de impresión ajustable",
  text: "Admite materiales de hasta 30 cm de altura, con un ancho de impresión de 329 mm personalizable.",
  },
  {
  title: "Configuración de transporte",
  text: "La cinta transportadora está disponible en largos de 800, 1300, 1600, 2000, 3000 o 4000 mm.",
  },
  ],
  consultationNotes: [
  "Tipo de producto y material absorbente que se necesita imprimir.",
  "Formato, ancho y altura máxima de las piezas.",
  "Velocidad y resolución requeridas para la producción.",
  "Volumen mensual y cantidad de diseños o versiones.",
  "Configuración de alimentación y largo de cinta transportadora necesarios.",
  "Espacio, alimentación eléctrica y condiciones operativas disponibles para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 3,
  },
  {
  id: "diji-dj-epa3",
  name: "DIJI DJ-EPA3+",
  brand: "DIJI",
  family: "impresion-packaging",
  subgroup: "inkjet-hoja-bobina",
  shortDescription: "Impresora digital single-pass de alta precisión para packaging personalizado sobre papel, cartón y otros materiales absorbentes.",
  longDescription: "La DIJI DJ-EPA3+ es una impresora digital single-pass orientada a la producción de packaging personalizado sobre materiales absorbentes como papel, cartón y papel kraft. Utiliza cabezales Epson A3+ con tecnología micro piezoeléctrica, tintas a base de agua o pigmentadas y configuración CMYK. Puede alcanzar velocidades de hasta 48 m/min y resoluciones de hasta 2400 x 1600 dpi, con alimentación y avance mediante cinta transportadora. Puede evaluarse para empresas que necesitan producir cajas, bolsas, vasos, bandejas, estuches y otras piezas de packaging en tiradas cortas, medianas o personalizadas sin recurrir a clichés ni planchas.",
  metaDescription: "Impresora single-pass DIJI DJ-EPA3+ para packaging en papel y cartón, hasta 48 m/min y resolución de hasta 2400 x 1600 dpi.",
  image: `${imageBase}/diji-dj-epa3.webp`,
  video: "https://www.youtube.com/embed/4-IxtTVI2L0",
  pdf: `${pdfBase}/DIJI-DJ-EPA3.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Cajas para pizza y alimentos",
  text: "Permite imprimir diseños personalizados sobre cajas y otros envases de cartón absorbente.",
  },
  {
  title: "Vasos de papel personalizados",
  text: "Puede utilizarse para imprimir gráficos y marcas sobre vasos y otros productos compatibles con la altura admitida.",
  },
  {
  title: "Bolsas de papel kraft",
  text: "Resulta adecuada para personalizar bolsas de papel kraft, bolsas reutilizables y otros materiales absorbentes.",
  },
  {
  title: "Bandejas y estuches",
  text: "Puede imprimir sobre bandejas, estuches y piezas planas o conformadas dentro del formato de trabajo.",
  },
  {
  title: "Packaging para ecommerce y retail",
  text: "Facilita la producción de envases personalizados, series limitadas y diseños variables para marcas y comercios.",
  },
  {
  title: "Tiradas cortas y personalizadas",
  text: "El flujo digital permite cambiar de diseño sin utilizar clichés ni planchas, agilizando trabajos de baja y media cantidad.",
  },
  ],
  features: [
  {
  title: "Tecnología single-pass",
  text: "Imprime en una sola pasada para sostener un flujo continuo de producción sobre materiales absorbentes.",
  },
  {
  title: "Alta resolución",
  text: "Ofrece modos de impresión de 2400 x 400, 2400 x 800 y hasta 2400 x 1600 dpi.",
  },
  {
  title: "Velocidad ajustable",
  text: "Trabaja en rangos de hasta 48 m/min, 24 m/min o 12 m/min según la configuración de impresión.",
  },
  {
  title: "Cabezales Epson A3+",
  text: "Puede configurarse con entre 1 y 4 cabezales Epson A3+ según las necesidades de producción.",
  },
  {
  title: "Altura de impresión flexible",
  text: "Admite materiales de 0 a 200 mm de altura y ofrece un ancho de impresión de 329 mm personalizable.",
  },
  {
  title: "Tintas para papel y cartón",
  text: "Trabaja con tintas a base de agua o pigmentadas en configuración CMYK para materiales absorbentes.",
  },
  {
  title: "Control y conectividad",
  text: "Incluye computadora industrial con pantalla táctil y transmisión de datos mediante red Gigabit.",
  },
  ],
  consultationNotes: [
  "Tipo de producto y material absorbente que se necesita imprimir.",
  "Formato, ancho y altura máxima de las piezas.",
  "Velocidad y resolución requeridas para cada tipo de trabajo.",
  "Volumen mensual y cantidad de diseños o versiones.",
  "Ancho y largo de cinta transportadora necesarios para el flujo productivo.",
  "Espacio, alimentación eléctrica y condiciones operativas disponibles para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 4,
  },
  {
  id: "retrofit-monoprint-colorprint",
  name: "Monoprint | Colorprint",
  brand: "Industrial Inkjet",
  family: "impresion-packaging",
  subgroup: "motores-inkjet",
  shortDescription: "Motores inkjet single-pass retrofit para integrar impresión monocromática o CMYK en prensas flexográficas y líneas industriales existentes.",
  longDescription: "Los sistemas Retrofit Monoprint y Colorprint de Industrial Inkjet son motores de impresión inkjet single-pass diseñados para integrarse en prensas flexográficas y otras líneas de producción existentes. Monoprint permite imprimir en un solo color, incluyendo negro, rojo, blanco, barniz o tintas especiales, mientras que Colorprint ofrece configuración CMYK. La plataforma dispone de módulos con distintos anchos de impresión, resoluciones de 360 o 600 dpi y velocidades de 50 a 300 m/min. Puede evaluarse para convertidores de packaging y etiquetas que buscan incorporar impresión digital, datos variables, códigos, blanco, barniz o aplicaciones de seguridad sin reemplazar su equipamiento principal.",
  metaDescription: "Motores inkjet retrofit Monoprint y Colorprint para packaging y etiquetas, con impresión single-pass a un color o CMYK.",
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
  text: "Permite incorporar numeración, textos variables y códigos sobre una prensa de etiquetas existente.",
  },
  {
  title: "Packaging flexible",
  text: "Permite incorporar impresión inkjet digital sobre líneas de bobina para aplicaciones de packaging flexible.",
  },
  {
  title: "Packaging de cartón",
  text: "Los módulos pueden integrarse para imprimir datos, gráficos o contenidos variables sobre aplicaciones de cartón.",
  },
  {
  title: "Datos variables y codificación",
  text: "Permite imprimir numeración, textos, códigos de barras y otros contenidos variables directamente en línea.",
  },
  {
  title: "Impresión con blanco",
  text: "Monoprint puede configurarse con tinta blanca para aplicaciones sobre sustratos oscuros o transparentes.",
  },
  {
  title: "Tintas especiales y seguridad",
  text: "Puede trabajar con tintas especiales como fluorescentes UV o absorbentes de infrarrojos para aplicaciones específicas.",
  },
  {
  title: "Barniz digital",
  text: "Admite configuraciones para aplicar barniz directo o barniz de alto espesor sobre materiales alimentados por hojas o bobinas.",
  },
  {
  title: "Actualización de líneas existentes",
  text: "Permite agregar capacidades de impresión digital single-pass a prensas flexográficas y equipos industriales ya instalados.",
  },
  ],
  features: [
  {
  title: "Monoprint o Colorprint",
  text: "Monoprint trabaja a un solo color y Colorprint ofrece impresión en cuatro colores CMYK.",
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
  text: "Está disponible con cabezales KM1024i o KM1800i para integración en procesos productivos continuos.",
  },
  {
  title: "Amplia variedad de anchos",
  text: "Ofrece módulos desde 72 mm hasta 594 mm de ancho de impresión para diferentes formatos y configuraciones.",
  },
  {
  title: "Integración en prensas existentes",
  text: "Su diseño compacto está orientado a la instalación sobre prensas flexográficas y otras líneas industriales.",
  },
  {
  title: "Configuración personalizada",
  text: "El sistema puede adaptarse según el ancho, la tinta, el material y los requisitos específicos de cada proceso.",
  },
  ],
  consultationNotes: [
  "Tipo de prensa o línea de producción existente donde se integrará el motor.",
  "Ancho de impresión requerido y velocidad actual del proceso.",
  "Necesidad de impresión monocromática, CMYK, blanco, barniz o tinta especial.",
  "Tipo de sustrato y sistema de transporte disponible.",
  "Resolución, datos variables y requisitos de registro del trabajo.",
  "Espacio disponible y condiciones técnicas para la integración del sistema.",
  ],
  relatedRubroLinks: ["packaging", "etiquetas"],
  order: 5,
  },

  /* =======================================================
     TROQUELADO DIGITAL
     ======================================================= */

  {
  id: "iecho-pk1209-pro",
  name: "iECHO PK-1209 PRO",
  brand: "iECHO",
  family: "troquelado-digital",
  subgroup: "mesas-carga-automatica",
  shortDescription: "Mesa de corte digital para packaging, muestras y tiradas cortas, con corte, medio corte, trazado, marcado y posicionamiento automático por cámara CCD.",
  longDescription: "La iECHO PK-1209 PRO es una mesa de corte digital orientada a la producción personalizada, elaboración de muestras y tiradas cortas para la industria gráfica y de packaging. Permite realizar cortes completos, medios cortes, trazados y marcados sobre diferentes materiales, con un área de trabajo de 120 x 90 cm y una velocidad máxima de 1000 mm/s. Incorpora posicionamiento automático mediante cámara CCD, lectura de códigos de barras y herramientas intercambiables para adaptar el proceso a distintas aplicaciones. Puede evaluarse para empresas de packaging, centros de diseño, imprentas y desarrolladores de prototipos que necesitan producir muestras y piezas terminadas sin fabricar troqueles convencionales.",
  metaDescription: "Mesa de corte digital iECHO PK-1209 PRO para packaging y prototipos, con área de 120 x 90 cm y cámara CCD; consultar herramientas.",
  image: `${imageBase}/iecho-pk1209-troquelado-digital.webp`,
  video: "https://www.youtube.com/embed/aQVMYNpCiIU",
  pdf: `${pdfBase}/Iecho-PK-1209-PRO.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Prototipos de packaging",
  text: "Permite desarrollar muestras y prototipos de cajas, estuches y otras estructuras antes de iniciar la producción.",
  },
  {
  title: "Tiradas cortas",
  text: "Resulta adecuada para producciones personalizadas y cantidades reducidas sin necesidad de fabricar troqueles.",
  },
  {
  title: "Cartón corrugado y cartulinas",
  text: "Consultar los cartones compatibles con las herramientas y la versión seleccionadas.",
  },
  {
  title: "Materiales plásticos",
  text: "Consultar la compatibilidad de plásticos y su espesor con la versión y herramienta ofrecidas.",
  },
  {
  title: "Gráfica autoadhesiva",
  text: "Puede trabajar con sticker, vinilo y materiales reflectivos para aplicaciones gráficas y promocionales.",
  },
  {
  title: "Corte, medio corte y marcado",
  text: "La combinación de herramientas permite realizar diferentes operaciones de terminación sobre una misma pieza.",
  },
  ],
  features: [
  {
  title: "Área de corte",
  text: "Dispone de un área de trabajo de 120 x 90 cm para procesamiento de piezas y muestras de packaging.",
  },
  {
  title: "Velocidad y precisión",
  text: "Alcanza una velocidad máxima de 1000 mm/s y una precisión informada de ±0,1 mm.",
  },
  {
  title: "Herramienta oscilante EOT",
  text: "El folleto presenta EOT para la serie, pero la tabla la distingue en Pro Max. Confirmar herramientas y espesor admisible de la versión seleccionada.",
  },
  {
  title: "Posicionamiento por cámara CCD",
  text: "Utiliza una cámara CCD de alta definición para reconocer materiales impresos y realizar cortes de contorno con posicionamiento automático.",
  },
  {
  title: "Gestión de trabajos",
  text: "Admite lectura de códigos de barras y, como opción, escaneo de códigos QR para recuperar archivos de corte almacenados.",
  },
  {
  title: "Herramientas configurables",
  text: "Puede trabajar con herramientas UCT, KCT y de marcado, con opciones adicionales como V-Cut, PKT y herramienta de plegado.",
  },
  {
  title: "Compatibilidad de archivos",
  text: "Admite formatos de datos PLT, DXF y HP/GL para integrar los trabajos al flujo de corte digital.",
  },
  ],
  consultationNotes: [
  "Tipo de material y espesor máximo que se necesita procesar.",
  "Formato máximo de las piezas y área útil requerida.",
  "Operaciones necesarias: corte completo, medio corte, marcado, trazado o plegado.",
  "Volumen de muestras, prototipos o tiradas cortas a producir.",
  "Necesidad de herramientas opcionales o procesamiento de material en rollo.",
  "Confirmar EOT: el folleto la presenta para PK-1209 Pro, pero su tabla la distingue en la columna Pro Max.",
  "Espacio, alimentación eléctrica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 6,
  },
  {
  id: "iecho-pk0604-pk0705",
  name: "iECHO PK-0604 | PK-0705",
  brand: "iECHO",
  family: "troquelado-digital",
  subgroup: "mesas-carga-automatica",
  shortDescription: "Mesas de corte digital compactas para packaging, muestras y tiradas cortas, con corte, medio corte, trazado, marcado y posicionamiento automático.",
  longDescription: "La serie iECHO PK-0604 | PK-0705 está orientada a la producción personalizada, elaboración de muestras y tiradas cortas para la industria gráfica y de packaging. Estos equipos permiten realizar cortes completos, medios cortes, trazados y marcados mediante herramientas digitales, con posicionamiento automático por cámara CCD y gestión de trabajos mediante códigos de barras. Según la versión, ofrecen áreas de corte de 60 x 40 cm o 75 x 53 cm, velocidades de hasta 1000 mm/s y capacidad para procesar distintos materiales. Pueden evaluarse para empresas de packaging, estudios de diseño, imprentas y centros de prototipado que necesitan producir muestras y piezas personalizadas sin recurrir a troqueles convencionales.",
  metaDescription: "Mesas de corte digital iECHO PK-0604 y PK-0705 para packaging y prototipos, con cámara CCD y velocidad de hasta 1000 mm/s.",
  image: `${imageBase}/iecho-pk0604-pk0705.webp`,
  video: "https://www.youtube.com/embed/fsmZQEnX4P0",
  pdf: `${pdfBase}/PK0604-PK0705.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Prototipos de packaging",
  text: "Permiten desarrollar muestras de cajas, estuches y otras estructuras antes de iniciar una producción industrial.",
  },
  {
  title: "Tiradas cortas",
  text: "Resultan adecuadas para producciones personalizadas y cantidades reducidas sin necesidad de fabricar troqueles.",
  },
  {
  title: "Cartulinas y cartón",
  text: "Pueden procesar cartulina, cartón corrugado, cartón gris y otros materiales utilizados en packaging.",
  },
  {
  title: "Materiales plásticos",
  text: "Admiten aplicaciones sobre PVC, hojas plásticas, plástico ABS y corrugado plástico, según la configuración.",
  },
  {
  title: "Gráfica autoadhesiva",
  text: "Pueden trabajar con sticker, vinilo y materiales reflectivos para aplicaciones gráficas y promocionales.",
  },
  {
  title: "Corte, medio corte y marcado",
  text: "La combinación de herramientas permite realizar diferentes operaciones digitales sobre una misma pieza.",
  },
  ],
  features: [
  {
  title: "Dos áreas de corte",
  text: "La PK-0604 ofrece un área de 60 x 40 cm y la PK-0705 un área de 75 x 53 cm.",
  },
  {
  title: "Velocidad y precisión",
  text: "Alcanzan una velocidad máxima de 1000 mm/s y una precisión informada de ±0,1 mm.",
  },
  {
  title: "Herramientas de corte",
  text: "Las versiones estándar trabajan con UCT, KCT y herramienta de marcado, mientras que las versiones Plus incorporan también EOT.",
  },
  {
  title: "Espesor según configuración",
  text: "Las versiones estándar admiten materiales de hasta 2 mm y las versiones Plus, con herramienta EOT, hasta 6 mm.",
  },
  {
  title: "Posicionamiento por cámara CCD",
  text: "El sistema reconoce materiales impresos y permite realizar cortes automáticos de contorno con posicionamiento preciso.",
  },
  {
  title: "Gestión de tareas",
  text: "El escaneo de códigos de barras permite identificar y cargar rápidamente los trabajos de corte.",
  },
  {
  title: "Compatibilidad de archivos",
  text: "Admite formatos de datos PLT, DXT y HP/GL para integrar los trabajos al flujo de corte digital.",
  },
  ],
  consultationNotes: [
  "Formato máximo de las piezas y área de corte requerida.",
  "Tipo de material y espesor máximo que se necesita procesar.",
  "Necesidad de versión estándar o Plus con herramienta oscilante EOT.",
  "Operaciones requeridas: corte completo, medio corte, trazado o marcado.",
  "Volumen de muestras, prototipos o tiradas cortas a producir.",
  "Espacio, alimentación eléctrica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 7,
  },
  {
  id: "saga-sg-asf420",
  name: "Saga SG-ASF420",
  brand: "Saga",
  family: "troquelado-digital",
  subgroup: "mesas-carga-automatica",
  shortDescription: "Mesa de troquelado digital con carga automática para packaging, etiquetas y papelería, con cámara CCD, corte, hendido y apilado de salida.",
  longDescription: "La Saga SG-ASF420 es una mesa de troquelado digital con alimentación automática, orientada a la producción de packaging, etiquetas, calcomanías, tarjetas y papelería. Integra alimentación neumática, sujeción por vacío, posicionamiento mediante cámara CCD, lectura de marcas o códigos QR y un sistema de corte controlado por servomotor. Puede producir entre 2 y 6 hojas por minuto, según la complejidad del trabajo, y admite formatos de alimentación de hasta A2. Puede evaluarse para imprentas, convertidores y productores de packaging que necesitan automatizar tiradas cortas o medianas, reducir intervención manual y realizar corte, hendido y marcado sin utilizar troqueles convencionales.",
  metaDescription: "Mesa de troquelado digital Saga SG-ASF420 con carga automática, cámara CCD, formato A2 y producción de hasta 6 hojas por minuto.",
  image: `${imageBase}/saga-asf420-mesa-troquelado-corte.webp`,
  video: "https://www.youtube.com/embed/cnhA2w0KzsM",
  pdf: `${pdfBase}/Saga-SG-ASF420.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Cajas para packaging",
  text: "Permite cortar y hendir piezas para cajas, estuches y otras estructuras de packaging en tiradas cortas o medianas.",
  },
  {
  title: "Cartón corrugado",
  text: "Puede procesar piezas de cartón corrugado dentro de los formatos y gramajes admitidos por el sistema.",
  },
  {
  title: "Bolsas y sobres de papel",
  text: "Resulta útil para trabajos de corte y terminación sobre piezas de papel destinadas a bolsas, sobres y papelería.",
  },
  {
  title: "Etiquetas autoadhesivas",
  text: "Puede realizar corte digital sobre papel y vinilo autoadhesivo sin necesidad de fabricar troqueles.",
  },
  {
  title: "Tarjetas y piezas gráficas",
  text: "Permite producir tarjetas, calcomanías y otras aplicaciones gráficas con corte automatizado.",
  },
  {
  title: "Tiradas repetitivas automatizadas",
  text: "La alimentación neumática y el stacker de salida permiten sostener producciones continuas con menor intervención manual.",
  },
  ],
  features: [
  {
  title: "Carga automática",
  text: "Utiliza un sistema neumático de alimentación automática con capacidad aproximada para 1000 hojas, según el gramaje.",
  },
  {
  title: "Producción de hasta 6 hojas por minuto",
  text: "La velocidad de alimentación es de 2 a 6 hojas por minuto, dependiendo de la complejidad del corte.",
  },
  {
  title: "Posicionamiento por cámara CCD",
  text: "Reconoce marcas de corte y códigos QR para automatizar la identificación y alineación de los trabajos.",
  },
  {
  title: "Doble cabezal",
  text: "Dispone de dos cabezales y tres herramientas para operaciones de corte, hendido y marcado con lapicera.",
  },
  {
  title: "Formato A2",
  text: "Admite hojas de hasta 420 x 594 mm, con un área máxima de corte de 430 x 672 mm.",
  },
  {
  title: "Control de corte por servomotor",
  text: "Trabaja a velocidades de 100 a 700 mm/s y con presión de corte ajustable de 0 a 1900 gf.",
  },
  {
  title: "Apilado de salida",
  text: "El stacker admite una pila de hasta 18 cm, equivalente a unas 600 hojas según el gramaje.",
  },
  ],
  consultationNotes: [
  "Tipo de material y gramaje máximo que se necesita procesar.",
  "Formato de hoja y dimensiones de las piezas terminadas.",
  "Operaciones requeridas: corte, hendido o marcado.",
  "Volumen de producción y cantidad estimada de hojas por trabajo.",
  "Necesidad de lectura mediante marcas de registro o códigos QR.",
  "Espacio, alimentación eléctrica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 8,
  },

  /* =======================================================
     CORTE Y TERMINACIÓN
     ======================================================= */

  {
  id: "iecho-ak4",
  name: "iECHO AK4",
  brand: "iECHO",
  family: "corte-terminacion",
  subgroup: "corte-digital-industrial",
  shortDescription: "Sistema de corte digital industrial de gran formato, con sujeción por vacío, velocidad de hasta 1500 mm/s y capacidad para materiales de hasta 50 mm de espesor.",
  longDescription: "La iECHO AK4 es una plataforma de corte digital industrial desarrollada para aplicaciones de gran formato y procesos de terminación que requieren velocidad, precisión y capacidad para trabajar con materiales de distintos espesores. Está disponible en configuraciones con áreas de corte de 2500 x 1600 mm y 2500 x 2100 mm, utiliza sistema de sujeción por vacío y alcanza velocidades de hasta 1500 mm/s. Con una capacidad de corte de hasta 50 mm de espesor y precisión informada de 0,1 mm, puede evaluarse para fabricantes de packaging, convertidores y centros de producción que necesitan digitalizar operaciones de corte sobre piezas de gran tamaño.",
  metaDescription: "Sistema de corte digital industrial iECHO AK4, con áreas de hasta 2500 x 2100 mm, velocidad de 1500 mm/s y corte de hasta 50 mm.",
  image: `${imageBase}/iecho-ak4-mesa-corte.webp`,
  video: null,
  pdf: `${pdfBase}/iECHO-AK4.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Corte digital de gran formato",
  text: "Permite procesar piezas de grandes dimensiones dentro de áreas de trabajo de hasta 2500 x 2100 mm.",
  },
  {
  title: "Packaging y terminación industrial",
  text: "Puede incorporarse en flujos de producción que requieren corte digital de materiales para packaging y procesos de terminación.",
  },
  {
  title: "Prototipos y series cortas",
  text: "Resulta útil para desarrollar muestras, prototipos y producciones que no justifican la fabricación de herramientas de corte convencionales.",
  },
  {
  title: "Materiales de mayor espesor",
  text: "Puede evaluarse para aplicaciones que requieren procesar materiales de hasta 50 mm de espesor.",
  },
  {
  title: "Producción de piezas personalizadas",
  text: "El trabajo desde archivos digitales facilita cambios de geometría y producción de piezas diferentes dentro del mismo flujo.",
  },
  {
  title: "Corte industrial automatizado",
  text: "Está orientada a entornos productivos que necesitan una plataforma estable para operaciones digitales de corte repetitivas.",
  },
  ],
  features: [
  {
  title: "Dos formatos de trabajo",
  text: "La AK4-2516 ofrece un área de corte de 2500 x 1600 mm y la AK4-2521 de 2500 x 2100 mm.",
  },
  {
  title: "Velocidad de corte",
  text: "Alcanza una velocidad máxima de corte de 1500 mm/s.",
  },
  {
  title: "Capacidad de espesor",
  text: "Admite materiales de hasta 50 mm de espesor, según las características del proceso y del material.",
  },
  {
  title: "Precisión de corte",
  text: "Ofrece una precisión informada de 0,1 mm para trabajos de corte digital industrial.",
  },
  {
  title: "Sujeción por vacío",
  text: "Utiliza un sistema de vacío con bomba de 9 kW para mantener estable el material durante el procesamiento.",
  },
  {
  title: "Compatibilidad de archivos",
  text: "Admite archivos DXF y HPGL para integrar los diseños al flujo de producción.",
  },
  {
  title: "Configuración industrial",
  text: "Está disponible para alimentación eléctrica de 380 V o 220 V a 50 Hz, según la configuración.",
  },
  ],
  consultationNotes: [
  "Tipo de material y espesor máximo que se necesita cortar.",
  "Formato máximo de las piezas y área de trabajo requerida.",
  "Volumen de producción y velocidad esperada.",
  "Tipo de geometrías, complejidad de corte y precisión requerida.",
  "Flujo de archivos y software utilizados en producción.",
  "Espacio, alimentación eléctrica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 9,
  },
  {
  id: "iecho-bk4",
  name: "iECHO BK4",
  brand: "iECHO",
  family: "corte-terminacion",
  subgroup: "corte-digital-industrial",
  shortDescription: "Sistema de corte digital industrial de alta velocidad para corte, medio corte, fresado, ranurado en V, plegado y marcado sobre una amplia variedad de materiales.",
  longDescription: "La iECHO BK4 es una plataforma de corte digital industrial de alta velocidad diseñada para automatizar múltiples procesos de terminación sobre materiales rígidos y flexibles. Puede realizar corte completo, medio corte, fresado, ranuras en V, pliegues y marcados mediante una amplia variedad de módulos y herramientas configurables. Está disponible en diferentes áreas de trabajo de hasta 2500 x 1600 mm, alcanza velocidades de hasta 1800 mm/s y admite materiales de hasta 50 mm de espesor. Puede evaluarse para empresas de packaging, impresión y conversión que necesitan una solución versátil para prototipos, tiradas cortas, producción personalizada y procesos industriales de corte sin troqueles convencionales.",
  metaDescription: "Sistema de corte digital industrial iECHO BK4, hasta 1800 mm/s, áreas de hasta 2500 x 1600 mm y múltiples herramientas de terminación.",
  image: `${imageBase}/iecho-bk4-sistema-de-corte.webp`,
  video: "https://www.youtube.com/embed/mvtb1eoyJOc",
  pdf: `${pdfBase}/iECHO-BK4.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Packaging y prototipos",
  text: "Permite desarrollar muestras, prototipos y piezas de packaging mediante corte digital sin necesidad de fabricar troqueles.",
  },
  {
  title: "Cartón corrugado y materiales tipo sándwich",
  text: "Puede configurarse para corte, plegado y ranurado en V sobre materiales corrugados, paneles y estructuras multicapa.",
  },
  {
  title: "Tiradas cortas y personalizadas",
  text: "El flujo digital facilita cambios rápidos de diseño y producción de piezas variables o de baja cantidad.",
  },
  {
  title: "Fresado de materiales rígidos",
  text: "La herramienta de fresado permite procesar materiales duros y espumados dentro de los espesores admitidos.",
  },
  {
  title: "Corte y medio corte",
  text: "Puede realizar corte completo y medio corte sobre distintos materiales mediante herramientas específicas.",
  },
  {
  title: "Plegado y ranuras en V",
  text: "Las herramientas de plegado y V-Cut permiten preparar estructuras y piezas de packaging con diferentes geometrías.",
  },
  {
  title: "Producción industrial continua",
  text: "Puede incorporar sistemas de transporte y desenrollado para coordinar corte y recolección en trabajos de gran longitud.",
  },
  ],
  features: [
  {
  title: "Alta velocidad de corte",
  text: "Alcanza una velocidad máxima de 1800 mm/s con control de movimiento de precisión IECHOMC.",
  },
  {
  title: "Múltiples tamaños de mesa",
  text: "Está disponible con áreas efectivas de corte de 1300 x 1200, 2000 x 1200, 2500 x 1300 y 2500 x 1600 mm.",
  },
  {
  title: "Capacidad de espesor",
  text: "Admite materiales de hasta 50 mm de espesor, según la herramienta y las características del material.",
  },
  {
  title: "Precisión de corte",
  text: "Ofrece una precisión informada de 0,1 mm para procesos de corte digital industrial.",
  },
  {
  title: "Sujeción inteligente por vacío",
  text: "Utiliza vacío con zonas inteligentes que ajustan la potencia según el tamaño del material y bombas de 7,5 o 9 kW.",
  },
  {
  title: "Amplia variedad de herramientas",
  text: "Puede configurarse con herramientas UCT, EOT, DRT, EOT4, PRT, RZ, POT, KCT, CTT y V-CUT para diferentes procesos.",
  },
  {
  title: "Integración y diagnóstico",
  text: "Incorpora diagnóstico remoto, optimización inteligente, desarrollo de software personalizado y conexión con sistemas MES.",
  },
  ],
  consultationNotes: [
  "Tipo de material y espesor máximo que se necesita procesar.",
  "Área de trabajo requerida según el formato habitual de las piezas.",
  "Operaciones necesarias: corte, medio corte, fresado, plegado, marcado o ranura en V.",
  "Herramientas y módulos requeridos para cada aplicación.",
  "Volumen de producción y necesidad de transporte continuo o desenrollado.",
  "Espacio, potencia eléctrica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 10,
  },
  {
  id: "iecho-tk4s",
  name: "iECHO Serie TK4S",
  brand: "iECHO",
  family: "corte-terminacion",
  subgroup: "corte-digital-industrial",
  shortDescription: "Sistema de corte digital de gran formato para corte, medio corte, fresado, plegado, ranurado y marcado, con configuraciones modulares de alta productividad.",
  longDescription: "La iECHO Serie TK4S es una plataforma de corte digital de gran formato desarrollada para el procesamiento automatizado de múltiples materiales y aplicaciones industriales. Permite realizar corte completo, medio corte, fresado, plegado, ranurado y marcado, con una velocidad máxima de 1500 mm/s y capacidad para materiales de hasta 50 mm de espesor. La serie ofrece configuraciones de haz único o doble, áreas de trabajo desde 1500 x 1600 mm hasta 5500 x 3200 mm y una amplia variedad de herramientas. Puede evaluarse para empresas de packaging, impresión y conversión que necesitan automatizar procesos de corte de gran formato con alta flexibilidad y posibilidad de producción continua.",
  metaDescription: "Sistema de corte digital iECHO Serie TK4S, hasta 1500 mm/s, áreas de hasta 5500 x 3200 mm y corte de materiales de hasta 50 mm.",
  image: `${imageBase}/iecho-tk4s-mesa-corte-digital.webp`,
  video: "https://www.youtube.com/embed/QsCql_SNT68",
  pdf: `${pdfBase}/Serie-TK4S-iecho.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Packaging de gran formato",
  text: "Permite procesar materiales y estructuras de packaging en grandes áreas de trabajo y con distintas operaciones de terminación.",
  },
  {
  title: "Prototipos y producción personalizada",
  text: "El flujo digital facilita el desarrollo de muestras, series cortas y piezas variables sin necesidad de troqueles convencionales.",
  },
  {
  title: "Corte y medio corte",
  text: "Puede realizar corte completo y semi-corte sobre materiales rígidos, flexibles y de diferentes densidades.",
  },
  {
  title: "Fresado y grabado",
  text: "La configuración con router permite trabajar materiales duros o blandos y realizar operaciones de fresado y mecanizado.",
  },
  {
  title: "Plegado y ranuras en V",
  text: "Las herramientas específicas permiten preparar materiales corrugados y estructuras que requieren pliegues o cortes angulares.",
  },
  {
  title: "Producción continua",
  text: "El sistema de transporte inteligente permite cortar y recoger material simultáneamente para trabajos de gran longitud.",
  },
  {
  title: "Procesamiento de gran formato",
  text: "La gama de modelos permite configurar áreas de corte desde 1500 x 1600 mm hasta 5500 x 3200 mm.",
  },
  ],
  features: [
  {
  title: "Alta velocidad de corte",
  text: "Alcanza una velocidad máxima de 1500 mm/s con control inteligente del movimiento.",
  },
  {
  title: "Once modelos disponibles",
  text: "La serie ofrece 11 configuraciones con áreas de trabajo desde 1500 x 1600 mm hasta 5500 x 3200 mm.",
  },
  {
  title: "Capacidad de espesor",
  text: "Puede procesar materiales de hasta 50 mm de espesor mediante la herramienta adecuada.",
  },
  {
  title: "Precisión de corte",
  text: "Ofrece una precisión informada de 0,1 mm para procesos digitales de gran formato.",
  },
  {
  title: "Configuración de haz único o doble",
  text: "Puede equiparse con sistema de doble viga para incrementar la eficiencia en determinadas producciones.",
  },
  {
  title: "Posicionamiento automático",
  text: "Integra cámara CCD de alta precisión y sistema AKI para controlar la profundidad e inicialización de las herramientas.",
  },
  {
  title: "Amplia variedad de herramientas",
  text: "Puede configurarse con herramientas EOT, UCT, KCT, RZ, PRT, V-Cut, CTT y POT para diferentes procesos y materiales.",
  },
  ],
  consultationNotes: [
  "Tipo de material y espesor máximo que se necesita procesar.",
  "Área de trabajo requerida según el formato habitual de las piezas.",
  "Operaciones necesarias: corte, medio corte, fresado, grabado, plegado o ranurado.",
  "Necesidad de haz único o doble según la productividad esperada.",
  "Herramientas y sistema de transporte requeridos para cada aplicación.",
  "Espacio, alimentación eléctrica y cantidad de bombas de vacío necesarias para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 11,
  },
  {
  id: "iecho-bk3",
  name: "iECHO Serie BK3",
  brand: "iECHO",
  family: "corte-terminacion",
  subgroup: "corte-digital-industrial",
  shortDescription: "Mesa de corte digital de alta velocidad para corte, medio corte, fresado, plegado y marcado en aplicaciones de packaging y producción industrial.",
  longDescription: "La iECHO Serie BK3 es una plataforma de corte digital de alta velocidad orientada a la fabricación de muestras, tiradas cortas y producción industrial para packaging y otras aplicaciones gráficas. Permite realizar corte completo, medio corte, fresado, plegado y marcado mediante diferentes herramientas configurables. Incorpora posicionamiento automático por cámara CCD, inicialización automática de cuchillas, sujeción por vacío y un sistema de transporte inteligente para coordinar alimentación, corte y recolección. Disponible en varias áreas de trabajo, alcanza velocidades de hasta 1500 mm/s y puede procesar materiales de hasta 50 mm de espesor según la herramienta utilizada.",
  metaDescription: "Mesa de corte digital iECHO Serie BK3, hasta 1500 mm/s, áreas de hasta 2500 x 1700 mm y múltiples herramientas de terminación.",
  image: `${imageBase}/serie-bk3-iecho-mesa-de-corte.webp`,
  video: "https://www.youtube.com/embed/XfZjQzXRLIA",
  pdf: `${pdfBase}/Serie-Bk3-iecho.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Prototipos de packaging",
  text: "Permite desarrollar muestras y estructuras de packaging sin necesidad de fabricar troqueles convencionales.",
  },
  {
  title: "Tiradas cortas",
  text: "Resulta adecuada para producciones personalizadas y trabajos de baja cantidad con cambios frecuentes de diseño.",
  },
  {
  title: "Producción industrial",
  text: "El sistema de transporte continuo permite coordinar alimentación, corte y recolección para trabajos repetitivos y piezas de gran longitud.",
  },
  {
  title: "Corte y medio corte",
  text: "Puede realizar corte completo y semi-corte sobre diferentes materiales mediante herramientas específicas.",
  },
  {
  title: "Fresado y materiales rígidos",
  text: "La herramienta router permite procesar una amplia variedad de sustratos duros y blandos.",
  },
  {
  title: "Plegado y corte en V",
  text: "Las herramientas de plegado y V-Cut permiten desarrollar estructuras complejas sobre corrugados, espumas y tableros tipo sándwich.",
  },
  ],
  features: [
  {
  title: "Tres formatos de trabajo",
  text: "Está disponible con áreas de corte de 1700 x 1300 mm, 2500 x 1300 mm y 2500 x 1700 mm.",
  },
  {
  title: "Velocidad de corte",
  text: "Alcanza una velocidad máxima de 1500 mm/s para procesos de corte digital de alta productividad.",
  },
  {
  title: "Capacidad de espesor",
  text: "Puede procesar materiales de hasta 50 mm de espesor mediante la herramienta adecuada.",
  },
  {
  title: "Posicionamiento por cámara CCD",
  text: "Integra una cámara de alta precisión para corregir desvíos, deformaciones y registro sobre materiales impresos.",
  },
  {
  title: "Sistema de corte continuo",
  text: "El transporte inteligente coordina alimentación, corte y recolección para procesar piezas largas con menor intervención manual.",
  },
  {
  title: "Sujeción por vacío",
  text: "La mesa de aluminio incorpora succión de aire regional para mantener estable el material durante el proceso.",
  },
  {
  title: "Amplia variedad de herramientas",
  text: "Puede configurarse con herramientas EOT, UCT, KCT, RZ, DRT, V-Cut, CTT y POT para diferentes operaciones y materiales.",
  },
  ],
  consultationNotes: [
  "Tipo de material y espesor máximo que se necesita procesar.",
  "Área de trabajo requerida según el formato habitual de las piezas.",
  "Operaciones necesarias: corte, medio corte, fresado, plegado o marcado.",
  "Herramientas requeridas para cada aplicación.",
  "Volumen de producción y necesidad de corte continuo.",
  "Espacio, potencia eléctrica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 11,
  },
  {
  id: "kartech-kh1316",
  name: "Kartech KH-1316",
  brand: "Kartech",
  family: "corte-terminacion",
  subgroup: "prototipado-packaging",
  shortDescription: "Plotter de corte cama plana para prototipado de packaging, muestras y producción personalizada, con mesa de vacío y sistema servo.",
  longDescription: "El Kartech KH-1316 es un plotter de corte cama plana orientado a estudios de packaging, imprentas digitales, talleres gráficos y desarrolladores de muestras que necesitan producir prototipos, contornos gráficos y pequeñas o medianas tiradas sin utilizar matrices físicas. Cuenta con un área de corte de 1300 x 1600 mm, sistema de accionamiento servo, mesa de aluminio en una sola pieza y sujeción mediante vacío o base adhesiva. Puede evaluarse para prototipado de cajas, producción personalizada y trabajos de corte sobre papeles especiales, films reflectivos, stickers, etiquetas y otros materiales flexibles.",
  metaDescription: "Plotter de corte Kartech KH-1316 para prototipado de packaging, con área de 1300 x 1600 mm, mesa de vacío y sistema servo.",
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
  text: "Permite desarrollar muestras de cajas y estructuras antes de pasar a procesos de producción con herramientas definitivas.",
  },
  {
  title: "Cajas personalizadas",
  text: "Puede utilizarse para producir cajas y piezas de cartón en pequeñas y medianas tiradas sin matrices físicas.",
  },
  {
  title: "Corte de contornos gráficos",
  text: "Resulta adecuada para trabajos impresos que requieren terminación mediante corte de contorno.",
  },
  {
  title: "Stickers y etiquetas",
  text: "Puede procesar stickers, etiquetas y otros materiales autoadhesivos dentro del área de trabajo.",
  },
  {
  title: "Papeles especiales y films",
  text: "Admite aplicaciones sobre papeles especiales, film reflectivo y materiales flexibles compatibles.",
  },
  {
  title: "Producción personalizada",
  text: "El flujo digital facilita trabajos variables, muestras y pequeñas series sin recurrir a troqueles convencionales.",
  },
  ],
  features: [
  {
  title: "Área de corte",
  text: "Dispone de un área de trabajo de 1300 x 1600 mm para muestras, prototipos y piezas personalizadas.",
  },
  {
  title: "Velocidad de corte",
  text: "Alcanza una velocidad máxima informada de 100 m/min.",
  },
  {
  title: "Profundidad y presión",
  text: "Trabaja con una profundidad de corte de 0,03 a 1 mm y una presión de hasta 600 gf o 5,8 N, ajustable en 8 niveles.",
  },
  {
  title: "Sistema servo",
  text: "El accionamiento servo proporciona un movimiento más suave y estable para reducir vibraciones durante el corte.",
  },
  {
  title: "Sujeción del material",
  text: "Puede utilizar mesa de vacío o base adhesiva para mantener estable el material durante el procesamiento.",
  },
  {
  title: "Doble portaherramientas",
  text: "Cuenta con dos portaherramientas: uno para cuchilla y otro para lápiz.",
  },
  {
  title: "Conectividad y software",
  text: "Admite conexión RJ45 y USB, archivos HP-GL y PLT, y utiliza el software CAM K-cut sobre sistemas Windows.",
  },
  ],
  consultationNotes: [
  "Tipo de material y espesor habitual que se necesita cortar.",
  "Formato máximo de las piezas y área de trabajo requerida.",
  "Volumen de muestras, prototipos o pequeñas series a producir.",
  "Necesidad de corte de contorno, marcado o trazado.",
  "Sistema de sujeción más adecuado según el material.",
  "Espacio, alimentación eléctrica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 12,
  },
  {
  id: "kartech-serie-gk",
  name: "Kartech Serie GK",
  brand: "Kartech",
  family: "corte-terminacion",
  subgroup: "prototipado-packaging",
  shortDescription: "Sistema de corte industrial de gran formato con transmisión por engranaje y cremallera, diseñado para materiales gruesos, rígidos y aplicaciones intensivas.",
  longDescription: "La Kartech Serie GK es una plataforma de corte industrial desarrollada para procesar materiales gruesos, rígidos y de gran tamaño. Su sistema servo con transmisión por engranaje y cremallera está orientado a trabajos intensivos que requieren estabilidad estructural, precisión en recorridos largos y durabilidad. La serie ofrece formatos de hasta 2500 x 4000 mm o 3200 x 3000 mm y, en las versiones H con eje Z reforzado, capacidad para materiales de hasta 120 mm de espesor. Puede configurarse con herramientas de corte, oscilado, fresado, medio corte, V-Cut, corte circular, hendido y medición de altura, por lo que puede evaluarse para prototipado avanzado, packaging estructural y procesamiento de placas técnicas.",
  metaDescription: "Sistema de corte industrial Kartech Serie GK, con transmisión por cremallera, formatos de hasta 2500 x 4000 mm o 3200 x 3000 mm y corte de hasta 120 mm.",
  image: `${imageBase}/sistema-corte-kartech-serie-gk.webp`,
  video: "https://www.youtube.com/embed/asiB0_u3IQ8",
  pdf: `${pdfBase}/Kartech-Serie-GK.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Prototipado de packaging",
  text: "Permite desarrollar muestras, estructuras y piezas de packaging sobre materiales rígidos y semirrígidos.",
  },
  {
  title: "Cajas y displays estructurales",
  text: "Puede realizar corte, hendido y ranuras en V para preparar cajas, displays y estructuras que requieren plegado posterior.",
  },
  {
  title: "Placas rígidas y materiales técnicos",
  text: "Está orientada al procesamiento de MDF, Dibond, PVC rígido, acrílico grueso, placas técnicas y materiales compuestos.",
  },
  {
  title: "Fresado y mecanizado",
  text: "El fresador de alta potencia permite realizar cortes profundos, rebajes y mecanizados sobre materiales rígidos.",
  },
  {
  title: "Piezas de gran formato",
  text: "Las diferentes configuraciones permiten trabajar con áreas de 2500 x 4000 mm o 3200 x 3000 mm, entre otras.",
  },
  {
  title: "Materiales de gran espesor",
  text: "Las versiones H con eje Z reforzado pueden procesar materiales de hasta 120 mm de espesor.",
  },
  ],
  features: [
  {
  title: "Transmisión por engranaje y cremallera",
  text: "Reemplaza la transmisión por correa para aportar mayor resistencia mecánica, estabilidad y precisión en recorridos largos.",
  },
  {
  title: "Tres formatos de trabajo",
  text: "Está disponible con áreas de corte de 1600 x 2500 mm, 2500 x 4000 mm y 3200 x 3000 mm.",
  },
  {
  title: "Capacidad de espesor",
  text: "Las versiones estándar admiten hasta 50 mm y las versiones H con eje Z reforzado, hasta 120 mm.",
  },
  {
  title: "Velocidad de corte",
  text: "Alcanza una velocidad máxima informada de 80 m/min.",
  },
  {
  title: "Sujeción por vacío",
  text: "Utiliza un sistema de vacío para mantener estable el material durante el corte y mecanizado.",
  },
  {
  title: "Amplia gama de herramientas",
  text: "Puede configurarse con cuchilla de arrastre, EOT, fresador, medio corte, V-Cut, herramienta circular, hendido y sensor de altura.",
  },
  {
  title: "Compatibilidad de archivos",
  text: "Admite archivos HPGL, PLT, DXF, PDF y AI, entre otros, mediante puerto de red estándar.",
  },
  ],
  consultationNotes: [
  "Tipo de material, rigidez y espesor máximo que se necesita procesar.",
  "Área de corte requerida según el tamaño habitual de las piezas.",
  "Operaciones necesarias: corte, fresado, medio corte, hendido o V-Cut.",
  "Necesidad de versión estándar o Serie H con eje Z reforzado.",
  "Herramientas y cantidad de portaherramientas requeridas.",
  "Espacio, alimentación trifásica y potencia de vacío disponibles para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 13,
  },
  {
  id: "kartech-serie-kf",
  name: "Kartech Serie KF",
  brand: "Kartech",
  family: "corte-terminacion",
  subgroup: "prototipado-packaging",
  shortDescription: "Sistema de corte plano para packaging y gráfica, con alimentación automática por vacío y herramientas modulares para corte, hendido, V-Cut y fresado.",
  longDescription: "La Kartech Serie KF es una plataforma de corte plano desarrollada para packaging, displays, impresión digital, cartón y producciones personalizadas. Combina un sistema modular de herramientas con alimentación automática por vacío, permitiendo cargar pallets, alimentar hojas una a una, elevar el material y detectar faltantes con menor intervención manual. Está disponible en formatos de 900 x 1200 mm y 1300 x 1300 mm, con velocidades de hasta 80 m/min y capacidad para materiales de hasta 50 o 120 mm de espesor según el modelo. Puede evaluarse para estudios de packaging, imprentas, centros de prototipado y productores que necesitan automatizar muestras, cajas, displays y tiradas cortas o medianas sin recurrir a matrices físicas.",
  metaDescription: "Sistema de corte Kartech Serie KF para packaging, con alimentación automática por vacío, hasta 80 m/min y corte de hasta 120 mm.",
  image: `${imageBase}/mesa-corte-kartech-serie-kf.webp`,
  video: null,
  pdf: `${pdfBase}/Kartech-Serie-KF.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Muestras de packaging",
  text: "Permite desarrollar prototipos y muestras de cajas, estuches y otras estructuras sin utilizar matrices físicas.",
  },
  {
  title: "Cajas personalizadas",
  text: "Puede realizar corte, hendido y ranuras en V para producir cajas y estructuras en tiradas cortas o medianas.",
  },
  {
  title: "Displays publicitarios",
  text: "Resulta adecuada para fabricar displays y piezas gráficas sobre cartón, placas livianas y otros materiales compatibles.",
  },
  {
  title: "Cartón corrugado",
  text: "La herramienta oscilante y las opciones de hendido permiten trabajar con cartón corrugado y otros materiales de mayor densidad.",
  },
  {
  title: "Tarjetería y papelería",
  text: "Puede procesar papel, cartulina y materiales gráficos para aplicaciones de corte y terminación personalizada.",
  },
  {
  title: "Producción automatizada",
  text: "La alimentación automática hoja por hoja permite sostener trabajos repetitivos con menor intervención del operador.",
  },
  ],
  features: [
  {
  title: "Alimentación automática por vacío",
  text: "Permite carga de pallets, alimentación hoja por hoja, elevación automática del material, separación y detección de falta de material.",
  },
  {
  title: "Dos formatos de trabajo",
  text: "La KF-0912 ofrece un área de corte de 900 x 1200 mm y la KF-1313 de 1300 x 1300 mm.",
  },
  {
  title: "Capacidad de espesor",
  text: "La KF-0912 admite materiales de hasta 50 mm y la KF-1313 de hasta 120 mm de espesor.",
  },
  {
  title: "Velocidad de corte",
  text: "Alcanza una velocidad máxima informada de 80 m/min.",
  },
  {
  title: "Sistema servo",
  text: "Utiliza un sistema servo de alta gama con guías lineales japonesas para el movimiento del equipo.",
  },
  {
  title: "Amplia gama de herramientas",
  text: "Puede configurarse con cuchilla de arrastre, EOT, fresador, medio corte, V-Cut, herramienta circular, hendido y sensor de altura.",
  },
  {
  title: "Compatibilidad de archivos",
  text: "Admite archivos HPGL, PLT, DXF, PDF y AI, entre otros, mediante puerto de red estándar.",
  },
  ],
  consultationNotes: [
  "Tipo de material y espesor máximo que se necesita procesar.",
  "Formato de las piezas y área de corte requerida.",
  "Operaciones necesarias: corte, hendido, V-Cut, medio corte o fresado.",
  "Volumen de producción y necesidad de alimentación automática desde pallet.",
  "Herramientas y cantidad de portaherramientas requeridas.",
  "Espacio, alimentación trifásica y potencia de vacío disponibles para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 14,
  },
  {
  id: "kartech-serie-kt",
  name: "Kartech Serie KT",
  brand: "Kartech",
  family: "corte-terminacion",
  subgroup: "prototipado-packaging",
  shortDescription: "Sistema de corte digital multifunción con alimentación automática por banda, pensado para producción continua sobre materiales rígidos y flexibles.",
  longDescription: "La Kartech Serie KT es una plataforma de corte digital multifunción orientada a talleres y empresas que procesan materiales rígidos y flexibles en flujos de producción continua. Su sistema automático por banda con vacío permite realizar cortes de longitud ilimitada, mientras que el accionamiento por servomotor y las guías lineales aportan estabilidad y precisión. Está disponible en distintas áreas de trabajo, con velocidades de 300 a 1800 mm/s y capacidad para materiales de hasta 50 mm de espesor según el material. Puede evaluarse para packaging, displays, prototipado, producción seriada y trabajos de gran formato que requieren combinar corte, medio corte, hendido, V-Cut o fresado.",
  metaDescription: "Sistema de corte Kartech Serie KT con alimentación automática por banda, hasta 1800 mm/s y corte continuo de longitud ilimitada.",
  image: `${imageBase}/sistema-corte-kartech-serie-kt.webp`,
  video: "https://www.youtube.com/embed/V_Ksb1Yldy4",
  pdf: `${pdfBase}/Kartech-Serie-KT.pdf`,
  pageReady: true,
  featured: false,
  featuredLabel: "Equipo destacado",
  featuredText: "",
  applications: [
  {
  title: "Packaging y cajas",
  text: "Permite procesar distintos tipos de cartón para desarrollar cajas, estructuras y piezas de packaging.",
  },
  {
  title: "Prototipos y tiradas cortas",
  text: "El flujo digital facilita la fabricación de muestras y producciones personalizadas sin necesidad de troqueles convencionales.",
  },
  {
  title: "Displays y estructuras",
  text: "Puede utilizarse para cortar y preparar displays sobre cartón, foamboard, placa KT y otros materiales compatibles.",
  },
  {
  title: "Corte continuo de gran longitud",
  text: "La alimentación automática por banda permite procesar trabajos largos sin una limitación fija de longitud.",
  },
  {
  title: "Materiales rígidos y flexibles",
  text: "Admite aplicaciones sobre cartón, PVC, foamboard, acrílico, aluminio, fibra, vinilos y paneles tipo nido de abeja.",
  },
  {
  title: "Terminaciones múltiples",
  text: "Puede configurarse para corte, medio corte, hendido, V-Cut, fresado y otras operaciones según la herramienta instalada.",
  },
  ],
  features: [
  {
  title: "Alimentación automática por banda",
  text: "Integra un sistema de transporte con vacío para mantener un flujo continuo y procesar trabajos de longitud ilimitada.",
  },
  {
  title: "Cuatro formatos de trabajo",
  text: "Está disponible con áreas de corte de 2500 x 1600 mm, 2500 x 1300 mm, 1300 x 1300 mm y 900 x 1200 mm.",
  },
  {
  title: "Velocidad de corte",
  text: "Trabaja en un rango de 300 a 1800 mm/s, según las características del material.",
  },
  {
  title: "Capacidad de espesor",
  text: "Puede procesar materiales de hasta 50 mm de espesor, dependiendo del material y la herramienta utilizada.",
  },
  {
  title: "Sistema servo y vacío",
  text: "Utiliza servomotores de alta gama, guías lineales japonesas y una bomba de vacío de 7,5 kW.",
  },
  {
  title: "Posicionamiento automático",
  text: "Puede incorporar cámara CCD o cursor AKI para el registro y posicionamiento de los trabajos.",
  },
  {
  title: "Herramientas configurables",
  text: "Incluye herramientas estándar de corte oscilante y universal, con opciones de lápiz, V-CUT, hendido, fresado, corte de foam y medio corte.",
  },
  ],
  consultationNotes: [
  "Tipo de material y espesor máximo que se necesita procesar.",
  "Formato y longitud habitual de los trabajos.",
  "Necesidad de corte continuo o producción por piezas.",
  "Operaciones requeridas: corte, medio corte, hendido, V-Cut o fresado.",
  "Sistema de posicionamiento y herramientas necesarias.",
  "Espacio, alimentación trifásica y condiciones ambientales disponibles para la instalación.",
  ],
  relatedRubroLinks: ["packaging"],
  order: 15,
  },
];
