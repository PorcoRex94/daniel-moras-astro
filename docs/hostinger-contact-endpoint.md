# Formulario de contacto en Hostinger

## Estado del repositorio

Astro sigue siendo estático. El formulario del sitio valida en el navegador y se prepara para enviar JSON a `PUBLIC_CONTACT_FORM_ENDPOINT`; no contiene destinatarios ni credenciales. El endpoint PHP se mantiene fuera de `public/` en `hosting/contact-endpoint/` para que no se copie por accidente a `dist/`.

La propuesta usa PHP y SMTP autenticado, no `mail()`. PHPMailer se instala con Composer. El endpoint limita la lectura real a 16 KiB, valida el JSON y los campos, contabiliza intentos por `REMOTE_ADDR` antes de SMTP y reserva cada solicitud en SQLite mediante transacciones. No se aceptan cabeceras de IP del cliente. El origen, cuando está presente, debe coincidir exactamente con la lista configurada; no sustituye al límite ni al honeypot.

Si el proceso cae, SMTP informa un error o no se puede guardar la confirmación después del envío, la solicitud queda `pending`: se informa un resultado incierto y la misma clave no se reenvía automáticamente. Debe revisarse la recepción con el destinatario antes de intentar una nueva consulta. Esto reduce duplicados, pero **no garantiza entrega exactamente una vez**. La base contiene únicamente identificadores y resúmenes HMAC, estado y marcas de tiempo, no consultas ni emails en texto; requiere un plan de respaldo, retención y mantenimiento privado. El límite se aplica por dirección de conexión, de modo que detrás de un proxy todos los visitantes podrían compartir cuota: confirmar topología sin confiar en `X-Forwarded-For`.

## Datos indispensables antes de habilitarlo

1. URL final HTTPS que se usará en producción (`SITE_URL`) y que se agregará a `allowedOrigins`.
2. Destinatario comercial autorizado (`recipientEmail`). El email visible en la web no se usa como destinatario por defecto.
3. Proveedor real de la cuenta remitente, servidor, puerto, cifrado, usuario y credenciales SMTP, dirección y nombre del remitente. El alojamiento web en Hostinger no determina el proveedor del correo.
4. Confirmación de una versión PHP vigente y actualizada con `pdo_sqlite`, `mbstring` y `openssl`, y Composer/SSH, o procedimiento equivalente aprobado para instalar PHPMailer. El código exige PHP 8.1 como mínimo de compatibilidad, pero esa rama ya no recibe soporte de seguridad; elegir una rama mantenida, por ejemplo 8.4, con sus últimas correcciones.
5. Directorio privado y exclusivo fuera de `public_html`, propietario del proceso PHP y permisos `0700` para SQLite. Generar un secreto aleatorio único de al menos 32 bytes y conservarlo fuera de Git.
6. Destinatario de prueba autorizado para una recepción real, incluido Reply-To.

No completar `PUBLIC_CONTACT_FORM_ENDPOINT` ni declarar el formulario operativo hasta que los seis puntos estén resueltos.

## Instalación en Hostinger

1. Para revisión, construir con `SITE_URL=https://subdominio-de-revision` y `SITE_INDEXING=false`. Para producción, usar el dominio definitivo y `SITE_INDEXING=true` una vez autorizada la indexación. En ambos casos, configurar `PUBLIC_CONTACT_FORM_ENDPOINT=/api/contact.php` solo cuando ese endpoint exista. El número público de WhatsApp confirmado se centraliza en `src/lib/commercial-contact.js` y puede configurarse mediante `PUBLIC_WHATSAPP_NUMBER` en el entorno de build.
2. Solo tras autorizar la publicación, subir el contenido de `dist/` a la raíz pública específica del sitio, sin sobrescribir otros sitios.
3. En `public_html/api/`, colocar únicamente `contact.php` y `contact-core.php`. No colocar `tests/`, `composer.json`, `vendor/`, configuración ni SQLite en el árbol público.
4. Crear fuera de `public_html` el archivo `private/contact.config.php` copiando `contact.config.example.php`. Completarlo en el servidor, sin poner credenciales en comandos, historial, capturas ni Git.
5. Instalar PHPMailer en `private/contact-deps/vendor/`, siguiendo el procedimiento privado siguiente. El endpoint busca esa ruta y no usa un `vendor/` público.
6. Confirmar que `private/contact-rate-limit/` existe, tiene permisos `0700`, es escribible por el usuario que ejecuta PHP web, se encuentra fuera de toda raíz pública y permite bloqueos SQLite fiables. Confirmar que PHP puede leer la configuración y `vendor/` privados sin ampliar permisos innecesariamente.
7. Antes de configurar el endpoint público, ejecutar `php -l contact.php`, `php -l contact-core.php` y, en una copia aislada no pública del proyecto, `npm run validate:contact:php`, `npm run validate:contact:contract` y `npm run validate:contact:http`. Se puede indicar el ejecutable mediante `CONTACT_TEST_PHP`. La última prueba inicia PHP solo en `127.0.0.1`, usa un sustituto de PHPMailer y no envía correo. No subir `tests/` a `public_html`.
8. En un entorno privado de prueba, validar recepción en el destinatario autorizado, asunto exacto `Nueva consulta web — Daniel Moras`, Reply-To, datos inválidos, límite de frecuencia, reintentos concurrentes, indisponibilidad del almacenamiento, error SMTP y comportamiento sin JavaScript. Confirmar que una respuesta incierta no se reenvía automáticamente. Nunca efectuar una prueba real sin autorización del destinatario.

