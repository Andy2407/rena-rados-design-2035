/* =============================================================
   Rena Rados Friseure — gemeinsame Datenbasis aller Entwürfe
   Quelle: www.rena-rados-friseure.de (Live-Abruf 03.12.2026),
           salon_services_original.md, salon_faq.md, config.json
   Stand: 03.12.2026
   Felder mit "pruefen: true" sind beim Termin mit Rena zu bestätigen.
   Keine Erfindungen: was nicht belegt ist, steht hier nicht drin.
   ============================================================= */
window.SALON = {
  name: "Rena Rados Friseure",
  kurz: "Rena Rados",
  inhaberin: "Rena Rados",
  slogan: "Premium Haarstyling",
  gegruendet: 2001,
  pruefen_gegruendet: true,
  strasse: "Erzgießereistr. 51",
  zusatz: "Eingang Dachauer Str. 143",
  plz: "80335",
  ort: "München",
  stadtteil: "Maxvorstadt",
  telefon: "089 1296294",
  telefon_e164: "+49891296294",
  whatsapp: "49891296294",
  email: "renarados.friseure@hotmail.com",
  email_ziel: "info@rena-rados-friseure.de",
  pruefen_email: true,
  ustid: "DE247994288",
  marke: "La Biosthétique",
  instagram: "https://www.instagram.com/rena_rados_friseure/",
  facebook: "https://www.facebook.com/Rena.Rados",
  maps: "https://maps.google.com/?q=Erzgie%C3%9Fereistr.+51,+80335+M%C3%BCnchen",
  storno_stunden: 24,
  storno_satz: 50,
  gutschein_ab: 25,
  mwst: 19,

  oeffnung: {
    pruefen: true,
    hinweis: "Drei Quellen widersprechen sich — Stand beim Termin bestätigen.",
    tage: [
      { tag: "Montag",     kurz: "Mo", auf: null,    zu: null,    text: "Ruhetag" },
      { tag: "Dienstag",   kurz: "Di", auf: "09:00", zu: "18:30", text: "09:00 – 18:30" },
      { tag: "Mittwoch",   kurz: "Mi", auf: "09:00", zu: "18:30", text: "09:00 – 18:30" },
      { tag: "Donnerstag", kurz: "Do", auf: "09:00", zu: "20:00", text: "09:00 – 20:00", lang: true },
      { tag: "Freitag",    kurz: "Fr", auf: "09:00", zu: "18:30", text: "09:00 – 18:30" },
      { tag: "Samstag",    kurz: "Sa", auf: "08:30", zu: "14:00", text: "08:30 – 14:00" },
      { tag: "Sonntag",    kurz: "So", auf: null,    zu: null,    text: "Ruhetag" }
    ]
  },

  anfahrt: {
    ubahn: "U1 / U7 Stiglmaierplatz — 5 Gehminuten",
    tram: "Tram 20 / 21 Sandstraße — 2 Gehminuten",
    parken: "Parkhaus Stiglmaierplatz, 3 Gehminuten",
    barrierefrei: "Ebenerdiger Zugang ohne Stufen, rollstuhlgerechte Arbeitsplätze"
  },

  team: {
    pruefen: true,
    leute: [
      { name: "Rena Rados", rolle: "Inhaberin & Friseurmeisterin", koennen: "Unternehmer-Diplom, Haar- und Kopfhaut-Experten-Diplom", stil: "beide", bild: "485287fdad" },
      { name: "Mariia",     rolle: "Friseurin",                    koennen: "Hochsteckfrisuren, Blond, Balayage, Strähnen",       stil: "feminin", bild: "e2a621bb5f" },
      { name: "Antonija",   rolle: "Friseurmeisterin & Stylistin", koennen: "Strähnen, Babylights, Air Touch",                    stil: "feminin", bild: "5c4e01abcb" },
      { name: "Faris",      rolle: "Young Stylist",                koennen: "Kurzhaarschnitte für Mann und Frau, Barbiertechniken", stil: "maskulin", bild: "41ab1de026" }
    ]
  },

  /* Preise: Live-Stand leistungen.html vom 03.12.2026, inkl. 19 % MwSt */
  gruppen: [
    { id: "schnitt",  titel: "Schnitt & Styling",  stil: "feminin",  bild: "5c4e01abcb" },
    { id: "herren",   titel: "Herren",             stil: "maskulin", bild: "793c0fde27" },
    { id: "farbe",    titel: "Farbe & Blond",      stil: "feminin",  bild: "080c6258ca" },
    { id: "kreativ",  titel: "Kreative Techniken", stil: "feminin",  bild: "33cfb48118" },
    { id: "pflege",   titel: "Hair Spa & Pflege",  stil: "beide",    bild: "46929d6554" },
    { id: "kopfhaut", titel: "Kopfhaut",           stil: "beide",    bild: "4b9580d48c" },
    { id: "beauty",   titel: "Beauty",             stil: "feminin",  bild: "35e33f6af7" }
  ],

  leistungen: [
    { nr:"SRV-001", g:"schnitt",  n:"Haarschnitt & Styling",        t:"Beratung, Verwöhnhaarwäsche, typgerechter Schnitt, Styling", d:60,  p:{M:75,L:89,XL:98} },
    { nr:"SRV-002", g:"schnitt",  n:"Styling",                      t:"Beratung, Verwöhnhaarwäsche, Frisurenstyling ohne Schnitt",  d:30,  p:{M:35,L:69} },
    { nr:"SRV-003", g:"herren",   n:"Herrenpaket Basic",            t:"Haarwäsche, typgerechter Schnitt, Finish",                   d:40,  p:{"":53} },
    { nr:"SRV-004", g:"herren",   n:"Herrenpaket Relax",            t:"Wie Basic, zusätzlich vitalisierende Kopfmassage",           d:50,  p:{"":63} },
    { nr:"SRV-005", g:"pflege",   n:"Intensivhaarpflege",           t:"Regeneration der Haarstruktur, Glanz, Frisierbarkeit",       d:20,  p:{M:18,L:30} },
    { nr:"SRV-006", g:"pflege",   n:"Expert Treatment 2-Phasen",    t:"Erneuert die innere Haarstruktur, Elastizität und Glanz",    d:25,  p:{M:22,L:30} },
    { nr:"SRV-007", g:"pflege",   n:"Expert Treatment Oil Therapy", t:"Intensive Öl-Behandlung für geschmeidiges Haar",             d:35,  p:{M:38,L:58} },
    { nr:"SRV-008", g:"kopfhaut", n:"Energie für die Kopfhaut",     t:"Tiefenregeneration, Entspannungsmassage Kopf und Nacken",    d:20,  p:{"":22} },
    { nr:"SRV-009", g:"kopfhaut", n:"Entspannung für die Kopfhaut", t:"Kopfhautlotion, Entspannungsmassage Kopf und Nacken",        d:15,  p:{"":16} },
    { nr:"SRV-010", g:"kopfhaut", n:"Anti-Schuppen Behandlung",     t:"Befreit von Schuppen und beruhigt die Kopfhaut",             d:20,  p:{"":25} },
    { nr:"SRV-011", g:"farbe",    n:"Coloration Ansatz",            t:"Farbtonberatung, haltbare Coloration, Farbversiegelung",     d:90,  p:{M:74,L:94} },
    { nr:"SRV-012", g:"farbe",    n:"Coloration Ansatz & Längen",   t:"Coloration mit Farbversiegelung inklusive Längen",           d:120, p:{M:90,L:110} },
    { nr:"SRV-013", g:"farbe",    n:"Blond Ansatz",                 t:"Brillantes Blond auf Basis von Farbberatung und Haardiagnose", d:120, p:{M:90,L:120} },
    { nr:"SRV-014", g:"farbe",    n:"Blond Ansatz & Längen",        t:"Blond-Behandlung inklusive Längen und Spitzen",              d:150, p:{M:110,L:150} },
    { nr:"SRV-015", g:"farbe",    n:"Strähnen Oberkopf",            t:"Farbtonberatung, spezielle Farbversiegelung",                d:120, p:{"":90} },
    { nr:"SRV-016", g:"farbe",    n:"Strähnen ganzer Kopf",         t:"Farbtonberatung, Farbversiegelung, gesamter Kopf",           d:180, p:{"":220} },
    { nr:"SRV-017", g:"kreativ",  n:"Balayage",                     t:"Freihandtechnik für Farbschattierungen wie von der Sonne",   d:180, p:{M:140,L:195}, ca:true },
    { nr:"SRV-018", g:"kreativ",  n:"Air Touch",                    t:"Weiche Farbreflexe durch innovative Föhn-Technik",           d:210, p:{M:190,L:310}, ca:true },
    { nr:"SRV-019", g:"kreativ",  n:"Molekularer Haarschutzkomplex",t:"Wirkstoffkomplex bei chemischer Behandlung plus 2-Phasen-Pflege", d:20, p:{M:28,L:35} },
    { nr:"SRV-020", g:"beauty",   n:"Augenbrauen Farbe & Design",   t:"Färben und gestalten für einen ausdrucksstarken Blick",      d:15,  p:{"":15} },
    { nr:"SRV-021", g:"beauty",   n:"Wimpern färben",               t:"Professionelles Wimpernfärben, Haltbarkeit 4 bis 6 Wochen",  d:15,  p:{"":15} },
    { nr:"SRV-022", g:"beauty",   n:"Augenlifting Express",         t:"Augenpads mit Sofort-Lifting-Effekt",                        d:15,  p:{"":10} },
    { nr:"SRV-023", g:"beauty",   n:"Maniküre",                     t:"Formen der Nägel, Nagelpflege, Polieren oder Lackieren",     d:30,  p:{"":30} },
    { nr:"SRV-024", g:"beauty",   n:"Spa Handbehandlung",           t:"Hand- und Armpeeling, Massage, Intensivpflege",              d:15,  p:{"":11} },
    { nr:"SRV-025", g:"beauty",   n:"Tages- / Trend-Make-up",       t:"Professionelles Tages- oder Trend-Make-up",                  d:30,  p:{"":35} },
    { nr:"SRV-026", g:"beauty",   n:"Event-Make-up",                t:"Make-up für Hochzeiten, Galas und Fotoshootings",            d:60,  p:{"":65} }
  ],

  produkte: [
    { linie:"Essentiel Classic", fuer:"Jedes Haar",                 was:"Shampoo, Conditioner, Shampoo Bar" },
    { linie:"Structure Repair",  fuer:"Trockenes, geschädigtes Haar", was:"Nourishing Shampoo, Conditioner, Maske" },
    { linie:"Volume",            fuer:"Feines, kraftloses Haar",    was:"Strengthening Shampoo, Weightless Conditioner" },
    { linie:"Curl",              fuer:"Lockiges und welliges Haar", was:"Curl Care Shampoo, Activator, Defining Cream" },
    { linie:"Colour Protection", fuer:"Gefärbtes Haar",             was:"Shine Restoring Shampoo, Pre-Shampoo Treatment" },
    { linie:"Botanique",         fuer:"Naturkosmetik-Linie",        was:"Gentle Volumising Shampoo, Intense Mask, Hair & Scalp Oil" },
    { linie:"Methode Sensitive", fuer:"Empfindliche Kopfhaut",      was:"Calming Lipokerine E Shampoo" },
    { linie:"Methode Regenerante", fuer:"Haarausfall, Wachstum",    was:"Bio-Fanelan Shampoo, Regenerant Premium" }
  ],

  faq: [
    { f:"Wie bekomme ich einen Termin?", a:"Am schnellsten über WhatsApp oder telefonisch unter 089 1296294. Über die Terminanfrage auf dieser Seite geht es ebenfalls — die Anfrage landet direkt im Salon, die Bestätigung kommt persönlich zurück.", s:["termin","buchen","anmelden"] },
    { f:"Kann ich ohne Termin vorbeikommen?", a:"Spontan ist manchmal etwas frei, verlässlich ist es nicht. Ein kurzer Anruf vorher spart den Weg.", s:["ohne termin","spontan","walk"] },
    { f:"Was passiert, wenn ich absagen muss?", a:"Bis 24 Stunden vor dem Termin ist Absagen und Verschieben kostenlos. Danach werden 50 Prozent des Behandlungspreises als Ausfallentschädigung berechnet.", s:["absagen","storno","verschieben"] },
    { f:"Welche Produkte verwendet der Salon?", a:"Ausschließlich La Biosthétique, eine französische Premiummarke. Alle Produkte sind auch zum Mitnehmen im Salon erhältlich.", s:["produkt","marke","biosthetique","shampoo"] },
    { f:"Wie funktioniert das Größensystem M, L, XL?", a:"Die Preise richten sich nach Haarlänge und Haarfülle. M ist mittellang, L lang, XL sehr lang oder besonders dicht. Welche Größe gilt, wird in der Beratung gemeinsam festgelegt.", s:["groesse","größe","m l xl","preisstaffel"] },
    { f:"Was ist der Unterschied zwischen Balayage und Air Touch?", a:"Balayage ist eine Freihandtechnik für weiche Farbverläufe. Air Touch arbeitet zusätzlich mit einer Föhn-Technik, die feines Haar aussortiert — das Ergebnis wird noch weicher und braucht mehr Zeit.", s:["balayage","air touch","unterschied"] },
    { f:"Was kostet eine Coloration?", a:"Ansatz ab 74 Euro, Ansatz und Längen ab 90 Euro. Blond startet bei 90 Euro Ansatz. Der genaue Preis hängt von Haarlänge und Fülle ab.", s:["coloration","faerben","färben","farbe kosten"] },
    { f:"Gibt es Gutscheine?", a:"Ja, ab 25 Euro, drei Jahre gültig. Im Salon erhältlich.", s:["gutschein","geschenk"] },
    { f:"Wo kann ich parken?", a:"Begrenztes Straßenparken in der Zone M. Das Parkhaus Stiglmaierplatz liegt drei Gehminuten entfernt. Mit der U1 oder U7 bis Stiglmaierplatz sind es fünf Minuten zu Fuß.", s:["parken","anfahrt","u-bahn","tram"] },
    { f:"Ist der Salon barrierefrei?", a:"Der Zugang ist ebenerdig und ohne Stufen, rollstuhlgerechte Arbeitsplätze sind vorhanden. Besondere Anforderungen gerne bei der Terminanfrage angeben.", s:["barrierefrei","rollstuhl","stufen"] },
    { f:"Sind die Preise inklusive Mehrwertsteuer?", a:"Ja. Alle Preise verstehen sich inklusive 19 Prozent Mehrwertsteuer, für Dienstleistungen wie für Produkte.", s:["mwst","mehrwertsteuer","netto","brutto"] },
    { f:"Brauche ich einen Allergietest vor dem Färben?", a:"Bei der ersten Farbbehandlung oder nach längerer Pause wird ein Test empfohlen. Bitte beim Termin ansprechen, das wird im Salon persönlich geklärt.", s:["allergie","test","unvertraeglich"] }
  ],

  galerie: [
    { b:"5c4e01abcb", k:"farbe",   t:"Föhn-Styling nach einer Blond-Behandlung" },
    { b:"080c6258ca", k:"farbe",   t:"Lange Längen nach Balayage" },
    { b:"33cfb48118", k:"herren",  t:"Herrenschnitt mit Bartkontur" },
    { b:"41ab1de026", k:"herren",  t:"Präziser Kurzhaarschnitt mit sauberem Übergang" },
    { b:"793c0fde27", k:"herren",  t:"Nassrasur mit heißem Tuch" },
    { b:"85a8612d40", k:"herren",  t:"Herrenschnitt im Detail" },
    { b:"46929d6554", k:"pflege",  t:"Verwöhnhaarwäsche vor der Behandlung" },
    { b:"4b9580d48c", k:"pflege",  t:"Kopfhautbehandlung am Waschplatz" },
    { b:"35e33f6af7", k:"salon",   t:"Werkzeug und Pflege aus dem Salon" },
    { b:"8a328e08cd", k:"salon",   t:"Blick in den Salon" },
    { b:"617690c06c", k:"salon",   t:"Arbeitsplätze am Abend" },
    { b:"485287fdad", k:"team",    t:"Das Team im Salon" },
    { b:"e2a621bb5f", k:"team",    t:"Beratung vor dem Termin" }
  ],

  karriere: [
    { titel:"Friseurmeister:in / Stylist:in", art:"Vollzeit oder Teilzeit", text:"Für Schnitt, Farbe und kreative Techniken. Festes Team, feste Stammkundschaft, Weiterbildung bei La Biosthétique." },
    { titel:"Auszubildende:r Friseurhandwerk", art:"Ausbildung", text:"Ausbildung im Meisterbetrieb mit persönlicher Betreuung ab dem ersten Tag." }
  ],
  karriere_pruefen: true
};
