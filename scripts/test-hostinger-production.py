"""Prueba el candidato .htaccess con HTTP y HTTPS en Apache local aislado."""

import json
import os
from pathlib import Path
import socket
import ssl
import subprocess
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = Path(__file__).resolve().parent.parent
APACHE = Path(os.environ.get("APACHE_HTTPD", r"C:\MAMP\bin\apache\bin\httpd.exe"))
OPENSSL = Path(os.environ.get("OPENSSL_EXE", APACHE.parent / "openssl.exe"))
SERVER_ROOT = APACHE.parent.parent
if not APACHE.is_file() or not OPENSSL.is_file():
    raise SystemExit("Se requieren Apache y OpenSSL locales; definir APACHE_HTTPD y OPENSSL_EXE si corresponde.")


def free_port():
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        return sock.getsockname()[1]


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


mapping = json.loads((ROOT / "hosting/hostinger/redirects.json").read_text(encoding="utf-8"))
rules = (ROOT / "hosting/hostinger/production.htaccess.example").read_text(encoding="utf-8")
fragment = (ROOT / "hosting/hostinger/redirects.htaccess").read_text(encoding="utf-8")
expected_rules = [line for line in fragment.splitlines() if line.startswith("RewriteRule ")]
if len(expected_rules) != len(mapping) or any(rules.splitlines().count(line) != 1 for line in expected_rules):
    raise SystemExit("El candidato no contiene exactamente las reglas ya probadas.")
http_port, https_port = free_port(), free_port()
if http_port == https_port:
    raise SystemExit("No se pudieron reservar dos puertos de prueba distintos.")

with tempfile.TemporaryDirectory(prefix="dm-apache-release-") as tmp:
    temp = Path(tmp).resolve()
    if temp.parent != Path(tempfile.gettempdir()).resolve() or not temp.name.startswith("dm-apache-release-"):
        raise SystemExit("Directorio temporal inesperado.")
    web = temp / "public"
    web.mkdir()
    (web / ".htaccess").write_text(rules, encoding="utf-8")
    cert, key = temp / "localhost.crt", temp / "localhost.key"
    result = subprocess.run([
        str(OPENSSL), "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1",
        "-subj", "/CN=localhost", "-config", str(SERVER_ROOT / "conf/openssl.cnf"),
        "-keyout", str(key), "-out", str(cert),
    ], capture_output=True)
    if result.returncode:
        raise SystemExit("No se pudo crear el certificado local de prueba.")
    conf = temp / "httpd.conf"
    conf.write_text(f'''ServerRoot "{SERVER_ROOT.as_posix()}"
Listen 127.0.0.1:{http_port}
Listen 127.0.0.1:{https_port}
ServerName localhost
LoadModule authz_core_module modules/mod_authz_core.so
LoadModule rewrite_module modules/mod_rewrite.so
LoadModule socache_shmcb_module modules/mod_socache_shmcb.so
LoadModule ssl_module modules/mod_ssl.so
SSLSessionCache "shmcb:{(temp / "sslcache").as_posix()}(512000)"
DocumentRoot "{web.as_posix()}"
PidFile "{(temp / "httpd.pid").as_posix()}"
ErrorLog "{(temp / "error.log").as_posix()}"
<Directory "{web.as_posix()}">
    AllowOverride All
    Require all granted
</Directory>
<VirtualHost 127.0.0.1:{http_port}>
    ServerName localhost
</VirtualHost>
<VirtualHost 127.0.0.1:{https_port}>
    ServerName localhost
    SSLEngine on
    SSLCertificateFile "{cert.as_posix()}"
    SSLCertificateKeyFile "{key.as_posix()}"
</VirtualHost>
''', encoding="utf-8")
    check = subprocess.run([str(APACHE), "-t", "-f", str(conf)], capture_output=True, text=True)
    if check.returncode:
        raise SystemExit("Apache rechazó la configuración aislada: " + check.stderr)
    proc = subprocess.Popen([str(APACHE), "-f", str(conf), "-X"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for port in (http_port, https_port):
            for _ in range(100):
                try:
                    with socket.create_connection(("127.0.0.1", port), timeout=0.2):
                        break
                except OSError:
                    if proc.poll() is not None:
                        raise RuntimeError("Apache terminó antes de abrir el puerto local.")
                    time.sleep(0.05)
            else:
                raise RuntimeError("Apache no abrió el puerto local.")

        context = ssl.create_default_context(cafile=str(cert))
        opener = urllib.request.build_opener(NoRedirect(), urllib.request.HTTPSHandler(context=context))

        def response(scheme, port, host, path):
            request = urllib.request.Request(f"{scheme}://localhost:{port}{path}", headers={"Host": host})
            try:
                with opener.open(request, timeout=3) as r:
                    return r.status, r.headers.get("Location", "")
            except urllib.error.HTTPError as r:
                return r.code, r.headers.get("Location", "")

        status, target = response("http", http_port, "danielmoras.com.ar", "/editorial?prueba=1")
        assert status == 301 and target == "https://danielmoras.com.ar/editorial?prueba=1", "HTTP a HTTPS"
        status, target = response("http", http_port, "www.danielmoras.com.ar", "/editorial?prueba=1")
        assert status == 301 and target == "https://danielmoras.com.ar/editorial?prueba=1", "HTTP www a dominio canónico"
        status, target = response("https", https_port, "www.danielmoras.com.ar", "/editorial?prueba=1")
        assert status == 301 and target == "https://danielmoras.com.ar/editorial?prueba=1", "www a dominio canónico"
        entries = list(mapping.items())
        sample = [entries[0], entries[len(entries) // 2], entries[-1]]
        for source, target in sample:
            for suffix in ("", "/"):
                status, location = response("https", https_port, "danielmoras.com.ar", source + suffix + "?prueba=1")
                parsed = urllib.parse.urlsplit(location)
                if status != 301 or parsed.path != target or parsed.query != "prueba=1":
                    raise AssertionError(f"Redirección incorrecta: {source}{suffix}")
        for unknown in ("/linea-diji", "/ruta-inexistente-de-prueba"):
            status, _ = response("https", https_port, "danielmoras.com.ar", unknown)
            assert status == 404, f"{unknown}: se esperaba 404, no {status}"
        print(f"Apache HTTP/HTTPS: {len(sample) * 2} redirecciones de muestra y controles de HTTPS, dominio y 404 correctos; {len(expected_rules)} reglas comparadas con el fragmento probado.")
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=5)
        except subprocess.TimeoutExpired:
            proc.kill()
            proc.wait(timeout=5)