Si la estructura de directorios difiere, configurar `DANIEL_MORAS_CONTACT_CONFIG` en el entorno PHP con la ruta absoluta del archivo privado. Si el panel no permite variables de entorno, ajustar esa ruta una sola vez en el endpoint **sin incluir secretos**.

La ruta predeterminada de Composer es fija: `dirname(__DIR__, 2) . '/private/contact-deps/vendor/autoload.php'`. Si `api/` no está directamente bajo la raíz pública prevista, adaptar esa ruta sin secretos y volver a ejecutar las pruebas. Estar fuera de una carpeta llamada `public_html` no basta: verificar que `private/` no sea raíz ni alias web de ningún sitio y probar su inaccesibilidad mediante HTTPS cuando exista un entorno autorizado.

## Estructura prevista y reversión

```text
raíz-de-este-sitio/                  # ejemplo: confirmar rutas reales en hPanel
  public_html/                      # raíz web exclusiva de este sitio
    index.html ...                  # contenido de dist/
    api/contact.php
    api/contact-core.php
  private/                          # fuera de TODAS las raíces y alias web
    contact.config.php              # credenciales; solo lectura para PHP
    contact-deps/composer.json
    contact-deps/composer.lock
    contact-deps/vendor/            # PHPMailer
    contact-rate-limit/contact.sqlite
  backups/                          # privado; acceso restringido
```

Antes de cualquier instalación autorizada, guardar una copia privada del sitio anterior y de su configuración. Para volver atrás, restaurar la versión completa del sitio y endpoint correspondientes. Respaldar SQLite mediante el mecanismo de backup consistente de SQLite o con la aplicación detenida; no copiar el archivo en caliente sin contemplar sus archivos de transacción. Conservar de forma segura también el secreto HMAC y su configuración: cambiarlos o restaurar una base antigua puede alterar los límites y la protección contra duplicados. Confirmar la política de retención y recuperación con el responsable del hosting.

## Comprobación del alojamiento sin publicar

En hPanel identificar el plan, sitio y raíz documental exacta; revisar versión PHP y extensiones para ese sitio, acceso SSH/Composer y certificado HTTPS. No activar prestaciones ni cambiar la versión PHP de otros sitios. La disponibilidad efectiva depende del plan contratado. Si hay SSH, ejecutar estos comandos **solo en la cuenta y sitio correctos**; no muestran credenciales ni modifican archivos:

```sh
pwd
php -v
php -r 'foreach (["PDO", "pdo_sqlite", "mbstring", "openssl"] as $e) echo $e, ": ", extension_loaded($e) ? "OK" : "FALTA", PHP_EOL;'
php -r 'echo "proc_open: ", is_callable("proc_open") ? "OK" : "NO DISPONIBLE", PHP_EOL;'
command -v composer2 || command -v composer || true
composer2 --version 2>/dev/null || composer --version 2>/dev/null || true
node --version 2>/dev/null || true
```

Comparar CLI con la versión y extensiones del PHP **web** en hPanel: pueden diferir. Composer debe ser 2; Node >=22.12 solo se necesita para build y suites Node, no para servir Astro estático ni ejecutar el endpoint. `proc_open` se necesita para la prueba concurrente CLI; si está deshabilitado, documentar la limitación y ejecutarla en un entorno equivalente, sin afirmar que se probó en el hosting. Sin SSH, confirmar estos datos en hPanel o con soporte y preparar dependencias y build en una máquina confiable compatible; las comprobaciones de identidad PHP web, permisos y bloqueos quedan pendientes hasta disponer de un método privado autorizado. No subir `phpinfo()` ni pruebas accesibles públicamente.

## Pruebas Linux en copia privada

En una copia completa del repositorio **fuera de cualquier raíz web**, con PHP CLI y Node >=22.12, sin credenciales ni endpoint público:

```sh
php -l hosting/contact-endpoint/contact.php
php -l hosting/contact-endpoint/contact-core.php
php hosting/contact-endpoint/tests/contact-test.php
npm ci
SITE_INDEXING=false npm run build
npm run validate:contact
npm run validate:contact:markup
npm run validate:contact:php
npm run validate:contact:contract
npm run validate:contact:http
```

`CONTACT_TEST_PHP=/ruta/absoluta/php` permite elegir PHP CLI. La prueba HTTP crea un servidor temporal en `127.0.0.1`, usa PHPMailer simulado y no contacta SMTP. Requiere que esté permitido abrir un puerto local. Las pruebas usan directorios temporales propios: no escribir ni ejecutar contra SQLite real. El test concurrente comprueba dos procesos sobre esa ubicación temporal; repetir además sobre el mismo tipo de almacenamiento y bajo la identidad PHP web en un entorno aislado y privado. Si el sistema temporal y el directorio definitivo usan sistemas de archivos distintos, el resultado no confirma los bloqueos del almacenamiento definitivo.

