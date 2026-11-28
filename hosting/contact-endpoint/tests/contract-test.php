<?php

declare(strict_types=1);

require_once __DIR__ . '/../contact-core.php';
$raw = stream_get_contents(STDIN);
if ($raw === false) throw new RuntimeException('No se pudo leer la entrada de prueba.');
$cases = json_decode($raw, true, 32, JSON_THROW_ON_ERROR);
$results = [];
foreach ($cases as $payload) {
    $payload['requestId'] = 'request-contract-test-123456';
    [, $errors] = contactValidate($payload);
    $results[] = $errors;
}
echo json_encode($results, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);
