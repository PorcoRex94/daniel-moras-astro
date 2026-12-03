"""Comprueba el paquete con Apache local; no usa la red de Hostinger."""
import http.client
import os
import re
import socket
import ssl
import subprocess
import sys
import tempfile
import time
import urllib.parse
from pathlib import Path

if len(sys.argv) not in (2, 3) or (len(sys.argv) == 3 and sys.argv[2] != '--review'):
    raise SystemExit('Indicar la carpeta del paquete y opcionalmente --review.')
review = len(sys.argv) == 3
web = Path(sys.argv[1]).resolve()
apache = Path(os.environ.get('APACHE_HTTPD', r'C:\MAMP\bin\apache\bin\httpd.exe'))
openssl = Path(os.environ.get('OPENSSL_EXE', apache.parent / 'openssl.exe'))
server_root = apache.parent.parent
if not apache.is_file() or not openssl.is_file() or not (web / '.htaccess').is_file():
    raise SystemExit('Se requieren el paquete, Apache y OpenSSL locales.')
rules = (web / '.htaccess').read_text(encoding='utf-8')
mapping = re.findall(r'^RewriteRule \^([^ ]+)/\?\$ (https://danielmoras\.com\.ar/[^ ]+) \[R=301,L,NE\]$', rules, re.M) if not review else []
assert review or len(mapping) == 76

def free_port():
    with socket.socket() as sock:
        sock.bind(('127.0.0.1', 0))
        return sock.getsockname()[1]

with tempfile.TemporaryDirectory(prefix='dm-package-apache-') as tmp:
    temp = Path(tmp)
    port, http_port = free_port(), free_port()
    if port == http_port:
        raise SystemExit('No se pudieron obtener puertos distintos.')
    cert, key = temp / 'local.crt', temp / 'local.key'
    result = subprocess.run([str(openssl), 'req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '1',
        '-subj', '/CN=localhost', '-config', str(server_root / 'conf/openssl.cnf'),
        '-keyout', str(key), '-out', str(cert)], capture_output=True)
    if result.returncode:
        raise SystemExit('No se pudo preparar el certificado de prueba local.')
    config = temp / 'httpd.conf'
    config.write_text(f'''ServerRoot "{server_root.as_posix()}"
Listen 127.0.0.1:{port}
Listen 127.0.0.1:{http_port}
ServerName localhost
LoadModule authz_core_module modules/mod_authz_core.so
LoadModule rewrite_module modules/mod_rewrite.so
LoadModule dir_module modules/mod_dir.so
LoadModule socache_shmcb_module modules/mod_socache_shmcb.so
LoadModule ssl_module modules/mod_ssl.so
SSLSessionCache "shmcb:{(temp / 'sslcache').as_posix()}(512000)"
DocumentRoot "{web.as_posix()}"
DirectoryIndex index.html
PidFile "{(temp / 'httpd.pid').as_posix()}"
ErrorLog "{(temp / 'error.log').as_posix()}"
<Directory "{web.as_posix()}">
    AllowOverride All
    Require all granted
</Directory>
<VirtualHost 127.0.0.1:{port}>
    ServerName localhost
    SSLEngine on
    SSLCertificateFile "{cert.as_posix()}"
    SSLCertificateKeyFile "{key.as_posix()}"
</VirtualHost>
<VirtualHost 127.0.0.1:{http_port}>
    ServerName localhost
</VirtualHost>
''', encoding='utf-8')
    check = subprocess.run([str(apache), '-t', '-f', str(config)], capture_output=True, text=True)
    if check.returncode:
        raise SystemExit('Apache rechazó la configuración local: ' + check.stderr)
    proc = subprocess.Popen([str(apache), '-f', str(config), '-X'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(100):
            try:
                with socket.create_connection(('127.0.0.1', port), timeout=.2):
                    break
            except OSError:
                if proc.poll() is not None:
                    raise RuntimeError('Apache terminó antes de abrir el puerto.')
                time.sleep(.05)
        else:
            raise RuntimeError('Apache no abrió el puerto local.')
        connection = http.client.HTTPSConnection('localhost', port, timeout=4, context=ssl.create_default_context(cafile=str(cert)))
        http_connection = http.client.HTTPConnection('localhost', http_port, timeout=4)
        def request(path, client=connection, host='danielmoras.com.ar'):
            client.request('GET', path, headers={'Host': host})
            response = client.getresponse()
            result = response.status, response.headers.get('Location', '')
            response.read()
            return result
        if review:
            assert 'Require all denied' in rules
            assert 'noindex, nofollow' in (web / 'index.html').read_text(encoding='utf-8')
            for url in ('/', '/equipos/', '/api/contact.php'):
                assert request(url)[0] == 403, url
            print('Revisión local: noindex y acceso bloqueado con HTTP 403; autenticación real todavía no configurada.')
            raise SystemExit(0)
        for source, target in mapping:
            for suffix in ('', '/'):
                status, location = request('/' + source + suffix + '?prueba=1')
                assert status == 301 and location == target + '?prueba=1', (source, status, location)
            status, location = request('/' + source + '?prueba=1', http_connection)
            assert status == 301 and location == target + '?prueba=1', (source, status, location)
            status, _ = request(urllib.parse.urlsplit(target).path)
            assert status == 200, (target, status)
        assert request('/?test=1', http_connection, 'www.danielmoras.com.ar') == (301, 'https://danielmoras.com.ar/?test=1')
        assert request('/?test=1', connection, 'www.danielmoras.com.ar') == (301, 'https://danielmoras.com.ar/?test=1')
        sitemap = (web / 'sitemap.xml').read_text(encoding='utf-8')
        equipment = [urllib.parse.urlsplit(x).path for x in re.findall(r'<loc>([^<]+)</loc>', sitemap)
                     if urllib.parse.urlsplit(x).path.startswith('/equipos/') and urllib.parse.urlsplit(x).path != '/equipos/']
        assert len(equipment) == 121
        paths = ['/'] + [f'/rubros/{x}/' for x in ('editorial', 'etiquetas', 'packaging', 'textil', 'comunicacion-visual')] + equipment
        for url in paths:
            assert request(url)[0] == 200, url
        for url in ('/design-review/', '/ruta-inexistente/', '/comunicacionVisual/x33-uv/19',
                    '/equipos/allwin-e5300-uv/', '/equipos/flora-x33s-uv/', '/equipos/saga-fc6290/', '/api/contact.php'):
            assert request(url)[0] == 404, url
        print('Apache HTTP/HTTPS local: 228 respuestas 301 directas, 76 destinos 200 y canonicalización; 121 fichas y cinco rubros 200; exclusiones y rutas inexistentes 404.')
        print('La API no está incluida; la configuración real del servidor y SMTP no fueron probados.')
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=5)
        except subprocess.TimeoutExpired:
            proc.kill()
            proc.wait(timeout=5)
