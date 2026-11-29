<?php

declare(strict_types=1);

// Nunca devolver advertencias, rutas o detalles internos en la respuesta HTTP.
ini_set('display_errors', '0');

require_once __DIR__ . '/contact-core.php';

function respond(int $status, array $payload): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    if ($status === 405) header('Allow: POST');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'code' => 'method_not_allowed']);
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    respond(415, ['ok' => false, 'code' => 'unsupported_media_type']);
}

$inputStream = fopen('php://input', 'rb');
if ($inputStream === false) respond(400, ['ok' => false, 'code' => 'invalid_request']);
$raw = stream_get_contents($inputStream, CONTACT_MAX_BODY_BYTES + 1);
fclose($inputStream);
if ($raw === false) respond(400, ['ok' => false, 'code' => 'invalid_request']);
if (strlen($raw) > CONTACT_MAX_BODY_BYTES) respond(413, ['ok' => false, 'code' => 'too_large']);
try {
    $payload = json_decode($raw, true, 32, JSON_THROW_ON_ERROR);
} catch (JsonException $error) {
    respond(400, ['ok' => false, 'code' => 'invalid_request']);
}
if (!is_array($payload) || array_is_list($payload)) respond(400, ['ok' => false, 'code' => 'invalid_request']);

$configPath = getenv('DANIEL_MORAS_CONTACT_CONFIG') ?: contactDefaultConfigPath(__DIR__);
try {
    if (!is_file($configPath) || !is_readable($configPath)) throw new RuntimeException('config');
    $config = require $configPath;
    if (!is_array($config)) throw new RuntimeException('config');
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin !== '' && !in_array($origin, $config['allowedOrigins'] ?? [], true)) {
        respond(403, ['ok' => false, 'code' => 'forbidden']);
    }
    $smtp = $config['smtp'] ?? [];
    $rate = $config['rateLimit'] ?? [];
    $autoloadPath = $config['autoloadPath'] ?? dirname(__DIR__, 2) . '/private/contact-deps/vendor/autoload.php';
    $autoloadRealPath = is_string($autoloadPath) ? realpath($autoloadPath) : false;
    $documentRootValue = $_SERVER['DOCUMENT_ROOT'] ?? '';
    $documentRoot = $documentRootValue !== '' ? realpath($documentRootValue) : false;
    if (!filter_var($config['recipientEmail'] ?? '', FILTER_VALIDATE_EMAIL)
        || !filter_var($config['ccEmail'] ?? '', FILTER_VALIDATE_EMAIL)
        || !filter_var($config['fromEmail'] ?? '', FILTER_VALIDATE_EMAIL)
        || empty($smtp['host']) || empty($smtp['username']) || empty($smtp['password'])
        || !in_array($smtp['encryption'] ?? '', ['ssl', 'tls'], true)
        || $autoloadRealPath === false || !is_file($autoloadRealPath)
        || ($documentRoot !== false && ($autoloadRealPath === $documentRoot || str_starts_with($autoloadRealPath, $documentRoot . DIRECTORY_SEPARATOR)))) throw new RuntimeException('config');
    require_once $autoloadRealPath;
    // Usar la contraseña privada como clave HMAC, sin guardar IP ni contraseña.
    $rate['key'] = $smtp['password'];

    $response = contactHandle(
        $payload,
        $_SERVER['REMOTE_ADDR'] ?? '',
        $rate,
        static function (array $input) use ($smtp, $config): void {
            contactSend($input, $smtp, $config);
        }
    );
    respond($response['status'], $response['body']);
} catch (Throwable $error) {
    error_log('Contact endpoint: service unavailable.');
    respond(503, ['ok' => false, 'code' => 'unavailable']);
}
