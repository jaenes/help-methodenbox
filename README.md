# HeLP Methodenbox – Prototyp

**Online:** https://jaenes.github.io/help-methodenbox/ (Demo-Modus, bis `config.json` ausgefüllt ist)

Methodenplattform für die HeLP-Methodenbox 2.0: Methodenkarten durchsuchen, als PDF exportieren, einheitliche Bewertungsraster (anpassbar, CSV-Export), anonyme Reflexionen und ein Redaktions-Editor.

**Stand:** klickbarer Prototyp mit den 9 Methoden aus „Methodenbox HeLP2.0.pdf“. Noch ohne Teams-Anmeldung und ohne SharePoint – alles, was man ändert (Raster, Reflexionen, Freigaben, Editor), wird nur im eigenen Browser gespeichert.

## Starten

Im Projektordner:

```bash
python3 -m http.server 8417
```

Dann http://localhost:8417 öffnen. Oben rechts lässt sich die Ansicht umschalten (Schüler:in / Lehrkraft / Redaktion) – später ergibt sich die Rolle aus der Teams-Anmeldung.

## Was der Prototyp zeigt

| Ansicht | Funktionen |
|---|---|
| Schüler:in | Suche, Filter (Art, Team, Aufwand, mit Raster), Methodenkarte, PDF, Raster ansehen, Reflexion abgeben (Sterne + „Was lief gut“ + „Tipp“), anonyme Tipps anderer |
| Lehrkraft | Methoden für eine Aufgabe freigeben, Raster anpassen (Fach/Methode-Verhältnis, Anteile, Zelltexte), Probebewertung mit Notenberechnung, CSV-Export, Reflexionen mit Namen und Klassenfilter |
| Redaktion | Editor mit Live-Vorschau (Kopf, Bausteine, Raster), Prüfhinweise aus der Übertragung, Reflexionen ausblenden, JSON-Export |

PDF: Knopf „Als PDF“ öffnet den Druckdialog (A4, Raster als Querseite, QR-Codes für Links). Ohne Dialog: `#/druck/<id>` (z. B. für eine spätere serverseitige PDF-Erzeugung).

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Seite |
| `css/app.css` | Gestaltung inkl. Druck-Layout und Dunkelmodus |
| `js/daten.js` | Methoden, Fachkompetenz-Standardblock, Stufen, Beispiel-Reflexionen |
| `js/app.js` | Übersicht, Methodenseite, Raster, Reflexion, PDF, Editor |
| `js/qr.js` | QR-Code-Erzeuger aus dem HeLP-Editor |

## Datenmodell Bewertungsraster

- immer 6 Stufen (Sehr gut … Ungenügend)
- Bereiche `fach` und `methode` mit Prozentgewicht (Summe 100)
- Kriterien mit relativem Anteil innerhalb des Bereichs
- Fachkompetenz über `ref` aus dem gemeinsamen Standardblock (`FACH_STANDARD`)
- `pruefen`: Hinweis, was bei der Übertragung aus Pages geändert wurde (in der Redaktionsansicht gelb markiert)

## Betrieb mit Teams und Microsoft 365

Ist `config.json` ausgefüllt, meldet sich die Methodenbox über das Schulkonto an (in Teams ohne Extra-Login) und speichert in SharePoint. Ist sie leer, läuft der Demo-Modus. Schritt für Schritt: **[TEAMS-EINRICHTUNG.md](TEAMS-EINRICHTUNG.md)**.

| Datei | Inhalt |
|---|---|
| `config.json` | Mandant, App-Registrierung, SharePoint-Seite, Gruppen, Teams-App-Daten |
| `js/plattform.js` | Anmeldung (MSAL / Nested App Authentication), Teams-SDK, SharePoint über Microsoft Graph, Demo-Speicher |
| `teams/` | Manifest-Vorlage und App-Symbole |
| `werkzeuge/teams-paket.py` | baut `teams/HeLP-Methodenbox.zip` |
| `werkzeuge/teams-symbole.swift` | erzeugt die App-Symbole aus dem HeLP-Baum |
| `datenschutz.html` | Datenschutzhinweise (Entwurf) |

Seiten: `#/konfig` (Teams-Registerkarte einrichten = Methoden freigeben), `#/einrichten` (Redaktion: Listen anlegen, Methoden importieren), `#/drucken/<id>` (Druckdialog, wird aus Teams im Browser geöffnet).
