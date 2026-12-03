# Estado de auditoría del catálogo e indexación — 2 de diciembre de 2026

Trabajo local en `review/contenidos-cliente`; no se publicó ni se modificó Hostinger. La auditoría histórica abarcó 125 fichas y 142 registros de origen. La selección actual contiene 121 fichas públicas: se excluyen tres por identidad o tecnología incierta y se unifican las dos rutas de Monoprint/Colorprint. Una tarjeta comercial adicional, DIJI Serie EPA3+, es una consulta de serie y no una ficha individual.

Por decisión comercial no se solicitarán nuevas confirmaciones a ISD. Doce fichas antes bloqueadas conservan información respaldada y CTA «Consultar especificaciones»; las discrepancias permanecen en el inventario y los registros originales. Las tres excluidas son Allwin E5300 UV, Flora X33S UV y Saga FC6290.

Validación local de esta selección: build de 150 páginas; catálogo de 121 fichas; `validate:equipos`, `validate:publicacion-equipos`, `validate:links`, `validate:seo` y `validate:whatsapp` aprobadas. El navegador comprobó las exclusiones, paginación, CTA, la ficha Monoprint/Colorprint y sus filtros de Packaging y Etiquetas. No se modificó producción.

## Diferencia entre 106 y 125 y posibles duplicados

Comparación directa de `equiposPublicados` del commit `3c10e35` con el estado local: antes había 106 fichas y 120 registros de origen; ahora hay 125 fichas y 142 registros. Las 106 fichas anteriores permanecen y se agregaron 19 identificadores: Allwin HB5300 UV y Serie EP1600; DIJI DJ-E1601; Flora F1, F2, F4S, J-350 Ultra, Phenix 330 y 440 Ultra, Rhino 1600-A, 1600-U y 2500, Swift 440 Ultra, 440i, 440s y 660 Ultra, TX2600EP y TX3200EP; y Saga Serie ASC. El aumento de registros por rubro también incluye contextos adicionales del mismo identificador. Las seis Golden Laser ya estaban entre las 106, no son parte de esos 19 añadidos.

**Duplicación confirmada:** `retrofit-monoprint-colorprint` y `retrofit-monoprint-colorprint-etiquetas` describen el mismo par de familias de motores, usan el mismo folleto y la misma foto, con redacciones para Packaging y Etiquetas. El PDF `Retrofit-Monoprint-y-Colorprint.pdf`, pp. 1–2, confirma ambas aplicaciones. No son dos familias independientes, aunque Monoprint y Colorprint sí son configuraciones diferentes. La unificación está implementada solo en el proyecto local; la migración de rutas públicas aún requiere las reglas 301 preparadas.

**Consolidación local:** `/equipos/retrofit-monoprint-colorprint/` es la ficha única para Packaging y Etiquetas; catálogo, filtros y enlaces de ambos rubros comparten esa URL. Las reglas 301 para la antigua ruta de equipos y la URL histórica están preparadas en `monoprint-redirecciones-301.conf`, sin aplicarse a Hostinger ni a producción. En una publicación autorizada habrá que sustituir la regla histórica existente, instalar ambas reglas y comprobarlas antes de retirar la ruta anterior.

**Solapamientos deliberados por revisar:** Allwin Serie EP1600 y Saga Serie ASC son fichas de familia que incluyen modelos con ficha propia; no deben contarse como máquinas adicionales, aunque pueden ser útiles como páginas de serie. También hay fichas agrupadas de varios modelos, por lo que la cantidad de fichas tampoco determina el número de modelos físicos. No se afirma que no existan otras duplicaciones mientras no termine la revisión.

## Alcance documental real

En la primera revisión se examinaron parcialmente 24 PDF distintos: Flora X3, X5, X7, X33S/X33UV, Phenix 440E, tres versiones de Phenix 330/440, catálogo editorial, J-230e, J-350GT; HD Digital HC606, SH606, HC602, HC602F, HC602L, HC602S, HC604, HC303G, YT302, YT602, YT600, YT370C; y Allwin DTF6002. Se revisaron visualmente las páginas de HC606, X33S/X33UV y las versiones 2024/2026 de Phenix 330/440. **Esto no equivale a una auditoría integral de todas las especificaciones de esos modelos ni del resto de los 125**. Esa era la situación al cierre anterior; el resultado actualizado por ficha consta en el inventario y en el lote documentado abajo.

