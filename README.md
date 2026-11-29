# Wenido - Entwicklerübergabe

Stand: 11.11.2026. Quellcode und geprüfter lokaler Start einer React-/Django-Tauschplattform.
Das Paket ist für lokale Weiterentwicklung vorbereitet, nicht für öffentlichen Produktivbetrieb.

## Voraussetzungen

- Docker Desktop mit laufender Linux-Engine; `docker version` zeigt Client und Server.
- Keine separate Node.js-, npm-, Python- oder PostgreSQL-Installation nötig.
  Alle Laufzeiten und Pakete werden automatisch in Docker eingerichtet.
- Internetzugang für die erste Installation.
- ZIP vollständig in einen beschreibbaren Ordner entpacken, etwa `C:\Projekte\wenido`.

## Erststart

Unter Windows genügt nach dem Entpacken ein Doppelklick auf `Start-Wenido.cmd`.
Docker Desktop muss bereits laufen. Alternativ PowerShell im entpackten Ordner öffnen:

```powershell
docker compose -f compose.local.yml up -d --build
```

Der erste Start kann mehrere Minuten dauern. Die Migrationen laufen automatisch.
Website: http://localhost:3000
Alle drei Dienste laufen im Hintergrund; das Terminal darf geschlossen werden.
Den Startfortschritt bei Bedarf so prüfen:

```powershell
docker compose -f compose.local.yml logs --tail=40 frontend backend
```

In einer zweiten PowerShell im selben Ordner einmalig ein eigenes Administratorkonto anlegen:

```powershell
docker compose -f compose.local.yml exec backend python manage.py createsuperuser
```

E-Mail und eigenes  eingeben. Bei der eingabe erscheinen keine Zeichen.
Verwaltung: http://localhost:5000/api/wenido_admin/
Es gibt kein Standardkonto und keine mitgelieferten Passwörter.

## Daten und weitere Starts

Eine neue Installation startet mit leerer Datenbank. Kategorien und Produkte werden über die
Verwaltung angelegt; es werden keine Kategorien automatisch importiert. Kategorien auf der
Startseite sind teilweise fest im Frontend dargestellt und ersetzen keine Datenbankeinträge.

```powershell
docker compose -f compose.local.yml up -d
```

Zum Stoppen `Stop-Wenido.cmd` doppelklicken oder ausführen:

```powershell
docker compose -f compose.local.yml down
```

Das Volume `wenido-local_local_database` bleibt erhalten. Kein `down -v` verwenden, wenn
die Daten bleiben sollen. Neue Uploads liegen in `media/`. Eine Code-ZIP ist kein Datenbackup.
Zwei Kopien dürfen wegen der gleichen Ports und des Compose-Projektnamens nicht gleichzeitig laufen.

## Prüfungen

```powershell
docker compose -f compose.local.yml exec backend python manage.py check
docker compose -f compose.local.yml exec backend python manage.py makemigrations --check --dry-run
docker compose -f compose.local.yml exec frontend npm run build
```

API: http://localhost:5000/api/products/ und http://localhost:5000/api/categories/
Bei leerer Datenbank sind `products: []` bzw. eine leere Kategorienliste normal.
Der Build erzeugt `build/` im Frontend-Container, aber noch keine produktive Serverkonfiguration.

## Karte und E-Mail

Optional `.env.example` nach `.env` kopieren und einen eigenen öffentlichen Mapbox-Token unter
`REACT_APP_MAPBOX_API_KEY` eintragen. Anschließend erneut den Startbefehl ausführen;
Compose übernimmt den Token in den Frontend-Container.
Ohne Token ist die Karten-/Adresssuche deaktiviert; Produktformulare können Standortdaten voraussetzen.
React-Variablen sind im Browser sichtbar: keine privaten Schlüssel eintragen.
Lokale E-Mails erscheinen im Backend-Log statt per SMTP versendet zu werden.

## Private Konfiguration und entfernte Zugangsdaten

Früher veröffentlichte Datenbank-/Mailzugänge und der TLS-Schlüssel dürfen nicht
wiederverwendet werden. Ihre Entfernung aus aktuellen Dateien ersetzt keine Sperrung
beim Anbieter und keine Bereinigung älterer Git-Commits.

Die lokale Compose-Umgebung sendet keine SMTP-Mails. Ohne eigenes `SECRET_KEY` erzeugt
`web.settings_local` für jeden Backendprozess einen zufälligen lokalen Schlüssel;
Sitzungen können beim Neustart ungültig werden. Ein eigener Schlüssel in der privaten
Backend-Umgebung kann dies verhindern. Die lokalen Datenbankwerte in `compose.local.yml`
sind ausschließlich für den isolierten Entwicklungsbetrieb gedacht.

Das historische Server-Setup `docker-compose.yml` ist nicht produktionsreif. Es benötigt
eine private `.env` auf Basis von `.env.example` und eine private `.env.db` auf Basis von
`.env.db.example`. `SQL_` und `POSTGRES_` müssen denselben **neuen** Wert
enthalten. Im Servermodus bricht Django ohne eigenes `SECRET_KEY` ab; `DEBUG` ist dort
standardmäßig aus. SMTP-Host, Absender und Anmeldedaten werden ausschließlich über die
private Serverumgebung konfiguriert.

