#!/bin/sh
# Ejecuta una sola consulta por CLI con la misma función de envío del endpoint.
set -eu
base=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd -P)
printf 'Ruta absoluta del archivo de configuración privado: '
IFS= read -r config
test -f "$config" || { echo 'No se encontró la configuración.' >&2; exit 1; }
printf 'Email propio para comprobar Reply-To: '
IFS= read -r reply
php -r 'exit(filter_var($argv[1], FILTER_VALIDATE_EMAIL) ? 0 : 1);' "$reply" || { echo 'Email inválido.' >&2; exit 1; }
umask 077
tempdir=$(mktemp -d)
cleanup() { rm -f "$tempdir/test.php"; rmdir "$tempdir" 2>/dev/null || true; }
trap cleanup EXIT HUP INT TERM
cat > "$tempdir/test.php" <<'PHP'
<?php
declare(strict_types=1);
ini_set('display_errors', '0');
try {
    require $argv[1] . '/contact-core.php';
    $config = require $argv[2];
    $smtp = $config['smtp'] ?? [];
    if (($config['recipientEmail'] ?? '') !== 'daniel@danielmoras.com.ar'
        || ($config['ccEmail'] ?? '') !== 'dmoras@isdsa.com.ar'
        || ($config['fromEmail'] ?? '') !== 'daniel@danielmoras.com.ar'
        || ($smtp['host'] ?? '') !== 'smtp.hostinger.com' || ($smtp['port'] ?? 0) !== 465
        || ($smtp['encryption'] ?? '') !== 'ssl' || ($smtp['username'] ?? '') !== 'daniel@danielmoras.com.ar'
        || empty($smtp['password']) || !is_file($config['autoloadPath'] ?? '')) throw new RuntimeException('config');
    require $config['autoloadPath'];
    $rate = $config['rateLimit'] ?? [];
    $rate['key'] = $smtp['password'];
    $payload = ['name' => 'Prueba autorizada', 'email' => $argv[3], 'phone' => '+54 11 5555 1234',
        'company' => '', 'category' => '', 'message' => 'Prueba única de recepción', 'website' => ''];
    $result = contactHandle($payload, '127.0.0.1', $rate,
        static function (array $input) use ($smtp, $config): void { contactSend($input, $smtp, $config); });
    if (($result['body']['ok'] ?? false) !== true) throw new RuntimeException('unconfirmed');
    echo "SMTP aceptó el mensaje; falta confirmar su recepción.\n";
} catch (Throwable $error) {
    fwrite(STDERR, "No se pudo confirmar el envío. Revisá ambas casillas antes de reintentar.\n");
    exit(1);
}
PHP
echo 'Enviando una única consulta de prueba...'
php "$tempdir/test.php" "$base" "$config" "$reply"
echo 'Revisá ambas casillas y el Reply-To.'