| Modelo | Hallazgo | Fuente y alcance | Estado |
|---|---|---|---|
| Flora X3, X5, X7 | Se cambiaron de papel de transferencia a impresión directa sobre tela; la tinta es una característica independiente. X3 también se corrigió en el texto destacado y X5 en la tarjeta comercial. | PDF locales X3 pp. 1–3, X5 pp. 1–2, X7 pp. 1–2; [ISD: impresión directa](https://isdsa.com.ar/impresion-directa-sobre-tela/). | Proceso comprobado; revisión de todos los demás datos pendiente. |
| Flora X3 | La portada indica 2000 mm; la tabla técnica distingue impresión de 1900 mm y material de 1950 mm. La ficha específica de ISD también indica 1900/1950 mm. | `Flora-X3.pdf`, pp. 1 y 3; [ficha ISD](https://isdsa.com.ar/industria-textil/flora-x3/). | Se repuso el ancho de impresión de 190 cm en el resumen y se conserva advertencia por la portada. |
| Flora X5 | El PDF indica hasta 510 m²/h a 508 × 1200 dpi; un artículo de ISD menciona 800 m²/h. | `Flora-X5.pdf`, p. 2 y artículo ISD citado arriba. | No asumir que ambos datos son intercambiables; confirmar versión y configuración. |
| Flora X7 | El folleto indica 1850 mm de ancho de impresión en la tabla y 1900 mm en otra sección; los 1900 mm de ancho de material se detallan por separado. | `Flora-X7.pdf`, pp. 1–2. | Se retiró el ancho ambiguo del resumen y se agregó una consulta en la ficha. |
| HD Digital HC606 / SH606 | La descripción de HC606 correspondía al horno SH606. La imagen y el PDF de HC606 muestran una impresora de seis cabezales; SH606 es la aplicadora de polvo y horno. Se corrigió la descripción de HC606 sin moverla fuera de impresoras. | `HD-Digital-HC606.pdf`, pp. 1–2; `HD-Digital-SH606.pdf`, pp. 1–2; imagen local contrastada con HC606 p. 1. | Función y datos corregidos según los dos PDF; revisar comercialmente si existe otra versión con la misma denominación. |
| Allwin DTF6002 | Se movió de impresoras DTF a sistemas integrados: el folleto describe impresora, aplicador, horno y purificador. | `Allwin-DTF6002.pdf`, pp. 1–3. | Clasificación comprobada; falta revisión integral. |
| HD Digital HC604 | El resumen ahora indica que los 20 m²/h corresponden a cuatro pasadas. | `HD-Digital-HC604.pdf`, p. 2. | Dato cotejado; el resto de la revisión sigue pendiente. |
| HD Digital YT302 | Se aclaró que los 3,5 m²/h corresponden a ocho pasadas. | `HD-Digital-YT302.pdf`, p. 2. | Dato cotejado; el resto de la revisión sigue pendiente. |
| Flora X33S UV | Se corrigió la contradicción entre “cama plana” y la descripción e imagen de rollo a rollo. El PDF vinculado se titula X33UV, no X33S UV. | `Flora-X33S-UV.pdf`, pp. 1–2, examinadas visualmente. | Clasificación provisional; confirmar que el folleto y las especificaciones correspondan exactamente a la variante X33S. |
| Phenix 330 / 440 / 440E | Se conservan ambas fichas 440 y la selección comercial apunta a 440E. El folleto de 2024 distingue negro y CMYK; el de septiembre de 2026 declara CMYK a doble faz para 330 y 440, coherente con la confirmación previa del usuario. Se actualizó el PDF de la ficha 440 a la revisión de 2026. | `Phenix-440E.pdf`, p. 2; `Flora-Phenix330-Phenix440.pdf`, p. 2 (2024); `Flora-Phenix330-ISD-2026.pdf`, p. 2 (2026); `daniel-moras-flora-editorial-catalogo.pdf`, p. 6. | Se conserva la descripción color basada en la revisión más reciente; verificar con ISD la correspondencia exacta y vigencia de cada variante. |
| Flora J-230E / J-350GT | Fichas, imágenes, PDF y condición destacada conservados. En J-230E se aclaró que el blanco depende de la configuración de cuatro o cinco colores. Su video está identificado como demostración de J-350GT y se excluyó del filtro de video específico. | `Flora-J-230e.pdf`, pp. 1–2; `Flora-J-350GT.pdf`, p. 1. | Comprobación parcial, no auditoría de todos los datos. |
| Golden Laser | Las seis variantes tienen anchos de banda de 350 o 520 mm. Estándar, híbrida F y cerrada B son familias diferentes; fotos actuales coinciden visualmente con la familia, no identifican ancho individual. | [Catálogo ISD](https://areadeimpresion.com.ar/pdf/Flora%20-%20Golden.pdf), pp. 9–11 del PDF (20–25 impresas), tablas y fotos inspeccionadas. | La tabla ISD declara 380 V trifásicos; otra ficha del fabricante menciona 220–240 V. No decidir sin confirmar la configuración ofrecida. No hay velocidad numérica en el folleto ISD ni PDF local enlazado. |

### Lote adicional: evidencia por familia

- **Golden Laser LC-350/520:** catálogo ISD p. 9 del PDF (20–21 impresas): corte láser, bobina a bobina, corte longitudinal y en hoja; banda 350/520 mm, potencias 30–600 W según configuración, uno o varios cabezales, precisión ±0,1 mm y 380 V trifásicos. La imagen representa la familia, no prueba el ancho individual. No se informa velocidad numérica.
- **Golden Laser LC-350F/520F:** catálogo ISD p. 10 del PDF (22–23 impresas): bobina a bobina o pieza, banda 350/520 mm; tabla de potencias, cabezales, precisión y alimentación igual a la anterior; visión opcional. Las fotos actuales coinciden con la familia, no identifican ancho individual.
- **Golden Laser LC-350B/520B:** catálogo ISD p. 11 del PDF (24–25 impresas): zona de corte cerrada, banda 350/520 mm; tabla de potencias, cabezales, precisión y alimentación; automatizaciones opcionales. La foto es de familia. En las tres familias la tensión de la unidad debe confirmarse; [fabricante](https://goldenlaser.cc/laser-die-cut/lc350b/) presenta un rango distinto, sin probar la configuración argentina.
- **Allwin EP3200:** `Allwin-EP3200.pdf` pp. 1–2, fotos y tabla: EP3202/3204/3208, 2/4/8 cabezales Epson i3200, material en rollo hasta 3,20 m, tintas según cabezal y hasta 280 m²/h para EP3208 a tres pasadas; se corrigió la redacción que identificaba sin matiz el ancho de material como ancho de impresión.
- **Unikonex UL-VD:** `Unikonex-Serie-UL-VD.pdf`, pp. 1–2, tabla y fotos: corte textil, dos cabezales, tres variantes y áreas de 1800×1300, 1800×2300 y 1800×2500 mm; 300 remeras/h es estimación de Ultra bajo las condiciones descriptas, no un valor de todas las variantes.
- **Flora Swift 440i, 440s, 440 Ultra y 660 Ultra:** `daniel-moras-flora-editorial-catalogo.pdf`, p. 7, tabla y fotografía revisadas: impresión negra doble faz, tintas pigmentadas base agua; anchos de impresión de 436, 460, 460 y 660 mm respectivamente; máximos de 100, 120, 140 y 140 m/min en la tabla. La descripción general de esa misma página menciona 160 m/min sin aclarar versión y contradice los 140 m/min de Ultra; se agregó una nota para confirmar, conservando los valores de la tabla. Las imágenes en la web son de referencia y el video muestra Swift 440, no necesariamente estas variantes.
- **Monoprint/Colorprint:** `Retrofit-Monoprint-y-Colorprint.pdf`, pp. 1–2, imágenes y tablas: motores para integración, uno o cuatro colores según sistema; módulos de 72–594 mm en tamaños discretos, cabezales KM1024i/KM1800i, 50–300 m/min y 360/600 dpi sujetos a configuración. Misma familia en dos fichas.

Al cierre anterior había **36 fichas parcialmente revisadas y 89 pendientes**; el estado actualizado del lote está a continuación. Los seis modelos Golden y las dos fichas duplicadas cuentan como ocho fichas parciales, no como ocho máquinas distintas. La revisión parcial no garantiza que todas las características, imágenes de variante o videos sean correctos.

La clasificación y las relaciones restantes deben contrastarse modelo por modelo, incluso los recursos sin PDF, los equipos compartidos por varios rubros y los valores que parecen pertenecer a otra variante. La presencia de un PDF o de una ficha no acredita por sí misma todas las cifras. En especial no se ha completado la revisión de videos, electricidad, sustratos, configuraciones ni velocidades de los 125 modelos.

## Lote 1 cerrado: 18 fichas previamente parciales

Se compararon los datos técnicos publicados en resúmenes, descripciones, aplicaciones y características contra la fuente aplicable; los límites solo se asignaron a la variante indicada. VERIFICADA cubre el contenido técnico publicado, no existencia de stock ni una configuración contractual. El inventario incluye cada estado individual. Videos que no identifican variante se señalan como referencia.

| Fichas | Estado | Evidencia y dato pendiente |
|---|---|---|
| Allwin EP3200 | VERIFICADA | `Allwin-EP3200.pdf` pp. 1–2, tabla e imagen: rollos 3,20 m y 2×1,27 m; EP3202/3204/3208 con 2/4/8 Epson i3200-A1/E1, tintas según cabezal; 280 m²/h solo EP3208 a tres pasadas; sustratos, 3200 dpi, 120 kg/2 mm, secado y dimensiones pp. 1–2. Se precisaron las condiciones de velocidad en resumen y metadata; se cotejaron ambos rubros. |
| Unikonex Serie UL-VD | VERIFICADA | `Unikonex-Serie-UL-VD.pdf` pp. 1–2, tabla e imagen: corte textil y cámara DSLR, doble eje y 2 láseres; versiones 180150, 180250 y Ultra, potencias 2×130/150/200 W, hasta 2000 mm/s y estimación de 300 remeras/h en Ultra y bajo sus condiciones. Se reemplazó la fotografía anterior por la imagen de la serie del propio folleto y se marcó el video como referencia sin atribuirle una variante. |
| Swift 440i / 440s | VERIFICADA | `daniel-moras-flora-editorial-catalogo.pdf` p. 7, tabla, pp. 7–8 aplicaciones: negro doble faz desde bobina, ancho 436/460 mm y velocidad máxima 100/120 m/min respectivamente; imagen y video identificados como referencia. |
| Monoprint/Colorprint — Packaging y Etiquetas | VERIFICADA | `Retrofit-Monoprint-y-Colorprint.pdf` pp. 1–2, imagen y tablas: motores single-pass, Monoprint un color / Colorprint CMYK, módulos de anchos discretos 72–594 mm, cabezales KM1024i/KM1800i, 360/600 dpi y 50–300 m/min según configuración; aplicaciones por rubro. Ambas URL son la misma familia, no máquinas adicionales; video marcado de referencia. Las rutas permanecen intactas. |
| Flora X3 | BLOQUEADA | `Flora-X3.pdf` pp. 1–3 y [ficha ISD](https://isdsa.com.ar/industria-textil/flora-x3/): 1900 mm de impresión y 1950 mm de material en tabla, mientras el texto de portada menciona 2000 mm. Falta resolver ese ancho en la versión comercial. |
| Flora X5 | BLOQUEADA | `Flora-X5.pdf` pp. 1–2: 510 m²/h a 508×1200 dpi; [artículo ISD](https://isdsa.com.ar/impresion-directa-sobre-tela/) indica hasta 800 m²/h sin aclarar configuración o resolución. Se agregó la advertencia a la ficha; falta comparar condiciones reales. |
| Flora X7 | BLOQUEADA | `Flora-X7.pdf` p. 1 indica 1850 mm de impresión y 1900 mm de material; p. 2 atribuye 1900 mm a impresión. Otros datos de tinta, 96 cabezales y velocidades constan en pp. 1–2. Falta confirmar ancho por configuración. |
| Flora X33S UV | BLOQUEADA | `Flora-X33S-UV.pdf` pp. 1–2 se identifica como X33UV. Falta documento que demuestre que X33S y X33UV son la misma variante; ancho, velocidad, colores y demás características no pueden atribuirse de forma definitiva a X33S. |
| Swift 440 Ultra / 660 Ultra | BLOQUEADA | `daniel-moras-flora-editorial-catalogo.pdf` p. 7: tabla de 140 m/min y texto general de hasta 160 m/min sin configuración. Falta resolver velocidad por modelo; ambas fichas ya advierten la diferencia. |
| Golden Laser LC-350 / LC-520 | BLOQUEADA | [Catálogo ISD](https://areadeimpresion.com.ar/pdf/Flora%20-%20Golden.pdf) p. 9 del PDF (pp. 20–21 impresas): proceso láser estándar, bobina, corte longitudinal/hoja, ancho de banda 350/520 mm, configuraciones y fotografía referencial de familia. Falta confirmar alimentación de la configuración ofrecida e imagen específica por ancho. |
| Golden Laser LC-350F / LC-520F | BLOQUEADA | Mismo catálogo p. 10 (pp. 22–23): sistema híbrido R2R/R2P, banda 350/520 mm y visión opcional. Falta confirmar alimentación e imagen específica. |
| Golden Laser LC-350B / LC-520B | BLOQUEADA | Mismo catálogo p. 11 (pp. 24–25): sistema cerrado para etiquetas, banda 350/520 mm y automatizaciones opcionales. Falta confirmar alimentación e imagen específica. |

En Golden Laser, las tablas de ISD indican 380 V trifásicos y [el fabricante](https://goldenlaser.cc/laser-die-cut/lc350b/) menciona un rango alternativo: no se asume que ambas opciones correspondan a la máquina ofrecida. El folleto no da una velocidad numérica; no se inventó. Las tres fotos del sitio coinciden con las imágenes de familia del catálogo, pero no discriminan 350 frente a 520.

**Corte del lote 1:** 6 fichas VERIFICADAS, 12 BLOQUEADAS, 18 PARCIALES anteriores por cerrar y 89 PENDIENTES = 125 fichas. Próximo lote: las 18 parciales restantes, primero HD Digital y después Allwin DTF6002 / Flora Phenix / Flora J. Mantener las dos rutas Monoprint hasta definir su canónica y su 301 en una fase autorizada de SEO.

## Lote 2 cerrado: 18 fichas previamente parciales

Los datos técnicos publicados se cotejaron con cada PDF indicado, distinguiendo versiones y condiciones de medición. Las imágenes y tablas relevantes se revisaron visualmente. El estado VERIFICADA se refiere al contenido técnico documentado, no a stock o configuración contractual; la revisión técnica no certifica videos externos.

| Ficha | Estado | Evidencia, corrección o pendiente |
|---|---|---|
| Allwin DTF6002 | VERIFICADA | `Allwin-DTF6002.pdf` pp. 1–3: sistema integrado de impresión, aplicador de polvo, curado y purificación; 2 Epson i3200, CMYK+blanco, ancho de impresión 600 mm, hasta 2400 dpi y 12 m²/h; el folleto no especifica pasadas para esa velocidad. |
| HD Digital HC303G | VERIFICADA | `HD-Digital-HC303G.pdf` pp. 1–2: DTF con foil, 3 Epson i1600-A1, CMYK+blanco+pegamento, PET, ancho hasta 30 cm, 4/3 m²/h a 6/8 pasadas y hasta 720×1800 dpi. |
| HD Digital HC602 | VERIFICADA | `HD-Digital-HC602.pdf` p. 1: DTF PET, 2 Epson i3200, CMYK+blanco, impresión hasta 60 cm, 9,5/7,5 m²/h a 6/8 pasadas, hasta 720×2400 dpi, circulación de blanco y vacío. |
| HD Digital HC602F | VERIFICADA | `HD-Digital-HC602F.pdf` pp. 1–2: DTF PET, Epson i3200-HD + i3200-A1, CMYK+blanco+FO/FM/FG/FY, hasta 60 cm, 5/4 m²/h a 6/8 pasadas y hasta 720×2400 dpi. |
| HD Digital HC602L | VERIFICADA | `HD-Digital-HC602L.pdf` pp. 1–2: DTF PET, Epson i3200-HD + i3200-A1, CMYK+blanco+LC/LM/LK/LLK, hasta 60 cm, 5/4 m²/h a 6/8 pasadas y hasta 720×2400 dpi. |
| HD Digital HC602S | VERIFICADA | `HD-Digital-HC602S.pdf` pp. 1–2: DTF PET, Epson i3200-HD + i3200-A1, CMYK+blanco+R/G/B/O, hasta 60 cm, 7/5/4 m²/h a 4/6/8 pasadas y hasta 720×2400 dpi. |
| HD Digital HC604 | VERIFICADA | `HD-Digital-HC604.pdf` pp. 1–2: impresora DTF, 4 Epson i3200-A1, CMYK+blanco, film hasta 62 cm de impresión, 20/16 m²/h a 4/6 pasadas y hasta 720×2400 dpi. |
| HD Digital HC606 | VERIFICADA | `HD-Digital-HC606.pdf` pp. 1–2: impresora DTF, 6 Epson i3200-A1, CMYK+blanco ×2, film hasta 62 cm de impresión y 30 m²/h a 6 pasadas. Se precisó blanco por duplicado; sus datos no se mezclan con SH606. |
| HD Digital SH606 | VERIFICADA | `HD-Digital-SH606.pdf` pp. 1–2: aplicadora de polvo y horno, film hasta 62 cm, hasta 30 m²/h, 9 lámparas ×750 W y alimentación a confirmar entre 220/380 V. No es impresora. |
| HD Digital YT302 | VERIFICADA | `HD-Digital-YT302.pdf` pp. 1–2: DTF integrado, purificador, 2 Epson i1600-A1, CMYK+blanco, ancho hasta 33 cm y 3,5/2,5 m²/h a 8/12 pasadas. |
| HD Digital YT370C | VERIFICADA | `HD-Digital-YT370C.pdf` p. 1: impresión DTF, polvo y secado integrados; 2 Epson i1600, PET, hasta 37 cm, 3,5 m²/h a 8 pasadas. |
| HD Digital YT600 | VERIFICADA | `HD-Digital-YT600.pdf` pp. 1–2: impresión, polvo y secado integrados; 2 Epson i3200-A1, CMYK+blanco sobre PET, hasta 60 cm, 7,5 m²/h a 8 pasadas. |
| HD Digital YT602 | VERIFICADA | `HD-Digital-YT602.pdf` pp. 1–2: DTF integrado con purificador, 2 Epson i3200-A1, CMYK+blanco, hasta 62 cm, 9,5/7,5 m²/h a 6/8 pasadas. |
| Flora J-230E | VERIFICADA | `Flora-J-230e.pdf` pp. 1–2: inkjet UV para etiquetas, 4/5 colores según configuración, ancho efectivo hasta 230 mm y material hasta 250 mm; 600×600/600×1200 dpi, 20–75 m/min y sustratos listados. El video se identifica como demostración de J-350GT. |
| Flora J-350GT | VERIFICADA | `Flora-J-350GT.pdf` p. 1: inkjet UV W+CMYK, Epson PrecisionCore, 350 mm de impresión/370 mm de banda, hasta 75 m/min, hasta 1200×1200 dpi, materiales y módulos opcionales. |
| Flora Phenix 330 | BLOQUEADA | `daniel-moras-flora-phenix330.pdf` p. 2 (2026) indica CMYK doble faz; la documentación de 2024 difiere en el color de ciertas variantes. Se conserva CMYK según el folleto más reciente y confirmación comercial previa; falta reconciliar versiones. |
| Flora Phenix 440 | BLOQUEADA | `Flora-Phenix330-ISD-2026.pdf` p. 2 indica impresión 440 mm y rollo 465 mm; `daniel-moras-flora-editorial-catalogo.pdf` p. 6 indica 436/460 mm para 440. Se muestran ambas fuentes en la ficha y falta confirmar versión. |
| Flora Phenix 440E | BLOQUEADA | `Phenix-440E.pdf` p. 2 indica hasta 75 m/min; `daniel-moras-flora-editorial-catalogo.pdf` p. 6 indica hasta 100 m/min para la serie, incluida 440E. Se conservan las cifras atribuidas a su documento y se advierte la discrepancia. |

**Corte del lote 2:** 21 fichas VERIFICADAS, 15 BLOQUEADAS y 89 PENDIENTES = 125 fichas; no quedan PARCIALES del corte anterior. La siguiente fase comienza con las 89 PENDIENTES, agrupadas por fabricante. La duplicación de Monoprint/Colorprint y ambas rutas se conservan.

## Lote 3 cerrado: 16 fichas HD Digital y DIJI

Se cotejaron las fichas y los cuadros técnicos identificados, con lectura visual de las tablas. VERIFICADA corresponde a las especificaciones publicadas y sus condiciones, no confirma stock ni prueba los videos externos. La oferta y requisitos eléctricos se definen por configuración.

| Ficha | Estado | Fuente y evidencia |
|---|---|---|
| HD Digital C200 | BLOQUEADA | `HD-Digital-C200.pdf` p. 1: portada C200, pero tabla titulada C400; indica 240 m³/h, 0,13 kW y 220 V, y en otra línea 220–380 V/24,5 A. [ISD](https://isdsa.com.ar/industria-textil/hd-digital-c200/) reproduce ambas líneas; falta confirmación de identificación de tabla y alimentación. Se agregó advertencia en la ficha. |
| HD Digital C300 | VERIFICADA | `HD-Digital-C300.pdf` p. 1: purificador para impresoras de 3–4 cabezales con horno independiente; aire 43–202 m³/h, 176 W, 220 V y 451×490×1056 mm; ruedas visibles. |
| HD Digital C400 | VERIFICADA | `HD-Digital-C400.pdf` pp. 1–2: purificador para líneas de 4 cabezales; 173 m³/h, 900 W, 220 V; cartucho, recolección de aceite, carbón activado y movilidad. |
| HD Digital SH600 | VERIFICADA | `HD-Digital-SH600.pdf` pp. 1–2: polvo y curado con filtrado, film hasta 62 cm, hasta 10 m²/h, 5×750 W + 2×400 W, 5500 W. |
| HD Digital SH600L | VERIFICADA | `HD-Digital-SH600L.pdf` pp. 1–2: polvo/horno para impresoras de 3–5 cabezales, film hasta 60 cm, hasta 20 m²/h, 7×750 W, 6100 W y filtrado. |
| HD Digital SH600LR | VERIFICADA | `HD-Digital-SH600LR.pdf` pp. 1–2: polvo/horno con retorno por vacío, film hasta 60 cm, 6–20 m²/h, 7×750 W, 6700 W. |
| HD Digital SH600R | VERIFICADA | `HD-Digital-SH600R.pdf` pp. 1–2: polvo/horno con retorno por vacío, film hasta 60 cm, 6–10 m²/h, 5×750 W + 2×400 W, 6200 W. |
| HD Digital U301D | VERIFICADA | `HD-Digital-U301D.pdf` pp. 1–2: UV DTF, un Epson i3200-U1HD, CMYK+blanco+barniz, film hasta 33 cm, 720×2400 dpi y relieve 0,1–5 mm para transferencia textil; aplicación UV común diferenciada. |
| HD Digital U604 | VERIFICADA | `HD-Digital-U604.pdf` pp. 1–2: UV DTF, cuatro Epson i3200-U1, films A y UV PET, impresión hasta 60 cm, 720×2400 dpi y 5 m²/h a ocho pasadas; foil y componentes según ficha. |
| DIJI BE-HP218 | VERIFICADA | `DIJI-BE-HP218.pdf` pp. 1–2: impresión CMYK de cantos de libros con tinta pigmentada acuosa, 1200 dpi, ancho 218 mm y altura 350 mm personalizables, hasta 40 m/min y hasta 1200 unidades/h. |
| DIJI DJ-E1601 | BLOQUEADA | `daniel-moras-diji-dj-e1601.pdf` pp. 1–2: 1 Epson i3200-E1/A1, ecosolvente o sublimación según configuración, ancho de impresión 160 cm y material 162 cm; a seis pasadas la portada dice 720×1080 dpi y la tabla 720×1800 dpi. Se agregó advertencia en ambas variantes de rubro desde el dato compartido. |
| DIJI DJ-E330 | VERIFICADA | `DIJI-DJ-E330.pdf` pp. 1–2: etiquetas UV, Epson i1600-U1/i3200-U1, CMYK o W+CMYK, barniz opcional; impresión 110–330 mm, material 120–350 mm y corte/laminado integrados. |
| DIJI DJ-EPA3+ | VERIFICADA | `DIJI-DJ-EPA3.pdf` p. 1: impresión single-pass CMYK acuosa/pigmentada sobre absorbentes, Epson A3+ 1–4, ancho 329 mm personalizable y hasta 48 m/min. |
| DIJI DJ-EPA3+ PRO | VERIFICADA | `DIJI-DJ-EPA3-PRO.pdf` p. 1: single-pass para absorbentes, Epson A3+ 1–10, altura hasta 30 cm, ancho 329 mm personalizable, alimentación y recolección. |
| DIJI DJ-EPA3+ UV | VERIFICADA | `DIJI-DJ-EPA3-UV.pdf` p. 1: single-pass UV CMYK con 2–12 Ricoh GENS, ancho 54–324 mm, altura hasta 108 mm, alimentador opcional. |
| DIJI Serie TX | VERIFICADA | `DIJI-Serie-TX.pdf` p. 1: familia de plotters de tizadas para papel, modelos TX-1700/1900/2100/2300/2500, cabezal HP45 monocromo, 600 dpi y hasta 90 m/h. Es página de serie, no una máquina adicional. |

**Corte del lote 3:** 35 fichas VERIFICADAS, 17 BLOQUEADAS, 73 PENDIENTES y ninguna PARCIAL = 125 fichas. Siguiente lote sugerido: Allwin, comenzando por EP1600/EP2000 y las impresoras UV, conservando por separado los casos sin PDF o con valores contradictorios.

## Lote 4 cerrado: 15 fichas Allwin EP y UV/solvente

Se leyeron los PDF completos y, cuando eran imágenes, sus tablas visualmente. Los datos de una variante no se transfirieron a otra. La revisión no certifica la disponibilidad comercial ni los videos externos. Las páginas agrupadas de modelos y de serie siguen siendo fichas, no una cuenta de máquinas únicas.

| Ficha | Estado y evidencia |
|---|---|
| EP1601 | VERIFICADA: `Allwin-EP1601.pdf`, pp. 1–2. Epson i3200 A1/E1, 1,60 m de impresión y 1,62 m de material; CMYK y hasta 25 m²/h a tres pasadas. |
| EP1602 / EP1604 | VERIFICADA: `Allwin-EP1602-EP1604.pdf`, pp. 1–3. 2/4 cabezales, cuatro u ocho colores, 40/82 m²/h a tres pasadas en las configuraciones CMYK indicadas, 1,60 m de impresión. |
| EP1603 / EP1606 | VERIFICADA para la configuración publicada: `Allwin-EP1603-EP1606.pdf`, pp. 1–3; 3/6 cabezales y seis colores, 35/70 m²/h a tres pasadas. La p. 3 menciona EP1604 por error en un subtítulo, pero el título, las fotografías y las filas identifican EP1603/EP1606; corroborado por el [fabricante](https://www.allwintech.com/en/product/photo-machine). La opción de cuatro colores de EP1606 que menciona el fabricante requiere identificar configuración antes de incorporarla; no se afirma para ambos modelos. |
| EP2000 | VERIFICADA: `Allwin-EP2000.pdf`, pp. 1–2. EP2004/EP2008 de 4/8 Epson i3200, tinta según configuración y 2 m de impresión; 280 m²/h a tres pasadas para EP2008. |
| Serie EP1600 | BLOQUEADA: las fichas de los modelos anteriores y el [índice del fabricante](https://www.allwintech.com/en/product/photo-machine) confirman la familia y la existencia de EP1608, pero falta corroborar su cabezal, ancho y disponibilidad comercial en ISD. Ya no se atribuye sin prueba a ISD la oferta de todas las variantes. |
| C1024i Pro | VERIFICADA: `Allwin-C1024i-Pro.pdf`, pp. 1–2. Solvente, 4/8 KM1024i de 13 pl, 3,30 m y hasta 600 m²/h a 360 × 360 dpi en una pasada con 8 cabezales. |
| C512i | VERIFICADA: `Allwin-C512i.pdf`, pp. 1–2. Solvente, 4–8 KM512i de 30 pl, 3,30 m y hasta 280 m²/h a dos pasadas y 360 × 360 dpi. |
| C9888H | VERIFICADA: `Allwin-C9888H.pdf`, pp. 1–2. Solvente, hasta 4 KM9888H, gota variable 5/10/15 pl, 3,25 m y hasta 180 m²/h; el PDF no indica modo para esa velocidad. |
| C3200 UV | BLOQUEADA: `Allwin-C3200-UV.pdf`, pp. 1–2, declara hasta 3 KM9888H y 35 m²/h; [ISD](https://isdsa.com.ar/equipos/allwin-serie-c3200-uv/) indica hasta 4 y 114 m²/h a cuatro pasadas. Se conservan los datos del PDF con aviso explícito de la discrepancia. |
| C3200 UV Pro | VERIFICADA: `Allwin-C3200-UV-PRO.pdf`, pp. 1–3. Se corrigió la ficha que repetía los datos de la versión común: 4–8 cabezales KM1024i o KM1024A, hasta 90 m²/h con KM1024A, 1440/2160 dpi, 3,20 m, doble rollo y plataforma refrigerada por agua; CMYK+W o CMYK+Lc+Lm según configuración. |
| E3200 UV | VERIFICADA: `Allwin-E3200-UV.pdf`, pp. 1–2. Rollo a rollo UV Soft, KM1024i/KM1024A de 4–14 cabezales, 3,20 m, materiales de 0,18–2 mm y hasta 169 m²/h con KM1024A; plataforma refrigerada. |
| EP1600 UV | VERIFICADA: `Allwin-EP1600-UV.pdf`, pp. 1–3. EP1602 UV/EP1604 UV, 2/4 Epson i3200-U1, 1,60 m de impresión y 21/42 m²/h en modo velocidad; blanco, barniz y colores especiales opcionales. Se quitó violeta, que no figura en el PDF. |
| AW-3200D UV | VERIFICADA: `daniel-moras-allwin-aw-3200d-uv.pdf`, p. 1 (páginas impresas 24–25). Tres filas KM1024A, material de hasta 3,20 m, 120 m²/h en CMYK a una cara y 60 m²/h en doble faz. Se precisó el modo de velocidad. |
| AW-5300 UV | VERIFICADA para los datos publicados: `daniel-moras-allwin-aw-5300-uv.pdf`, p. 1 (páginas impresas 24–25). Cuatro filas KM1024i/KM1024A; hasta 176 m²/h a una cara según cabezal. El encabezado identifica el formato nominal como 5,30 m y la tabla limita el material a 5,20 m; se muestran ambos y se solicita confirmar el ancho efectivo de impresión. |
| E5300 UV | BLOQUEADA: sin PDF específico adjunto; la página ISD usada en la comparación no pudo consultarse en esta revisión. Pendientes de fuente aplicable: 8/16 KM1024A, velocidad de 212 m²/h y condiciones, ancho efectivo y configuración de tintas. Se agregó advertencia en la ficha. |

**Corte del lote 4:** 47 fichas VERIFICADAS, 20 BLOQUEADAS, 58 PENDIENTES y ninguna PARCIAL = 125 fichas. Continuar por los siguientes modelos Allwin pendientes; no reauditar los cerrados salvo evidencia nueva. Mantener abierta la verificación de las configuraciones discrepantes y disponibilidad de EP1608.

## Lote 5 cerrado: 8 fichas Allwin de cama plana e híbridas

Este lote completa las fichas Allwin que estaban pendientes. Los PDF se leyeron por completo y se inspeccionaron las tablas gráficas; la verificación no implica confirmar disponibilidad ni funcionamiento de los videos.

| Ficha | Estado y evidencia |
|---|---|
| FB2513 UV / FB3225 UV | VERIFICADA: `Allwin-FB2513-UV-FB3225.pdf`, pp. 1–4. Cama plana, áreas 250 × 130 / 320 × 250 cm; 4–16 KM1024A o KM9888H, hasta 250 m²/h a dos pasadas con 16 KM1024A, ajuste de altura hasta 100 mm personalizable a 450 mm. |
| FB2513R IA UV | VERIFICADA: `Allwin-FB2513RIA.pdf`, pp. 1–3. Cama plana de 240 × 120 cm, 2–12 Ricoh G5/G6/G5S, cámara, hasta 100 mm de altura; 52 m²/h a cuatro pasadas con dos filas G6. |
| FB9060 UV | VERIFICADA: `Allwin-FB9060-UV.pdf`, pp. 1–3. Cama plana 90 × 60 cm, 3 Epson i3200-U1, 16 m²/h, 18 cm de altura, CMYK+W+V y eje rotativo opcional. |
| HB1800 UV | VERIFICADA: `Allwin-HB1800-UV.pdf`, pp. 1–3. Híbrida 1,80 m, Epson i3200-U1, hasta 6 cabezales, 30/47 m²/h a seis pasadas en HB1804/HB1806. Se eliminó violeta de colores especiales porque el folleto indica magenta y amarillo flúo, naranja, verde y rojo. |
| HB2200 UV | BLOQUEADA: `Allwin-HB2200-UV.pdf`, pp. 1–3. La portada informa hasta 24 cabezales y la tabla 28; la configuración estándar de 4 y el rendimiento de 105/97/67 m²/h en CMYK ×3 están documentados. Se agregó aviso para confirmar el máximo. |
| HB3200 UV | VERIFICADA: `Allwin-HB3200-UV.pdf`, pp. 1–3. Híbrida 3,20 m, 4–24 KM1024A, hasta 25 mm y 145 m²/h en CMYK ×3 con cuatro filas; se explicitó la configuración de velocidad. |
| HB5300 UV | BLOQUEADA: `daniel-moras-allwin-serie-hb-uv.pdf`, pp. 1–3. El PDF indica 5,20 m de impresión; la página comercial relevada anteriormente informa 5,30 m. Conserva ambos valores como discrepancia y requiere confirmación de ISD. El PDF indica 220 m²/h en CMYK ×3 con seis filas. |
| HB6600 UV | VERIFICADA: `daniel-moras-allwin-hb6600-uv.pdf`, pp. 1–3. Híbrida 6,60 m, KM1024A, dos rollos de 1,52 m según configuración, espesor hasta 25 mm; 235 m²/h en CMYK ×3 con seis filas, condición agregada a la ficha. |

**Corte del lote 5:** 53 fichas VERIFICADAS, 22 BLOQUEADAS, 50 PENDIENTES y ninguna PARCIAL = 125 fichas. Continuar por Fayon y Flora pendientes; no repetir Allwin ya revisadas. Las HB2200 y HB5300 requieren documentación aclaratoria.

## Siguiente lote en curso: familia Fayon completada

| Ficha | Estado y evidencia |
|---|---|
| FY1600DA | VERIFICADA: `Laminadora-Fayon-FY1600DA.pdf`, pp. 1–2. Laminación/montaje frío y calor asistido, ancho 1620 mm, hasta 35 mm, 10 m/min y 60 °C; rodillo neumático, film con/sin liner y corte opcional. |
| FY1600SE | VERIFICADA: `Laminadora-Fayon-FY1600SE.pdf`, pp. 1–2. Laminación/montaje, ancho 1620 mm, hasta 35 mm, 15 m/min y 120 °C; 5 ejes, auto-stop y corte opcional. |
| Smart Table | VERIFICADA: `Smart-Table-Fayon.pdf`, p. 1. Mesa manual de montaje/laminación, FY1325 1300 × 2500 mm y FY1530 1500 × 3000 mm, espesor hasta 50 mm, rodillo neumático y presión hasta 0,8 MPa. |

**Punto de recuperación:** 56 fichas VERIFICADAS, 22 BLOQUEADAS y 47 PENDIENTES = 125; ninguna PARCIAL. El lote sigue abierto: continuar con las fichas Flora todavía PENDIENTES, comenzando por C25h Pro, DTGS1950-3M y la serie F. Fayon quedó completamente verificada y no requiere repetición sin evidencia nueva.

**Validaciones del corte:** `npm run validate:equipos` aprobada (125 fichas con ID distinto y 19 tarjetas); build estático aprobado con 154 páginas; `npm run validate:links` aprobada sobre el build generado. Las validaciones comprueban integridad técnica del sitio y no sustituyen las 47 revisiones documentales pendientes.

## Lote Flora: 15 fichas procesadas

Se revisaron los datos publicados por variante, el proceso y los límites, consultando visualmente las tablas. Las imágenes y videos identificados como referencia no acreditan una configuración comercial concreta.

| Ficha | Estado y evidencia |
|---|---|
| C25h Pro | VERIFICADA: `Flora-C25h-Pro.pdf` pp. 1–2. Inkjet multipass para corrugado, CMYK pigmentado base agua, máximo de 2500 mm, 1200/600/400/300 m²/h en 1/2/3/4 pasadas, 600×1200 dpi y formatos según alimentación. |
| DTGS1950-3M | VERIFICADA: `daniel-moras-flora-dtgs1950-3m.pdf` pp. 1–2. Termofijador, no impresora: hasta 190 °C, 45 kW, 380 V/50 Hz y tejidos compatibles sujetos al proceso. |
| F1 | VERIFICADA: `daniel-moras-flora-serie-f.pdf` pp. 4 y 6. Sublimación, 16 Epson S3200-A1, material 2050 mm, impresión 2000 mm, hasta 640 m²/h en modo express, tintas de sublimación o pigmentadas y 8 colores. |
| F2 | VERIFICADA: mismo PDF pp. 5–6; la tabla propia confirma 16 Epson S3200-A1, anchos 2050/2000 mm y 640 m²/h en express. F1 y F2 son modelos identificados por el catálogo, no una sola página de familia. |
| F4S | VERIFICADA: mismo PDF pp. 5–6; tabla propia: 16 Epson S3200-A1, anchos 2050/2000 mm y 1300 m²/h en express. El video es referencia de la serie. |
| FP1350 | BLOQUEADA: `Flora-FP1350.pdf` pp. 1–2. La tabla indica espesor mínimo 0,06 mm y la descripción de la desbobinadora 0,04 mm; ambas señalan máximo 0,35 mm. Se explicitó la diferencia y se solicitó confirmación, conservando ancho, tintas y productividad respaldados. |
| J-350 Ultra | VERIFICADA: `daniel-moras-flora-serie-j.pdf` pp. 7–8; resolución 1200×600/1200×1200 dpi, velocidad 50–120 m/min (diseño 150), ancho de impresión hasta 324 mm o 360 opcional y UV CMYK+blanco, 5/8 colores. Fotografía y video identificados como J-350GT de referencia. |
| Orca 350 | VERIFICADA: `Flora-Orca-350.pdf` pp. 1–2. UV CMYK+W, 20–70 m/min, 60–360 mm de impresión, bobina hasta 370 mm y módulos según configuración. |
| Phenix 440 Ultra | VERIFICADA: `daniel-moras-flora-editorial-catalogo.pdf` p. 5, título y tabla revisados visualmente. Cuatro colores a doble faz, 428 mm de impresión y máximo 140 m/min; es modelo diferente de Phenix 440 y 440E. |
| Rhino 1600-A | VERIFICADA: `daniel-moras-flora-serie-rhino.pdf` pp. 4 y 6. Tinta pigmentada al agua, alimentación hasta 1600 mm, hasta 120 m/min a 600×400 dpi y material compatible absorbente. Imagen de familia. |
| Rhino 1600-U | VERIFICADA: mismo PDF pp. 4 y 6. Tinta UV, alimentación hasta 1600 mm, 60 m/min a 600×600 dpi; compatibilidad sujeta a tinta y pruebas de adherencia. Imagen de familia. |
| Rhino 2500 | VERIFICADA: mismo PDF pp. 4 y 6. Tinta pigmentada base agua, alimentación hasta 2500 mm, 120 m/min a 600×400 dpi. El ancho de alimentación no se presenta como ancho de impresión. |
| ROC 880 | BLOQUEADA: sin PDF técnico local ni fuente ISD verificable para la configuración argentina. El [distribuidor oficial en Rusia](https://floraprinter.ru/printers/flora-roc-880/) documenta impresión 916 mm, bobina 940 mm, 160 m/min, 1200×1200 dpi y tinta pigmentada acuosa; una [publicación especializada](https://www.vmg.ru/news/1637/) informa 80 m/min en calidad máxima. Se eliminó la atribución no comprobada de ese último dato a ISD; falta documentación de la unidad ofrecida. |
| Swift 440 | VERIFICADA: `Flora-Swift440.pdf` p. 1. Monocromática doble faz, 140 m/min a 600×1200 dpi o 70 m/min a 1200×1200 dpi, ancho de impresión y rollo de 460 mm, corte y apilado. |
| T160EP | VERIFICADA: `Flora-T160EP.pdf` pp. 1–2. Textil directa sobre algodón o mezcla, ancho máximo 1700 mm, 4–16 Epson S3200, hasta 300 m²/h y 1800 dpi; la tinta depende de la configuración. |

**Corte:** 69 VERIFICADAS, 24 BLOQUEADAS y 32 PENDIENTES = 125 fichas. Seguir por Flora TX2000EP, TX2600EP, TX3200EP, X20UV y XTRA3300H Plus, después iECHO; no repetir las fichas cerradas. Monoprint/Colorprint continúa en dos rutas de una misma familia, sin redirecciones nuevas.

## Lote Flora e iECHO: 16 fichas procesadas

Se contrastaron las variantes de rubro y las tablas visuales de los PDF. Los modelos que integran una página de serie se conservan como tales; no se suman como máquinas únicas.

| Ficha | Estado y evidencia |
|---|---|
| TX2000EP | BLOQUEADA: `Flora-TX2000EP.pdf` pp. 1–2. 310/620 m²/h con 4/8 cabezales a 300×600 dpi; se añadió la condición. La descripción indica magenta fluorescente (FM) y la tabla FR; la velocidad de 640 m²/h relevada previamente en ISD tampoco identifica condiciones comparables. |
| TX2600EP | BLOQUEADA: sin PDF específico ISD; una [ficha publicada por el fabricante](https://www.directindustry.es/prod/shenzhen-runtianzhi-digital-equipment-co-ltd/product-235254-2492436.html) menciona hasta 900 m²/h, frente a 310/620 m²/h atribuidos a ISD sin modo comparable. Confirmar también ancho y configuración vigentes. |
| TX3200EP | BLOQUEADA: sin PDF específico ISD. Falta fuente aplicable a esa variante para ancho de material, cabezales y velocidades de la configuración ofrecida; no se trasladan los datos de TX2000EP como prueba. |
| X20UV | VERIFICADA: `Flora-X20UV.pdf` pp. 1–2. Híbrida UV 2 m, Epson o Konica, 100/73/54 m²/h a 4/6/8 pasadas con Konica, hasta 51 mm y modos CWC/WCV según configuración. |
| XTRA3300H Plus | BLOQUEADA: `daniel-moras-flora-xtra3300h-plus.pdf` pp. 1–2. La tabla indica 438 m²/h en express y otro apartado hasta 199 m²/h sin condiciones comparables. Se corrigió la automatización para describir alimentación/rebobinado en rollo; confirmar velocidad y configuración. |
| AK4 | VERIFICADA: `iECHO-AK4.pdf` pp. 1–2. Áreas 2500×1600/2100 mm, 1500 mm/s, 50 mm, precisión 0,1 mm y vacío de 9 kW. Ambas variantes de rubro revisadas. |
| BK4 | VERIFICADA: `iECHO-BK4.pdf` pp. 1–6. Cuatro áreas 1300×1200 a 2500×1600 mm, 1800 mm/s, 50 mm y herramientas opcionales según material; ambos rubros revisados. |
| GLSA | BLOQUEADA: `iECHO-GLSA.pdf` pp. 1–2 documenta GLSA-2520 con 75 mm y 500 mm/s; `iECHO-GLSA-GLSC.pdf` p. 2 documenta GLSA-1818/1820/1822 con 60 mm comprimidos y 60 m/min. No se supone equivalencia entre modelos o condiciones; advertencia añadida. |
| GLSC | VERIFICADA: `iECHO-GLSA-GLSC.pdf` pp. 1–2. Modelos GLSC-1818/1820/1822, anchos 1,8/2/2,2 m, 90 mm comprimidos, 60 m/min y 6000 rpm; no se transfiere el espesor de GLSA. |
| LCT350 | VERIFICADA: `iECHO-LCT350.pdf` pp. 1–3. Corte láser de etiquetas, ancho de corte 350 mm, material 390 mm, rollo 700 mm, trayectoria láser hasta 8 m/s y alimentación hasta 1500 mm/s; son velocidades diferentes. |
| PK-0604 / PK-0705 | VERIFICADA: `PK0604-PK0705.pdf` pp. 1–2. Carga automática; áreas 60×40/75×53 cm, 1000 mm/s y 2 mm estándar o 6 mm Plus con EOT. Se corrigió el subgrupo de carga manual a automática. |
| PK-1209 PRO | BLOQUEADA: `Iecho-PK-1209-PRO.pdf` pp. 1–2. El texto presenta EOT para Pro y la tabla la asigna a Pro Max; confirmar herramienta para la versión ofrecida. Área 120×90 cm y carga automática; subgrupo corregido. |
| RK | BLOQUEADA: `iECHO-RK.pdf` pp. 1–2. Tabla indica diámetro de núcleo de 440 mm frente a rollo máximo de 400 mm, imposible de conciliar como diámetros; se agregó consulta sin sustituir valores por intuición. Corte 1,2 m/s por cabezal y avance 0,6 m/s. |
| Serie BK3 | VERIFICADA: `Serie-Bk3-iecho.pdf` pp. 1–2. Modelos 1713/2513/2517, hasta 2500×1700 mm, 1500 mm/s, 50 mm y herramientas según configuración; ambos rubros revisados. |
| Serie TK4S | VERIFICADA: `Serie-TK4S-iecho.pdf` pp. 1–3. Página de serie de 11 modelos, áreas 150×160 a 550×320 cm, 1500 mm/s, 50 mm y viga simple/doble; ambos rubros revisados. |
| Spreading Machine | VERIFICADA: `iECHO-Spreading-Machine.pdf` p. 1. Series AX-ZS y ZM, 1600–3100 mm según versión, hasta 200 kg/110 m/min en ZM y alturas de tendido según configuración. |

**Corte:** 78 VERIFICADAS, 31 BLOQUEADAS y 16 PENDIENTES = 125 fichas. Restan Kartech (4), Pengda (2), Saga (8), Unikonex UL-GS y Flora X2512EP Pro. Las 16 pendientes deben procesarse antes de reclasificar todos los bloqueos y preparar la lista unificada de consultas.

## Lote final de pendientes: 16 fichas

| Ficha | Estado y evidencia |
|---|---|
| Kartech KH-1316 | VERIFICADA: `Kartech-KH-1316.pdf` p. 1; área 1300×1600 mm, hasta 100 m/min, profundidad 0,03–1 mm, vacío/base adhesiva y dos portaherramientas. Ambos rubros cotejados. |
| Kartech Serie GK | VERIFICADA: `Kartech-Serie-GK.pdf` pp. 1–2; seis variantes, áreas 1600×2500, 2500×4000 y 3200×3000 mm; 50 mm estándar o 120 mm H. Se corrigió la presentación que omitía que una mesa alcanza 4000 mm de largo. |
| Kartech Serie KF | VERIFICADA: `Kartech-Serie-KF.pdf` pp. 1–2; KF-0912/KF-1313, 900×1200/1300×1300 mm, alimentación automática y espesores 50/120 mm según modelo. |
| Kartech Serie KT | VERIFICADA: `Kartech-Serie-KT.pdf` pp. 1–2; cuatro modelos, banda automática, 300–1800 mm/s y 50 mm según material. |
| Pengda Serie 65 | VERIFICADA: `Pengda-Serie-65.pdf` pp. 1–2; PD-6502/6503/6506, cilindros 260/320/500 mm y hasta 2,6/3/5 m/min respectivamente. |
| Pengda Serie S | VERIFICADA: `Pengda-Serie-S.pdf` pp. 1–2; PD-1200S/1600S, ancho 1200/1600 mm, tambor con aceite y 0,5–5,4 m/min. |
| Saga FC6290 | BLOQUEADA: `daniel-moras-saga-fc6290.pdf` pp. 1–2 identifica SG-FC620900B01. Los datos 640×880 mm, rollo 600 mm, 700 mm/s y 750 gf corresponden al PDF; falta confirmación oficial de que FC6290 sea esa denominación abreviada. |
| Saga Serie ASC | VERIFICADA: `Saga-Serie-SG-ASC.pdf` pp. 1–6; página de familia para ASC1907A, ASC2312 y ASC2301 con alimentación automática; comparte variante con la ficha individual ASC2301 y no constituye otra máquina. |
| Saga Serie SG-CIIP | VERIFICADA: `Saga-Serie-SG-CIIP.pdf` pp. 1–2; material hasta 72/140/180 cm, corte hasta 61/125/169 cm, 700 mm/s y 900 gf. |
| Saga SG-ASC2301 | VERIFICADA: `Saga-Serie-SG-ASC.pdf` pp. 5–6; corte 530×740 mm máximo, vacío, CCD, hasta 1050 mm/s y 750 gf de corte / 1900 gf de hendido. |
| Saga SG-ASF420 | VERIFICADA: `Saga-SG-ASF420.pdf` pp. 1–2; alimentación A2, corte 430×672 mm y 2–6 hojas/min según complejidad. |
| Saga SG-SC2310 | VERIFICADA: `Saga-SG-SC2310.pdf` pp. 1–2 y [ficha ISD](https://isdsa.com.ar/comunicacion-visual/saga-sg-sc2310/); corte 330×483 mm, hasta 100 hojas, 1200 mm/s y CCD. |
| Saga SG-SC30II Pro+ | VERIFICADA: `Saga-SG-SC30II-PRO.pdf` pp. 1–2 y [ficha ISD](https://isdsa.com.ar/comunicacion-visual/saga-sg-sc30ii-pro-plus/). El PDF y la oferta identifican Pro+; corregido el nombre visible sin cambiar la ruta. Hoja 330×483, corte 325×473 mm y 1500 mm/s. |
| Saga TM1600B | VERIFICADA: `Saga-TM-1600B.pdf` pp. 1–2; corte 1600 mm, 200–1000 mm/s, hasta 0,5 mm de espesor y cuchillas longitudinales según configuración. |
| Unikonex Serie UL-GS | VERIFICADA: `Unikonex-Serie-UL-GS.pdf` pp. 1–2; UL-GS13090 CO₂ 150 W, 1300×900 mm, 500 mm/s y cámara CCD opcional. |
| Flora X2512EP Pro | BLOQUEADA: `X2512Pro-EP.pdf` pp. 1–2 titula X2512Pro/EP/G6 y también menciona X2512S en las características. Confirma 254×130 cm y 82 m²/h en 3 filas/6 EP para su configuración, pero falta confirmar correspondencia exacta con la denominación y las funciones de la ficha. |

**Corte:** 92 VERIFICADAS y 33 BLOQUEADAS = 125 fichas; 0 PENDIENTES y 0 PARCIALES. Las 125 fichas fueron procesadas, pero las 33 bloqueadas no están verificadas integralmente. El número de fichas no equivale al de máquinas: hay páginas de serie, fichas individuales, variantes y dos rutas para la misma familia Monoprint/Colorprint.

**Comprobación local tras los últimos lotes:** `validate:equipos` pasó con 142 registros, 125 identificadores y 19 tarjetas comerciales; el build generó 154 páginas; `validate:links` no encontró referencias locales rotas y `validate:seo` revisó 154 páginas en modo indexable. La compilación inicial dentro del aislamiento falló con `spawn EPERM`; se repitió fuera de ese aislamiento y terminó correctamente. Estas pruebas no comprueban la exactitud de los 33 bloqueos ni el estado de producción.

### Reevaluación autónoma de bloqueos — avance 1

**Corte documental anterior: 110 verificadas y 15 bloqueadas.** Se revisaron únicamente fichas antes bloqueadas. En los casos resueltos por atribución u omisión, VERIFICADA se refiere a las afirmaciones efectivamente publicadas: no significa que esté determinada la configuración que cada cliente recibirá. La selección pública posterior es la indicada al inicio del informe.

Validación del corte: build local de 154 páginas; `validate:equipos` con 125 identificadores y 19 tarjetas, `validate:links` y `validate:seo` correctos. Se comprobó la presencia y rubros de las fichas editadas en el catálogo canónico. No se desplegó el resultado.

- **Golden Laser LC-350, LC-520 y variantes F/B — seis verificadas para lo publicado.** El [catálogo ISD 2025](https://areadeimpresion.com.ar/pdf/Flora%20-%20Golden.pdf), pp. 9–11, identifica las seis, sus modalidades y anchos de banda; las páginas del fabricante de [LC estándar](https://goldenlaser.cc/laser-die-cut/lc350/), [F](https://goldenlaser.cc/laser-die-cut/lc350f/) y [B](https://goldenlaser.cc/laser-die-cut/lc350b/) confirman modelos y funciones. ISD llama ancho de banda a 350/520 mm; el fabricante lo expresa como ancho de corte: la ficha muestra ambas atribuciones y pide verificar las dos medidas. Las fotos ya se identifican como referenciales de familia. No se publica una tensión fija: ISD señala 380 V trifásico y el fabricante ofrece otras tensiones; confirmar la unidad concreta al instalarla. Tampoco se publica velocidad: las tablas y textos de las páginas del fabricante presentan unidades o cifras inconsistentes. Ninguna de esas omisiones pretende resolver la configuración eléctrica comercial.
- **iECHO RK — verificada para lo publicado.** La [ficha oficial RK](https://www.iechocutter.com/rk-digital-label-cutter-product/) y el [PDF oficial RK, p. 2](https://www.iechocutter.com/uploads/RK-Digital-label-cutter.pdf) indican núcleo de 76 mm, mientras el PDF local `iECHO-RK.pdf`, pp. 1–2, muestra 440 mm en esa fila. Los documentos oficiales difieren a su vez en diámetro máximo de bobina (400/350 mm). Se eliminó la cifra única de 400 mm de la característica de capacidad y se muestran ambos valores como dato a confirmar según versión; las demás cifras publicadas conservan su fuente. La documentación no demuestra qué versión exacta entrega ISD.
- **Allwin HB2200 UV — verificada para lo publicado.** Se conserva la discrepancia explícita de 24/28 cabezales del PDF local en notas de consulta, pero la ficha no afirma un máximo determinado. La [ficha ISD específica](https://isdsa.com.ar/comunicacion-visual/allwin-hb2200-uv/) confirma la configuración estándar de cuatro, el tipo de cabezal y velocidades publicadas; no convierte 28 en una configuración argentina comprobada.
- **Flora FP1350 — verificada para lo publicado.** `Flora-FP1350.pdf`, pp. 1–2: la ficha informa solo el máximo común de 0,35 mm y explicita los mínimos de 0,06 mm para la tabla general y 0,04 mm para la desbobinadora como dato a consultar, sin atribuir un mínimo único a toda la línea.
- **Flora Swift 440 Ultra y 660 Ultra — verificadas para lo publicado.** `daniel-moras-flora-editorial-catalogo.pdf`, p. 7: en ambas fichas se quitó la velocidad presentada como máximo inequívoco; se atribuyen 140 m/min a la tabla de cada modelo y hasta 160 m/min al texto general sin variante. La velocidad efectiva de la configuración comercial permanece sin resolver y se muestra como consulta; no se interpreta que 160 corresponda a una Ultra.
- **iECHO GLSA — verificada para lo publicado.** El [folleto ISD de GLSA-2520](https://solvent.com.ar/wp-content/uploads/2024/05/iECHO-GLSA.pdf), p. 2, atribuye 75 mm y 500 mm/s a esa variante; `iECHO-GLSA-GLSC.pdf`, p. 2, documenta 60 mm comprimidos y 60 m/min para GLSA-1818/1820/1822. Se corrigieron descripción, resumen y aplicaciones que extendían los datos de 2520 a toda la serie. Las características de otras variantes se distinguen en la ficha y no se interpretan como una misma máquina.
- **DIJI DJ-E1601 — verificada para lo publicado.** El [PDF ISD](https://isdsa.com.ar/wp-content/uploads/2024/08/DIJI-DJ-E1601-08-08-2024-web.pdf), pp. 1–2, difiere en la resolución de seis pasadas (720×1080 / 720×1800 dpi), aunque coincide en 15 m²/h. La ficha conserva la velocidad y explica la discrepancia; no atribuye una resolución definitiva a ese modo.
- **Flora Phenix 440E — verificada para lo publicado.** El PDF específico `Phenix-440E.pdf`, p. 2, y la [ficha de Solvent](https://solvent.com.ar/industria-editorial/flora-phenix-440e/) indican 75 m/min; el catálogo editorial, p. 6, indica hasta 100 m/min. La ficha atribuye las dos cifras y pide confirmar la configuración, sin presentar ambas como equivalentes. La definición comercial de la velocidad sigue abierta.
- **Flora X5 — verificada para lo publicado.** `Flora-X5.pdf`, p. 2, y la [ficha específica de Solvent](https://solvent.com.ar/industria-textil/flora-x5/) relacionan 510 m²/h con 508×1200 dpi. Se quitó de los metadatos la afirmación de que es el máximo absoluto y se mantuvo visible que [ISD](https://isdsa.com.ar/impresion-directa-sobre-tela/) menciona hasta 800 m²/h sin condiciones comparables.
- **Flora XTRA3300H Plus — verificada para lo publicado.** `daniel-moras-flora-xtra3300h-plus.pdf`, pp. 1–2: no se publica una cifra única de productividad y se muestran como pendientes de configuración los 438 m²/h express y 199 m²/h sin condiciones comparables. La velocidad comercial no quedó establecida.
- **iECHO PK-1209 PRO — sigue bloqueada:** el [folleto del fabricante](https://www.phe.com.au/website-images/iecho-1209-Pro-Max.pdf), p. 2, asigna la herramienta oscilante al Pro Max, no a la lista estándar Pro; también diferencia sus materiales. El cableado genérico PK1209 de iECHO no demuestra por sí solo que EOT se incluya en Pro. Hay que aclarar la versión y los materiales de la configuración comercial sin trasladar los del Pro Max.
- **Flora TX2000EP — verificada para lo publicado.** `Flora-TX2000EP.pdf`, pp. 1–2: se atribuyen 310/620 m²/h a cuatro/ocho cabezales a 300×600 dpi, sin presentarlos como máximos absolutos frente a los 640 m²/h de otra publicación de ISD. Se conserva la advertencia por FM/FR; no se adjudica un fluorescente concreto sin evidencia.
- **Allwin Serie EP1600 — verificada como página de familia.** El [índice del fabricante](https://www.allwintech.com/en/product/photo-machine) y su [ficha AW-EP1608](https://www.allwintech.com/en/product/photo-machine-208.html) confirman que existe esa variante de ocho cabezales y cuatro colores, no que ISD la comercialice. Se acotaron las afirmaciones de ancho y cabezal i3200 a las variantes EP1601–EP1606 documentadas y se mantiene la consulta de disponibilidad; no se creó ni agregó una ficha individual EP1608.
- **Flora TX2600EP / TX3200EP — siguen bloqueadas:** el [catálogo de Flora Endüstriyel](https://floraendustriyel.com/tema/genel/uploads/katalog/dosya/MOB%C4%B0L-KATALOG.pdf), pp. 5–8, identifica específicamente 4–8 Epson S3200 y 2600/3200 mm de impresión; para ocho cabezales indica respectivamente 900/450 y 1100/550 m²/h en una/dos pasadas. Es documentación de otra oferta comercial y no confirma por sí sola las velocidades o anchos de material atribuidos a ISD. Se retiraron los anchos de material 2,70/3,30 m sin fuente específica y las afirmaciones incondicionales de productividad 310/620; la ficha distingue expresamente los valores del catálogo extranjero y pide confirmar la versión argentina.

### Cierre de clasificación de bloqueos — corte anterior

- **Resolubles con la documentación disponible:** se aplicaron las correcciones documentadas en los lotes; no queda una ficha bloqueada que pueda cerrarse íntegramente con las fuentes comprobadas, sin dar por equivalentes variantes o condiciones que no están demostradas.
- **Aclaración posible, sin borrar información importante:** se precisaron las condiciones de TX2000EP, los modelos de GLSA, la herramienta condicionada en PK-1209 PRO, el espesor de FP1350, la automatización de XTRA3300H Plus y los rangos de las mesas GK. Estas aclaraciones reducen afirmaciones ambiguas, pero no responden por sí solas las preguntas de configuración; las fichas afectadas siguen bloqueadas cuando corresponde.
- **Confirmación de ISD o fabricante:** los 33 bloqueos restantes requieren aclarar por lo menos una especificación, denominación, configuración o imagen. Las preguntas comunes se agrupan a continuación; una respuesta puede resolver varias fichas. No se deben completar las cifras por analogía con otra variante.

### Consultas históricas — descartadas por decisión comercial

Solicitar a ISD o al fabricante la documentación de la versión comercializada. Los nombres de PDF son archivos de `public/pdfs/equipos/`; las páginas son del PDF. Las preguntas por requisitos de una instalación concreta siguen siendo necesarias al cotizar, aun en fichas verificadas, y no implican que estén bloqueadas.

| Equipo | Dato indispensable y fuentes |
|---|---|
| Allwin C3200 UV | ¿Qué cantidad de cabezales y velocidades, con sus modos, corresponden a la versión ofrecida? `Allwin-C3200-UV.pdf`, pp. 1–2: hasta 3 y 35 m²/h; [ISD](https://isdsa.com.ar/comunicacion-visual/allwin-c3200-uv/): hasta 4 y 114 m²/h a cuatro pasadas. |
| Allwin E5300 UV | Enviar ficha de esta variante UV con ancho de impresión y material, cabezales y velocidad por modo; no se encontró documento específico verificable. El fabricante publica E530 solvente, lo que no confirma una versión UV. |
| Allwin HB5300 UV | ¿El ancho de impresión es 5,20 o 5,30 m en la versión ofrecida? `daniel-moras-allwin-serie-hb-uv.pdf`, pp. 1–3, difiere de la página ISD. |
| Flora Phenix 330 | Confirmar identidad de la variante CMYK a doble faz vigente y su correspondencia con los documentos. `daniel-moras-flora-phenix330.pdf` (2026), p. 2, indica CMYK; `Flora-Phenix330-Phenix440.pdf` (2024), p. 2, distingue 330 negra y 330C CMYK. La web mantiene CMYK según el documento más reciente y la confirmación previa del usuario. |
| Flora Phenix 440 | ¿Cuáles son los anchos de impresión y de bobina de la versión ofrecida? `Flora-Phenix330-ISD-2026.pdf`, p. 2: 440/465 mm; `daniel-moras-flora-editorial-catalogo.pdf`, p. 6: 436/460 mm. |
| Flora ROC 880 | Confirmar la oferta local y proporcionar ficha de la configuración: el [distribuidor Flora](https://floraprinter.ru/printers/flora-roc-880/) documenta impresión de 916 mm y banda de 940 mm, pero no prueba la configuración ISD. |
| Flora TX2600EP y TX3200EP | Facilitar las fichas de ambas configuraciones ofrecidas: ancho de material, cabezales y productividad por modo. El [catálogo de otra región](https://floraendustriyel.com/tema/genel/uploads/katalog/dosya/MOB%C4%B0L-KATALOG.pdf), pp. 5–8, confirma modelos, 2600/3200 mm de impresión y velocidades por pasada de sus versiones, pero no prueba que sean las argentinas. |
| Flora X3 | Confirmar ancho de impresión y material: `Flora-X3.pdf`, pp. 1 y 3, declara 2000 mm en portada y 1900/1950 mm en tabla; [ISD](https://isdsa.com.ar/impresion-directa-sobre-tela/) también menciona 2000 mm de impresión. |
| Flora X7 | Confirmar ancho de impresión y material: `Flora-X7.pdf`, pp. 1–2, indica 1850 y 1900 mm de impresión; el artículo de ISD menciona 1900 mm. |
| Flora X33S UV | ¿La X33S UV es exactamente la X33UV del PDF `Flora-X33S-UV.pdf`, pp. 1–2? Enviar ficha de la variante ofrecida: la identidad determina la aplicabilidad de sus especificaciones. |
| HD Digital C200 | Confirmar identificación y alimentación: `HD-Digital-C200.pdf`, p. 1, muestra portada C200, tabla C400 y 220 V frente a 220–380 V/24,5 A; [ISD](https://isdsa.com.ar/industria-textil/hd-digital-c200/) repite las cifras eléctricas. |
| iECHO PK-1209 PRO | Confirmar si es Pro o Pro Max y herramientas/materiales incluidos; el [folleto del fabricante](https://www.phe.com.au/website-images/iecho-1209-Pro-Max.pdf), p. 2, distingue EOT y materiales del Pro Max. |
| Saga FC6290 | Confirmar que el nombre corresponde al código SG-FC620900B01 de `daniel-moras-saga-fc6290.pdf`, pp. 1–2. Un distribuidor externo los relaciona, pero no acredita por sí solo la identidad de la versión comercial ISD. |
| Flora X2512EP Pro | Confirmar si X2512Pro/EP/G6 es el equipo ofrecido y a qué variante aplican las características que el PDF `X2512Pro-EP.pdf`, pp. 1–2, atribuye a X2512S. La [ficha Solvent](https://solvent.com.ar/comunicacion-visual/flora-x2512ep-pro-impresora/) vincula parte de las cifras, pero no aclara esa referencia. |

## Filtros y pruebas visuales realizadas

Se comprobó en navegador local la búsqueda por nombre de las 125 fichas y los cinco rubros. Se corrigió el filtro para evaluar rubro, categoría y proceso dentro del mismo contexto, en lugar de usar solo el primer rubro del equipo. Se comprobó como ejemplo iECHO BK4 en Comunicación visual / Mesas de corte. Capturas locales: ficha X3 en móvil de 390 px, tarjetas a 768 px y ficha J-230E a 1440 px; no constituyen una revisión visual integral de todas las páginas ni de todos los tamaños.

En la revisión posterior se corrigió el hero de Equipos reutilizando el estilo de los rubros aprobados. Se inspeccionó en navegador a 390, 768, 820 y 1440 px; se recorrieron los cinco rubros y se probaron búsqueda, filtros individuales y combinados, estado vacío, paginación y apertura de fichas. Se inspeccionaron como muestra Phenix 440E, iECHO BK4, Golden Laser LC-350B, X33S UV y Saga FC6290. No se inspeccionaron individualmente todas las fichas en los cuatro tamaños. Se preparó la [consulta agrupada para ISD](consulta-isd-catalogo.md), sin enviarla.

La compilación local final generó 154 páginas. Pasaron `validate:equipos` (125 identificadores y 19 tarjetas), `validate:links`, `validate:seo` (154 páginas, modo indexable local) y `validate:whatsapp`. Las categorías de E5300 UV y X33S UV se mantienen provisionales hasta confirmar las variantes; las fichas continúan bloqueadas y deben revisarse antes de aprobar su publicación.

Validaciones finales de este lote: `validate:equipos`, `validate:links`, `validate:seo` y `validate:whatsapp` aprobadas. Build local en modo indexable, con `SITE_URL=https://danielmoras.com.ar` y `SITE_INDEXING=true`: 154 páginas HTML generadas; el validador SEO se ejecutó con esas mismas variables y revisó las 154. Son comprobaciones locales y no prueban la indexación efectiva en Google. El formulario no se modificó.

## Search Console: datos observados

- Propiedad de dominio `danielmoras.com.ar`, informe general consultado nuevamente el 2/12 y todavía actualizado al **26/11/2026**, antes de la publicación de Astro del 30/11: 57 indexadas, 80 sin indexar. No es una medición actual de la totalidad de fichas Astro.
- Motivos: 73 descubiertas sin indexar, seis rastreadas sin indexar y una con redirección. No aparecieron otros motivos en ese informe. Las 73 eran URL de la estructura anterior y los seis casos rastreados eran PDF antiguos.
- El sitemap `https://danielmoras.com.ar/sitemap.xml` figura enviado y leído el 30/11, estado **Correcto**, 149 páginas descubiertas. Su conjunto de 149 URL coincidió con el sitemap de la compilación local comprobada.
- Inspección real: la Home está indexada, último rastreo 1/12, rastreo e indexación permitidos y canonical declarada y seleccionada coincidentes. `https://danielmoras.com.ar/equipos/flora-x3/` también figura indexada, rastreada el 30/11, con canonical coincidente. Son dos ejemplos, no prueba de indexación de todas las fichas.
- `robots.txt` público permite rastreo y referencia el sitemap; en la Home consultada no se recibió `X-Robots-Tag`. La producción consultada es Astro. No se inferió el valor de las variables privadas del servidor a partir de esos hechos.
- La exclusión de `http://danielmoras.com.ar/` por redirección es coherente con la versión HTTPS. No se solicitó validación de corrección ni se repitió el envío del sitemap.
- Al consultar hoy las 73 URL históricas descubiertas, 44 respondieron 301 y 29, 404. Sus 38 destinos distintos respondieron 200 al seguir la normalización de barra final; se identificó una redirección genérica de Swift que debe confirmarse. Los seis PDF antiguos respondieron 404. La lista y acciones individuales están en `indexacion-urls-2026-12-02.md`. El 404 puede ser correcto si el equipo fue retirado; redirigir solo cuando exista correspondencia exacta y confirmada.

## Pendientes antes de publicación

1. Mantener excluidas las tres fichas sin identidad o tecnología confirmada y conservar las doce restantes con información respaldada; no solicitar nuevas confirmaciones a ISD por decisión comercial.
2. En la publicación autorizada, instalar y verificar las reglas 301 preparadas para la ficha unificada Monoprint/Colorprint, reemplazando la regla histórica que actualmente apunta a la ruta duplicada.
3. Revisar Search Console cuando los informes de páginas incluyan datos posteriores a la publicación. Investigar URL nuevas no indexadas individualmente; no deducir la causa de indexación solo a partir de un 404 histórico.
4. Cuando se autorice una publicación futura: comprobar producción, sitemap, canónicas, redirecciones y luego inspeccionar las URL comerciales prioritarias. Solicitar indexación solo cuando corresponda y validar incidencias únicamente después de corregirlas. No hay garantía de indexación ni de plazos.
