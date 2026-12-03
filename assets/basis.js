/* =========================================================
   BASIS — gemeinsame Mechanik aller drei Entwürfe
   Läuft ohne Server, ohne externe Aufrufe, auch per Doppelklick.
   ========================================================= */
(function(){
"use strict";
var S = window.SALON;
var Basis = window.Basis = {};
var SPEICHER = "rena_entwurf_2035";

/* ---------------- Zustand ---------------- */
var zustand = { stil:"feminin", stufe:"3", publikum:"signatur" };
var PUBLIKUM = ["puls","signatur","souveraen"];
try{
  var g = JSON.parse(localStorage.getItem(SPEICHER)||"{}");
  if(g.komfort === "1" && !g.publikum) g.publikum = "souveraen";   /* alter Komfort-Schalter */
  delete g.komfort;
  Object.assign(zustand, g);
  if(PUBLIKUM.indexOf(zustand.publikum) < 0) zustand.publikum = "signatur";
}catch(e){}

function anwenden(){
  var h = document.documentElement;
  h.setAttribute("data-stil", zustand.stil);
  h.setAttribute("data-stufe", zustand.stufe);
  h.setAttribute("data-publikum", zustand.publikum);
  h.removeAttribute("data-komfort");
  document.querySelectorAll("[data-schalt]").forEach(function(b){
    var art = b.getAttribute("data-schalt"), wert = b.getAttribute("data-wert");
    b.setAttribute("aria-pressed", String(zustand[art] === wert));
  });
  document.querySelectorAll("[data-stilbild]").forEach(function(el){
    var k = el.getAttribute("data-stilbild-"+zustand.stil) || el.getAttribute("data-stilbild");
    if(k) el.src = bild(k);
  });
  document.querySelectorAll("[data-stiltext]").forEach(function(el){
    var t = el.getAttribute("data-"+zustand.stil);
    if(t!=null) el.innerHTML = t;
  });
  try{ localStorage.setItem(SPEICHER, JSON.stringify(zustand)); }catch(e){}
  window.dispatchEvent(new CustomEvent("stilwechsel",{detail:zustand}));
}
Basis.setzen = function(art, wert){ zustand[art]=wert; anwenden(); };
Basis.zustand = function(){ return Object.assign({},zustand); };

/* ---------------- Hilfen ---------------- */
var WURZEL = (document.currentScript && document.currentScript.src.indexOf("/assets/")>-1)
  ? document.currentScript.src.split("/assets/")[0] : ".";
function bild(k){ return WURZEL + "/assets/images/" + k + ".jpg"; }
Basis.bild = bild; Basis.wurzel = WURZEL;
function eur(n){ return new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR",minimumFractionDigits:0,maximumFractionDigits:0}).format(n); }
Basis.eur = eur;
function esc(t){ return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];}); }
Basis.esc = esc;
function abPreis(l){ var w=Object.values(l.p); return Math.min.apply(null,w); }
Basis.abPreis = abPreis;
Basis.preisText = function(l){
  var k = Object.keys(l.p);
  if(k.length===1 && k[0]==="") return (l.ca?"ca. ":"") + eur(l.p[""]);
  return k.map(function(g){ return g+" "+eur(l.p[g]); }).join("  ·  ");
};
Basis.leistungenVon = function(gid){ return S.leistungen.filter(function(l){ return l.g===gid; }); };
Basis.gruppe = function(gid){ return S.gruppen.filter(function(g){return g.id===gid;})[0]; };

/* ---------------- Öffnungsstatus ---------------- */
Basis.offenJetzt = function(){
  var jetzt = new Date();
  var minuten = jetzt.getHours()*60 + jetzt.getMinutes();
  var idx = (jetzt.getDay()+6)%7;                 // 0 = Montag
  var t = S.oeffnung.tage[idx];
  if(!t.auf) return { offen:false, text:"Heute Ruhetag", naechster:naechsterTag(idx) };
  var a = zeit(t.auf), z = zeit(t.zu);
  if(minuten < a)  return { offen:false, text:"Heute ab " + t.auf + " Uhr" };
  if(minuten >= z) return { offen:false, text:"Für heute geschlossen", naechster:naechsterTag(idx) };
  return { offen:true, text:"Jetzt geöffnet bis " + t.zu + " Uhr" };
};
function zeit(s){ var p=s.split(":"); return (+p[0])*60 + (+p[1]); }
function naechsterTag(i){
  for(var n=1;n<=7;n++){ var t=S.oeffnung.tage[(i+n)%7]; if(t.auf) return t.tag + " ab " + t.auf + " Uhr"; }
  return "";
}

/* ---------------- Terminanfrage ---------------- */
Basis.terminText = function(d){
  var z = ["Guten Tag, ich möchte gerne einen Termin anfragen.",""];
  if(d.name)    z.push("Name: " + d.name);
  if(d.leistung)z.push("Leistung: " + d.leistung);
  if(d.datum)   z.push("Wunschtag: " + d.datum);
  if(d.zeit)    z.push("Wunschzeit: " + d.zeit);
  if(d.stylist && d.stylist!=="egal") z.push("Wunsch-Stylist:in: " + d.stylist);
  if(d.notiz)   z.push("Anmerkung: " + d.notiz);
  z.push("", "Die 24-Stunden-Regel für Absagen ist mir bekannt.");
  return z.join("\n");
};
Basis.watLink = function(text){ return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text); };
Basis.mailLink = function(betreff, text){
  return "mailto:" + S.email + "?subject=" + encodeURIComponent(betreff) + "&body=" + encodeURIComponent(text);
};

/* ---------------- Vorführ-Leiste ---------------- */
Basis.leiste = function(name){
  var el = document.createElement("div");
  el.className = "vl";
  el.innerHTML =
   '<div class="vl__in">'
   + '<div class="vl__marke">Entwurf <b>'+esc(name)+'</b></div>'
   + knopfgruppe("Welt","stil",[["feminin","Feminin"],["maskulin","Maskulin"],["kids","Kids"]])
   + knopfgruppe("Ausbaustufe","stufe",[["1","1 Visitenkarte"],["2","2 Komfort"],["3","3 Vollausbau"]])
   + knopfgruppe("Zielpublikum","publikum",[["puls","Puls"],["signatur","Signatur"],["souveraen","Souverän"]])
   + '<a class="vl__back" href="'+WURZEL+'/index.html">Übersicht &rsaquo;</a>'
   + '<div class="vl__hint">Vorführ-Leiste, gehört nicht zur fertigen Seite. Puls = kompakt und kräftig &middot; Signatur = ausgewogen &middot; Souverän = groß, kontrastreich, ohne Bewegung.</div>'
   + '</div>';
  document.body.insertBefore(el, document.body.firstChild);
  function hoehe(){ document.documentElement.style.setProperty("--vl-h", el.offsetHeight + "px"); }
  hoehe();
  window.addEventListener("resize", hoehe);
  if(window.ResizeObserver) new ResizeObserver(hoehe).observe(el);
  el.addEventListener("click", function(e){
    var b = e.target.closest("[data-schalt]"); if(!b) return;
    Basis.setzen(b.getAttribute("data-schalt"), b.getAttribute("data-wert"));
  });
};
function knopfgruppe(titel, art, paare){
  return '<div class="schalter" role="group" aria-label="'+titel+'">'
    + paare.map(function(p){ return '<button type="button" data-schalt="'+art+'" data-wert="'+p[0]+'" aria-pressed="false">'+p[1]+'</button>'; }).join("")
    + '</div>';
}

