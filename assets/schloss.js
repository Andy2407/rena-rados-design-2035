/* =========================================================
   SCHLOSS — Kennwortabfrage vor jeder Seite

   In dieser Datei steht KEIN Kennwort. Jede Seite bringt nur
   eine Pruefsumme ihres eigenen Kennworts mit:

     <script data-schloss="kunde"
             data-pruef="<sha256>" data-pruef2="<ersatz>"
             src="../assets/schloss.js"></script>

   Dadurch steht das interne Kennwort nirgends in einer Datei,
   die Renas Seiten laden. Wer den Kundenbereich oeffnet, kommt
   damit nicht an das interne Kennwort heran.

   Grenze, ehrlich gesagt: Das ist ein Sichtschutz vor neugierigen
   Blicken, kein Sicherheitsschloss. Die Seiten liegen in einem
   oeffentlichen Verzeichnis. Wer die genaue Adresse kennt und sich
   auskennt, kommt an die Inhalte. Alles, was wirklich geheim bleiben
   muss, gehoert nicht hierher.
   ========================================================= */
(function(){
"use strict";

var SALZ = "casa-rena-2035";

var skript  = document.currentScript;
if(!skript) return;
var bereich = skript.getAttribute("data-schloss") || "kunde";
var pruef   = (skript.getAttribute("data-pruef")  || "").toLowerCase();
var pruef2  = (skript.getAttribute("data-pruef2") || "").toLowerCase();

/* In der Vorschaukachel der Uebersicht kein Schloss — die Uebersicht ist schon offen */
try{ if(window.self !== window.top) return; }catch(e){ return; }

var SCHL = "rena_schloss";   /* ein Kennwort, einmal eingeben, gilt ueberall */
try{ if(sessionStorage.getItem(SCHL) === "1") return; }catch(e){}

/* Seite verbergen, bis aufgeschlossen ist */
var stil = document.createElement("style");
stil.id = "schlossStil";
stil.textContent = "html{visibility:hidden!important}#schloss{visibility:visible!important}";
document.documentElement.appendChild(stil);

/* --- Pruefsummen --- */
function hex(puffer){
  return Array.prototype.map.call(new Uint8Array(puffer), function(b){
    return ("0" + b.toString(16)).slice(-2);
  }).join("");
}
function ersatzSumme(t){           /* FNV-1a, falls crypto.subtle fehlt (Doppelklick auf die Datei) */
  var h = 0x811c9dc5;
  for(var i=0;i<t.length;i++){
    h ^= t.charCodeAt(i);
    h = (h + ((h<<1)+(h<<4)+(h<<7)+(h<<8)+(h<<24))) >>> 0;
  }
  return ("0000000" + h.toString(16)).slice(-8);
}
function pruefen(wort){
  var klar = SALZ + ":" + wort;
  if(window.crypto && window.crypto.subtle && window.isSecureContext){
    return window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(klar))
      .then(hex).then(function(s){ return s === pruef; })
      .catch(function(){ return ersatzSumme(klar) === pruef2; });
  }
  return Promise.resolve(ersatzSumme(klar) === pruef2);
}

var TEXTE = {
  kunde: {
    ue: "Entwürfe für Rena Rados Friseure",
    sub: "Diese Seite zeigt unveröffentlichte Gestaltungsentwürfe. Bitte das Kennwort eingeben.",
    fuss: "Sie haben das Kennwort von Andreas Schengel erhalten."
  },
  intern: {
    ue: "Interne Unterlagen",
    sub: "Preisstrategie und Gesprächsnotizen. Nicht für Rena.",
    fuss: "Sichtschutz, kein Sicherheitsschloss. Nichts hier darf wirklich geheim sein."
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
    + '<p id="schlossFehler" style="color:#e58073;font-size:14.5px;margin:13px 0 0;min-height:21px" '
    +   'role="status" aria-live="polite"></p>'
    + '<p style="color:#6d675c;font-size:12.5px;margin:24px 0 0;line-height:1.6">' + t.fuss + '</p>'
    + '</form>';
  document.body.appendChild(d);

  var feld = d.querySelector("#schlossWort");
  setTimeout(function(){ try{ feld.focus(); }catch(e){} }, 60);

  d.querySelector("#schlossForm").addEventListener("submit", function(ev){
    ev.preventDefault();
    var wort = feld.value.trim().toLowerCase().replace(/\s+/g, "");
    pruefen(wort).then(function(passt){
      if(passt){
        try{ sessionStorage.setItem(SCHL, "1"); }catch(e){}
        var s = document.getElementById("schlossStil"); if(s) s.remove();
        d.remove();
        window.dispatchEvent(new Event("resize"));
      } else {
        d.querySelector("#schlossFehler").textContent = "Stimmt nicht.";
        feld.value = ""; feld.focus();
      }
    });
  });
}

if(document.readyState === "loading"){
  document.addEventListener("DOMContentLoaded", bauen);
} else { bauen(); }
})();
