<?php

declare(strict_types=1);
require_once __DIR__ . '/../contact-core.php';
function check(bool $ok, string $label): void { if (!$ok) throw new RuntimeException($label); echo "OK: $label\n"; }
$dir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'dm-contact-test-' . bin2hex(random_bytes(8));
if (!mkdir($dir, 0700)) throw new RuntimeException('No se pudo crear directorio temporal.');
$rate = ['directory' => $dir, 'key' => 'clave-ficticia', 'maxRequests' => 100, 'windowSeconds' => 900];
$valid = ['name' => 'María Núñez', 'email' => 'maria@example.test', 'phone' => '+54 11 5555 1234'];
$calls = 0;
$send = static function () use (&$calls): void { $calls++; };
try {
    $base = $dir . '/usuario';
    $productionEndpoint = $base . '/domains/ejemplo.test/public_html/api';
    $stagingEndpoint = $base . '/danielmoras-form-private/staging/contact-endpoint';
    $expectedConfig = $base . '/danielmoras-form-private/private/contact.config.php';
    $normalize = static fn (string $path): string => str_replace('\\', '/', $path);
    check($normalize(contactDefaultConfigPath($productionEndpoint)) === $normalize($expectedConfig), 'configuración privada en producción');
    check($normalize(contactDefaultConfigPath($stagingEndpoint)) === $normalize($expectedConfig), 'configuración privada en staging');
    [$input, $errors] = contactValidate($valid);
    check($errors === [] && $input['company'] === '' && $input['message'] === '', 'requeridos, opcionales y Unicode');
    [, $errors] = contactValidate(['name' => '', 'email' => '', 'phone' => '']);
    check(isset($errors['name'], $errors['email'], $errors['phone']), 'campos obligatorios');
    [, $errors] = contactValidate(array_merge($valid, ['email' => 'no-es-email']));
    check(isset($errors['email']), 'email inválido');
    [, $errors] = contactValidate(array_merge($valid, ['name' => "Ana\nBcc: tercero", 'phone' => "+54\n1155551234"]));
    check(isset($errors['name'], $errors['phone']), 'controles no permitidos');
    check(contactHandle($valid, '127.0.0.1', $rate, $send)['status'] === 200 && $calls === 1, 'envío simulado');
    check(contactHandle(array_merge($valid, ['website' => 'bot']), '127.0.0.2', $rate, $send)['status'] === 400 && $calls === 1, 'honeypot');
    $limited = array_merge($rate, ['maxRequests' => 1]);
    check(contactHandle($valid, '127.0.0.3', $limited, $send)['status'] === 200, 'primer intento');
    check(contactHandle($valid, '127.0.0.3', $limited, $send)['status'] === 429, 'límite de frecuencia');
    $failed = contactHandle($valid, '127.0.0.4', $rate, static function (): void { throw new RuntimeException('SMTP simulado'); });
    check($failed['body']['code'] === 'delivery_unknown', 'error SMTP incierto');
    $storageFailed = false;
    try { contactHandle($valid, '127.0.0.5', array_merge($rate, ['directory' => $dir . '/missing']), $send); } catch (Throwable $error) { $storageFailed = true; }
    check($storageFailed, 'fallo de almacenamiento bloquea envío');
    $worker = __DIR__ . '/concurrent-worker.php';
    $spec = [1 => ['pipe', 'w'], 2 => ['pipe', 'w']]; $a = []; $b = [];
    $p1 = proc_open([PHP_BINARY, $worker, $dir], $spec, $a); $p2 = proc_open([PHP_BINARY, $worker, $dir], $spec, $b);
    if (!is_resource($p1) || !is_resource($p2)) throw new RuntimeException('No se pudieron iniciar procesos');
    $out1 = stream_get_contents($a[1]); $err1 = stream_get_contents($a[2]);
    $out2 = stream_get_contents($b[1]); $err2 = stream_get_contents($b[2]);
    foreach ([$a[1], $a[2], $b[1], $b[2]] as $pipe) fclose($pipe);
    $exit1 = proc_close($p1); $exit2 = proc_close($p2);
    $statuses = [json_decode($out1, true)['status'] ?? 0, json_decode($out2, true)['status'] ?? 0]; sort($statuses);
    check($exit1 === 0 && $exit2 === 0 && $statuses === [200, 429], 'límite concurrente con bloqueo');
} finally {
    foreach (['contact-rate-limit.json', 'calls'] as $name) { $path = $dir . DIRECTORY_SEPARATOR . $name; if (is_file($path)) unlink($path); }
    rmdir($dir);
}