/* ---------------- Navigationsleiste ----------------
   Gleicher Inhalt in allen Varianten. Punkte verschwinden mit der
   Ausbaustufe: Beratung ab Stufe 3, Produkte und Karriere ab Stufe 2.
   --------------------------------------------------- */
Basis.NAVPUNKTE = [
  { id:"leistungen", t:"Leistungen", ab:1 },
  { id:"beratung",   t:"Beratung",   ab:3 },
  { id:"team",       t:"Team",       ab:1 },
  { id:"galerie",    t:"Galerie",    ab:1 },
  { id:"produkte",   t:"Produkte",   ab:2 },
  { id:"karriere",   t:"Karriere",   ab:2 },
  { id:"kontakt",    t:"Kontakt",    ab:1 }
];
Basis.navigation = function(o){
  o = o || {};
  var marke = o.marke || ('Rena <em>Rados</em><small>' + S.ort + ' \u00b7 ' + S.stadtteil + '</small>');
  var punkte = Basis.NAVPUNKTE.map(function(n){
    return '<li'+(n.ab>1?' data-ab="'+n.ab+'"':'')+'><a href="#'+n.id+'">'+n.t+'</a></li>';
  }).join("");
  var tel = '<a class="nav__tel" href="tel:'+S.telefon_e164+'" aria-label="Anrufen">'
    + '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">'
    + '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>'
    + '<span>'+S.telefon+'</span></a>';
  return '<header class="nav"><div class="nav__in">'
    + '<a class="nav__marke" href="#top">'+marke+'</a>'
    + '<ul class="nav__links">'+punkte+'</ul>'
    + '<div class="nav__tat">'+tel+'<button class="knopf" data-termin>Termin</button></div>'
    + '</div></header>';
};
Basis.navMitlesen = function(){
  /* Punkte ohne Ziel auf dieser Seite entfernen */
  document.querySelectorAll(".nav__links a").forEach(function(a){
    if(!document.querySelector(a.getAttribute("href"))) a.parentNode.remove();
  });
  var links = [].slice.call(document.querySelectorAll(".nav__links a"));
  if(!links.length || !window.IntersectionObserver) return;
  var ziele = links.map(function(a){ return document.querySelector(a.getAttribute("href")); });
  var beo = new IntersectionObserver(function(eintraege){
    eintraege.forEach(function(e){
      if(!e.isIntersecting) return;
      links.forEach(function(a,i){ a.setAttribute("aria-current", String(ziele[i] === e.target)); });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ziele.forEach(function(z){ if(z) beo.observe(z); });
};

/* ---------------- Leuchtkasten ---------------- */
var lk;
Basis.leuchtkasten = function(){
  lk = document.createElement("figure");
  lk.className="lk"; lk.setAttribute("role","dialog"); lk.setAttribute("aria-label","Bildansicht");
  lk.innerHTML = '<button class="lk__zu" aria-label="Schließen">&times;</button><div style="text-align:center"><img alt="" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"><figcaption></figcaption></div>';
  document.body.appendChild(lk);
  lk.addEventListener("click", function(e){ if(e.target===lk || e.target.classList.contains("lk__zu")) zu(); });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape") zu(); });
  function zu(){ lk.removeAttribute("open"); }
};
Basis.zeigeBild = function(k, text){
  if(!lk) return;
  lk.querySelector("img").src = bild(k);
  lk.querySelector("img").alt = text||"";
  lk.querySelector("figcaption").textContent = text||"";
  lk.setAttribute("open","");
};

/* ---------------- Dialogfläche ---------------- */
var blatt;
function blattBauen(){
  if(blatt) return blatt;
  blatt = document.createElement("div");
  blatt.className="blatt"; blatt.setAttribute("role","dialog"); blatt.setAttribute("aria-modal","true");
  blatt.innerHTML='<div class="blatt__in"></div>';
  document.body.appendChild(blatt);
  blatt.addEventListener("click", function(e){ if(e.target===blatt || e.target.closest(".blatt__zu")) blatt.removeAttribute("open"); });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape") blatt.removeAttribute("open"); });
  return blatt;
}
Basis.oeffneBlatt = function(html){
  var b = blattBauen();
  b.querySelector(".blatt__in").innerHTML = html;
  b.setAttribute("open","");
  b.querySelector(".blatt__in").scrollTop = 0;
  return b.querySelector(".blatt__in");
};
Basis.schliesseBlatt = function(){ if(blatt) blatt.removeAttribute("open"); };

/* ---------------- Leistungs-Detail mit Preisrechner ---------------- */
Basis.zeigeLeistung = function(nr){
  var l = S.leistungen.filter(function(x){return x.nr===nr;})[0]; if(!l) return;
  var groessen = Object.keys(l.p);
  var zusatz = S.leistungen.filter(function(x){ return (x.g==="pflege"||x.g==="kopfhaut"||x.nr==="SRV-019") && x.nr!==l.nr; });
  var html =
    '<div class="blatt__kopf"><div>'
    + '<div class="schild">'+esc(Basis.gruppe(l.g).titel)+'</div>'
    + '<h2 style="font-size:clamp(26px,4vw,34px); margin:14px 0 8px">'+esc(l.n)+'</h2>'
    + '<p class="zart" style="margin:0">'+esc(l.t)+'</p></div>'
    + '<button class="blatt__zu" aria-label="Schließen">&times;</button></div>'
    + '<div data-ab="2">'
    + (groessen.length>1 && groessen[0]!=="" ?
        '<label class="feld"><span>Haarlänge und Haarfülle</span><select id="rgr">'
        + groessen.map(function(g){ return '<option value="'+g+'">'+({M:"M — mittellang",L:"L — lang",XL:"XL — sehr lang oder sehr dicht"}[g]||g)+' · '+eur(l.p[g])+'</option>'; }).join("")
        + '</select></label>'
        : '<p class="zart" style="font-size:14px">Einheitspreis, unabhängig von der Haarlänge.</p>')
    + '<fieldset style="border:1px solid var(--linie); border-radius:12px; padding:16px 18px; margin:0 0 18px">'
      + '<legend style="font-size:12px; letter-spacing:.12em; text-transform:uppercase; color:var(--tx3); padding:0 8px">Dazu passend</legend>'
      + zusatz.slice(0,5).map(function(z){
          return '<label style="display:flex; align-items:center; gap:11px; padding:9px 0; cursor:pointer; font-size:14.5px">'
            + '<input type="checkbox" class="rzus" data-preis="'+abPreis(z)+'" data-dauer="'+z.d+'" style="width:21px;height:21px;accent-color:var(--ak)">'
            + '<span style="flex:1">'+esc(z.n)+'</span><b style="white-space:nowrap">+ '+eur(abPreis(z))+'</b></label>';
        }).join("")
    + '</fieldset>'
    + '<div class="karte" style="padding:18px 20px; margin-bottom:20px">'
      + '<div style="display:flex; justify-content:space-between; align-items:baseline; gap:12px">'
        + '<span class="zart" style="font-size:14px">Zusammen, inklusive 19 % MwSt</span>'
        + '<b id="rsum" class="serif" style="font-size:30px">'+eur(abPreis(l))+'</b></div>'
      + '<div class="zart" style="font-size:13.5px; margin-top:6px">Zeit im Salon: <span id="rdau">'+l.d+'</span> Minuten'
      + (l.ca? ' &middot; Richtwert, der Endpreis wird nach der Beratung festgelegt':'')+'</div>'
    + '</div></div>'
    + '<div data-ab="3" style="margin:-6px 0 20px"><div class="pruefchip">Preisrechner und Zusatzleistungen gehören zu Stufe 2 und 3</div></div>'
    + '<div style="display:flex; gap:10px; flex-wrap:wrap">'
      + '<button class="knopf" id="rtermin" style="flex:1; min-width:200px">Termin dafür anfragen</button>'
      + '<a class="knopf knopf--klar" href="tel:'+S.telefon_e164+'">Anrufen</a>'
    + '</div>';
  var box = Basis.oeffneBlatt(html);
  function rechnen(){
    var gr = box.querySelector("#rgr");
    var basis = gr ? l.p[gr.value] : abPreis(l);
    var dauer = l.d, summe = basis;
    box.querySelectorAll(".rzus:checked").forEach(function(c){
      summe += +c.getAttribute("data-preis"); dauer += +c.getAttribute("data-dauer");
    });
    box.querySelector("#rsum").textContent = (l.ca?"ca. ":"") + eur(summe);
    box.querySelector("#rdau").textContent = dauer;
  }
  box.addEventListener("change", rechnen); rechnen();
  box.querySelector("#rtermin").addEventListener("click", function(){ Basis.zeigeTermin(l.n); });
};

/* ---------------- Terminanfrage mit Kalender ---------------- */
Basis.zeigeTermin = function(vorgabe){
  var heute = new Date(); var monat = new Date(heute.getFullYear(), heute.getMonth(), 1);
  var gewaehlt = null;
  var html =
    '<div class="blatt__kopf"><div>'
    + '<div class="schild">Terminanfrage</div>'
    + '<h2 style="font-size:clamp(26px,4vw,34px); margin:14px 0 6px">Wann passt es Ihnen?</h2>'
    + '<p class="zart" style="margin:0; font-size:14.5px">Die Anfrage geht direkt in den Salon. Die Bestätigung kommt persönlich zurück — automatisch gebucht wird nichts.</p></div>'
    + '<button class="blatt__zu" aria-label="Schließen">&times;</button></div>'
    + '<label class="feld"><span>Ihr Name</span><input id="tname" type="text" autocomplete="name" placeholder="Vor- und Nachname"></label>'
    + '<label class="feld"><span>Leistung</span><select id="tleist">'
      + '<option value="">Noch offen, bitte beraten</option>'
      + S.gruppen.map(function(g){
          return '<optgroup label="'+esc(g.titel)+'">'
            + Basis.leistungenVon(g.id).map(function(l){
                return '<option'+(l.n===vorgabe?' selected':'')+'>'+esc(l.n)+'</option>'; }).join("")
            + '</optgroup>'; }).join("")
    + '</select></label>'
    + '<div data-ab="2"><div class="feld"><span>Wunschtag</span><div id="tkal" class="karte" style="padding:14px"></div></div>'
    + '<div class="feld"><span>Wunschzeit</span><div id="tzeit" style="display:flex; flex-wrap:wrap; gap:8px"></div></div></div>'
    + '<label class="feld" data-ab="3"><span>Wunsch-Stylist:in</span><select id="tsty"><option value="egal">Egal, wer Zeit hat</option>'
      + S.team.leute.map(function(p){ return '<option>'+esc(p.name)+'</option>'; }).join("") + '</select></label>'
    + '<label class="feld"><span>Anmerkung</span><textarea id="tnotiz" placeholder="Zum Beispiel: Ich war länger nicht da, meine Längen sind strapaziert."></textarea></label>'
    + '<label style="display:flex; gap:11px; align-items:flex-start; font-size:14px; margin-bottom:20px; cursor:pointer">'
      + '<input type="checkbox" id="tok" style="width:21px;height:21px;margin-top:2px;accent-color:var(--ak)">'
      + '<span>Absagen bis 24 Stunden vor dem Termin sind kostenlos. Danach werden 50 Prozent des Preises berechnet. Das ist mir bekannt.</span></label>'
    + '<div style="display:flex; gap:10px; flex-wrap:wrap">'
      + '<button class="knopf" id="twa" style="flex:1; min-width:210px; background:#25D366; color:#063">Über WhatsApp senden</button>'
      + '<button class="knopf knopf--klar" id="tmail" style="flex:1; min-width:170px">Als E-Mail senden</button></div>'
    + '<p class="zart" style="font-size:12.5px; margin:16px 0 0">Ihre Angaben werden ausschließlich im eigenen Gerät zusammengestellt und erst beim Absenden an den Salon übergeben. Es wird nichts gespeichert und nichts an Dritte weitergegeben.</p>';
  var box = Basis.oeffneBlatt(html);

  function kalender(){
    var k = box.querySelector("#tkal"); if(!k) return;
    var erster = (monat.getDay()+6)%7, tage = new Date(monat.getFullYear(), monat.getMonth()+1, 0).getDate();
    var name = monat.toLocaleDateString("de-DE",{month:"long", year:"numeric"});
    var h = '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px">'
      + '<button type="button" id="kvor" class="blatt__zu" aria-label="Vorheriger Monat" style="width:36px;height:36px">&lsaquo;</button>'
      + '<b style="font-family:var(--serif); font-size:17px">'+name+'</b>'
      + '<button type="button" id="knach" class="blatt__zu" aria-label="Nächster Monat" style="width:36px;height:36px">&rsaquo;</button></div>'
      + '<div style="display:grid; grid-template-columns:repeat(7,1fr); gap:4px; text-align:center">'
      + ["Mo","Di","Mi","Do","Fr","Sa","So"].map(function(t){ return '<span style="font-size:11px; color:var(--tx3); padding:4px 0">'+t+'</span>'; }).join("");
    for(var i=0;i<erster;i++) h += "<span></span>";
    for(var d=1; d<=tage; d++){
      var dat = new Date(monat.getFullYear(), monat.getMonth(), d);
      var wt = (dat.getDay()+6)%7;
      var ruhe = !S.oeffnung.tage[wt].auf;
      var vorbei = dat < new Date(heute.getFullYear(),heute.getMonth(),heute.getDate());
      var aus = ruhe || vorbei;
      var ist = gewaehlt && gewaehlt.getTime()===dat.getTime();
      h += '<button type="button" '+(aus?'disabled':'')+' data-tag="'+dat.toISOString().slice(0,10)+'" '
        + 'style="min-height:42px; border-radius:9px; border:1px solid '+(ist?'var(--ak)':'transparent')+'; cursor:'+(aus?'not-allowed':'pointer')+'; '
        + 'background:'+(ist?'var(--ak)':'transparent')+'; color:'+(ist?'var(--ak-tx)':(aus?'var(--tx3)':'var(--tx)'))+'; '
        + 'opacity:'+(aus?'.35':'1')+'; font-weight:'+(ist?'700':'500')+'">'+d+'</button>';
    }
    k.innerHTML = h + '</div><p class="zart" style="font-size:12px; margin:10px 0 0">Ruhetage und vergangene Tage sind nicht auswählbar.</p>';
    k.querySelector("#kvor").onclick = function(){ monat = new Date(monat.getFullYear(), monat.getMonth()-1, 1); kalender(); };
    k.querySelector("#knach").onclick = function(){ monat = new Date(monat.getFullYear(), monat.getMonth()+1, 1); kalender(); };
    k.querySelectorAll("[data-tag]").forEach(function(b){
      b.onclick = function(){ gewaehlt = new Date(b.getAttribute("data-tag")); kalender(); zeiten(); };
    });
  }
  function zeiten(){
    var z = box.querySelector("#tzeit"); if(!z) return;
    if(!gewaehlt){ z.innerHTML = '<span class="zart" style="font-size:14px">Bitte zuerst einen Tag wählen.</span>'; return; }
    var t = S.oeffnung.tage[(gewaehlt.getDay()+6)%7];
    var von = +t.auf.split(":")[0], bis = +t.zu.split(":")[0];
    var h = "";
    for(var u=von; u<bis; u++){ ["00","30"].forEach(function(m){
      if(u===bis-1 && m==="30") return;
      var s = (u<10?"0":"")+u+":"+m;
      h += '<button type="button" class="knopf knopf--klar tz" data-zeit="'+s+'" style="padding:11px 17px; min-height:44px; font-size:14px">'+s+'</button>';
    });}
    z.innerHTML = h;
    z.querySelectorAll(".tz").forEach(function(b){
      b.onclick = function(){
        z.querySelectorAll(".tz").forEach(function(x){ x.classList.add("knopf--klar"); x.style.background=""; x.style.color=""; });
        b.classList.remove("knopf--klar"); b.style.background="var(--ak)"; b.style.color="var(--ak-tx)";
        z.setAttribute("data-gewaehlt", b.getAttribute("data-zeit"));
      };
    });
  }
  function sammeln(){
    var tz = box.querySelector("#tzeit");
    return {
      name: box.querySelector("#tname").value.trim(),
      leistung: box.querySelector("#tleist").value,
      datum: gewaehlt ? gewaehlt.toLocaleDateString("de-DE",{weekday:"long", day:"2-digit", month:"long", year:"numeric"}) : "",
      zeit: tz ? (tz.getAttribute("data-gewaehlt")||"") : "",
      stylist: box.querySelector("#tsty") ? box.querySelector("#tsty").value : "egal",
      notiz: box.querySelector("#tnotiz").value.trim()
    };
  }
  function pruefen(){
    var d = sammeln();
    if(!d.name){ box.querySelector("#tname").focus(); meldung("Bitte tragen Sie Ihren Namen ein."); return null; }
    if(!box.querySelector("#tok").checked){ meldung("Bitte bestätigen Sie kurz die 24-Stunden-Regel."); return null; }
    return d;
  }
  function meldung(t){
    var alt = box.querySelector(".tmeld"); if(alt) alt.remove();
    var p = document.createElement("p");
    p.className="tmeld"; p.textContent=t;
    p.style.cssText="color:#c0564a; font-size:14px; font-weight:600; margin:12px 0 0";
    box.appendChild(p);
  }
  box.querySelector("#twa").onclick = function(){ var d=pruefen(); if(d) window.open(Basis.watLink(Basis.terminText(d)), "_blank", "noopener"); };
  box.querySelector("#tmail").onclick = function(){ var d=pruefen(); if(d) window.location.href = Basis.mailLink("Terminanfrage über die Website", Basis.terminText(d)); };
  kalender(); zeiten();
};

/* ---------------- Beratung: Haar-Check und Farbweg ----------------
   Beide rechnen vollstaendig im Geraet. Kein Foto, keine Uebertragung.
   Werden von mehreren Varianten genutzt.
   ------------------------------------------------------------------ */
var PFLEGE = {
  gesund:  { l:"Essentiel Classic",                        w:"Erhalten, was gut ist" },
  trocken: { l:"Structure Repair · Nourishing",        w:"Feuchtigkeit und Geschmeidigkeit" },
  brueche: { l:"Structure Repair plus Haarschutzkomplex",   w:"Struktur von innen stabilisieren" },
  fein:    { l:"Volume",                                    w:"Stand und Fülle ohne Beschweren" }
};
var KOPFHAUT = {
  normal:   { l:"",                                 b:"" },
  trocken:  { l:"Methode Hydratante",               b:"Entspannung für die Kopfhaut" },
  fettig:   { l:"Methode Stabilisante",             b:"Energie für die Kopfhaut" },
  schuppen: { l:"Methode Pellicules",               b:"Anti-Schuppen Behandlung" },
  ausfall:  { l:"Methode Regenerante · Bio-Fanelan", b:"Energie für die Kopfhaut" }
};
var CHEMIESATZ = {
  nichts: "Ohne chemische Vorbehandlung ist das Haar aufnahmefähig — Pflege wirkt hier besonders schnell.",
  farbe:  "Bei regelmäßiger Coloration hält Farbschutz die Farbe länger satt.",
  blond:  "Nach Blondierung braucht die innere Struktur Unterstützung, nicht nur Glanz an der Oberfläche.",
  viel:   "Mehrfach aufgehelltes Haar sollte vor der nächsten Chemie beurteilt werden — das geht nur im Salon, am echten Haar."
};
Basis.haarEmpfehlung = function(zustandHaar, kopf, chemie){
  var p = PFLEGE[zustandHaar], k = KOPFHAUT[kopf], b = [];
  if(zustandHaar === "trocken")      b.push("Expert Treatment Oil Therapy");
  else if(zustandHaar === "brueche") b.push("Expert Treatment 2-Phasen");
  else                                b.push("Intensivhaarpflege");
  if(k.b) b.push(k.b);
  if(chemie === "blond" || chemie === "viel") b.push("Molekularer Haarschutzkomplex");
  var preis = 0, dauer = 0;
  b.forEach(function(n){
    var l = S.leistungen.filter(function(x){ return x.n === n; })[0];
    if(l){ preis += abPreis(l); dauer += l.d; }
  });
  return { pflege:p, kopfhaut:k, behandlungen:b, preis:preis, dauer:dauer, satz:CHEMIESATZ[chemie] };
};
Basis.zeigeHaarCheck = function(){
  var w = { zustand:"gesund", kopf:"normal", chemie:"nichts" };
  var FRAGEN = [
    { s:"zustand", f:"Wie fühlt sich Ihr Haar an?", a:[["gesund","Gesund und kräftig"],["trocken","Trocken und stumpf"],["brueche","Spröde, es bricht ab"],["fein","Fein, ohne Stand"]] },
    { s:"kopf",    f:"Und die Kopfhaut?",               a:[["normal","Unauffällig"],["trocken","Spannt oder juckt"],["fettig","Wird schnell fettig"],["schuppen","Schuppen"],["ausfall","Haar wird dünner"]] },
    { s:"chemie",  f:"Was ist chemisch passiert?",      a:[["nichts","Nichts"],["farbe","Regelmäßig gefärbt"],["blond","Blondiert oder Strähnen"],["viel","Mehrfach aufgehellt"]] }
  ];
  var box = Basis.oeffneBlatt(
      '<div class="blatt__kopf"><div><div class="schild">Haar-Check</div>'
    + '<h2 style="font-size:clamp(25px,4vw,32px); margin:14px 0 6px">Was braucht Ihr Haar?</h2>'
    + '<p class="zart" style="margin:0; font-size:14.5px">Drei Fragen. Die Antwort entsteht in Ihrem Gerät und wird nirgends gespeichert.</p></div>'
    + '<button class="blatt__zu" aria-label="Schließen">&times;</button></div>'
    + FRAGEN.map(function(q){
        return '<label class="feld"><span>'+q.f+'</span><select data-hc="'+q.s+'">'
          + q.a.map(function(x){ return '<option value="'+x[0]+'">'+x[1]+'</option>'; }).join("")
          + '</select></label>';
      }).join("")
    + '<div id="hcErg"></div>');
  function rechnen(){
    box.querySelectorAll("[data-hc]").forEach(function(sel){ w[sel.getAttribute("data-hc")] = sel.value; });
    var e = Basis.haarEmpfehlung(w.zustand, w.kopf, w.chemie);
    box.querySelector("#hcErg").innerHTML =
        '<div class="karte" style="padding:20px 22px; border-left:3px solid var(--ak)">'
      + '<h3 style="font-family:var(--serif); font-size:21px; margin:0 0 10px">Vorschlag für das Gespräch</h3>'
      + '<p style="margin:0 0 9px; font-size:15px"><b>Pflegelinie:</b> '+e.pflege.l+' — '+e.pflege.w
      + (e.kopfhaut.l ? '<br><b>Kopfhaut:</b> '+e.kopfhaut.l : '')+'</p>'
      + '<p style="margin:0 0 9px; font-size:15px"><b>Passende Behandlungen:</b> '+e.behandlungen.join(", ")+'</p>'
      + '<p style="margin:0 0 12px; font-size:14.5px; color:var(--tx2)">'+e.satz+'</p>'
      + '<p style="margin:0 0 14px; font-size:15px"><b>Zusätzlich etwa '+eur(e.preis)+' und '+e.dauer+' Minuten</b> zum eigentlichen Termin.</p>'
      + '<button class="knopf" data-termin="'+esc(e.behandlungen[0])+'">Damit einen Termin anfragen</button></div>'
      + '<p class="zart" style="font-size:12.5px; margin:12px 0 0">Ein Vorschlag auf Basis Ihrer Angaben, keine Diagnose. Entschieden wird im Salon am echten Haar.</p>';
  }
  box.addEventListener("change", rechnen);
  rechnen();
};
var FARBTON = ["#140f0c","#241a14","#3a2a1e","#543c28","#6f5134","#8d6b45","#ab8a5e","#c6a97d","#dcc79f","#eee0c0"];
Basis.farbWeg = function(von, zu){
  var d = zu - von, technik, hinweis, nr;
  if(d <= 0 && Math.abs(d) <= 1){ technik="Coloration Ansatz"; nr="SRV-011";
    hinweis="Auffrischen oder minimal vertiefen. Ein Termin genügt."; }
  else if(d < -1){ technik="Coloration Ansatz & Längen"; nr="SRV-012";
    hinweis="Dunkler geht in einem Termin. Entscheidend ist der Unterton, damit es nicht stumpf wirkt."; }
  else if(d === 1){ technik="Strähnen Oberkopf"; nr="SRV-015";
    hinweis="Eine Stufe heller wirkt über feine Strähnen natürlicher als über eine Flächenfarbe."; }
  else if(d === 2){ technik="Balayage"; nr="SRV-017";
    hinweis="Zwei Stufen gelingen weich über die Freihandtechnik — der Ansatz wächst unauffällig heraus."; }
  else if(d === 3){ technik="Air Touch"; nr="SRV-018";
    hinweis="Drei Stufen sind deutlich sichtbar. Air Touch macht den Übergang besonders weich."; }
  else { technik="Blond Ansatz & Längen"; nr="SRV-014";
    hinweis="Mehr als drei Stufen sind in der Regel <b>nicht in einem Termin</b> zu schaffen. Realistisch sind zwei bis drei Sitzungen mit Pflege dazwischen."; }
  var l = S.leistungen.filter(function(x){ return x.n === technik; })[0];
  return { technik:technik, hinweis:hinweis, nr:nr, leistung:l };
};
Basis.zeigeFarbweg = function(){
  var von = 5, zu = 7;
  var box = Basis.oeffneBlatt(
      '<div class="blatt__kopf"><div><div class="schild">Farbe planen</div>'
    + '<h2 style="font-size:clamp(25px,4vw,32px); margin:14px 0 6px">Wie weit ist es bis zum Ziel?</h2>'
    + '<p class="zart" style="margin:0; font-size:14.5px">1 ist tiefschwarz, 10 ist hellblond.</p></div>'
    + '<button class="blatt__zu" aria-label="Schließen">&times;</button></div>'
    + '<p style="font-size:12px; letter-spacing:.15em; text-transform:uppercase; color:var(--tx3); margin:0 0 6px">Heute</p>'
    + '<div id="fwVon" style="display:flex; gap:4px; flex-wrap:wrap; margin-bottom:16px"></div>'
    + '<p style="font-size:12px; letter-spacing:.15em; text-transform:uppercase; color:var(--tx3); margin:0 0 6px">Ziel</p>'
    + '<div id="fwZu" style="display:flex; gap:4px; flex-wrap:wrap; margin-bottom:18px"></div>'
    + '<div id="fwErg"></div>');
  function skala(el, wert, setzen){
    el.innerHTML = FARBTON.map(function(c,i){
      return '<button type="button" data-s="'+(i+1)+'" aria-label="Stufe '+(i+1)+'" aria-pressed="'+((i+1)===wert)+'" '
        + 'style="width:44px;height:44px;border-radius:9px;cursor:pointer;font-weight:700;font-size:13px;'
        + 'background:'+c+'; color:'+(i>5?"#1d1a16":"#f4f1ea")+'; border:1px solid var(--linie);'
        + ((i+1)===wert ? "outline:3px solid var(--ak); outline-offset:2px" : "")+'">'+(i+1)+'</button>';
    }).join("");
    el.querySelectorAll("[data-s]").forEach(function(b){
      b.onclick = function(){ setzen(+b.getAttribute("data-s")); };
    });
  }
  function rechnen(){
    skala(box.querySelector("#fwVon"), von, function(v){ von = v; rechnen(); });
    skala(box.querySelector("#fwZu"),  zu,  function(v){ zu  = v; rechnen(); });
    var r = Basis.farbWeg(von, zu);
    box.querySelector("#fwErg").innerHTML =
        '<div class="karte" style="padding:20px 22px; border-left:3px solid var(--ak)">'
      + '<h3 style="font-family:var(--serif); font-size:21px; margin:0 0 9px">Von Stufe '+von+' auf Stufe '+zu+'</h3>'
      + '<p style="font-size:14.5px; color:var(--tx2); margin-bottom:9px">'+r.hinweis+'</p>'
      + '<p style="font-size:14.5px; margin-bottom:12px"><b>'+r.technik+'</b> · ab '+eur(abPreis(r.leistung))
      + ' · etwa '+r.leistung.d+' Minuten'+(r.leistung.ca ? " (Richtwert)" : "")+'</p>'
      + (Math.abs(zu-von) >= 2 ? '<p style="font-size:14.5px; margin-bottom:12px"><b>Empfohlen dazu:</b> Molekularer Haarschutzkomplex ab '+eur(28)+'</p>' : '')
      + '<button class="knopf" data-leistung="'+r.nr+'">Diese Leistung ansehen</button></div>'
      + '<p class="zart" style="font-size:12.5px; margin:12px 0 0">Rechnerischer Richtwert. Was Ihr Haar verträgt, zeigt die Haardiagnose im Salon.</p>';
  }
  rechnen();
};

/* ---------------- FAQ-Assistent ---------------- */
Basis.assistent = function(){
  var el = document.createElement("div");
  el.className="bot"; el.setAttribute("data-ab","2");
  el.innerHTML =
    '<div class="bot__fenster" id="botf"><div class="bot__kopf"><span>Fragen zum Salon</span>'
    + '<button id="botzu" style="background:none;border:0;cursor:pointer;font-size:19px;color:inherit" aria-label="Schließen">&times;</button></div>'
    + '<div class="bot__verlauf" id="botv"></div>'
    + '<div class="bot__fragen" id="botq"></div>'
    + '<form class="bot__ein" id="bote"><input type="text" placeholder="Frage eintippen …" aria-label="Frage"><button type="submit">Los</button></form></div>'
    + '<button class="bot__knopf" id="botk" aria-label="Fragen zum Salon öffnen">?</button>';
  document.body.appendChild(el);
  var v = el.querySelector("#botv"), f = el.querySelector("#botf");
  function sagen(t, wer){
    var d = document.createElement("div");
    d.className = "bot__b bot__b--" + (wer||"bot"); d.innerHTML = t;
    v.appendChild(d); v.scrollTop = v.scrollHeight;
  }
  function vorschlaege(){
    el.querySelector("#botq").innerHTML = S.faq.slice(0,4).map(function(q,i){
      return '<button type="button" data-i="'+i+'">'+esc(q.f)+'</button>'; }).join("");
  }
  function antwort(frage){
    var t = frage.toLowerCase(), beste=null, punkte=0;
    S.faq.forEach(function(q){
      var p=0;
      q.s.forEach(function(s){ if(t.indexOf(s)>-1) p+=3; });
      q.f.toLowerCase().split(/\s+/).forEach(function(w){ if(w.length>4 && t.indexOf(w)>-1) p+=1; });
      if(p>punkte){ punkte=p; beste=q; }
    });
    if(beste && punkte>=2) return beste.a;
    if(/preis|kostet|teuer|was kostet/.test(t)){
      return "Die wichtigsten Preise: Damenschnitt mit Styling ab " + eur(75) + ", Herrenpaket Basic " + eur(53)
        + ", Coloration Ansatz ab " + eur(74) + ", Balayage ab " + eur(140) + ". Alles inklusive 19 Prozent Mehrwertsteuer. "
        + "Der genaue Preis hängt von Haarlänge und Fülle ab.";
    }
    if(/offen|geöffnet|zeiten|wann/.test(t)){
      var o = Basis.offenJetzt();
      return o.text + ".<br>" + S.oeffnung.tage.map(function(d){ return d.kurz + " " + d.text; }).join("<br>");
    }
    if(/wo|adresse|finde/.test(t)){
      return S.strasse + ", " + S.plz + " " + S.ort + " (" + S.zusatz + "). " + S.anfahrt.ubahn + ".";
    }
    return "Darauf habe ich keine gesicherte Antwort. Rufen Sie gerne im Salon an: <a href=\"tel:"
      + S.telefon_e164 + "\" style=\"color:var(--ak); font-weight:700\">" + S.telefon + "</a> — dort wird Ihnen direkt geholfen.";
  }
  el.querySelector("#botk").onclick = function(){
    var auf = f.hasAttribute("open");
    if(auf){ f.removeAttribute("open"); return; }
    f.setAttribute("open","");
    if(!v.children.length){
      var o = Basis.offenJetzt();
      sagen("Guten Tag. Ich beantworte Fragen zu Preisen, Terminen, Produkten und Anfahrt — nur mit dem, was wirklich im Salon gilt. <b>" + o.text + ".</b>");
      vorschlaege();
    }
  };
  el.querySelector("#botzu").onclick = function(){ f.removeAttribute("open"); };
  el.querySelector("#botq").onclick = function(e){
    var b = e.target.closest("[data-i]"); if(!b) return;
    var q = S.faq[+b.getAttribute("data-i")];
    sagen(esc(q.f), "du"); setTimeout(function(){ sagen(q.a); }, 260);
  };
  el.querySelector("#bote").onsubmit = function(e){
    e.preventDefault();
    var i = this.querySelector("input"), t = i.value.trim(); if(!t) return;
    sagen(esc(t), "du"); i.value = "";
    setTimeout(function(){ sagen(antwort(t)); }, 300);
  };
};

/* ---------------- Dauerleiste unten ---------------- */
Basis.dauerleiste = function(){
  var ik = {
    tel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.5 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1a12 12 0 0 1-5.6-4.9c-.4-.7-.9-1.6-.9-2.5s.5-1.4.7-1.6c.2-.2.4-.3.6-.3h.5c.2 0 .4 0 .6.4l.8 1.9c.1.2 0 .4-.1.5l-.4.5c-.1.2-.3.3-.1.6a8 8 0 0 0 3.6 3.1c.3.1.5.1.6-.1l.7-.8c.2-.2.3-.2.6-.1l1.8.9c.3.1.4.2.4.4s0 .7-.3.9z"/></svg>',
    route:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    kal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>'
  };
  var el = document.createElement("nav");
  el.className="leiste"; el.setAttribute("aria-label","Schnellzugriff");
  el.innerHTML =
    '<a href="tel:'+S.telefon_e164+'">'+ik.tel+'Anrufen</a>'
  + '<a href="'+Basis.watLink("Guten Tag, ich hätte gerne einen Termin.")+'" target="_blank" rel="noopener">'+ik.wa+'WhatsApp</a>'
  + '<a href="'+S.maps+'" target="_blank" rel="noopener">'+ik.route+'Route</a>'
  + '<a href="#" class="haupt" id="lterm">'+ik.kal+'Termin</a>';
  document.body.appendChild(el);
  el.querySelector("#lterm").onclick = function(e){ e.preventDefault(); Basis.zeigeTermin(); };
};

/* ---------------- Fußbereich ---------------- */
Basis.fuss = function(){
  var o = Basis.offenJetzt();
  return '<footer class="fuss"><div class="wrap">'
  + '<div class="fuss__gitter">'
    + '<div><h4>Salon</h4><p style="margin:0 0 6px"><b style="color:var(--tx)">'+S.name+'</b></p>'
      + '<p style="margin:0">'+S.strasse+'<br>'+S.zusatz+'<br>'+S.plz+' '+S.ort+'</p></div>'
    + '<div><h4>Kontakt</h4><p style="margin:0 0 7px"><a href="tel:'+S.telefon_e164+'">'+S.telefon+'</a></p>'
      + '<p style="margin:0 0 7px"><a href="'+Basis.watLink("Guten Tag, ich hätte gerne einen Termin.")+'" target="_blank" rel="noopener">WhatsApp schreiben</a></p>'
      + '<p style="margin:0"><a href="mailto:'+S.email+'">'+S.email+'</a></p></div>'
    + '<div><h4>Öffnungszeiten</h4>'
      + '<p style="display:flex; align-items:center; gap:8px; margin:0 0 10px; color:var(--tx)"><span class="punkt'+(o.offen?"":" punkt--zu")+'"></span>'+o.text+'</p>'
      + '<table style="font-size:14px; border-collapse:collapse">'
      + S.oeffnung.tage.map(function(d){ return '<tr><td style="padding:2px 16px 2px 0; color:var(--tx3)">'+d.kurz+'</td><td>'+d.text+'</td></tr>'; }).join("")
      + '</table>'
      + '<div class="pruefchip" style="margin-top:11px">Zeiten mit Rena bestätigen</div></div>'
    + '<div><h4>Folgen</h4>'
      + '<p style="margin:0 0 7px"><a href="'+S.instagram+'" target="_blank" rel="noopener">Instagram</a></p>'
      + '<p style="margin:0 0 14px"><a href="'+S.facebook+'" target="_blank" rel="noopener">Facebook</a></p>'
      + '<p style="margin:0; font-size:13.5px">Partnersalon<br><b style="color:var(--tx)">'+S.marke+'</b></p></div>'
  + '</div>'
  + '<div class="fuss__unten">'
    + '<span>&copy; '+new Date().getFullYear()+' '+S.name+' &middot; USt-IdNr. '+S.ustid+'</span>'
    + '<span><a href="#" data-recht="impressum">Impressum</a> &middot; <a href="#" data-recht="datenschutz">Datenschutz</a> &middot; <a href="#" data-recht="agb">AGB</a></span>'
  + '</div></div></footer>';
};

/* ---------------- Rechtstexte ---------------- */
var RECHT = {
  impressum: {
    t:"Impressum",
    h:"<p><b>Angaben nach § 5 DDG</b></p><p>"+S.name+"<br>Inhaberin: "+S.inhaberin+"<br>"+S.strasse+"<br>"+S.zusatz+"<br>"+S.plz+" "+S.ort+"</p>"
      +"<p>Telefon: "+S.telefon+"<br>E-Mail: "+S.email+"</p>"
      +"<p>Umsatzsteuer-Identifikationsnummer nach § 27 a UStG: <b>"+S.ustid+"</b></p>"
      +"<p>Zuständige Kammer: Handwerkskammer für München und Oberbayern<br>Berufsbezeichnung: Friseurmeisterin, verliehen in der Bundesrepublik Deutschland</p>"
      +"<p>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: "+S.inhaberin+", Anschrift wie oben.</p>"
      +"<p>Gerichtsstand: Amtsgericht München.</p>"
      +"<p>Zur Teilnahme an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle sind wir nicht verpflichtet und nicht bereit.</p>"
      +"<p class=\"zart\" style=\"font-size:13px\">Entwurfsstand. Die rechtlichen Angaben werden vor dem Livegang mit Rena Rados abgeglichen. Dies ist keine Rechtsberatung.</p>"
  },
  datenschutz: {
    t:"Datenschutz",
    h:"<p>Diese Seite ist bewusst sparsam gebaut. Sie lädt <b>keine</b> Schriften, Bilder oder Skripte von fremden Servern. Es werden <b>keine</b> Besucher gezählt, <b>keine</b> Werbenetzwerke eingebunden und <b>keine</b> Cookies zur Wiedererkennung gesetzt. Deshalb gibt es hier auch kein Cookie-Fenster.</p>"
      +"<p><b>Was im Gerät bleibt</b><br>Die gewählte Ansicht, die Ausbaustufe und die Schriftgröße werden ausschließlich im Browser gespeichert, damit die Seite beim nächsten Besuch gleich aussieht. Diese Angaben verlassen das Gerät nicht.</p>"
      +"<p><b>Terminanfrage</b><br>Die Eingaben werden im Gerät zu einer Nachricht zusammengesetzt. Erst wenn Sie auf Senden tippen, geht diese Nachricht über WhatsApp oder Ihr E-Mail-Programm an den Salon. Für WhatsApp gelten die Bedingungen von WhatsApp Ireland Ltd.</p>"
      +"<p><b>Karte</b><br>Die Karte von Google wird erst nach ausdrücklichem Klick geladen. Vorher wird keine Verbindung zu Google aufgebaut.</p>"
      +"<p><b>Ihre Rechte</b><br>Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch und Datenübertragbarkeit nach Artikel 15 bis 21 DSGVO. Wenden Sie sich dafür an den Salon unter "+S.email+".</p>"
      +"<p class=\"zart\" style=\"font-size:13px\">Entwurfsstand für die Vorschau. Beim Livegang wird ergänzt, bei welchem deutschen Anbieter die Seite liegt und wie lange Serverprotokolle aufbewahrt werden.</p>"
  },
  agb: {
    t:"Termin- und Stornobedingungen",
    h:"<p><b>Terminvereinbarung</b><br>Ein Termin gilt erst als vereinbart, wenn er vom Salon bestätigt wurde. Eine Anfrage über diese Seite ist noch keine Buchung.</p>"
      +"<p><b>Absage und Verschiebung</b><br>Bis <b>24 Stunden</b> vor dem Termin kostenlos. Bei späterer Absage oder Nichterscheinen wird eine pauschalierte Ausfallentschädigung von <b>50 Prozent</b> des gebuchten Dienstleistungspreises berechnet.</p>"
      +"<p><b>Preise</b><br>Alle Preise verstehen sich inklusive 19 Prozent Mehrwertsteuer. Bei Balayage und Air Touch sind die Preise Richtwerte; der Endpreis wird nach der persönlichen Beratung festgelegt. Die Preisgröße M, L oder XL richtet sich nach Haarlänge und Haarfülle und wird in der Beratung festgelegt.</p>"
      +"<p><b>Gutscheine</b><br>Erhältlich ab "+eur(S.gutschein_ab)+", gültig drei Jahre ab Ausstellung.</p>"
      +"<p class=\"zart\" style=\"font-size:13px\">Entwurfsstand, abgeleitet aus den geltenden Bedingungen auf www.rena-rados-friseure.de. Vor dem Livegang von Rena Rados zu bestätigen.</p>"
  }
};
Basis.recht = function(art){
  var r = RECHT[art]; if(!r) return;
  Basis.oeffneBlatt('<div class="blatt__kopf"><h2 style="font-size:28px">'+r.t+'</h2>'
    + '<button class="blatt__zu" aria-label="Schließen">&times;</button></div>'
    + '<div style="font-size:15px; line-height:1.7">'+r.h+'</div>');
};

/* ---------------- Karte mit Einwilligung ---------------- */
Basis.karte = function(el){
  el.innerHTML = '<div style="position:relative; background:var(--bg2); border:1px solid var(--linie); border-radius:var(--r); padding:34px 26px; text-align:center">'
   + '<p style="font-family:var(--serif); font-size:21px; margin:0 0 8px">'+S.strasse+'</p>'
   + '<p class="zart" style="margin:0 0 4px">'+S.zusatz+' &middot; '+S.plz+' '+S.ort+'</p>'
   + '<p class="zart" style="font-size:14px; margin:0 0 20px">'+S.anfahrt.ubahn+'<br>'+S.anfahrt.tram+'<br>'+S.anfahrt.parken+'</p>'
   + '<button class="knopf knopf--klar" id="karteLaden">Karte von Google laden</button>'
   + '<p class="zart" style="font-size:12.5px; margin:14px 0 0">Erst mit diesem Klick wird eine Verbindung zu Google aufgebaut. Vorher nicht.</p></div>';
  el.querySelector("#karteLaden").onclick = function(){
    el.innerHTML = '<iframe title="Anfahrt" loading="lazy" style="width:100%; height:380px; border:0; border-radius:var(--r)" '
      + 'src="https://www.google.com/maps?q=' + encodeURIComponent(S.strasse+", "+S.plz+" "+S.ort) + '&output=embed"></iframe>';
  };
};

/* ---------------- Start ---------------- */
Basis.kopfHoehe = function(){
  var vl  = document.querySelector(".vl");
  var nav = document.querySelector(".nav");
  var h = (vl ? vl.offsetHeight : 0) + (nav ? nav.offsetHeight : 0);
  document.documentElement.style.setProperty("--kopf-h", h + "px");
};
Basis.start = function(name){
  /* In der Vorschaukachel der Uebersicht: nur die Seite selbst zeigen */
  var inKachel = false;
  try{ inKachel = (window.self !== window.top); }catch(e){ inKachel = true; }
  if(!inKachel){
    Basis.leiste(name);
    Basis.leuchtkasten();
    Basis.assistent();
    Basis.dauerleiste();
  }
  anwenden();
  Basis.navMitlesen();
  Basis.kopfHoehe();
  window.addEventListener("resize", Basis.kopfHoehe);
  setTimeout(Basis.kopfHoehe, 300);
  document.addEventListener("click", function(e){
    var hc = e.target.closest("[data-haarcheck]");
    if(hc){ e.preventDefault(); Basis.zeigeHaarCheck(); return; }
    var fw = e.target.closest("[data-farbweg]");
    if(fw){ e.preventDefault(); Basis.zeigeFarbweg(); return; }
    var r = e.target.closest("[data-recht]");
    if(r){ e.preventDefault(); Basis.recht(r.getAttribute("data-recht")); return; }
    var t = e.target.closest("[data-termin]");
    if(t){ e.preventDefault(); Basis.zeigeTermin(t.getAttribute("data-termin")||undefined); return; }
    var l = e.target.closest("[data-leistung]");
    if(l){ e.preventDefault(); Basis.zeigeLeistung(l.getAttribute("data-leistung")); return; }
    var b = e.target.closest("[data-gross]");
    if(b){ e.preventDefault(); Basis.zeigeBild(b.getAttribute("data-gross"), b.getAttribute("data-text")||""); }
  });
};
})();
