# Website der Anders GmbH veröffentlichen – Schritt für Schritt

Stand: 9. Dezember 2026

## 1. Domain

**Empfehlung: `anders-gmbh-mg.de`**
Firmenname plus „MG“ für Mönchengladbach: gut zu merken und eindeutig.

Geprüft am 09.12.2026 bei der DENIC (Vergabestelle für .de):

| Domain | Status |
|---|---|
| anders-gmbh.de | **vergeben** |
| **anders-gmbh-mg.de** | frei ← Empfehlung |
| anders-erdbau.de | frei |
| anders-tiefbau.de | frei |
| anders-abbruch.de | frei |
| anders-kiesgrube.de | frei |
| anders-mg.de | frei |
| anders-moenchengladbach.de | frei |
| anders-erdarbeiten.de | frei |
| anders-tiefbau-mg.de / anders-abbruch-mg.de / anders-erdbau-mg.de | frei |

„Frei“ heißt: zum Zeitpunkt der Prüfung nicht registriert. Bis zur Bestellung kann jemand anderes die Domain registrieren. Deshalb zeitnah bestellen.

**Tipp:** Zusätzlich `anders-erdbau.de` oder `anders-abbruch.de` sichern (je ca. 1 €/Monat) und auf die Hauptdomain weiterleiten. Das hilft bei der Suche nach „Erdbau“ oder „Abbruch“.

**Wichtig:** Die Domain auf die **Anders GmbH** als Inhaberin registrieren, nicht auf eine Privatperson oder die Agentur.

---

## 2. Hosting wählen (Domain + Webspace + SSL)

Am einfachsten ist ein deutscher Webhoster, der Domain, Webspace und SSL-Zertifikat in einem Paket anbietet. Der Vorteil: Server in Deutschland und ein Vertrag zur Auftragsverarbeitung (AV-Vertrag) nach DSGVO gibt es per Klick.

Geeignete Anbieter (Auswahl, ohne Wertung): **IONOS, STRATO, all-inkl.com, netcup, Hetzner (Webhosting), Mittwald.**
Ein kleines Paket mit PHP/Apache reicht, ca. **2–8 € im Monat**. Die Seite braucht keine Datenbank und kein WordPress.

Bei der Bestellung darauf achten:
- [ ] Domain `anders-gmbh-mg.de` im Paket enthalten
- [ ] Kostenloses SSL-Zertifikat (Let's Encrypt)
- [ ] Apache-Server (damit die mitgelieferte `.htaccess` greift)
- [ ] Optional: E-Mail-Postfach, z. B. `info@anders-gmbh-mg.de`

---

## 3. Website hochladen

1. **FTP-Zugangsdaten** im Kundenmenü des Hosters anlegen (Server, Benutzer, Passwort).
2. Das kostenlose Programm **FileZilla** installieren (filezilla-project.org) und mit den FTP-Daten verbinden.
3. Den **Inhalt** des Ordners `anders-gmbh/` aus dem Repository in das Hauptverzeichnis des Webspace hochladen (oft `/`, `htdocs` oder `public_html`). Nicht den Ordner selbst hochladen, sondern seinen Inhalt:
   ```
   .htaccess        ← versteckte Datei, in FileZilla unter „Server → Versteckte Dateien anzeigen“
   index.html
   karriere.html
   impressum.html
   datenschutz.html
   robots.txt
   sitemap.xml
   assets/
   images/
   ```
   Den Ordner `anders-gmbh-vorschau/` (Video, Anleitungen) **nicht** hochladen.
4. Im Browser `https://www.anders-gmbh-mg.de` aufrufen und alle Seiten durchklicken.

---

## 4. SSL und Weiterleitung auf https

1. Im Kundenmenü des Hosters das SSL-Zertifikat für die Domain aktivieren (meist ein Klick).
2. Erst wenn `https://…` fehlerfrei lädt, in der Datei `.htaccess` die zwei Zeilen aktivieren, also das `#` am Zeilenanfang entfernen:
   ```
   RewriteCond %{HTTPS} off
   RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]
   ```

---

## 5. Vor dem Livegang – Pflicht-Checkliste

Diese Punkte sind auf der Seite **gelb markiert** und müssen vorher erledigt sein:

- [ ] **Impressum:** USt-IdNr. eintragen (oder den Abschnitt löschen).
- [ ] **Impressum:** Geschäftsführung mit dem aktuellen Registerauszug abgleichen (HRB 1444, AG Mönchengladbach).
- [ ] **Datenschutz:** Name und Anschrift des Webhosters eintragen. Den Entwurf am besten rechtlich prüfen lassen.
- [ ] **Presse & Stimmen:** Die Platzhalter-Karten durch echte Artikel bzw. Kundenstimmen ersetzen (nur mit Einverständnis) oder löschen. Ohne Ersatz: im HTML die Blöcke mit `class="ph"` entfernen.
- [ ] **Stellenanzeigen:** Inhalte mit Herrn Anders abstimmen (Aufgaben, Gehalt, Arbeitszeit).
- [ ] **Fotos:** Es sind Beispielfotos von Unsplash. Eigene Fotos von Maschinen, Grube und Team wirken deutlich glaubwürdiger. Beim Austausch den Bildnachweis im Impressum anpassen.
- [ ] Bei einer anderen Domain als `anders-gmbh-mg.de`: die Domain in `robots.txt` und `sitemap.xml` ersetzen.

---

## 6. Nach dem Livegang

1. **Google-Unternehmensprofil** (business.google.com): Die neue Website-Adresse eintragen und Fotos hochladen. Danach Kunden um Bewertungen bitten (der Link „Bewertung schreiben“ ist auf der Website bereits vorhanden).
2. **Google Search Console** (search.google.com/search-console): Domain bestätigen und `sitemap.xml` einreichen. So findet Google die Seiten schneller.
3. **Google for Jobs:** Die drei Stellen auf `karriere.html` enthalten bereits die nötigen Daten. Google zeigt sie nach dem Einlesen in der Job-Suche an. Prüfen lässt sich das mit dem Rich-Results-Test (search.google.com/test/rich-results). Wenn eine Stelle besetzt ist, die Anzeige auf der Seite **und** im Datenblock im Seitenkopf von `karriere.html` entfernen.
4. **Verzeichnisse** (Das Örtliche, Gelbe Seiten, Creditreform, 11880 …): Überall die Website-Adresse ergänzen.
5. **E-Mail-Signatur, Briefpapier, Fahrzeugbeschriftung:** Die neue Adresse aufnehmen.
