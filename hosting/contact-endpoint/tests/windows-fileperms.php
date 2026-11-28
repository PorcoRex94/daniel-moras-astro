<?php

declare(strict_types=1);

// Solo para la suite aislada en Windows: PHP no informa los bits POSIX.
// No debe cargarse en el servidor ni se utiliza para verificar permisos reales.
$localHttp = PHP_SAPI === 'cli-server'
    && getenv('CONTACT_TEST_POSIX_SIMULATION') === '1'
    && ($_SERVER['REMOTE_ADDR'] ?? '') === '127.0.0.1';
if (PHP_OS_FAMILY !== 'Windows' || (PHP_SAPI !== 'cli' && !$localHttp) || function_exists('fileperms')) {
    throw new RuntimeException('Este adaptador es exclusivo de pruebas locales en Windows.');
}

if (!function_exists('fileperms')) {
    function fileperms(string $path): int|false
    {
        $resolved = realpath($path);
        $temp = realpath(sys_get_temp_dir());
        if ($resolved === false || $temp === false || !is_dir($resolved)
            || strcasecmp(dirname($resolved), $temp) !== 0
            || !preg_match('/^dm-contact-test-[a-f0-9]{16}$/D', basename($resolved))) {
            return false;
        }
        return 040700;
    }
}
