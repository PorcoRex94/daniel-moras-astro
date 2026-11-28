<?php

declare(strict_types=1);

const CONTACT_MAX_BODY_BYTES = 16384;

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
    $limits = ['name' => 100, 'email' => 254, 'phone' => 40, 'company' => 120, 'category' => 64, 'message' => 2000, 'website' => 120, 'requestId' => 80];
    $input = [];
    $errors = [];
    foreach ($limits as $field => $limit) {
        $value = $payload[$field] ?? '';
        if (!is_string($value)) throw new InvalidArgumentException('type');
        $input[$field] = preg_replace('/^[\s\x{FEFF}]+|[\s\x{FEFF}]+$/u', '', $value) ?? throw new InvalidArgumentException('unicode');
        if (contactLength($input[$field]) > $limit) {
            if (in_array($field, ['website', 'requestId'], true)) throw new InvalidArgumentException('length');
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
    if (!preg_match('/^[A-Za-z0-9-]{16,80}$/D', $input['requestId'])) throw new InvalidArgumentException('requestId');
    return [$input, $errors];
}

function contactDatabase(array $rate): PDO
{
    $directory = $rate['directory'] ?? '';
    $salt = $rate['salt'] ?? '';
    if (!is_string($directory) || !is_string($salt) || strlen($salt) < 32 || !is_dir($directory) || !is_writable($directory)) throw new RuntimeException('storage');
    $realDirectory = realpath($directory);
    $documentRoot = realpath($_SERVER['DOCUMENT_ROOT'] ?? '');
    if ($realDirectory === false || ($documentRoot !== false && ($realDirectory === $documentRoot || str_starts_with($realDirectory, $documentRoot . DIRECTORY_SEPARATOR)))) throw new RuntimeException('private storage');
    $permissions = fileperms($realDirectory);
    if ($permissions === false || ($permissions & 0077) !== 0) throw new RuntimeException('private permissions');
    $databaseFile = $realDirectory . DIRECTORY_SEPARATOR . 'contact.sqlite';
    if (is_link($databaseFile)) throw new RuntimeException('storage');
    $previousUmask = umask(0077);
    try {
        $db = new PDO('sqlite:' . $databaseFile, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
    } finally {
        umask($previousUmask);
    }
    if (!chmod($databaseFile, 0600)) throw new RuntimeException('permissions');
    $db->exec('PRAGMA busy_timeout = 5000');
    $db->exec('CREATE TABLE IF NOT EXISTS attempts (client TEXT NOT NULL, created INTEGER NOT NULL)');
    $db->exec('CREATE INDEX IF NOT EXISTS attempts_client_time ON attempts(client, created)');
    $db->exec('CREATE TABLE IF NOT EXISTS requests (id TEXT PRIMARY KEY, payload TEXT NOT NULL, state TEXT NOT NULL, created INTEGER NOT NULL)');
    return $db;
}

function contactHandle(array $payload, string $ip, array $rate, callable $send): array
{
    if (filter_var($ip, FILTER_VALIDATE_IP) === false) throw new RuntimeException('client');
    $db = contactDatabase($rate);
    $salt = $rate['salt'];
    $now = time();
    $window = max(60, (int) ($rate['windowSeconds'] ?? 900));
    $maxRequests = max(1, (int) ($rate['maxRequests'] ?? 5));
    $client = hash_hmac('sha256', $ip, $salt);
    // Persistir el intento antes de procesar o enviar; un error bloquea el envío.
    $db->exec('BEGIN IMMEDIATE');
    try {
        $cleanup = $db->prepare('DELETE FROM attempts WHERE created < ?');
        $cleanup->execute([$now - $window]);
        $count = $db->prepare('SELECT COUNT(*) FROM attempts WHERE client = ? AND created >= ?');
        $count->execute([$client, $now - $window]);
        $limited = (int) $count->fetchColumn() >= $maxRequests;
        $count->closeCursor();
        if (!$limited) {
            $attempt = $db->prepare('INSERT INTO attempts(client, created) VALUES (?, ?)');
            $attempt->execute([$client, $now]);
        }
        $db->exec('COMMIT');
    } catch (Throwable $error) {
        $db->exec('ROLLBACK');
        throw $error;
    }
    if ($limited) return contactResult(429, 'rate_limited');

    try {
        [$input, $errors] = contactValidate($payload);
    } catch (InvalidArgumentException $error) {
        return contactResult(400, 'invalid_request');
    }
    if ($input['website'] !== '') return contactResult(400, 'invalid_request');
    if ($errors !== []) return contactResult(422, 'validation', ['errors' => $errors]);

    $requestId = hash_hmac('sha256', $input['requestId'], $salt);
    unset($input['requestId'], $input['website']);
    $payloadHash = hash_hmac('sha256', json_encode($input, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE), $salt);
    $db->exec('BEGIN IMMEDIATE');
    try {
        $find = $db->prepare('SELECT payload, state FROM requests WHERE id = ?');
        $find->execute([$requestId]);
        $existing = $find->fetch(PDO::FETCH_ASSOC);
        $find->closeCursor();
        if ($existing) {
            $db->exec('COMMIT');
            if (!hash_equals($existing['payload'], $payloadHash)) return contactResult(409, 'request_conflict');
            return $existing['state'] === 'sent' ? contactResult(200, 'sent', ['duplicate' => true]) : contactResult(409, 'delivery_unknown');
        }
        $insert = $db->prepare('INSERT INTO requests(id, payload, state, created) VALUES (?, ?, ?, ?)');
        $insert->execute([$requestId, $payloadHash, 'pending', $now]);
        $db->exec('COMMIT');
    } catch (Throwable $error) {
        $db->exec('ROLLBACK');
        throw $error;
    }

    // Si SMTP falla o el proceso termina, pending queda sin reenvío automático.
    try {
        $send($input);
        $update = $db->prepare("UPDATE requests SET state = 'sent' WHERE id = ? AND state = 'pending'");
        $update->execute([$requestId]);
        if ($update->rowCount() !== 1) throw new RuntimeException('storage');
        return contactResult(200, 'sent');
    } catch (Throwable $error) {
        error_log('Contact endpoint: delivery outcome uncertain.');
        return contactResult(503, 'delivery_unknown');
    }
}
