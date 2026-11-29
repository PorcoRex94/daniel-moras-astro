"""Prueba las reglas 301 en Apache local aislado, sin tocar Hostinger."""

import json
import os
from pathlib import Path
import socket
import subprocess
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request


ROOT = Path(__file__).resolve().parent.parent
APACHE = Path(os.environ.get("APACHE_HTTPD", r"C:\MAMP\bin\apache\bin\httpd.exe"))
SERVER_ROOT = APACHE.parent.parent
if not APACHE.is_file():
    raise SystemExit("No se encontró Apache local; definir APACHE_HTTPD.")


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


opener = urllib.request.build_opener(NoRedirect())
mapping = json.loads((ROOT / "hosting/hostinger/redirects.json").read_text(encoding="utf-8"))
rules = (ROOT / "hosting/hostinger/redirects.htaccess").read_text(encoding="utf-8")
with socket.socket() as sock:
    sock.bind(("127.0.0.1", 0))
    port = sock.getsockname()[1]

with tempfile.TemporaryDirectory(prefix="dm-apache-redirects-") as tmp:
    temp = Path(tmp).resolve()
    if temp.parent != Path(tempfile.gettempdir()).resolve() or not temp.name.startswith("dm-apache-redirects-"):
        raise SystemExit("Directorio temporal inesperado.")
    web = temp / "public"
    web.mkdir()
    (web / ".htaccess").write_text(rules, encoding="utf-8")
    conf = temp / "httpd.conf"
    conf.write_text(
        f'''ServerRoot "{SERVER_ROOT.as_posix()}"
Listen 127.0.0.1:{port}
ServerName localhost
LoadModule authz_core_module modules/mod_authz_core.so
LoadModule rewrite_module modules/mod_rewrite.so
DocumentRoot "{web.as_posix()}"
PidFile "{(temp / "httpd.pid").as_posix()}"
ErrorLog "{(temp / "error.log").as_posix()}"
<Directory "{web.as_posix()}">
    AllowOverride All
    Require all granted
</Directory>
''', encoding="utf-8")
    checked = subprocess.run([str(APACHE), "-t", "-f", str(conf)], capture_output=True, text=True)
    if checked.returncode:
        raise SystemExit("Apache rechazó la configuración aislada: " + checked.stderr)
    proc = subprocess.Popen([str(APACHE), "-f", str(conf), "-X"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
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

        for source, target in mapping.items():
            for suffix in ("", "/"):
                try:
                    opener.open(f"http://127.0.0.1:{port}{source}{suffix}?test=1", timeout=3)
                    raise AssertionError(f"{source}{suffix}: no devolvió una redirección.")
                except urllib.error.HTTPError as response:
                    location = urllib.parse.urlsplit(response.headers.get("Location", ""))
                    if response.code != 301 or location.path != target or location.query != "test=1":
                        raise AssertionError(f"{source}{suffix}: estado o destino inesperado.")
        print(f"Apache: {len(mapping) * 2} redirecciones 301 correctas, con y sin barra final y con consulta conservada.")
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=5)
        except subprocess.TimeoutExpired:
            proc.kill()
            proc.wait(timeout=5)