## Dependencias privadas y SMTP

Solo después de confirmar el directorio privado y con Composer 2 disponible, trabajar en una copia privada de `hosting/contact-endpoint/composer.json` y ejecutar allí:

```sh
composer install --no-dev --classmap-authoritative
composer check-platform-reqs --no-dev
composer audit --locked
php -r 'require "vendor/autoload.php"; echo class_exists("PHPMailer\\PHPMailer\\PHPMailer") ? "PHPMailer OK\n" : "PHPMailer FALTA\n";'
```

La primera resolución genera `composer.lock`: revisarlo y conservarlo junto con esa versión; instalaciones posteriores deben usar ese lock. Las dependencias resueltas y el archivo de configuración deben estar en `private/contact-deps/` y `private/contact.config.php`, respectivamente. Si Composer no existe en Hostinger, construir las dependencias con Composer 2 en un entorno confiable compatible y trasladar únicamente el resultado privado tras autorización; volver a comprobar las extensiones del PHP web. La suite simulada no valida PHPMailer real ni TLS.

Identificar el proveedor de la cuenta elegida y confirmar sus parámetros SMTP oficiales. Configurar remitente y destinatario por separado, `allowedOrigins` con el origen HTTPS exacto y el secreto aleatorio privado. Mantener `PUBLIC_CONTACT_FORM_ENDPOINT` vacío hasta que se autorice la activación. La prueba de recepción, con destinatario autorizado y datos ficticios, debe comprobar entrega, asunto y Reply-To, validación, duplicados y resultado incierto; no ejecutar envíos reales sin autorización.

## Operación segura

- El endpoint solo acepta `POST` JSON de hasta 16 KiB leídos, con respuestas JSON y códigos HTTP 400/403/405/413/415/422/429/503 según el caso.
- `name`, `email` y `phone` se vuelven a validar en PHP; empresa, rubro y consulta son opcionales.
- El destinatario y remitente se leen solo desde el archivo privado.
- No se utiliza `mail()` ni se exponen errores SMTP al visitante.
- Ante un error de red o resultado incierto, el cliente conserva los datos y pide consultar por otro canal antes de reenviar. Con JavaScript desactivado los campos y el botón permanecen deshabilitados y se muestran alternativas de contacto.
- Una vez terminado el ensayo, conservar `PUBLIC_CONTACT_FORM_ENDPOINT` vacío en cualquier entorno de revisión que no tenga el endpoint configurado.

## Pruebas locales en Windows y diferencias con Hostinger

- PHP de MAMP puede ejecutarse por ruta absoluta sin modificar el PATH. Para estas pruebas se utilizó PHP 8.3.1 CLI, con `pdo_sqlite`, `mbstring` y `openssl` habilitadas mediante un `php.ini` temporal y `PHPRC`; esa versión puntual antigua sirve solo para la prueba aislada, no como recomendación de producción.
- PHP en Windows informa `0777` para el directorio temporal aunque se cree con `0700`. El control de producción rechaza ese resultado. Para ejercitar SQLite y el endpoint en Windows, los comandos `validate:contact:php` y `validate:contact:http` usan exclusivamente en la prueba un adaptador que simula el permiso POSIX para directorios temporales con nombre aleatorio. El endpoint original, el acceso SQLite y los procesos concurrentes se ejecutan realmente; el adaptador no comprueba ACL ni seguridad de permisos reales. No debe cargarse en Hostinger.
- En Linux, los mismos comandos no usan el adaptador y deben confirmar el modo, propietario, acceso privado y bloqueo SQLite reales. Ejecutarlos en una copia aislada con permisos y topología equivalentes al alojamiento definitivo; una validación en Windows no reemplaza esa prueba.
- El envío HTTP de la suite se sustituye por una clase de prueba que escribe únicamente un registro ficticio en un directorio temporal. Comprueba asunto, destinatario de prueba y Reply-To, pero no ejercita PHPMailer real, TLS, SMTP ni recepción. Composer y `vendor/` no estaban disponibles en el entorno local; su instalación y una prueba de recepción autorizada siguen pendientes.
- Composer declara `ext-pdo`, `ext-pdo_sqlite`, `ext-mbstring`, `ext-openssl` y PHPMailer. Sin un `composer.lock` versionado, la instalación resuelve versiones compatibles en ese momento; revisar y fijar la versión instalada antes de publicar.

Las guías de Hostinger describen la configuración SMTP, el uso de Composer y la recomendación de SMTP autenticado frente a `mail()`:

- https://support.hostinger.com/en/articles/1575756-how-to-get-email-account-configuration-details-for-hostinger-email
- https://support.hostinger.com/en/articles/5792078-how-to-use-composer
- https://support.hostinger.com/en/articles/11393648-php-mail-limitation-explained-how-to-improve-email-delivery-with-smtp
