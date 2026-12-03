"""Prepara una carpeta estática local; no contacta ni modifica Hostinger."""

import re
import shutil
import sys
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / 'dist'
if len(sys.argv) not in (2, 3) or (len(sys.argv) == 3 and sys.argv[2] != '--review'):
    raise SystemExit('Indicar una carpeta nueva fuera del proyecto y opcionalmente --review.')
review = len(sys.argv) == 3
output = Path(sys.argv[1]).resolve()
if output.exists() or ROOT == output or ROOT in output.parents:
    raise SystemExit('El destino debe ser nuevo y estar fuera del proyecto.')

allowed = {'.html', '.css', '.js', '.webp', '.png', '.svg', '.ico', '.pdf', '.txt', '.xml'}
forbidden = re.compile(r'(^|/)(?:\.env(?:\..*)?|vendor|private|respaldo[^/]*|backup[^/]*)(?:/|$)', re.I)
secrets = re.compile(rb'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:ghp_|github_pat_)[A-Za-z0-9_]{20,}|\bAKIA[A-Z0-9]{16}\b')
files = []
for source in DIST.rglob('*'):
    if source.is_symlink():
        raise SystemExit(f'Enlace simbólico inesperado: {source.relative_to(DIST)}')
    if not source.is_file():
        continue
    rel = source.relative_to(DIST)
    if rel.parts[0] == 'design-review' or (rel.parts[0] == '_astro' and source.name.startswith('design-review.')):
        continue
    if forbidden.search(rel.as_posix()) or source.suffix.lower() not in allowed:
        raise SystemExit(f'Archivo inesperado en dist: {rel}')
    if source.suffix.lower() in {'.html', '.css', '.js', '.txt', '.xml'} and secrets.search(source.read_bytes()):
        raise SystemExit(f'Posible credencial en {rel}')
    files.append((source, rel))

home = (DIST / 'index.html').read_text(encoding='utf-8')
if review:
    if 'noindex, nofollow' not in home:
        raise SystemExit('El build de revisión debe estar en noindex.')
elif 'https://danielmoras.com.ar/' not in home or 'index, follow' not in home:
    raise SystemExit('El build no parece ser el candidato indexable del dominio previsto.')
fragment = (ROOT / 'docs/hostinger-redirecciones-prepublicacion.conf').read_text(encoding='utf-8')
pattern = re.compile(r'^RewriteRule \^([^ ]+)/\?\$ (/[^ ]+) \[R=301,L,NE\]$', re.M)
rules = pattern.findall(fragment)
if len(rules) != 76 or len({x[0].lower() for x in rules}) != 76:
    raise SystemExit('Las reglas candidatas no tienen 76 orígenes únicos.')
sources = {source.lower() for source, _ in rules}
rewrites = []
for source, target in rules:
    target = target.rstrip('/') + '/'
    path = urlsplit(target).path.strip('/')
    if path.lower() in sources or not (DIST / path / 'index.html').is_file():
        raise SystemExit(f'Redirección encadenada o destino inexistente: {source} -> {target}')
    destination = target if review else f'https://danielmoras.com.ar{target}'
    rewrites.append(f'RewriteRule ^{source}/?$ {destination} [R=301,L,NE]')

output.mkdir(parents=True)
for source, rel in files:
    target = output / rel
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(source, target)

htaccess = [
    '# CANDIDATO: cotejar con el .htaccess real antes de instalar.',
    '# La API existente debe preservarse; este paquete no incluye PHP ni credenciales.',
] + (['# Bloqueado hasta configurar autenticación real en el servidor.', 'Require all denied'] if review else []) + [
    'RewriteEngine On',
    '# Redirigir cada ruta histórica directamente a la URL canónica final.',
    *rewrites,
] + ([] if review else [
    'RewriteCond %{HTTPS} !=on [OR]',
    'RewriteCond %{HTTP_HOST} ^www\\.danielmoras\\.com\\.ar$ [NC]',
    'RewriteRule ^(.*)$ https://danielmoras.com.ar/$1 [R=301,L,NE]',
]) + ['']
(output / '.htaccess').write_text('\n'.join(htaccess), encoding='utf-8')
print(f'Paquete local {"de revisión bloqueado" if review else "de producción"}: {len(files)} archivos, 76 reglas, sin design-review ni API PHP.')
print(f'Destino: {output}')
