# Contraste de rutas anteriores con ISD

Consulta del 29-11-2026. Fuentes: [índice actual de 45 series de ISD](https://isdsa.com.ar/equipos/), [marcas actuales](https://isdsa.com.ar/marcas/) y el inventario del sitemap anterior de Daniel Moras. El índice no contiene todas las marcas ni todas las variantes, por lo que la ausencia de un nombre no demuestra que haya sido dado de baja.

La Flora Phenix 330 figuraba en el sitio anterior y está ofrecida en la [serie Phenix de ISD](https://isdsa.com.ar/equipos/flora-serie-phenix/). Se incorporó su ficha con [imagen](https://isdsa.com.ar/imagenes/equipos/flora-phenix-330.webp) y [PDF oficiales](https://isdsa.com.ar/catalogos/flora-phenix-330.pdf), y se preparó la redirección `/editorial/phenix-330/4` a `/equipos/flora-phenix330`. Ambas fuentes describen impresión CMYK en ambas caras. El PDF abarca 330 y 440; su texto genérico sobre corte menciona hojas en blanco y negro, mientras que las tablas técnicas identifican la impresión como CMYK doble faz.

La [serie Allwin EP1600](https://isdsa.com.ar/equipos/allwin-serie-ep1600/) y la [serie Saga ASC](https://isdsa.com.ar/equipos/saga-serie-asc/) también figuran en el índice actual de ISD. Se crearon fichas de familia con imágenes de referencia identificadas y se prepararon tres redirecciones antiguas hacia ellas, sin sustituir las fichas de modelos individuales.

## Estado publicado y reglas adicionales preparadas

El sitio publicado mantiene 47 rutas sin destino exacto. Localmente se prepararon dos reglas para las rutas de DJ-E1601. Quedarían 45 rutas sin destino exacto cuando estas reglas se instalen; todavía no se publicaron. El usuario aclaró que los equipos DIJI PW no deben incorporarse, por lo que esas rutas no se redirigen a fichas de modelos no ofrecidos.

## Las 47 rutas del diagnóstico publicado

Los números son direcciones, no modelos únicos: una misma ficha podía aparecer en varios rubros. El listado preciso se obtiene con `npm run build:hostinger:redirects`.

| Grupo | Rutas | Resultado del contraste |
| --- | ---: | --- |
| DIJI | 11 | ISD incluye DIJI entre sus marcas actuales. Las seis PW constan en un [catálogo comercial de 2024](https://isdsa.com.ar/wp-content/uploads/2024/10/DIJI-PW-Catalogo-Impresoras-Digitales-Single-Pass-HP-A3-web.pdf), y DJ-E1601 en un [PDF de 2024](https://isdsa.com.ar/wp-content/uploads/2024/08/DIJI-DJ-E1601-08-08-2024-web.pdf); esos documentos no prueban por sí solos la vigencia actual de cada modelo. La serie EP-UV y la antigua portada DIJI tampoco tienen equivalencia exacta confirmada en el sitio nuevo. |
| Mimaki | 19 | Las rutas comprenden modelos y tres tintas. Mimaki no figura en la lista actual de marcas de ISD; existen documentos y notas históricas, lo que no alcanza para concluir que cada producto siga vigente o haya sido retirado. |
| Allwin | 9 | Las rutas antiguas de C320 UV/Pro, EP1908, A-180 i3200, C1024i Plus, FB-2513/FB-3220 y tinta ES1 no tienen identidad exacta verificada con las fichas actuales. La ficha anterior de C320 UV informa cabezales KM1024 y hasta 45 m²/h, mientras que la [C3200 UV de ISD](https://isdsa.com.ar/catalogos/allwin-c3200-uv.pdf) informa KM9888H y hasta 114 m²/h: no se consideran equivalentes por similitud del nombre. |
| Saga | 1 | La antigua SC30II y la actual SC30II Pro no deben equipararse sin verificación: la ficha antigua y la nueva informan distinto número de cabezales. |
| G-Weike | 3 | G-Weike figura como marca actual de ISD. Las rutas antiguas identifican LF-1325LC, LC6090 y LC1390N; no se encontró en el índice actual una ficha que confirme esos modelos concretos. |
| HD Digital | 2 | La marca figura en ISD; no se verificó equivalencia exacta de las antiguas U603 y U303 con las fichas del catálogo nuevo. |
| Apex | 2 | Las antiguas UV6090i y UV4060 no tienen ficha equivalente en el catálogo nuevo. Apex no aparece en la lista actual de marcas de ISD; eso no demuestra por sí solo la situación comercial de cada modelo. |

No se configuraron redirecciones a equipos distintos. Las reglas comprobadas se publicaron; las rutas sin reemplazo responden 404. Queda pendiente confirmar si conviene conservar alguna ficha histórica o crear una ficha de familia con respaldo comercial vigente.
