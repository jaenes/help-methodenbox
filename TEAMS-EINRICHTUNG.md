# Methodenbox in Teams einrichten

Diese Anleitung führt vom Demo-Modus zum echten Betrieb in Teams: Anmeldung über das Schulkonto, Daten in SharePoint, App im Klassenteam. Du brauchst dafür die Rechte als Microsoft-365-Admin.

**So hängt alles zusammen**

```
Teams (Klassenteam / persönliche App)
   └─ Registerkarte lädt die Webseite der Methodenbox  (appUrl, z. B. GitHub Pages)
         ├─ Anmeldung: Nested App Authentication über das Teams-Konto (kein Extra-Login)
         └─ Daten über Microsoft Graph in SharePoint (Seite „Methodenbox“)
               ├─ Methoden      – Inhalte der Methodenkarten
               ├─ Reflexionen   – mit Namen, nur Lehrkräfte lesen alles
               ├─ Tipps         – anonyme Kopie, für alle lesbar (Power Automate)
               ├─ Raster        – angepasste Raster jeder Lehrkraft
               └─ Bewertungen   – Bewertungen mit Namen und Noten, nur für die eigene Lehrkraft
```

Es gibt keinen eigenen Server. Die Webseite enthält nur Programm und Methodeninhalte, alle personenbezogenen Daten bleiben im Schul-Mandanten.

---

## 1. Webseite veröffentlichen

Die Methodenbox braucht eine feste **https-Adresse**, genau wie der HeLP-Editor.

- **GitHub Pages:** eigenes Repository, z. B. `help-methodenbox`. Adresse dann z. B. `https://<konto>.github.io/help-methodenbox/`.
- **Schul-Webserver:** ein Verzeichnis mit https.

Diese Adresse ist die **appUrl**. Sie endet mit `/`.

## 2. Gruppen in Entra ID

| Gruppe | Zweck |
|---|---|
| Lehrkräfte (vorhandene Gruppe aller Lehrkräfte) | sehen Reflexionen mit Namen, passen Raster an, geben Methoden frei |
| „Methodenbox Redaktion“ (neu, Sicherheitsgruppe) | Editor, Einrichten, Reflexionen ausblenden |

Alle anderen gelten als Schüler:innen. Notiere die **Objekt-IDs** beider Gruppen.

Die Lehrkräftegruppe darf auch eine **Microsoft-365-Gruppe** sein (z. B. das Team „Kollegium“). Steht sie nicht im Anmeldetoken, fragt die Methodenbox die Gruppen einmal über Microsoft Graph ab.

## 3. App-Registrierung (Entra Admin Center)

1. **Identität → Anwendungen → App-Registrierungen → Neue Registrierung**
   - Name: `HeLP Methodenbox`
   - Kontotypen: *Nur Konten in diesem Organisationsverzeichnis*
2. **Authentifizierung → Plattform hinzufügen → Single-Page-Anwendung**, zwei Umleitungs-URIs:
   - die appUrl, z. B. `https://<konto>.github.io/help-methodenbox/`
   - `brk-multihub://<domain>`, z. B. `brk-multihub://<konto>.github.io` – nötig für die Anmeldung innerhalb von Teams (Nested App Authentication)
3. **API-Berechtigungen → Microsoft Graph → Delegiert:**
   - `User.Read`
   - `Sites.ReadWrite.All`
   - `Sites.Manage.All` – nur zum Anlegen der Listen auf der Einrichten-Seite; die Methodenbox fordert sie sonst nicht an

   Danach **Administratorzustimmung erteilen**.

   `Sites.ReadWrite.All` (delegiert) bedeutet: Die App darf nur das, was die angemeldete Person in SharePoint ohnehin darf. Die eigentliche Absicherung sind deshalb die Berechtigungen in Schritt 6.
4. **Tokenkonfiguration → Gruppenanspruch hinzufügen → Sicherheitsgruppen**, für das **ID-Token** „Gruppen-ID“.
5. Auf der Übersichtsseite **Anwendungs-ID (Client)** und **Verzeichnis-ID (Mandant)** kopieren.

## 4. `config.json` ausfüllen

```json
{
  "appUrl": "https://<konto>.github.io/help-methodenbox/",
  "tenantId": "<Verzeichnis-ID>",
  "clientId": "<Anwendungs-ID>",
  "sharepoint": { "host": "<schule>.sharepoint.com", "pfad": "/sites/Methodenbox" },
  "gruppen": { "lehrkraefte": "<Objekt-ID>", "redaktion": "<Objekt-ID>" }
}
```

Sobald `clientId`, `tenantId` und `sharepoint.host` gesetzt sind, schaltet die Methodenbox vom Demo- in den Microsoft-365-Modus. Danach die Webseite neu veröffentlichen.

## 5. SharePoint-Seite und Listen

1. In SharePoint eine **Teamwebsite ohne Microsoft-365-Gruppe** (oder Kommunikationswebsite) anlegen: `/sites/Methodenbox`.
2. Die Methodenbox im Browser öffnen (appUrl) und dich als Mitglied der Redaktion anmelden.
3. Oben auf **Einrichten**:
   - **Listen anlegen** – legt *Methoden, Reflexionen, Tipps, Raster, Bewertungen* mit allen Spalten an.
   - **Methoden importieren** – übernimmt die Methoden aus `js/daten.js`, die noch nicht in der Liste stehen. Später ergänzte Methoden importierst du genauso; sie erscheinen ab dem Import 30 Tage lang als „Neu“ und im Fähnchen auf der Startseite.
   - **Aktualisiert-Hinweis:** Im Editor gibt es beim Veröffentlichen das Häkchen „als aktualisiert markieren“ (mit optionalem Satz „Was ist neu?“). Die Methode erscheint dann 30 Tage lang als „↻ Aktualisiert“. Welche Hinweise jemand schon angesehen hat, speichert nur das jeweilige Gerät – keine Personendaten.