Eigene aktuelle TLS-Dateien werden über `WENIDO_CERTS_DIR` schreibgeschützt eingebunden.
Private Schlüssel, ausgefüllte Umgebungsdateien und Git-Metadaten werden nicht in den
historischen Docker-Buildkontext aufgenommen. Beispieldateien enthalten keine Zugänge.
Die optionale Dummy-Nutzerdatei verwendet synthetische Daten und kein nutzbares ;
ein eigenes Konto weiterhin mit `createsuperuser` anlegen.

Die Konfigurationsprüfungen benötigen nur Python und keine Datenbank:

```powershell
python -B -m unittest discover -s tests -p "test_secret_configuration.py"
```

## Wichtige Dateien

- `Start-Wenido.cmd` / `Stop-Wenido.cmd`: Windows-Start und -Stopp per Doppelklick.
- `compose.local.yml`: Frontend, Backend, PostgreSQL und eigene lokale Testdatenbank.
- `Dockerfile.frontend`: Node.js und automatische npm-Installation im Container.
- `Dockerfile.local` / `requirements.local.txt`: Python-Umgebung und Abhängigkeiten.
- `package.json` / `package-lock.json` / `.npmrc`: npm-Befehle und festgelegte Pakete.
- `scripts/start-local.cjs`: Node-Kompatibilitätsoption für Start und Build.
- `web/settings_local.py`: lokale Einstellungen und Console-Mailbackend.
- `.env.example`: optionale öffentliche Mapbox-Konfiguration.
- `docs/Wenido-Entwickleranleitung.pdf`: Schritt-für-Schritt-Anleitung.

## Fehlerbehebung

- Docker hängt: Docker Desktop neu starten; `docker run --rm hello-world` prüfen.
- Port belegt: bisherigen Server stoppen. Frontend verwendet 3000, Backend 5000.
- Unformatiert: `docker compose -f compose.local.yml restart frontend`, danach Strg+F5.
- UTC-Fehler: `docker compose -f compose.local.yml up -d --build backend`.
- Paket-/Build-Fehler: Startbefehl erneut ausführen und die Docker-Buildausgabe prüfen.
  Die ZIP enthält `.npmrc` und die npm-Sperrdatei; lokale npm-Installationen sind nicht nötig.
- API-Fehler: Alle drei Container müssen laufen. `docker compose -f compose.local.yml ps` prüfen.

## Optional ohne Frontend-Container entwickeln

Nur für Entwickler, die Node.js 24 bereits lokal nutzen möchten:

```powershell
docker compose -f compose.local.yml stop frontend
docker compose -f compose.local.yml up -d db backend
npm ci
npm start
```

Der normale Empfänger braucht diese Alternative nicht. Nur ein Frontend darf Port 3000 belegen.

## Bekannte Grenzen

Historischer Stack: React 16, react-scripts 3, Python 3.8 und Django 2.2.
Für Django 2.2 muss `psycopg2-binary` in dieser Konfiguration auf 2.8.6 bleiben.
Tailwind wird vor Start und Build automatisch erzeugt. Der Entwicklungsproxy leitet API-Aufrufe
vom Frontend an den Backend-Container auf Port 8000 weiter.
Der Browser erreicht das Backend zusätzlich über Port 5000.
Änderungen an src/ und public/ werden eingebunden. Nach Änderungen an Paketdateien,
Dockerfiles oder Build-Konfiguration den Startbefehl erneut mit --build ausführen.

E-Mail-Verifikation und -Reset referenzieren teilweise unvollständige Bestätigungsrouten.
Social Login muss mit eigenen Provider-Einstellungen fertig eingerichtet werden.
Chat, Bestellungen und standortabhängige Produktformulare sind nicht vollständig fachlich abgenommen.
Die vorhandenen Tests enthalten teilweise nur alte Vorlagen; sie belegen keine vollständige Testabdeckung.
`src/mailserver.js` ist ein ungenutzter historischer Prototyp und wird nicht gestartet.

Vor Veröffentlichung sind Updates, API-Berechtigungen, HTTPS, Datenschutz, E-Mail und Backups
gesondert zu überarbeiten. Dies ist ein Entwicklerpaket, keine Zusicherung einer produktionsreifen Anwendung.

## Inhalt der ZIP

Enthalten: Quellcode, Migrationen, lokale Konfiguration, npm-Sperrdatei und Anleitung.
Nicht enthalten: node_modules, Python-Umgebung, .git, Zertifikate, .env/.env.db, Konten,
Datenbankinhalte, Uploads, Logs, Builds, .img/.7z-Sicherungen und alte Server-Deployment-Dateien.
Die Abhängigkeiten werden beim ersten Docker-Build automatisch heruntergeladen.
Docker Desktop selbst muss auf dem Zielrechner einmal installiert werden.
Die ZIP ist keine Offline-Komplettinstallation.
