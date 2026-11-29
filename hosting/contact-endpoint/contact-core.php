<?php

declare(strict_types=1);

const CONTACT_MAX_BODY_BYTES = 16384;

// La ubicación depende de la estructura del alojamiento, no del usuario SSH.
function contactDefaultConfigPath(string $endpointDirectory): string
{
    if (basename(dirname($endpointDirectory)) === 'staging') {
        return dirname($endpointDirectory, 2) . '/private/contact.config.php';
    }
    return dirname($endpointDirectory, 4) . '/danielmoras-form-private/private/contact.config.php';
}

function contactResult(int $status, string $code, array $extra = []): array
{
    return ['status' => $status, 'body' => array_merge(['ok' => $code === 'sent', 'code' => $code], $extra)];
}

// HTML maxlength y String.length cuentan unidades UTF-16, no bytes UTF-8.
function contactLength(string $value): int
{
    $characters = preg_match_all('/./us', $value);
    $supplementary = preg_match_all('/[\x{10000}-\x{10FFFF}]/u', $value);
    if ($characters === false || $supplementary === false) throw new InvalidArgumentException('unicode');
    return $characters + $supplementary;
}

function contactValidate(array $payload): array
{
    $limits = ['name' => 100, 'email' => 254, 'phone' => 40, 'company' => 120, 'category' => 64, 'message' => 2000, 'website' => 120];
    $input = [];
    $errors = [];
    foreach ($limits as $field => $limit) {
        $value = $payload[$field] ?? '';
        if (!is_string($value)) throw new InvalidArgumentException('type');
        $input[$field] = preg_replace('/^[\s\x{FEFF}]+|[\s\x{FEFF}]+$/u', '', $value) ?? throw new InvalidArgumentException('unicode');
        if (contactLength($input[$field]) > $limit) {
            if ($field === 'website') throw new InvalidArgumentException('length');
            $errors[$field] = match ($field) {
                'name' => 'El nombre no puede superar los 100 caracteres.',
                'email' => 'Ingresá un email válido.',
                'phone' => 'Ingresá un teléfono válido con código de área o país.',
                default => "Este campo no puede superar los {$limit} caracteres.",
            };
        }
    }
    if ($input['name'] === '') $errors['name'] = 'Ingresá tu nombre.';
    elseif (preg_match('/[\x00-\x1f\x7f]/u', $input['name'])) $errors['name'] = 'Ingresá un nombre válido.';
    if ($input['email'] === '') $errors['email'] = 'Ingresá tu email.';
    elseif (!preg_match('/^[A-Za-z0-9._%+\-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9\-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/D', $input['email'])
        || !filter_var($input['email'], FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Ingresá un email válido.';
    $digits = preg_replace('/\D/', '', $input['phone']);
    if ($input['phone'] === '') $errors['phone'] = 'Ingresá un teléfono o WhatsApp.';
    elseif (!preg_match('/^[0-9+(). -]+$/uD', $input['phone']) || strlen($digits) < 7 || strlen($digits) > 20) $errors['phone'] = 'Ingresá un teléfono válido con código de área o país.';
    foreach (['company', 'category', 'message'] as $field) {
        $pattern = $field === 'message' ? '/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/u' : '/[\x00-\x1f\x7f]/u';
        if (preg_match($pattern, $input[$field])) $errors[$field] = 'Ingresá un texto válido.';
    }
    return [$input, $errors];
}

function contactRateLimit(string $ip, array $rate): bool
{
    $directory = $rate['directory'] ?? '';
    $key = $rate['key'] ?? '';
    if (!filter_var($ip, FILTER_VALIDATE_IP) || !is_string($directory) || !is_string($key) || $key === '') throw new RuntimeException('storage');
    $directory = realpath($directory);
    $documentRootValue = $_SERVER['DOCUMENT_ROOT'] ?? '';
    $documentRoot = $documentRootValue !== '' ? realpath($documentRootValue) : false;
    if ($directory === false || !is_dir($directory) || !is_writable($directory)
        || ($documentRoot !== false && ($directory === $documentRoot || str_starts_with($directory, $documentRoot . DIRECTORY_SEPARATOR)))) throw new RuntimeException('storage');
    $permissions = fileperms($directory);
    if ($permissions === false || ($permissions & 0077) !== 0) throw new RuntimeException('storage');
    $path = $directory . DIRECTORY_SEPARATOR . 'contact-rate-limit.json';
    if (is_link($path)) throw new RuntimeException('storage');
    $previous = umask(0077);
    try { $file = fopen($path, 'c+b'); } finally { umask($previous); }
    if ($file === false) throw new RuntimeException('storage');
    try {
        if (!flock($file, LOCK_EX)) throw new RuntimeException('storage');
        $contents = stream_get_contents($file, 1048577);
        if ($contents === false || strlen($contents) > 1048576) throw new RuntimeException('storage');
        $attempts = $contents === '' ? [] : json_decode($contents, true, 32, JSON_THROW_ON_ERROR);
        if (!is_array($attempts)) throw new RuntimeException('storage');
        $now = time();
        $window = max(60, (int) ($rate['windowSeconds'] ?? 900));
        $limit = max(1, (int) ($rate['maxRequests'] ?? 5));
        $client = hash_hmac('sha256', $ip, $key);
        foreach ($attempts as $id => $times) {
            if (!is_array($times)) throw new RuntimeException('storage');
            $attempts[$id] = array_values(array_filter($times, static fn ($t) => is_int($t) && $t > $now - $window && $t <= $now));
            if (!$attempts[$id]) unset($attempts[$id]);
        }
        $allowed = count($attempts[$client] ?? []) < $limit;
        if ($allowed) $attempts[$client][] = $now;
        $encoded = json_encode($attempts, JSON_THROW_ON_ERROR);
        if (!rewind($file) || !ftruncate($file, 0) || fwrite($file, $encoded) !== strlen($encoded) || !fflush($file)) throw new RuntimeException('storage');
        return $allowed;
    } finally {
        flock($file, LOCK_UN);
        fclose($file);
    }
}

function contactSend(array $input, array $smtp, array $config): void
{
    $mail = new \PHPMailer\PHPMailer\PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $smtp['host'];
    $mail->Port = (int) ($smtp['port'] ?? 465);
    $mail->SMTPAuth = true;
    $mail->Username = $smtp['username'];
    $mail->Password = $smtp['password'];
    $mail->SMTPSecure = $smtp['encryption'] === 'tls' ? \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS : \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS;
    $mail->CharSet = \PHPMailer\PHPMailer\PHPMailer::CHARSET_UTF8;
    $mail->isHTML(false);
    $mail->setFrom($config['fromEmail'], $config['fromName'] ?? 'Daniel Moras');
    $mail->addAddress($config['recipientEmail']);
    $mail->addCC($config['ccEmail']);
    $mail->addReplyTo($input['email']);
    $mail->Subject = 'Nueva consulta web — Daniel Moras';
    $mail->Body = "Nombre: {$input['name']}\nEmail: {$input['email']}\nTeléfono: {$input['phone']}\nEmpresa: {$input['company']}\nRubro: {$input['category']}\n\nConsulta:\n{$input['message']}";
    $mail->send();
}

function contactHandle(array $payload, string $ip, array $rate, callable $send): array
{
    if (!contactRateLimit($ip, $rate)) return contactResult(429, 'rate_limited');
    try {
        [$input, $errors] = contactValidate($payload);
    } catch (InvalidArgumentException $error) {
        return contactResult(400, 'invalid_request');
    }
    if ($input['website'] !== '') return contactResult(400, 'invalid_request');
    if ($errors !== []) return contactResult(422, 'validation', ['errors' => $errors]);
    unset($input['website']);
    try {
        $send($input);
        return contactResult(200, 'sent');
    } catch (Throwable $error) {
        error_log('Contact endpoint: delivery outcome uncertain.');
        return contactResult(503, 'delivery_unknown');
    }
}
