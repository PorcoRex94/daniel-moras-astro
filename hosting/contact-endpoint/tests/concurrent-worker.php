<?php

declare(strict_types=1);
require_once __DIR__ . '/../contact-core.php';
$directory = $argv[1] ?? '';
$rate = ['directory' => $directory, 'salt' => str_repeat('test-secret-', 4), 'maxRequests' => 100, 'windowSeconds' => 900];
$payload = ['name' => 'María Núñez', 'email' => 'maria@example.com', 'phone' => '+54 11 5555 1234', 'requestId' => 'request-concurrent-123456'];
$result = contactHandle($payload, '127.0.0.6', $rate, static function () use ($directory): void {
    if (file_put_contents($directory . '/calls', "send\n", FILE_APPEND | LOCK_EX) === false) throw new RuntimeException('test');
    usleep(500000);
});
echo json_encode($result, JSON_THROW_ON_ERROR);
