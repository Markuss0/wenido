"""Create a source-only developer ZIP with an explicit file allowlist."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import hashlib
import json

root = Path(__file__).resolve().parents[1]
out = root / 'output'
out.mkdir(exist_ok=True)
archive = out / 'Wenido-Entwicklerpaket.zip'
directories = ['accounts','addresses','carts','category','chat','orders','products','profiles','public','src','web']
files = ['package.json','package-lock.json','.npmrc','.env.example','.gitignore',
         'manage.py','jsconfig.json','tailwind.config.js','compose.local.yml',
         'Dockerfile.local','Dockerfile.local.dockerignore','requirements.local.txt',
         'Dockerfile.frontend','Dockerfile.frontend.dockerignore',
         'README.md','README.local.md','scripts/start-local.cjs',
         'Start-Wenido.cmd','Stop-Wenido.cmd']
paths = [root / f for f in files]
for directory in directories:
    paths.extend(p for p in (root/directory).rglob('*') if p.is_file()
                 and '__pycache__' not in p.parts and p.suffix not in ['.pyc','.pyo','.log'])
for p in paths:
    assert p.is_file(), p
pdf = out / 'pdf/Wenido-Entwickleranleitung.pdf'
assert pdf.is_file()
with ZipFile(archive,'w',compression=ZIP_DEFLATED,compresslevel=9) as z:
    for p in sorted(set(paths)):
        z.write(p, 'wenido/'+p.relative_to(root).as_posix())
    z.write(pdf,'wenido/docs/Wenido-Entwickleranleitung.pdf')
    z.writestr('wenido/docs/PRUEFUNG.txt', '''Übergabeprüfung 11.11.2026
Neuinstallation mit npm ci: erfolgreich (Windows-Zertifikatsspeicher für Testumgebung).
Optimierter Frontend-Build aus frischer Installation: erfolgreich, bestehende Lint-Warnungen.
Vollständiger Docker-Start mit automatischer npm-Installation: erfolgreich.
Frontend-Container kompiliert; Website und API-Proxy: HTTP 200.
Tailwind-Neuerzeugung: erfolgreich.
Getrennte leere PostgreSQL-Datenbank: alle Migrationen erfolgreich.
Django-Systemprüfung: keine Fehler.
Produkt-API, Kategorie-API und Admin-Login-Seite: HTTP 200.
Temporäre Admin-Anmeldung und UTC-Datumsfelder: erfolgreich, Testkonto zurückgerollt.
PDF: 3 Seiten, gerendert und visuell geprüft.
Keine vollständige fachliche Abnahme; bekannte Grenzen siehe README und PDF.
''')
with ZipFile(archive) as z:
    assert z.testzip() is None
    for name in z.namelist():
        assert not any(x in Path(name).parts for x in ['node_modules','.git','__pycache__','certs','media','myenv'])
        assert Path(name).name not in ['.env','.env.db']
        assert Path(name).suffix not in ['.img','.7z','.pem','.key','.sqlite3']
    # Check for old hardcoded credentials without echoing their values.
    patterns = ['pk.eyJ', 'git+ssh://', "pass: '"]
    for name in z.namelist():
        if Path(name).suffix in ['.js','.py','.json']:
            content=z.read(name).decode('utf-8',errors='replace')
            for pattern in patterns:
                assert pattern not in content, (name, 'unexpected credential or SSH dependency')
    print('Files:', len(z.namelist()))
digest=hashlib.sha256(archive.read_bytes()).hexdigest()
(out/'Wenido-Entwicklerpaket.sha256').write_text(digest+'  '+archive.name+'\n',encoding='ascii')
print('ZIP:',archive)
print('Bytes:',archive.stat().st_size)
print('SHA256:',digest)
