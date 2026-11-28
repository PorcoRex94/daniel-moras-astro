<?php

declare(strict_types=1);

// Ejecutar con PHP 8.1+ y pdo_sqlite: php hosting/contact-endpoint/tests/contact-test.php
require_once __DIR__ . '/../contact-core.php';

function check(bool $condition, string $label): void
{
    if (!$condition) throw new RuntimeException('Falló: ' . $label);
    echo "OK: {$label}\n";
}

$directory = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'dm-contact-test-' . bin2hex(random_bytes(8));
if (!mkdir($directory, 0700)) throw new RuntimeException('No se pudo crear el directorio temporal.');
$rate = ['directory' => $directory, 'salt' => str_repeat('test-secret-', 4), 'maxRequests' => 100, 'windowSeconds' => 900];
$valid = ['name' => 'María Núñez', 'email' => 'maria@example.com', 'phone' => '+54 11 5555 1234', 'requestId' => 'request-valid-123456'];
$deliveries = 0;
$send = static function (array $input) use (&$deliveries): void { $deliveries++; };

try {
    [$normalized, $errors] = contactValidate($valid);
    check($errors === [] && $normalized['company'] === '' && $normalized['message'] === '', 'requeridos, opcionales y Unicode');
    [, $errors] = contactValidate(array_merge($valid, ['email' => 'no-es-email']));
    check(isset($errors['email']), 'email inválido');
    [, $errors] = contactValidate(array_merge($valid, ['name' => '', 'email' => '', 'phone' => '']));
    check(isset($errors['name'], $errors['email'], $errors['phone']), 'tres campos obligatorios');
    [, $errors] = contactValidate(array_merge($valid, ['name' => "Ana\nBcc: tercero"]));
    check(isset($errors['name']), 'rechazo de controles en nombre');
    [, $errors] = contactValidate(array_merge($valid, ['phone' => "+54\n1155551234", 'company' => "Empresa\nTeléfono: otro", 'message' => "Hola\0mundo"]));
    check(isset($errors['phone'], $errors['company'], $errors['message']), 'controles en teléfono y texto');
    [, $errors] = contactValidate(array_merge($valid, ['message' => "Primera línea\nSegunda línea"]));
    check($errors === [], 'consulta multilínea');
    check(contactLength('ñ😀') === 3, 'longitud UTF-16');
    $first = contactHandle($valid, '127.0.0.1', $rate, $send);
    $duplicate = contactHandle($valid, '127.0.0.1', $rate, $send);
    check($first['status'] === 200 && $duplicate['body']['duplicate'] === true && $deliveries === 1, 'reintento duplicado');
    $conflict = contactHandle(array_merge($valid, ['message' => 'cambio']), '127.0.0.1', $rate, $send);
    check($conflict['body']['code'] === 'request_conflict' && $deliveries === 1, 'clave reutilizada con contenido distinto');
    $honeypot = contactHandle(array_merge($valid, ['requestId' => 'request-honey-123456', 'website' => 'bot']), '127.0.0.2', $rate, $send);
    check($honeypot['status'] === 400 && $deliveries === 1, 'honeypot');
    $failure = array_merge($valid, ['requestId' => 'request-failure-123456']);
    $failed = contactHandle($failure, '127.0.0.3', $rate, static function (): void { throw new RuntimeException('SMTP simulado'); });
    $retried = contactHandle($failure, '127.0.0.3', $rate, $send);
    check($failed['body']['code'] === 'delivery_unknown' && $retried['body']['code'] === 'delivery_unknown' && $deliveries === 1, 'SMTP incierto sin reenvío');
    $smallRate = array_merge($rate, ['maxRequests' => 1]);
    contactHandle(array_merge($valid, ['requestId' => 'request-limit-a-123456']), '127.0.0.4', $smallRate, $send);
    $limited = contactHandle(array_merge($valid, ['requestId' => 'request-limit-b-123456']), '127.0.0.4', $smallRate, $send);
    check($limited['status'] === 429, 'límite por IP');
    $storageFailed = false;
    try { contactHandle($valid, '127.0.0.5', array_merge($rate, ['directory' => $directory . '/missing']), $send); } catch (Throwable $error) { $storageFailed = true; }
    check($storageFailed, 'almacenamiento fallido bloquea envío');
    $brokenDirectory = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'dm-contact-test-' . bin2hex(random_bytes(8));
    if (!mkdir($brokenDirectory, 0700)) throw new RuntimeException('No se pudo crear el directorio temporal corrupto.');
    try {
        if (file_put_contents($brokenDirectory . DIRECTORY_SEPARATOR . 'contact.sqlite', 'no es una base SQLite') === false) throw new RuntimeException('No se pudo preparar la base corrupta.');
        $beforeFailure = $deliveries;
        $databaseFailed = false;
        try { contactHandle($valid, '127.0.0.7', array_merge($rate, ['directory' => $brokenDirectory]), $send); } catch (Throwable $error) { $databaseFailed = true; }
        check($databaseFailed && $deliveries === $beforeFailure, 'SQLite corrupto bloquea envío');
    } finally {
        $brokenFile = $brokenDirectory . DIRECTORY_SEPARATOR . 'contact.sqlite';
        if (is_file($brokenFile)) unlink($brokenFile);
        rmdir($brokenDirectory);
    }

    // Dos procesos comparten SQLite y la misma clave; uno solo puede enviar.
    $worker = __DIR__ . '/concurrent-worker.php';
    $pipes1 = []; $pipes2 = [];
    $spec = [1 => ['pipe', 'w'], 2 => ['pipe', 'w']];
    $p1 = proc_open([PHP_BINARY, $worker, $directory], $spec, $pipes1);
    $p2 = proc_open([PHP_BINARY, $worker, $directory], $spec, $pipes2);
    if (!is_resource($p1) || !is_resource($p2)) throw new RuntimeException('No se pudieron iniciar procesos concurrentes.');
    $out1 = stream_get_contents($pipes1[1]); $err1 = stream_get_contents($pipes1[2]);
    $out2 = stream_get_contents($pipes2[1]); $err2 = stream_get_contents($pipes2[2]);
    foreach ([$pipes1[1], $pipes1[2], $pipes2[1], $pipes2[2]] as $pipe) fclose($pipe);
    $exit1 = proc_close($p1); $exit2 = proc_close($p2);
    check($exit1 === 0 && $exit2 === 0, 'procesos concurrentes');
    $results = [json_decode($out1, true), json_decode($out2, true)];
    $calls = file_exists($directory . '/calls') ? file($directory . '/calls', FILE_IGNORE_NEW_LINES) : [];
    if (count($calls) !== 1 || count(array_filter($results, static fn ($result) => in_array($result['status'] ?? 0, [200, 409], true))) !== 2) {
        throw new RuntimeException('Concurrencia: llamadas=' . count($calls) . '; respuestas=' . json_encode([$out1, $out2]) . '; errores=' . json_encode([$err1, $err2]));
    }
    check(count($calls) === 1 && count(array_filter($results, static fn ($result) => in_array($result['status'] ?? 0, [200, 409], true))) === 2, 'reserva concurrente única');
    echo "Nota: HTTP y sin JavaScript se verifican con el procedimiento documentado.\n";
} finally {
    // Solo archivos de este directorio temporal creado por la prueba.
    foreach (['calls', 'contact.sqlite', 'contact.sqlite-journal', 'contact.sqlite-wal', 'contact.sqlite-shm'] as $name) {
        $path = $directory . DIRECTORY_SEPARATOR . $name;
        if (is_file($path)) unlink($path);
    }
    rmdir($directory);
}
