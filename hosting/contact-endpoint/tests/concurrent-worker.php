<?php

declare(strict_types=1);
require_once __DIR__ . '/../contact-core.php';
$rate = ['directory' => $argv[1] ?? '', 'key' => 'clave-ficticia', 'maxRequests' => 1, 'windowSeconds' => 900];
$payload = ['name' => 'María Núñez', 'email' => 'maria@example.test', 'phone' => '+54 11 5555 1234'];
echo json_encode(contactHandle($payload, '127.0.0.6', $rate, static function (): void {}), JSON_THROW_ON_ERROR);
