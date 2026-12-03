# Entwürfe 2035 — Salon-Homepage Rena Rados

Vier Gestaltungsrichtungen zur Auswahl, gebaut am 03.12.2026 für den Friseurtermin am 04.12.2026.

| Seite | Zweck |
|---|---|
| `index.html` | **Übersicht für Rena.** Vier Entwürfe, drei Ausbaustufen erklärt, keine Preise, keine internen Notizen. |
| `intern.html` | **Nur für Andy.** Terminmappe, Preisstrategie, Einwandbehandlung. Von der Übersicht gibt es bewusst keinen Weg hierher. |
| `a-atelier/` | Entwurf A — redaktioneller Zweispalter mit Zeitachse 2001 → 2035 |
| `b-salon-os/` | Entwurf B — Kachelwand mit Preisrechner, Haar-Check, Farbweg |
| `c-pur/` | Entwurf C — ruhige Landingpage, eine Spalte, große Schrift |
| `0-bestand/` | Variante 0 — der zuletzt gebaute Entwurf zum Vergleich, bereinigt |
| `termin/` | Terminmappe zum Antippen, Antworten werden im Gerät gespeichert |
| `docs/` | Auftragsprompt und Rollen, Funktions-Baukasten, Preis- und Supportmodell, Fragenkatalog, Terminmappe |

## Die drei Schalter in jedem Entwurf

- **Feminin / Maskulin** — eigenes Bild, eigene Farbwelt, eigene Texte
- **Ausbaustufe 1 / 2 / 3** — blendet Funktionen live ein und aus
- **Normal / Große Schrift** — größere Schrift, höherer Kontrast, keine Bewegung

## Technische Grundsätze

- **Keine Verbindung zu fremden Servern beim Laden.** Schriften und Bilder liegen lokal. Die Google-Karte lädt erst nach ausdrücklichem Klick.
- **Keine Zugangsdaten im Code.** Keine Schlüssel, keine Token, keine Passwortsperre.
- **Alle Pfade relativ**, damit es unter einem Unterpfad auf GitHub Pages läuft.
- **`noindex, nofollow` und `robots.txt`**, damit Renas laufende Domain nicht durch doppelte Inhalte geschädigt wird.
- Läuft auch per Doppelklick ohne Server, weil Daten als Skript und nicht per Nachladen eingebunden sind.

## Daten ändern

Alle Preise, Leistungen, Öffnungszeiten, Team- und FAQ-Einträge stehen an genau einer Stelle:
`assets/salon-data.js`. Eine Änderung dort wirkt in allen drei Entwürfen gleichzeitig.

## Was hier nicht angefasst wird

`www.rena-rados-friseure.de`, das Repo `salon-renarados` und der Originalbestand unter
`Homepage Rena/10_BESTAND_HOMEPAGE_ORIGINAL/` bleiben unverändert.
