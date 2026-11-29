# Formulario en Hostinger

El formulario utiliza PHP y el PHPMailer instalado en el hosting. Valida nombre, email y teléfono, incorpora honeypot y limita por IP a cinco intentos cada quince minutos mediante un archivo privado con bloqueo. No usa SQLite ni identifica reintentos: ante una respuesta incierta, comprobar las bandejas antes de reenviar. El botón evita clics repetidos mientras se procesa la consulta, pero no se garantiza que un reintento posterior no produzca duplicados.

El endpoint busca la configuración privada según la estructura de hosting documentada, tanto en staging como en `public_html/api/`. `DANIEL_MORAS_CONTACT_CONFIG` permite indicar explícitamente otra ruta. La plantilla debe apuntar al PHPMailer instalado fuera de `public_html`; esa carpeta debe conservarse mientras se use.

## Preparación privada

Los ayudantes de migración locales que contienen datos específicos del alojamiento se conservan fuera del repositorio público. La aceptación SMTP confirma únicamente que el servidor aceptó la prueba; la recepción y Reply-To deben comprobarse en las casillas.

1. Conservar el respaldo existente del staging. Mediante el administrador de archivos de Hostinger o SFTP, subir únicamente `contact.php`, `contact-core.php` y `test-staging.sh` a la carpeta privada `danielmoras-form-private/staging/contact-endpoint/`. No modificar `public_html` durante las pruebas de staging. Los archivos anteriores deben mantenerse como respaldo hasta confirmar la prueba.
2. Con el administrador de archivos, completar `smtp.password` en el archivo privado `contact.config.php` ya existente, fuera de `public_html`. No subirlo al repositorio ni enviar la contraseña por chat. Mantener los valores que ya funcionan de `autoloadPath` (ruta absoluta al `vendor/autoload.php` privado), `rateLimit.directory` (carpeta privada escribible, modo 0700) y `allowedOrigins`. Si alguna ruta no está configurada, confirmarla en Hostinger; no se reinstala PHPMailer.
3. Comprobar que la configuración privada tenga `recipientEmail` = `daniel@danielmoras.com.ar`, `ccEmail` = `dmoras@isdsa.com.ar`, `fromEmail` = `daniel@danielmoras.com.ar` y SMTP `smtp.hostinger.com`, puerto `465`, cifrado `ssl`, usuario `daniel@danielmoras.com.ar`. La plantilla sin secretos está en `hosting/contact-endpoint/contact.config.example.php`. No sobrescribir una configuración privada existente con esa plantilla.

## Un único envío de prueba

En SSH, sin editar código, ejecutar:

```sh
sh "$HOME/danielmoras-form-private/staging/contact-endpoint/test-staging.sh"
```

Indicar cuando se solicite la ruta absoluta del archivo de configuración privado y una casilla propia para comprobar Reply-To. El script ejecuta por CLI la misma validación, límite y función PHPMailer que usa el endpoint; no abre puertos. Revisar tanto `daniel@danielmoras.com.ar` como `dmoras@isdsa.com.ar`, incluido correo no deseado, y comprobar que Reply-To sea la casilla indicada. Una aceptación SMTP no confirma la entrega final. Si hay error o no se puede confirmar el resultado, revisar ambas bandejas antes de reintentar. La llamada HTTP real del sitio no queda probada por este ensayo CLI.

El formulario se activó con autorización y se confirmó la recepción en ambas casillas y Reply-To desde la web pública. Antes de futuros cambios, conservar un respaldo y verificar el origen HTTPS y la configuración privada. El respaldo local de la implementación anterior permanece excluido de Git.
