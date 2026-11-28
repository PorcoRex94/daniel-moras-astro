<?php

declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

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

$configPath = getenv('DANIEL_MORAS_CONTACT_CONFIG') ?: dirname(__DIR__, 2) . '/private/contact.config.php';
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
    $autoloadPath = dirname(__DIR__, 2) . '/private/contact-deps/vendor/autoload.php';
    if (!filter_var($config['recipientEmail'] ?? '', FILTER_VALIDATE_EMAIL)
        || !filter_var($config['fromEmail'] ?? '', FILTER_VALIDATE_EMAIL)
        || empty($smtp['host']) || empty($smtp['username']) || empty($smtp['password'])
        || !in_array($smtp['encryption'] ?? '', ['ssl', 'tls'], true)
        || !is_file($autoloadPath)) throw new RuntimeException('config');
    require_once $autoloadPath;

    $response = contactHandle(
        $payload,
        $_SERVER['REMOTE_ADDR'] ?? '',
        $rate,
        static function (array $input) use ($smtp, $config): void {
            $mail = new PHPMailer(true);
            $mail->isSMTP();
            $mail->Host = $smtp['host'];
            $mail->Port = (int) ($smtp['port'] ?? 465);
            $mail->SMTPAuth = true;
            $mail->Username = $smtp['username'];
            $mail->Password = $smtp['password'];
            $mail->SMTPSecure = $smtp['encryption'] === 'tls' ? PHPMailer::ENCRYPTION_STARTTLS : PHPMailer::ENCRYPTION_SMTPS;
            $mail->CharSet = PHPMailer::CHARSET_UTF8;
            $mail->isHTML(false);
            $mail->setFrom($config['fromEmail'], $config['fromName'] ?? 'Daniel Moras');
            $mail->addAddress($config['recipientEmail']);
            $mail->addReplyTo($input['email']);
            $mail->Subject = 'Nueva consulta web — Daniel Moras';
            $mail->Body = "Nombre: {$input['name']}\nEmail: {$input['email']}\nTeléfono: {$input['phone']}\nEmpresa: {$input['company']}\nRubro: {$input['category']}\n\nConsulta:\n{$input['message']}";
            $mail->send();
        }
    );
    respond($response['status'], $response['body']);
} catch (Throwable $error) {
    error_log('Contact endpoint: service unavailable.');
    respond(503, ['ok' => false, 'code' => 'unavailable']);
}
