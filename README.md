# Webseite Veranstaltungstechnik · Lichtenstern-Gymnasium

Statische Seite aus HTML, CSS und etwas JavaScript. Kein Build-Schritt nötig.

```
index.html          Startseite
kontakt.html        Kontakt
kalender.html       Events (Google Kalender, wird erst nach Klick geladen)
downloads.html      Anleitungen und Formulare
impressum.html      Platzhalter, bitte ausfüllen
datenschutz.html    Platzhalter, bitte ausfüllen
assets/css/style.css   gesamtes Design (Farben oben in :root)
assets/js/main.js      mobiles Menü, Kalender-Laden
assets/img/            Schullogo, Favicon
assets/downloads/      PDFs zum Herunterladen
```

## Neue Downloads eintragen
1. PDF in `assets/downloads/` legen.
2. In `downloads.html` die Zeile mit „Folgt“ durch diese ersetzen (Name anpassen):
   `<li><a class="file" href="assets/downloads/DATEI.pdf" download><span>Name</span><span class="file__action">Download &rarr;</span></a></li>`

## Vor dem Veröffentlichen
- Impressum und Datenschutz mit den echten Angaben füllen.
- Alle Dateien samt Ordner `assets` zusammen hochladen.
