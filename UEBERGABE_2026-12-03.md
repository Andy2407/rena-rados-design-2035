# Übergabe — Entwurfsrunde 2035, erstellt am 03.12.2026

**Erstellt von:** Claude Code · **Für:** Andy, Antigravity, jede spätere Sitzung
**Ordner:** `Homepage Rena/30_DESIGN_VARIANTEN_2035/`

---

## Was es jetzt gibt

**Live, von jedem Gerät erreichbar:**
`https://andy2407.github.io/rena-rados-design-2035/`

| Adresse | Inhalt |
|---|---|
| `/` | **Übersicht für Rena.** Vier Entwürfe nebeneinander, mit Live-Vorschau in der Kachel. Keine Preise, keine internen Notizen. |
| `/a-atelier/` | Entwurf A — redaktioneller Zweispalter, Zeitachse 2001 → 2026 → 2035 |
| `/b-salon-os/` | Entwurf B — Kachelwand mit Preisrechner, Haar-Check, Farbweg-Rechner |
| `/c-pur/` | Entwurf C — ruhige Landingpage, eine Spalte, größte Schrift |
| `/0-bestand/` | Variante 0 — der zuletzt gebaute Entwurf zum Vergleich, bereinigt |
| `/intern-c0045f67/` | **Nur für Andy.** Terminmappe zum Antippen, Preis- und Supportmodell, Funktions-Baukasten, Fragenkatalog, Auftragsprompt. Eigenes Kennwort. |

**Kennwörter:** stehen **nicht** in diesem Repo, sondern lokal in `KENNWOERTER_LOKAL.md` neben diesem Ordner. In den Seiten selbst liegen nur Prüfsummen, nie das Kennwort im Klartext. Die Datei `assets/schloss.js`, die auch Renas Seiten laden, enthält **kein** Kennwort und **keine** Prüfsumme des internen Bereichs — wer den Kundenbereich öffnet, kommt damit nicht weiter.

**Wichtig zum internen Bereich:** Die Übersichtsseite verlinkt ihn nirgends. Die Kennwortabfrage ist ein **Sichtschutz, kein Sicherheitsschloss** — die Dateien liegen in einem öffentlichen Repo und sind für jeden abrufbar, der die genaue Adresse kennt. Ausreichend, damit Rena beim Durchtippen nicht hineingerät; nicht ausreichend gegen gezieltes Suchen. Wer echten Schutz will: Repo auf privat stellen (braucht GitHub Pro für Pages) oder den internen Ordner vor dem Weitergeben des Links entfernen.

**Lokal, nicht im Repo** (`.gitignore`): die Quelldokumente unter `docs/*.md` und `_archiv/`.

---

## Die drei Schalter in jedem Entwurf

| Schalter | Wirkung |
|---|---|
| **Feminin / Maskulin** | eigenes Hintergrundbild, eigene Farbwelt, eigene Überschriften und Fließtexte |
| **Ausbaustufe 1 / 2 / 3** | blendet Funktionen live ein und aus — das Verkaufswerkzeug für den Termin |
| **Normal / Große Schrift** | größere Schrift, höherer Kontrast, Bewegung aus |

Die Einstellung wird im Gerät gespeichert und gilt über alle Entwürfe hinweg.

---

## Technik in einem Absatz

Reines HTML, CSS und JavaScript, kein Bauschritt, kein Server, keine Datenbank. Schriften (15 lokale woff2) und Bilder (13 lokale JPG) liegen im Repo — **null Verbindungen zu fremden Servern beim Laden**, live gemessen. Die Google-Karte lädt erst nach ausdrücklichem Klick. Alle Daten — Preise, Leistungen, Öffnungszeiten, Team, FAQ, Galerie — stehen an **einer** Stelle: `assets/salon-data.js`. Eine Änderung dort wirkt in allen drei Entwürfen gleichzeitig. Gemeinsame Gestaltung in `assets/basis.css`, gemeinsame Mechanik (Terminanfrage, Preisrechner, Fragen-Assistent, Leuchtkasten, Rechtstexte) in `assets/basis.js`.

---

## Geprüft am 03.12.2026, mit Nachweis

| Prüfung | Ergebnis |
|---|---|
| Fremdaufrufe beim Laden (live auf GitHub Pages gemessen) | **0** |
| Zugangsschlüssel, Token, Passwortsperren im Code | **0** |
| Horizontaler Überlauf bei 390 × 844 und 1440 × 900 | **0** auf allen Seiten |
| Tote lokale Verweise | **0** |
| Absolute Pfade, die auf GitHub Pages brechen | **0** |
| `noindex, nofollow` | auf **allen** Seiten |
| `robots.txt` mit `Disallow: /` | live abrufbar |
| Quelldokumente mit Preisstrategie öffentlich? | **nein**, 404 |

---

## Zero-Touch eingehalten

`www.rena-rados-friseure.de`, das Repo `salon-renarados` und `Homepage Rena/10_BESTAND_HOMEPAGE_ORIGINAL/` wurden **nicht angefasst**. Die Bestandskopie unter `0-bestand/` ist eine Kopie aus `11_VORSCHAU_FUER_RENA/`, in der Supabase-Schlüssel, Passwortsperre und ein Feedback-Aufruf an einen Fremddienst entfernt wurden — das Original in `11_VORSCHAU_FUER_RENA/` blieb unverändert.

---

## Verhältnis zur Antigravity-Mappe

Diese Runde **ersetzt nichts.** Antigravity plant in `00` bis `06` den Bau **einer** Produktionsseite auf Basis der bewährten Layout-DNA. Diese Runde liefert die **Entscheidung davor**: Rena wählt aus vier sichtbaren Richtungen. Was sie wählt, wird danach nach Antigravitys Bauplan produktionsreif gebaut — inklusive der dort gelisteten neun Fehlerbehebungen, der Modulaufteilung und der Livegang-Checkliste.

**Eine Zahl weicht bewusst ab:** `01_PREISKALKULATION_UND_SUPPORT.md` nennt für „Premium + KI“ 2.290 € und 99 €/Monat — dort war ein eigener KI-Server enthalten, der monatlich Geld kostet. Stufe 3 in dieser Runde rechnet vollständig im Gerät der Kundin und kostet im Betrieb nichts extra, deshalb 1.890 € und 19 €/Monat. Echte Foto-KI bleibt als getrenntes Zusatzpaket bestehen.

---

## Offen, von Rena zu bestätigen

1. **Öffnungszeiten** — drei Quellen widersprechen sich. In allen Entwürfen sichtbar als „zu bestätigen“ markiert.
2. **Team** — ob alle vier noch im Salon sind.
3. **Preise** — ob die Stände vom 03.12.2026 für 2027 gelten.
4. **Gründungsjahr 2001** — stammt aus einer alten Konfigurationsdatei, nicht aus einer amtlichen Quelle.
5. **Fotos** — alle Bilder sind Platzhalter und in jedem Entwurf als Beispielbild gekennzeichnet.

---

## Wenn jemand hier weiterarbeitet

- **Daten ändern:** nur `assets/salon-data.js` anfassen.
- **Neue Funktion in einer Stufe:** `data-ab="2"` oder `data-ab="3"` an das Element schreiben, der Rest passiert von allein.
- **Veröffentlichen:** `git add -A && git commit && git push` im Ordner — GitHub Pages baut selbst, etwa 40 Sekunden.
- **Nicht löschen:** Veraltetes nach `_archiv/JJJJ-MM-TT_grund/`.
