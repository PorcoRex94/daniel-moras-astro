<?php

declare(strict_types=1);

/*
 * Copiar este archivo FUERA de public_html como contact.config.php.
 * No subir valores reales al repositorio ni dentro de dist/.
 */
return [
    'recipientEmail' => 'daniel@danielmoras.com.ar',
    'ccEmail' => 'dmoras@isdsa.com.ar',
    // PHPMailer ya instalado en el área privada del hosting.
    'autoloadPath' => '/home/USUARIO_HOSTING/danielmoras-form-private/staging/contact-endpoint/vendor/autoload.php',
    'fromEmail' => 'daniel@danielmoras.com.ar',
    'fromName' => 'Daniel Moras',
    'allowedOrigins' => [
        'https://confirmar-dominio-final.ejemplo',
    ],
    'smtp' => [
        'host' => 'smtp.hostinger.com',
        'port' => 465,
        'encryption' => 'ssl', // "ssl" para 465 o "tls" para 587.
        'username' => 'daniel@danielmoras.com.ar',
        'password' => 'REEMPLAZAR_CON_CONTRASENA_SMTP',
    ],
    'rateLimit' => [
        // Crear fuera de public_html con permisos 0700 y propiedad del usuario PHP.
        'directory' => __DIR__ . '/contact-rate-limit',
        'maxRequests' => 5,
        'windowSeconds' => 900,
    ],
];
