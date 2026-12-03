/* =========================================================
   SCHLOSS — Kennwortabfrage vor jeder Seite
   Zwei Bereiche:
     bereich="kunde"  -> die vier Entwuerfe, Kennwort fuer Rena
     bereich="intern" -> Terminmappe und Unterlagen, nur fuer Andy
   Einbindung im <head>:  <script data-schloss="kunde" src="../assets/schloss.js"></script>
   Hinweis: Das ist ein Sichtschutz vor neugierigen Blicken,
   kein Sicherheitsschloss gegen gezieltes Suchen.
   ========================================================= */
(function(){
"use strict";

/* ---- Hier stehen die Kennwoerter. Aendern: nur diese zwei Zeilen. ---- */
var KENNWORT = {
  kunde:  "rena2035",
  intern: "werkbank2035"
};
/* --------------------------------------------------------------------- */

var skript  = document.currentScript;
var bereich = (skript && skript.getAttribute("data-schloss")) || "kunde";
var wurzel  = skript && skript.src.indexOf("/assets/") > -1
            ? skript.src.split("/assets/")[0] : ".";

/* In der Vorschaukachel der Uebersicht kein Schloss — die Uebersicht ist schon offen */
try{ if(window.self !== window.top) return; }catch(e){ return; }

var SCHL = "rena_schloss_" + bereich;
try{ if(sessionStorage.getItem(SCHL) === "1") return; }catch(e){}

/* Seite verbergen, bis aufgeschlossen ist */
var stil = document.createElement("style");
stil.id = "schlossStil";
stil.textContent = "html{visibility:hidden!important}#schloss{visibility:visible!important}";
document.documentElement.appendChild(stil);

var TEXTE = {
  kunde: {
    ue: "Entwürfe für Rena Rados Friseure",
    sub: "Diese Seite zeigt unveröffentlichte Gestaltungsentwürfe. Bitte das Kennwort eingeben.",
    fuss: "Sie haben das Kennwort von Andreas Schengel erhalten."
  },
  intern: {
    ue: "Interne Unterlagen",
    sub: "Preisstrategie und Gesprächsnotizen. Nicht für Rena.",
    fuss: "Sichtschutz, kein Sicherheitsschloss. Wer die genaue Adresse kennt, kann die Dateien auch direkt abrufen."
  }
};

function bauen(){
  var t = TEXTE[bereich] || TEXTE.kunde;
  var d = document.createElement("div");
  d.id = "schloss";
  d.setAttribute("role", "dialog");
  d.setAttribute("aria-modal", "true");
  d.setAttribute("aria-label", t.ue);
  d.style.cssText =
    "position:fixed;inset:0;z-index:2147483647;background:#0f0f0f;color:#f4f1ea;" +
    "display:flex;align-items:center;justify-content:center;padding:24px;" +
    "font:400 16px/1.6 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
  d.innerHTML =
      '<form id="schlossForm" style="max-width:430px;width:100%;text-align:center">'
    + '<div style="width:46px;height:46px;border-radius:50%;border:1px solid #3a372f;display:flex;'
    +   'align-items:center;justify-content:center;margin:0 auto 20px;color:#d9bb63;font-size:21px">&#9679;</div>'
    + '<p style="font-family:Georgia,\'Times New Roman\',serif;font-size:26px;margin:0 0 10px;letter-spacing:-.01em">'
    +   t.ue + '</p>'
    + '<p style="color:#9d968a;font-size:15px;margin:0 0 24px">' + t.sub + '</p>'
    + '<input id="schlossWort" type="password" autocomplete="current-password" autocapitalize="none" '
    +   'autocorrect="off" spellcheck="false" placeholder="Kennwort" aria-label="Kennwort" '
    +   'style="width:100%;padding:16px;border-radius:12px;border:1px solid #37342e;background:#1a1a1a;'
    +   'color:#f4f1ea;font-size:17px;margin-bottom:12px;box-sizing:border-box">'
    + '<button type="submit" style="width:100%;padding:16px;border-radius:999px;border:0;background:#d9bb63;'
    +   'color:#121212;font-weight:700;font-size:16px;cursor:pointer;min-height:54px">Öffnen</button>'
    + '<p id="schlossFehler" style="color:#e58073;font-size:14.5px;margin:13px 0 0;min-height:21px"></p>'
    + '<p style="color:#6d675c;font-size:12.5px;margin:24px 0 0;line-height:1.6">' + t.fuss + '</p>'
    + '</form>';
  document.body.appendChild(d);

  var feld = d.querySelector("#schlossWort");
  setTimeout(function(){ try{ feld.focus(); }catch(e){} }, 60);

  d.querySelector("#schlossForm").addEventListener("submit", function(ev){
    ev.preventDefault();
    var w = feld.value.trim().toLowerCase().replace(/\s+/g, "");
    if(w === KENNWORT[bereich]){
      try{ sessionStorage.setItem(SCHL, "1"); }catch(e){}
      var s = document.getElementById("schlossStil"); if(s) s.remove();
      d.remove();
      window.dispatchEvent(new Event("resize"));
    } else {
      d.querySelector("#schlossFehler").textContent = "Stimmt nicht.";
      feld.value = ""; feld.focus();
    }
  });
}

if(document.readyState === "loading"){
  document.addEventListener("DOMContentLoaded", bauen);
} else { bauen(); }
})();
