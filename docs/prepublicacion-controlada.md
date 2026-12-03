# Publicación controlada: preparación local

Este documento y las reglas adjuntas son propuestas locales. No se aplicaron en Hostinger.

Los paquetes separados se preparan con `scripts/prepare-hostinger-package.py`: el de producción es indexable y su `.htaccess` es un candidato pendiente de cotejo con el servidor; el de revisión debe construirse con `SITE_INDEXING=false` y `--review`. Este último incluye `Require all denied` para impedir su exposición accidental. No es una autenticación utilizable: el administrador debe sustituir esa denegación por protección real del directorio, confirmando que sin credenciales responde 401/403 antes de permitir pruebas. La revisión requiere un origen HTTPS propio y una raíz independiente de `public_html`; el `.htaccess` de producción no debe usarse allí, pues sus redirecciones apuntan al dominio real.

## Preparar la versión candidata

1. Conservar una copia verificable del sitio y de su `.htaccess` actuales y comprobar el procedimiento de reversión. Preservar por separado la configuración SMTP privada, las dependencias PHPMailer y sus permisos; no copiarlas a `public_html` ni al repositorio.
2. Compilar con `SITE_URL=https://danielmoras.com.ar`, `SITE_INDEXING=true` y `PUBLIC_CONTACT_FORM_ENDPOINT=/api/contact.php`. Estas variables no contienen contraseñas. Usar `SITE_INDEXING=false` para cualquier revisión que todavía no deba indexarse, con acceso restringido.
3. Preparar los archivos de `dist/` en un área de revisión independiente. Excluir `design-review/`, página interna de diseño que se genera con `noindex`; esa etiqueta no restringe el acceso. No incluir respaldos, `.env`, configuración privada, dependencias ni bases o directorios temporales.
4. El build estático no contiene el endpoint PHP: conservar la API existente y su configuración privada. La versión local genérica no es idéntica al PHP que ya fue probado en producción; si se decide sustituirlo, comprobar antes la ruta de configuración, `autoloadPath`, orígenes permitidos y permisos en el entorno de prueba. No sobrescribir la configuración privada ni PHPMailer.

## Redirecciones

- El archivo `hostinger-redirecciones-prepublicacion.conf` reúne las reglas históricas con destinos existentes y la nueva regla de la ruta duplicada. Es un fragmento para revisar e integrar en el `.htaccess` real, después de respaldarlo y antes de cualquier regla general. Conservar las demás reglas necesarias del servidor; no copiar el ejemplo completo por encima del archivo real.
- La regla anterior de `/etiquetas/monoprint--colorprint/5` debe **reemplazarse**, no agregarse por debajo de su versión antigua. Ambas rutas de Monoprint/Colorprint deben responder 301 directamente a `/equipos/retrofit-monoprint-colorprint/`.
- Retirar la regla histórica de `/comunicacionVisual/x33-uv/19`, que apunta a una ficha excluida. Sin equivalencia confirmada, esa URL y las tres fichas excluidas deben responder 404; no redirigirlas a otro equipo ni a la Home. Verificar que ningún fallback antiguo devuelva 200 para una ruta inexistente.
- `hosting/hostinger/redirects.json`, `redirects.htaccess` y `production.htaccess.example` conservan la versión histórica y **no son aptos para instalar tal como están**: todavía contienen esos dos destinos retirados. No regenerarlos sin actualizar primero la fuente y contemplar la ruta duplicada. El fragmento preparado no modifica dichos archivos históricos.
- El `.htaccess` dentro del paquete de producción convierte esas 76 reglas en redirecciones directas a la URL canónica con barra final y no contiene el fallback antiguo. Sigue siendo un candidato: solo se puede integrar definitivamente tras leer el `.htaccess` realmente activo y conservar reglas ajenas necesarias. El paquete no sustituye el directorio `/api/`.

## Prueba final y reversión

En el entorno autorizado, verificar HTTPS, las cinco páginas de rubro, una muestra de fichas y sus consultas, sitemap, canónicas, los 301 y los 404. Realizar una sola consulta de prueba desde el formulario con una dirección de respuesta autorizada y confirmar recepción en `daniel@danielmoras.com.ar` y copia `dmoras@isdsa.com.ar`, además del destinatario al pulsar Responder. La documentación anterior registra una prueba real satisfactoria de la versión entonces publicada; no confirma esta compilación candidata ni una sustitución del PHP.

Para la revisión, copiar el PHP que ya funciona a un `/api/` exclusivo del entorno de prueba y reutilizar la configuración y PHPMailer privados existentes; comprobar el origen permitido y la ruta de configuración para ese entorno sin mostrar ni sobrescribir contraseñas. No usar la API pública como ruta del staging. La prueba de acceso, las redirecciones y el envío real quedan pendientes hasta disponer del entorno autenticado.

Solo después de aprobar la versión y autorizar la publicación, activar los archivos y reglas comprobados, verificar nuevamente su respuesta pública y conservar la copia anterior para una reversión. No cambiar DNS como parte de esta preparación.
