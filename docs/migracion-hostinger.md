# Preparación de la migración a Hostinger

La web se publicó el 29 de noviembre de 2026 con autorización. Este documento conserva el procedimiento y los resultados de la migración.

## Actualización publicada el 3 de diciembre de 2026

- Se publicó el catálogo de 121 fichas, con 76 redirecciones directas verificadas. Las tres fichas excluidas y `design-review` respondieron 404; el sitemap contiene las 121 fichas públicas.
- Se comprobaron Home, cinco rubros, todas las fichas, búsqueda, filtros, paginación, una muestra de PDF y la validación del endpoint. Una consulta real fue aceptada y el usuario confirmó recepción en ambas casillas y Reply-To correcto.
- Se conservó la API PHP activa y su configuración privada. La copia exacta inmediatamente anterior quedó en `/home/USUARIO_HOSTING/domains/danielmoras.com.ar/.public_html-previo-20261203-v1/`; el respaldo comprimido anterior sigue en `/home/USUARIO_HOSTING/danielmoras-form-private/backups/web-antes-actualizacion-20261203.tar.gz`. Cotejar el estado vigente antes de cualquier reversión.
- La clave SSH temporal utilizada para la publicación se retiró del servidor y del equipo. No se modificó DNS.

## Estado histórico de la publicación del 29 de noviembre

- El sitio activo está en `https://danielmoras.com.ar`, con HTTPS y redirección de `www` al dominio sin `www`. No se modificó DNS.
- Las 133 URLs del sitemap respondieron correctamente y se verificaron sus títulos, descripciones, canónicas y H1. Las 74 redirecciones preparadas respondieron 301; una ruta inexistente respondió 404. Las 47 rutas antiguas sin equivalencia confirmada siguen pendientes de revisión comercial.
- El envío desde el formulario público fue aceptado y el usuario confirmó la recepción en ambas casillas y el Reply-To. La configuración SMTP y las dependencias permanecen fuera de `public_html`.
- Para el repositorio público, el código local calcula la ruta privada sin incorporar el usuario del hosting. Esta variante pasó las pruebas locales; el PHP activo conserva la ruta específica que ya fue probada en producción y todavía no se sustituyó por la variante genérica.
- El 29 de noviembre de 2026 se corrigió en producción el contraste de los mensajes de validación y estado. Se conservó una copia de la versión inmediatamente anterior en `/home/USUARIO_HOSTING/domains/danielmoras.com.ar/public_html-publicada-20261129/`.
- La web anterior permanece en `/home/USUARIO_HOSTING/domains/danielmoras.com.ar/public_html-anterior-20261129/`; también existe el respaldo privado descrito abajo. Antes de una reversión, verificar los archivos y la configuración vigentes para no perder cambios posteriores.
- La API de PageSpeed devolvió HTTP 429, pero se obtuvo un informe desde su interfaz: Editorial móvil puntuó 97 en rendimiento y la Home produjo `NO_LCP` en dos intentos. Son resultados de laboratorio; no hay datos suficientes de usuarios reales. Falta registrar/verificar la propiedad y enviar el sitemap en Search Console si aún no se hizo.

## Respaldo y paquete candidato

- El 29 de noviembre de 2026 se copió el `public_html` existente a `/home/USUARIO_HOSTING/danielmoras-form-private/private/respaldo-web-prepublicacion-20261129/public_html/`. La carpeta `assets` original y su copia mostraron 91,89 MiB y 241 inodos cada una; no se compararon hashes individuales.
- En el mismo directorio privado de respaldo se copió el `contact.config.php` anterior, sin modificar la configuración activa. Actualizar el respaldo si el sitio o la configuración cambian antes de publicar.
- El paquete local temporal `<directorio temporal local de la publicación>` es un candidato, no una publicación. Propone `https://danielmoras.com.ar` como dominio canónico y habilita indexación y endpoint; requiere aprobación y comprobaciones en Hostinger antes de su uso. No contiene credenciales ni dependencias privadas.
- El candidato contempla 74 redirecciones verificadas. Hay 47 rutas antiguas sin equivalencia confirmada que responderían 404: revisar su impacto antes de reemplazar el sitio. Instalar y verificar la configuración privada antes de habilitar el formulario público.