## 6. Berechtigungen in SharePoint

Auf Seitenebene: alle Lehrkräfte und Schüler:innen **Lesen**, Redaktion **Bearbeiten**. Dann pro Liste die Vererbung unterbrechen:

| Liste | Schüler:innen | Lehrkräfte | Redaktion | Zusatz |
|---|---|---|---|---|
| Methoden | Lesen | Lesen | Bearbeiten | – |
| Tipps | Lesen | Lesen | Bearbeiten | – |
| Reflexionen | Mitwirken | „Alle Einträge lesen“* | Bearbeiten + „Alle Einträge lesen“* | Listeneinstellungen → Erweitert: Lesen **und** Bearbeiten „nur vom Benutzer erstellte Elemente“ |
| Raster | – | Mitwirken | Mitwirken | wie Reflexionen: nur eigene Elemente |
| Bewertungen | **kein Zugriff** | Mitwirken | Mitwirken | nur eigene Elemente; **nicht** „Alle Einträge lesen“ vergeben |

**Bewertungen** enthalten Namen und Noten. Deshalb Vererbung unterbrechen, alle Gruppen außer Lehrkräften, Redaktion und Besitzern entfernen und unter *Listeneinstellungen → Erweitert* Lesen und Bearbeiten auf „nur vom Benutzer erstellte Elemente“ stellen. Fehlt die Liste, speichert die Methodenbox Bewertungen nur lokal im Browser. Ist sie da, werden lokal gespeicherte Bewertungen beim nächsten Öffnen einmalig in die Liste übernommen.

\* Eigene Berechtigungsstufe (Websiteeinstellungen → Berechtigungsstufen) mit *Elemente anzeigen*, *Seiten anzeigen*, *Öffnen* und **Listenverhalten außer Kraft setzen**. Erst damit sehen Lehrkräfte die Reflexionen aller, obwohl die Liste auf „nur eigene“ steht.

## 7. Power-Automate-Fluss „Reflexion → Tipp“

So entsteht die anonyme Kopie, die Schüler:innen sehen:

1. **Auslöser:** SharePoint – *Wenn ein Element erstellt wird* (Seite Methodenbox, Liste Reflexionen).
2. **Aktion:** SharePoint – *Element erstellen* in Liste Tipps:
   - Title ← Title
   - Sterne ← Sterne
   - Gut ← Gut
   - Tipp ← Tipp
   - QuelleId ← ID
   - Ausgeblendet ← Nein
3. Am besten den Fluss mit einem **Funktionskonto** (z. B. `methodenbox@schule…`) besitzen und verbinden, nicht mit einer Person. Als Ersteller der Tipps steht dann dieses Konto, nicht die Schülerin oder der Schüler.

## 8. Teams-App bauen und hochladen

```bash
python3 werkzeuge/teams-paket.py
```

Das erzeugt `teams/HeLP-Methodenbox.zip`. Danach:

1. **Teams Admin Center → Teams-Apps → Apps verwalten**, oben rechts **Actions → Upload new app**, ZIP-Datei wählen. „Available to“ sollte auf *Everyone* stehen; „Install app“ nur nutzen, wenn die App bei allen automatisch erscheinen soll.
   Bis die App im Teams-Store unter „Für Ihre Organisation entwickelt“ auftaucht, können 15–60 Minuten vergehen; Teams danach mit ⌘Q neu starten.
2. Optional unter **Setuprichtlinien** die App für Schüler:innen und Lehrkräfte links anheften.

Bei späteren Änderungen am Manifest `teams.version` in `config.json` erhöhen und die neue ZIP-Datei über die vorhandene App hochladen. Änderungen nur an der Webseite brauchen kein neues Paket.

## 9. So nutzen es die Lehrkräfte

1. Im Klassenteam im Kanal oben auf **＋**, dann **Methodenbox** wählen.
2. Die erlaubten Handlungsprodukte anhaken, optional einen Aufgabennamen eintragen und speichern.
3. Die Klasse sieht in dieser Registerkarte nur die freigegebenen Methoden.
4. Ändern lässt sich die Freigabe über **˅ → Einstellungen** an der Registerkarte.

Als persönliche App (linke Leiste) zeigt die Methodenbox immer alle Methoden.

---

## Bekannte Grenzen und offene Punkte

- **Eingerichtet und getestet am 30.11.2026** an der BBS II Kaiserslautern (Redaktionskonto): Anmeldung im Browser und in Teams, Listen, Import, Reflexion → Tipp, Registerkarte mit Freigabe. Noch offen: Test mit einem Schülerkonto.
- **PDF in Teams:** In Teams öffnet „PDF“ die Druckansicht im Browser, weil Drucken direkt aus Teams-Registerkarten nicht zuverlässig funktioniert.
- **Alte Teams-Version:** Die Anmeldung braucht das neue Teams (Desktop oder Web). Das klassische Teams zeigt einen Hinweis mit „Im Browser öffnen“.
- **Viele Gruppen:** Ist jemand in sehr vielen Gruppen (über 200), enthält das Token keine Gruppen mehr. Die Person sieht dann nur die Schüleransicht.
- **Datenschutz:** `datenschutz.html` ist ein Entwurf und vor dem Start mit der bzw. dem Datenschutzbeauftragten abzustimmen.