## Rutas anteriores

- `hosting/hostinger/sitemap-anterior-2026-11-29.txt` inventaría las 123 URLs publicadas en el sitemap anterior consultado ese día.
- `hosting/hostinger/redirects.json` registra únicamente equivalencias identificadas. Para regenerar y verificar las reglas, ejecutar `npm run build:hostinger:redirects` después del build.
- El resultado es `hosting/hostinger/redirects.htaccess`. En una prueba aislada de Apache se puede ejecutar `python scripts/test-hostinger-redirects.py`; definir `APACHE_HTTPD` si el ejecutable está en otra ubicación. Esta prueba no valida la configuración real de Hostinger.
- También se genera `hosting/hostinger/production.htaccess.example`: fuerza HTTPS, propone el dominio sin `www` como canónico, incorpora las redirecciones y elimina el fallback de la aplicación anterior. `python scripts/test-hostinger-production.py` prueba una muestra con HTTP/HTTPS local y compara el resto con las reglas comprobadas. El ejemplo debe cotejarse de nuevo con el servidor antes de instalarse.
- No copiar el archivo sobre el `.htaccess` actual: primero respaldarlo, revisar sus reglas y combinar las redirecciones antes de cualquier regla general o fallback. Probar los estados y destinos en un staging protegido antes de publicar.
- Se comprobó que `public_html` ya tiene un `.htaccess` con reglas de reescritura y un fallback a `index.html` para la aplicación anterior. El sitio anterior devuelve HTTP 200 para una ruta de prueba inexistente. Al migrar a Astro estático habrá que reemplazar ese fallback, conservando cualquier otra regla necesaria, y comprobar que las rutas realmente retiradas respondan 404.
- El script informa las URLs sin equivalencia identificada. No redirigirlas todas a Inicio ni a otro equipo por aproximación. Revisar el catálogo anterior y el tráfico en Search Console; conservar contenido relevante si corresponde o devolver 404 para contenido realmente retirado.
- Repetir el inventario y la comparación antes de publicar: el sitio anterior puede haber cambiado desde la fecha de la captura.

## Build de producción

Confirmar la URL canónica final. Si se confirma `https://danielmoras.com.ar`, una compilación de producción usa `SITE_URL=https://danielmoras.com.ar`, `SITE_INDEXING=true` y, solo cuando el endpoint esté instalado y comprobado, `PUBLIC_CONTACT_FORM_ENDPOINT=/api/contact.php`. Son variables de build, no credenciales.

El build por defecto debe permanecer sin indexación para revisión. No publicar un build de revisión en el dominio definitivo. En producción se eligió el dominio sin `www`; `robots.txt`, sitemap y redirección de `www` se verificaron tras la instalación.

## Formulario

La configuración SMTP que pasó la prueba real está fuera del directorio público, en el archivo privado de staging `contact-smtp-nuevo.config.php`. El endpoint busca por defecto `contact.config.php`: no basta con copiar los archivos PHP ni con activar la variable de Astro. Antes de publicar hay que respaldar la configuración privada existente y preparar una configuración de producción con las credenciales ya verificadas, los destinatarios confirmados y los orígenes HTTPS exactos autorizados. No se deben almacenar contraseñas en Git ni en `dist`.

`hosting/hostinger/contact-production.config.php.example` prepara esa configuración sin copiar ni mostrar la contraseña: carga el archivo privado ya probado y autoriza las dos variantes HTTPS. Se instaló como `contact.config.php` en la carpeta privada después de respaldar la configuración anterior. El archivo `contact-smtp-nuevo.config.php`, su directorio de frecuencia y PHPMailer deben conservarse para que funcione el formulario.

Se instalaron `contact.php` y `contact-core.php` bajo `/api/`, conservando PHPMailer y el almacenamiento fuera de `public_html`. La validación HTTP rechazó un email inválido con 422 y el envío desde el formulario real se recibió en ambas casillas, con Reply-To confirmado por el usuario.

La instalación pública, cualquier modificación del `.htaccess`, DNS y la prueba de envío posterior son operaciones separadas de esta preparación. Realizar respaldos y confirmar el plan de reversión antes de reemplazar el sitio existente.
