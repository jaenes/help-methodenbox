/* =====================================================================
   HeLP Methodenbox – Prototyp
   Reines JavaScript ohne Build-Schritt. Speicherung im Prototyp über
   localStorage; später ersetzt durch SharePoint-Listen (Microsoft Graph)
   und Teams-Anmeldung (SSO).
   ===================================================================== */
(() => {
'use strict';

/* ---------------------------------------------------------------- Speicher */
const speicher = {
  lies(k, d) { try { const v = localStorage.getItem('mb.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  schreib(k, v) { try { localStorage.setItem('mb.' + k, JSON.stringify(v)); } catch { /* privat / blockiert */ } },
  loesch(k) { try { localStorage.removeItem('mb.' + k); } catch { /* egal */ } },
};

/* ---------------------------------------------------------------- Hilfen */
const $ = (s, w = document) => w.querySelector(s);
const $$ = (s, w = document) => [...w.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const kopie = o => JSON.parse(JSON.stringify(o));
const zahl = (n, st = 1) => Number(n).toLocaleString('de-DE', { minimumFractionDigits: 0, maximumFractionDigits: st });
const STUFEN = window.STUFEN, KAT = window.KATEGORIEN;
const FACH = Object.fromEntries(window.FACH_STANDARD.map(f => [f.id, f]));

function inline(s) {
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<i>$2</i>');
}
function md(text) {
  const bloecke = String(text || '').trim().split(/\n\s*\n/);
  return bloecke.map(b => {
    const z = b.split('\n');
    if (z.every(l => /^\s*- /.test(l))) return '<ul>' + z.map(l => `<li>${inline(l.replace(/^\s*- /, ''))}</li>`).join('') + '</ul>';
    // gemischt: Einleitungszeilen + Liste
    let html = '', liste = [];
    const flush = () => { if (liste.length) { html += '<ul>' + liste.map(l => `<li>${inline(l)}</li>`).join('') + '</ul>'; liste = []; } };
    const absatz = [];
    z.forEach(l => {
      if (/^\s*- /.test(l)) { if (absatz.length) { html += `<p>${absatz.map(inline).join('<br>')}</p>`; absatz.length = 0; } liste.push(l.replace(/^\s*- /, '')); }
      else { flush(); absatz.push(l); }
    });
    if (absatz.length) html += `<p>${absatz.map(inline).join('<br>')}</p>`;
    flush();
    return html;
  }).join('');
}

function toast(t) {
  const el = $('#toast'); el.textContent = t; el.classList.add('an');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('an'), 2600);
}
/* Eigene Rückfrage statt confirm() – in Teams sind Browser-Dialoge blockiert */
function frage(text, ja = 'OK', gefahr = false) {
  return new Promise(fertig => {
    const el = document.createElement('div');
    el.className = 'frage-hg';
    el.innerHTML = `<div class="frage" role="alertdialog" aria-modal="true"><p>${esc(text)}</p>
      <div class="knopf-reihe"><button class="knopf geist" data-nein>Abbrechen</button><button class="knopf ${gefahr ? 'gefahr' : 'primaer'}" data-ja>${esc(ja)}</button></div></div>`;
    const zu = w => { el.remove(); document.removeEventListener('keydown', taste); fertig(w); };
    const taste = e => { if (e.key === 'Escape') zu(false); };
    el.addEventListener('click', e => { if (e.target === el || e.target.hasAttribute('data-nein')) zu(false); if (e.target.hasAttribute('data-ja')) zu(true); });
    document.addEventListener('keydown', taste);
    document.body.appendChild(el); el.querySelector('[data-ja]').focus();
  });
}
function herunterladen(name, inhalt, typ) {
  const blob = new Blob([inhalt], { type: typ });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const skala = (n, max, zeichen) => `<span class="skala" aria-label="${n} von ${max}">${Array.from({ length: max }, (_, i) => `<span class="${i < n ? '' : 'aus'}">${zeichen}</span>`).join('')}</span>`;
const sterneHTML = (w) => `<span class="sterne" aria-label="${zahl(w)} von 5 Sternen">${[1, 2, 3, 4, 5].map(i => `<span class="${w >= i - .25 ? '' : 'aus'}">★</span>`).join('')}</span>`;
const NIV = window.NIVEAUS;
const niveau = m => NIV[m.niveau] || NIV[2];
/* Blatt aus dem HeLP-Logo (assets/blatt.svg): gedrehte Ellipse */
const BLATT_FORM = farbe => `<g transform="translate(-494.640461 480.027)"><g transform="matrix(-3.29227,-2.18222,-2.18222,3.29227,7518.78,-1940.24)"><ellipse cx="1207.12" cy="1305.57" rx="23.893" ry="43.905" fill="${farbe}"/></g></g>`;
const blattSVG = (m, cls = 'blatt') => `<svg class="${cls}" viewBox="0 0 402 408" role="img" aria-label="Schwierigkeit: ${niveau(m).name}"><title>Schwierigkeit: ${niveau(m).name}</title>${BLATT_FORM(niveau(m).farbe)}</svg>`;
const teamText = t => t.min === t.max ? (t.max === 1 ? 'allein' : `${t.max} Personen`) : `${t.min}–${t.max}${t.max >= 8 ? '+' : ''} Personen`;
const teamIcons = t => skala(Math.min(t.max, 5), Math.min(t.max, 5), '🧑‍🎓') + (t.max > 5 ? ' <small>+X</small>' : '');

/* ---------------------------------------------------------------- Zustand */
const zustand = {
  rolle: speicher.lies('rolle', 'schueler'),
  suche: '', kat: null, niveau: null, aufwandMax: 5, team: 'alle', nurRaster: false, nurFreigabe: true, nurNeu: false,
  freigabeBearbeiten: false,
  skala: speicher.lies('skala', 'noten'), // 'noten' (1–6) oder 'mss' (15–0 Punkte)
};

/* ---------------------------------------------------------------- Notenskala */
const istMss = () => zustand.skala === 'mss';
const skalaText = st => istMss() ? (st.punkte[0] ? `${st.punkte[0]}–${st.punkte[1]} P.` : '0 P.') : `Note ${st.nr}`;
const stufeAusProzent = pz => STUFEN.findIndex(st => pz >= st.ab);
// Prozent → MSS-Punkte: innerhalb der Stufe in drei gleiche Teile aufgeteilt
function punkteAusProzent(pz) {
  const i = stufeAusProzent(pz), st = STUFEN[i];
  if (!st.punkte[0]) return 0;
  const oben = i === 0 ? 101 : STUFEN[i - 1].ab;
  return st.punkte[1] + Math.min(2, Math.floor((pz - st.ab) / (oben - st.ab) * 3));
}
const punkteMitte = s => { const p = STUFEN[s].punkte; return p[0] ? p[1] + 1 : 0; };

const P = window.P;
const alleMethoden = () => P.methoden();
const methode = id => P.methode(id);
const fehlerToast = e => { console.error(e); toast('Fehler: ' + (e.message || e)); };

/* ---------------------------------------------------------------- Neu & aktualisiert
   angelegt / aktualisiert: Datum (JJJJ-MM-TT) in der Methode. „angelegt“ setzt der Editor bzw.
   der Import automatisch, „aktualisiert“ setzt die Redaktion bewusst beim Veröffentlichen.
   Beides gilt 30 Tage. Welche Hinweise schon angesehen wurden, merkt sich nur das Gerät. */
const FRISCH_TAGE = 30;
const jetzt = () => new Date().toISOString();  // mit Uhrzeit, damit auch Änderungen am selben Tag wieder auffallen
const alsDatum = d => new Date(d.length > 10 ? d : d + 'T12:00:00');
const tageHer = d => (Date.now() - alsDatum(d).getTime()) / 864e5;
function frisch(m) {
  if (m.angelegt && tageHer(m.angelegt) <= FRISCH_TAGE) return { art: 'neu', datum: m.angelegt };
  if (m.aktualisiert && tageHer(m.aktualisiert) <= FRISCH_TAGE) return { art: 'aktualisiert', datum: m.aktualisiert, hinweis: m.aktualisiertHinweis };
  return null;
}
const datumKurz = d => alsDatum(d).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
const frischPille = f => f ? `<span class="pille frisch ${f.art}" title="${f.art === 'neu' ? 'Neu seit' : 'Aktualisiert am'} ${datumKurz(f.datum)}${f.hinweis ? ' – ' + esc(f.hinweis) : ''}">${f.art === 'neu' ? '✨ Neu' : '↻ Aktualisiert'}</span>` : '';

/* Hinweis für Schüler:innen: Das Raster ist eine Vorlage, die Lehrkraft passt es an */
const SCHUELER_DISCLAIMER = 'Dieses Raster ist eine Vorlage. Deine Lehrkraft kann die Gewichtung der Bereiche und Kriterien für eure Klasse anpassen, Texte ändern und Kriterien ergänzen (z. B. ein kurzes Kolloquium, in dem du dein Produkt erklärst). Verbindlich ist, was deine Lehrkraft euch nennt.';

/* Raster der Lehrkraft (angepasste Gewichte/Texte) liegt getrennt von der Vorlage */
function rasterFuer(m) {
  if (!m.raster) return null;
  if (zustand.rolle === 'lehrkraft') { const eigen = P.raster(m.id); if (eigen) return mitQuellen(eigen); }
  return mitQuellen(kopie(m.raster));
}
/* Quellen gehören grundsätzlich in jedes Raster – auch in ältere gespeicherte.
   Hinten anhängen, damit die Positionen der übrigen Kriterien gleich bleiben.
   Nur die Redaktion kann sie für eine Methode bewusst abwählen (quellenAus). */
function mitQuellen(r) {
  if (r && !r.quellenAus && !r.kriterien.some(k => k.ref === 'f-quellen')) r.kriterien.push({ ref: 'f-quellen', gewicht: 1 });
  return r;
}
function kriterien(r) {
  return r.kriterien.map(k => k.ref ? { ...FACH[k.ref], ...k, bereich: 'fach', titel: k.titel || FACH[k.ref].titel, stufen: k.stufen || FACH[k.ref].stufen, pruefen: k.pruefen || FACH[k.ref].pruefen } : k);
}
function effektiv(r) {
  const ks = kriterien(r);
  const summe = b => ks.filter(k => k.bereich === b).reduce((s, k) => s + (+k.gewicht || 0), 0) || 1;
  return ks.map(k => ({ ...k, ebene: ebeneVon(k), prozent: (r.gewichte[k.bereich] || 0) * (+k.gewicht || 0) / summe(k.bereich) }));
}
/* Gruppen- oder Einzelleistung. Ohne Festlegung: personenbezogene Kriterien
   (Vortrag, Verhalten, Zusammenarbeit) einzeln, alles am Produkt als Gruppe. */
const EINZELN_MUSTER = /vortrag|verbal|kooperation|teamarbeit|zusammenarbeit|auftreten/i;
function ebeneVon(k) { return k.ebene || (EINZELN_MUSTER.test(k.titel || '') ? 'einzeln' : 'gruppe'); }

/* Gewichteter Durchschnitt der gewählten Stufen (Noten) bzw. Punkte (MSS) */
function noteBerechnen(ks, wahl, punkte, filter = () => true) {
  const idx = ks.map((k, i) => i).filter(i => filter(ks[i]) && wahl[i] != null);
  if (!idx.length) return null;
  const g = idx.reduce((sum, i) => sum + ks[i].prozent, 0);
  const wert = i => istMss() ? (punkte[i] ?? punkteMitte(wahl[i])) : wahl[i] + 1;
  return idx.reduce((sum, i) => sum + wert(i) * ks[i].prozent, 0) / (g || 1);
}
/* Mini-Kolloquium: optionale Einzelzeile pro Bewertung. Prüft, ob die Person ihr
   Produkt verstanden hat (gegen „mit KI hingerotzt“). Gewicht = Anteil an der
   Gesamtnote; die übrigen Kriterien werden anteilig verkleinert. */
const KOLLOQUIUM = {
  titel: 'Mini-Kolloquium: Verständnis des eigenen Produkts', bereich: 'kolloquium', ebene: 'einzeln',
  stufen: [
    'Beantwortet alle Fragen sicher und vernetzt; erklärt Zusammenhänge mit eigenen Worten und begründet auch bei Nachfragen.',
    'Beantwortet fast alle Fragen sicher; stellt Zusammenhänge weitgehend selbstständig her.',
    'Beantwortet die meisten Fragen richtig; Zusammenhänge erst mit kleinen Hilfen.',
    'Beantwortet einfache Fragen zum eigenen Produkt; Erklärungen bleiben oberflächlich oder auswendig gelernt.',
    'Beantwortet nur wenige Fragen; der Inhalt des eigenen Produkts ist kaum bekannt.',
    'Kann keine Fragen beantworten; kennt den Inhalt des eigenen Produkts nicht.',
  ],
};
const KOLLO_FRAGEN = ['Erkläre diesen Teil mit eigenen Worten.', 'Warum ist das so? Wie hängt das mit … zusammen?', 'Woher hast du diese Information, und wie hast du sie geprüft?', 'Was würde sich ändern, wenn …?', 'Was war für dich am schwierigsten, und wie hast du es gelöst?'];
const kolloStandard = () => ({ an: false, gewicht: 20, kappung: 1, ...speicher.lies('kolloquium', {}) });
/* Kappung: Gesamtnote höchstens „kappung“ Notenstufen besser als die Kolloquium-Note
   (MSS: 3 Punkte je Stufe). Wer das eigene Produkt nicht erklären kann, wird nicht gerettet. */
function kappe(b, ks, e, n) {
  const ko = b.kolloquium, K = ks.findIndex(k => k.bereich === 'kolloquium');
  if (n == null || K < 0 || !ko?.kappung || e.wahl[K] == null) return { n, roh: n, gekappt: false };
  const a = +ko.kappung;
  const neu = istMss() ? Math.min(n, (e.punkte[K] ?? punkteMitte(e.wahl[K])) + 3 * a) : Math.max(n, e.wahl[K] + 1 - a);
  return { n: neu, roh: n, gekappt: neu !== n };
}
const kappText = (k, a) => `Durch das Kolloquium begrenzt (rechnerisch ${teilText(k.roh)}; höchstens ${a === 1 ? 'eine Note' : `${a} Noten`} besser als das Kolloquium).`;
function bewKs(b) {
  const ks = effektiv(b.raster), ko = b.kolloquium;
  if (!ko?.an) return ks;
  const g = Math.min(50, Math.max(5, +ko.gewicht || 20)), f = (100 - g) / 100;
  return [...ks.map(k => ({ ...k, prozent: k.prozent * f })), { ...KOLLOQUIUM, prozent: g }];
}
const noteText = n => n == null ? '–' : istMss() ? String(Math.round(n)) : zahl(n, 1);
const teilText = n => n == null ? '–' : zahl(n, 1);

function reflexionen(id) {
  return P.reflexionen(zustand.rolle === 'schueler' ? 'schueler' : 'lehrkraft').filter(r => !id || r.methode === id);
}
function schnitt(id) {
  const r = reflexionen(id).filter(x => !x.versteckt);
  return r.length ? { wert: r.reduce((s, x) => s + x.sterne, 0) / r.length, anzahl: r.length } : null;
}

/* ---------------------------------------------------------------- Rolle */
function setzeRolle(r) {
  if (!P.rollen().includes(r)) r = P.rollen().at(-1);
  zustand.rolle = r; speicher.schreib('rolle', r);
  $$('#rolle-wahl button').forEach(b => b.setAttribute('aria-checked', b.dataset.rolle === r));
  zustand.freigabeBearbeiten = false;
  route();
}
$$('#rolle-wahl button').forEach(b => b.addEventListener('click', () => setzeRolle(b.dataset.rolle)));
function rollenwahlEinrichten() {
  const erlaubt = P.rollen();
  if (!erlaubt.includes(zustand.rolle)) zustand.rolle = erlaubt.at(-1);
  $$('#rolle-wahl button').forEach(b => { b.hidden = !erlaubt.includes(b.dataset.rolle); b.setAttribute('aria-checked', b.dataset.rolle === zustand.rolle); });
  $('.rolle').hidden = erlaubt.length < 2;
  $('.rolle').title = P.modus === 'demo' ? 'Demo: Ansicht frei wählbar. Mit Microsoft 365 ergibt sich die Rolle aus der Anmeldung.' : 'Vorschau, wie andere Rollen die Methodenbox sehen.';
  $('.fuss span').textContent = P.modus === 'demo'
    ? 'HeLP Methodenbox · Demo-Modus – Änderungen werden nur in diesem Browser gespeichert.'
    : `HeLP Methodenbox · angemeldet als ${P.nutzer.name}${P.teams.team ? ' · ' + P.teams.team : ''}`;
}

function navigation(aktiv) {
  const punkte = [['#/', 'Methoden', 'start'], ['#/ueber', 'Über', 'ueber']];
  if (zustand.rolle === 'redaktion') punkte.push(['#/editor/neu', '+ Neue Methode', 'neu']);
  if (zustand.rolle === 'redaktion' && P.modus === 'm365') punkte.push(['#/einrichten', 'Einrichten', 'einrichten']);
  $('#kopf-nav').innerHTML = punkte.map(([h, t, k]) => `<a href="${h}" class="${k === aktiv ? 'aktiv' : ''}">${t}</a>`).join('');
}

/* =====================================================================
   STARTSEITE
   ===================================================================== */
function seiteStart() {
  navigation('start');
  const fg = P.freigabe();
  const lehr = zustand.rolle !== 'schueler';
  const fgTeams = P.freigabeAusTeams() || P.imTeams;
  const app = $('#app');
  // Neue/aktualisierte Methoden (bei aktiver Freigabe nur aus der Auswahl)
  const sichtbar = alleMethoden().filter(m => !(fg && fg.ids.length && zustand.nurFreigabe && !zustand.freigabeBearbeiten) || fg.ids.includes(m.id));
  const frische = sichtbar.map(m => ({ m, f: frisch(m) })).filter(x => x.f);
  if (!frische.length) zustand.nurNeu = false;
  const gesehen = speicher.lies('gesehenBis', '');
  const ungesehen = frische.filter(x => x.f.datum > gesehen);
  const fahnenText = (() => {
    const n = ungesehen.filter(x => x.f.art === 'neu').length, a = ungesehen.length - n;
    return [n ? `${n} neue Methode${n > 1 ? 'n' : ''}` : '', a ? `${a} aktualisiert` : ''].filter(Boolean).join(' · ');
  })();
  app.innerHTML = `
    <section class="held">
      <div>
        <h1>Finde die <b>passende Methode</b><br>für dein <span class="pink">Handlungsprodukt</span>.</h1>
        <p>Methodenkarten mit Anleitung, Tools und Tipps – und für jedes bewertbare Produkt das passende Bewertungsraster.</p>
        ${ungesehen.length ? `<button type="button" class="fahne fahne-zeile" data-fahne title="Anzeigen">✨ ${fahnenText}</button>` : ''}
      </div>
      <div class="held-bild"><img src="assets/baum-gross.png" alt="">
        ${ungesehen.length ? `<button type="button" class="fahne" data-fahne title="Anzeigen">✨ ${fahnenText}</button>` : ''}</div>
    </section>
    <div id="freigabe-slot"></div>
    <div class="suche"><input id="suche" type="search" placeholder="Suchen: Podcast, Gruppenarbeit, GarageBand, Präsentation …" value="${esc(zustand.suche)}" aria-label="Methoden durchsuchen"></div>
    <div class="filter">
      <div class="filter-gruppe"><span>Art</span>
        <button class="chip ${!zustand.kat ? 'an' : ''}" data-kat="">Alle</button>
        ${Object.entries(KAT).map(([k, v]) => `<button class="chip ${zustand.kat === k ? 'an' : ''}" data-kat="${k}"><i class="punkt" style="background:${v.farbe}"></i>${v.name}</button>`).join('')}
      </div>
      <div class="filter-gruppe"><span>Team</span>
        ${[['alle', 'Egal'], ['allein', 'Allein'], ['gruppe', 'Gruppe']].map(([k, t]) => `<button class="chip ${zustand.team === k ? 'an' : ''}" data-team="${k}">${t}</button>`).join('')}
      </div>
      <div class="filter-gruppe"><span>Aufwand</span>
        ${[[5, 'Egal'], [2, '🔨 – 🔨🔨'], [3, 'bis 🔨🔨🔨']].map(([k, t]) => `<button class="chip ${zustand.aufwandMax === k ? 'an' : ''}" data-aufwand="${k}">${t}</button>`).join('')}
      </div>
      <div class="filter-gruppe"><span>Niveau</span>
        ${Object.entries(NIV).map(([n, v]) => `<button class="chip ${zustand.niveau === +n ? 'an' : ''}" data-niveau="${n}"><svg class="blatt-mini" viewBox="0 0 402 408" aria-hidden="true">${BLATT_FORM(v.farbe)}</svg>${v.name}</button>`).join('')}
      </div>
      <div class="filter-gruppe">
        <button class="chip ${zustand.nurRaster ? 'an' : ''}" data-raster="1">📊 Mit Bewertungsraster</button>
        ${frische.length ? `<button class="chip ${zustand.nurNeu ? 'an' : ''}" data-neu="1">✨ Neu & aktualisiert <small>(${frische.length})</small></button>` : ''}
      </div>
    </div>
    <div class="treffer" id="treffer"></div>
    <div class="raster-karten" id="karten"></div>`;

  // Freigabe-Banner
  const slot = $('#freigabe-slot');
  if (zustand.freigabeBearbeiten) {
    slot.innerHTML = `<div class="freigabe-banner bearbeiten">
      <div class="fb-text"><b>Methoden für eine Aufgabe freigeben</b><small>Karten anklicken, um sie freizugeben. In Teams geschieht das beim Anheften der Registerkarte im Klassenkanal.</small></div>
      <input id="fg-aufgabe" placeholder="Aufgabe, z. B. „LA 3 – Marketingkampagne“" value="${esc(fg?.aufgabe || '')}">
      <div class="knopf-reihe"><button class="knopf geist klein" id="fg-abbruch">Abbrechen</button><button class="knopf primaer klein" id="fg-speichern">Freigabe speichern</button></div>
    </div>`;
  } else if (fg && fg.ids.length) {
    slot.innerHTML = `<div class="freigabe-banner">
      <div style="font-size:28px">✅</div>
      <div class="fb-text"><b>${esc(fg.aufgabe || 'Aktuelle Aufgabe')}</b><small>Deine Lehrkraft hat ${fg.ids.length} Methode${fg.ids.length > 1 ? 'n' : ''} als Handlungsprodukt freigegeben.</small></div>
      <div class="segment"><button class="${zustand.nurFreigabe ? 'an' : ''}" data-fg="1">Nur freigegebene</button><button class="${!zustand.nurFreigabe ? 'an' : ''}" data-fg="0">Alle</button></div>
      ${lehr && !fgTeams ? '<button class="knopf klein" id="fg-start">Ändern</button><button class="knopf geist klein" id="fg-aus">Aufheben</button>' : ''}
      ${lehr && fgTeams ? '<small style="color:var(--text-3);max-width:260px">Ändern über die Einstellungen der Registerkarte (˅ neben ihrem Namen).</small>' : ''}
    </div>`;
  } else if (zustand.rolle === 'lehrkraft' && P.imTeams) {
    slot.innerHTML = `<div class="freigabe-banner">
      <div style="font-size:28px">🎯</div>
      <div class="fb-text"><b>Handlungsprodukte freigeben</b><small>Füge die Methodenbox im Klassenteam als Registerkarte hinzu (＋ oben im Kanal). Beim Hinzufügen wählst du aus, welche Methoden die Klasse nutzen darf.</small></div>
    </div>`;
  } else if (zustand.rolle === 'lehrkraft') {
    slot.innerHTML = `<div class="freigabe-banner">
      <div style="font-size:28px">🎯</div>
      <div class="fb-text"><b>Handlungsprodukte freigeben</b><small>Lege fest, aus welchen Methoden deine Klasse für die aktuelle Aufgabe wählen darf.</small></div>
      <button class="knopf dunkel klein" id="fg-start">Auswahl festlegen</button>
    </div>`;
  }

  let auswahl = new Set(fg?.ids || []);
  const zeichneKarten = () => {
    const q = zustand.suche.trim().toLowerCase();
    const freigabeAktiv = !zustand.freigabeBearbeiten && fg && fg.ids.length && zustand.nurFreigabe;
    const liste = alleMethoden().filter(m => {
      if (zustand.kat && m.kategorie !== zustand.kat) return false;
      if (m.aufwand > zustand.aufwandMax) return false;
      if (zustand.team === 'allein' && m.team.min > 1) return false;
      if (zustand.team === 'gruppe' && m.team.max < 2) return false;
      if (zustand.nurRaster && !m.raster) return false;
      if (zustand.nurNeu && !frisch(m)) return false;
      if (zustand.niveau && (m.niveau || 2) !== zustand.niveau) return false;
      if (freigabeAktiv && !fg.ids.includes(m.id)) return false;
      if (!q) return true;
      const heu = [m.titel, m.untertitel, m.kurz, m.eignetSich, niveau(m).name, ...(m.tags || []), KAT[m.kategorie]?.name, JSON.stringify(m.bloecke)].join(' ').toLowerCase();
      return q.split(/\s+/).every(w => heu.includes(w));
    });
    $('#treffer').innerHTML = `<span>${liste.length} Methode${liste.length === 1 ? '' : 'n'}</span>`;
    $('#karten').innerHTML = liste.length ? liste.map(m => {
      const s = schnitt(m.id), k = KAT[m.kategorie] || KAT.produkt;
      const gew = auswahl.has(m.id);
      return `<a class="mkarte ${zustand.freigabeBearbeiten && gew ? 'gewaehlt' : ''}" href="#/m/${m.id}" data-id="${m.id}" style="--k-farbe:${k.farbe}">
        ${zustand.freigabeBearbeiten ? `<span class="auswahl-box">${gew ? '✓' : ''}</span>` : ''}
        <div class="mkarte-kopf"><div class="mkarte-icon">${m.icon || '🧰'}</div>
          <div><h3>${esc(m.titel)}</h3><div class="unter">${esc(m.untertitel || '')}</div></div></div>
        <p>${esc(m.kurz || '')}</p>
        <div class="knopf-reihe">${frischPille(frisch(m))}<span class="pille" style="--p-farbe:${k.farbe}">${k.name}</span><span class="pille grau">${blattSVG(m, 'blatt-mini')}${niveau(m).name}</span>${m.raster ? '<span class="pille grau">📊 Raster</span>' : ''}</div>
        <div class="mkarte-fuss">
          <span title="Arbeitsaufwand">${skala(m.aufwand, 5, '🔨')}</span>
          <span title="Teamgröße">${teamText(m.team)}</span>
          <span>${s ? `${sterneHTML(s.wert)} <small>(${s.anzahl})</small>` : '<small>noch keine Reflexion</small>'}</span>
        </div></a>`;
    }).join('') : `<div class="leer">Keine Methode gefunden. Versuch es mit einem anderen Suchbegriff oder weniger Filtern.</div>`;
  };
  zeichneKarten();

  $('#suche').addEventListener('input', e => { zustand.suche = e.target.value; zeichneKarten(); });
  app.onclick = e => {
    if (e.target.closest('[data-fahne]')) {
      speicher.schreib('gesehenBis', frische.reduce((x, y) => y.f.datum > x ? y.f.datum : x, gesehen));
      zustand.nurNeu = true; seiteStart(); $('#treffer')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return;
    }
    const c = e.target.closest('[data-kat],[data-team],[data-aufwand],[data-raster],[data-fg],[data-niveau],[data-neu]');
    if (c) {
      if (c.dataset.neu) zustand.nurNeu = !zustand.nurNeu;
      if (c.dataset.kat !== undefined) zustand.kat = c.dataset.kat || null;
      if (c.dataset.team) zustand.team = c.dataset.team;
      if (c.dataset.aufwand) zustand.aufwandMax = +c.dataset.aufwand;
      if (c.dataset.raster) zustand.nurRaster = !zustand.nurRaster;
      if (c.dataset.niveau) zustand.niveau = zustand.niveau === +c.dataset.niveau ? null : +c.dataset.niveau;
      if (c.dataset.fg) zustand.nurFreigabe = c.dataset.fg === '1';
      const pos = scrollY; seiteStart(); scrollTo(0, pos); return;
    }
    if (zustand.freigabeBearbeiten) {
      const karte = e.target.closest('.mkarte');
      if (karte) { e.preventDefault(); const id = karte.dataset.id; auswahl.has(id) ? auswahl.delete(id) : auswahl.add(id); zeichneKarten(); }
    }
  };
  $('#fg-start')?.addEventListener('click', () => { zustand.freigabeBearbeiten = true; seiteStart(); });
  $('#fg-abbruch')?.addEventListener('click', () => { zustand.freigabeBearbeiten = false; seiteStart(); });
  $('#fg-aus')?.addEventListener('click', () => { P.setzeFreigabe(null); toast('Freigabe aufgehoben'); seiteStart(); });
  $('#fg-speichern')?.addEventListener('click', () => {
    if (!auswahl.size) { toast('Bitte mindestens eine Methode anklicken'); return; }
    P.setzeFreigabe({ aufgabe: $('#fg-aufgabe').value.trim(), ids: [...auswahl] });
    zustand.freigabeBearbeiten = false; zustand.nurFreigabe = true;
    toast(`${auswahl.size} Methoden freigegeben – so sieht es jetzt deine Klasse`);
    setzeRolle('schueler');
  });
}

/* =====================================================================
   BAUSTEINE (Bildschirm und Druck)
   ===================================================================== */
/* YouTube: erst nach Klick laden (Zwei-Klick-Lösung, youtube-nocookie) – vorher fließen keine Daten an Google */
const youtubeId = url => (String(url || '').match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/) || [])[1] || null;
document.addEventListener('click', e => {
  const k = e.target.closest('[data-video]');
  if (!k) return;
  k.outerHTML = `<div class="video-rahmen"><iframe src="https://www.youtube-nocookie.com/embed/${k.dataset.video}?autoplay=1&rel=0" title="${esc(k.dataset.titel || 'Video')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
});

const BAUSTEIN = {
  text: b => `<section class="blk blk-text">${b.titel ? `<h3>${esc(b.titel)}</h3>` : ''}<div class="md">${md(b.text)}</div></section>`,
  schritte: b => `<section class="blk blk-schritte">${b.titel ? `<h3>${esc(b.titel)}</h3>` : ''}<ol>${(b.schritte || []).map(s => `<li><h4>${esc(s.titel)}</h4><div class="md">${md(s.text)}</div>${s.warum ? `<p class="warum"><b>Warum?</b> ${inline(s.warum)}</p>` : ''}</li>`).join('')}</ol></section>`,
  tools: b => `<section class="blk blk-tools">${b.titel ? `<h3>${esc(b.titel)}</h3>` : ''}<div class="tool-raster">${(b.tools || []).map(t => `<div class="tool"><h4>${esc(t.name)}</h4><ul>
      ${(t.plus || []).map(p => `<li><span>✅</span><span>${inline(p)}</span></li>`).join('')}
      ${(t.achtung || []).map(p => `<li><span>❗</span><span>${inline(p)}</span></li>`).join('')}</ul>
      ${t.tipp ? `<div class="tool-tipp"><span>💡</span><span>${inline(t.tipp)}</span></div>` : ''}</div>`).join('')}</div></section>`,
  tipp: b => box('tipp', b), merke: b => box('merke', b), achtung: b => box('achtung', b),
  auftrag: b => box('auftrag', { titel: b.titel || 'Arbeitsauftrag', text: b.text }),
  zitat: b => `<blockquote class="blk blk-zitat"><div class="md">${md(b.text)}</div>${b.quelle ? `<div class="quelle">— ${esc(b.quelle)}</div>` : ''}</blockquote>`,
  tabelle: b => `<section class="blk">${b.titel ? `<h3>${esc(b.titel)}</h3>` : ''}<div class="tabelle-wrap"><table><thead><tr>${(b.kopf || []).map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${(b.zeilen || []).map(z => `<tr>${z.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`,
  links: b => `<section class="blk">${b.titel ? `<h3>${esc(b.titel)}</h3>` : ''}<div class="link-liste">${(b.links || []).filter(l => l.url).map(l => `<a class="link-karte" href="${esc(l.url)}" target="_blank" rel="noopener">
      <span class="qr">${qrSicher(l.url)}</span><span><b>${esc(l.titel || l.url)}</b><small>${esc(l.url.replace(/^https?:\/\/(www\.)?/, ''))}</small></span></a>`).join('')}</div></section>`,
  video: b => {
    const id = youtubeId(b.url);
    if (!id) return BAUSTEIN.links({ titel: b.titel, links: [{ titel: b.untertitel || b.titel || 'Video', url: b.url }] });
    return `<section class="blk blk-video">${b.titel ? `<h3>${esc(b.titel)}</h3>` : ''}
      <button type="button" class="video-start" data-video="${id}" data-titel="${esc(b.titel || '')}" style="background-image:url('assets/video-platzhalter.svg')">
        <span class="video-play" aria-hidden="true">▶</span>
        <span class="video-text"><b>Video abspielen</b><small>Beim Abspielen lädt YouTube das Video. Dabei werden Daten (z. B. deine IP-Adresse) an YouTube/Google übertragen.</small></span>
      </button>
      ${b.text ? `<div class="md video-hinweis">${md(b.text)}</div>` : ''}
      <a class="video-extern" href="${esc(b.url)}" target="_blank" rel="noopener">Auf YouTube öffnen ↗</a>
      <a class="link-karte video-druck" href="${esc(b.url)}"><span class="qr">${qrSicher(b.url)}</span><span><b>${esc(b.untertitel || b.titel || 'Video')}</b><small>${esc(b.url.replace(/^https?:\/\/(www\.)?/, ''))}</small></span></a></section>`;
  },
  cornell: () => `<section class="blk"><div class="cornell"><div class="c-kopf"><span>DATUM</span><span>VERANSTALTUNG / THEMA</span></div>
      <div class="c-cue"><b>2. Cue</b><small>Stichwörter, Fragen – nach der Stunde</small></div>
      <div><b>1. Notizen</b><small>Während der Stunde: Stichpunkte, Abkürzungen, Skizzen</small></div>
      <div class="c-zus"><b>3. Zusammenfassung</b><small>3–4 Sätze, innerhalb von 24 Stunden</small></div></div></section>`,
  kanban: b => `<section class="blk"><div class="kanban">${(b.spalten || []).map((s, i) => `<div class="kanban-spalte"><h4>${esc(s.titel)}</h4><p>${esc(s.text)}</p>
      ${(s.karten || []).map((k, j) => `<div class="kanban-zettel" style="--r:${((i * 3 + j) % 3 - 1) * 1.4}deg">${esc(k)}</div>`).join('')}</div>`).join('')}</div></section>`,
  karte: b => `<section class="blk"><div class="lernkarte" tabindex="0" role="button" aria-label="Lernkarte umdrehen"><div class="lernkarte-innen">
      <div class="lernkarte-seite vorne"><small>Vorderseite</small>${esc(b.vorne)}</div><div class="lernkarte-seite hinten"><small>Rückseite</small>${esc(b.hinten)}</div></div></div>
      <div class="lernkarte-hinweis">Antippen zum Umdrehen</div></section>`,
  bild: b => `<section class="blk">${b.titel ? `<h3>${esc(b.titel)}</h3>` : ''}<figure class="bild"><a href="${esc(b.src)}" target="_blank" rel="noopener"><img src="${esc(b.src)}" alt="${esc(b.alt || '')}" loading="lazy"></a>
      ${b.unterschrift || b.pdf ? `<figcaption>${esc(b.unterschrift || '')}${b.pdf ? ` <a href="${esc(b.pdf)}" target="_blank" rel="noopener">⤓ Als PDF</a>` : ''}</figcaption>` : ''}</figure></section>`,
  rollen: b => `<section class="blk"><div class="rollen">${(b.rollen || []).map(r => `<div class="rolle-karte"><small>${esc(r.wer)}</small><h4>${esc(r.titel)}</h4><p>${esc(r.text)}</p></div>`).join('')}</div></section>`,
};
function box(art, b) { return `<section class="blk box box-${art}">${b.titel ? `<h3>${esc(b.titel)}</h3>` : ''}<div class="md">${md(b.text)}</div></section>`; }
function qrSicher(url) { try { return qrSVG(url, istVideoLink(url)); } catch { return ''; } }
const bausteineHTML = m => `<div class="inhalt">${(m.bloecke || []).map(b => (BAUSTEIN[b.typ] || (() => ''))(b)).join('')}</div>`;

function kopfHTML(m, aktionen = '') {
  return `<header class="mkopf">
    ${blattSVG(m, 'mkopf-blatt')}
    <div class="mkopf-zeile"><div><h1>${esc(m.titel)}</h1><div class="untertitel">${esc(m.untertitel || '')}</div></div><div class="icon-gross" aria-hidden="true">${m.icon || ''}</div></div>
    <dl class="mkopf-meta">
      <dt>… eignet sich für</dt><dd>${esc(m.eignetSich)}</dd>
      ${(f => f ? `<dt>${f.art === 'neu' ? 'Neu' : 'Aktualisiert'}</dt><dd>${frischPille(f)} <small>${f.art === 'neu' ? 'seit' : 'am'} ${datumKurz(f.datum)}${f.hinweis ? ' – ' + esc(f.hinweis) : ''}</small></dd>` : '')(frisch(m))}
      <dt>Schwierigkeit</dt><dd><span class="niveau-text" style="--n-farbe:${niveau(m).farbe}">${niveau(m).name}</span></dd>
      <dt>Arbeitsaufwand</dt><dd>${skala(m.aufwand, 5, '🔨')}</dd>
      <dt>Teammitglieder</dt><dd>${teamIcons(m.team)} <small>(${teamText(m.team)})</small></dd>
    </dl>
    ${aktionen ? `<div class="mkopf-aktionen knopf-reihe">${aktionen}</div>` : ''}
  </header>`;
}

function pruefHinweise(m) {
  const h = [];
  if (m.pruefen) h.push(m.pruefen);
  if (m.raster?.pruefen) h.push('Raster: ' + m.raster.pruefen);
  if (m.raster) kriterien(m.raster).forEach(k => { if (k.pruefen && !k.ref) h.push(`Raster · ${k.titel}: ${k.pruefen}`); });
  return h;
}

/* =====================================================================
   METHODENSEITE
   ===================================================================== */
function seiteMethode(id, reiter = 'methode') {
  navigation('');
  const m = methode(id);
  if (!m) { $('#app').innerHTML = `<div class="leer">Diese Methode gibt es nicht (mehr). <a href="#/">Zur Übersicht</a></div>`; return; }
  const rolle = zustand.rolle, refl = reflexionen(id).filter(r => !r.versteckt || rolle !== 'schueler');
  const aktionen = [
    rolle === 'redaktion' ? `<a class="reiter-aktion" href="#/editor/${m.id}"><span aria-hidden="true">✎</span> Bearbeiten</a>` : '',
    `<button class="reiter-aktion" id="pdf" title="${reiter === 'raster' ? 'Bewertungsraster als PDF' : 'Methodenkarte mit Bewertungsraster als PDF'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> PDF</button>`,
  ].join('');
  const reiterHTML = `<nav class="reiter">
    <a href="#/m/${m.id}" class="${reiter === 'methode' ? 'aktiv' : ''}">Methode</a>
    ${m.raster ? `<a href="#/m/${m.id}/raster" class="${reiter === 'raster' ? 'aktiv' : ''}">Bewertungsraster</a>` : ''}
    <a href="#/m/${m.id}/reflexion" class="${reiter === 'reflexion' ? 'aktiv' : ''}">Reflexion <span class="zahl">${refl.length}</span></a>
    <span class="reiter-platz"></span>${aktionen}</nav>`;

  let hauptteil = '';
  if (reiter === 'methode') hauptteil = inhaltMethode(m);
  else if (reiter === 'raster' && m.raster) hauptteil = `<div id="raster-bereich"></div>`;
  else hauptteil = `<div id="refl-bereich"></div>`;

  $('#app').innerHTML = `<a class="zurueck" href="#/">← Alle Methoden</a>
    ${rolle === 'redaktion' && pruefHinweise(m).length ? `<div class="redaktion-hinweise"><b>Redaktion: bei der Übertragung geändert – bitte prüfen</b><ul>${pruefHinweise(m).map(h => `<li>${esc(h)}</li>`).join('')}</ul></div>` : ''}
    ${kopfHTML(m)}${reiterHTML}${hauptteil}`;

  $('#pdf').addEventListener('click', () => druckeMethode(m, reiter === 'raster'));
  if (reiter === 'raster' && m.raster) rasterAnsicht(m);
  if (reiter === 'reflexion') reflexionAnsicht(m);
  $$('.lernkarte').forEach(k => { const t = () => k.classList.toggle('umgedreht'); k.addEventListener('click', t); k.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } }); });
}

function inhaltMethode(m) {
  const verwandt = (m.verwandt || []).map(methode).filter(Boolean);
  const s = schnitt(m.id);
  return `<div class="spalten"><div>${bausteineHTML(m)}</div>
    <aside class="seitenleiste">
      ${m.raster ? `<div class="kasten"><h4>Bewertung</h4><p style="margin:0 0 10px;font-size:14px;color:var(--text-2)">Fachkompetenz ${m.raster.gewichte.fach} % · Methodenkompetenz ${m.raster.gewichte.methode} %</p><a class="knopf klein" href="#/m/${m.id}/raster">Raster ansehen</a></div>` : ''}
      <div class="kasten"><h4>Reflexion</h4>${s ? `<div>${sterneHTML(s.wert)} <b>${zahl(s.wert)}</b> <small style="color:var(--text-3)">aus ${s.anzahl}</small></div>` : '<small style="color:var(--text-3)">Noch keine Reflexion.</small>'}
        <a class="knopf klein" style="margin-top:10px" href="#/m/${m.id}/reflexion">${zustand.rolle === 'schueler' ? 'Methode reflektieren' : 'Reflexionen ansehen'}</a></div>
      ${verwandt.length ? `<div class="kasten"><h4>Passt dazu</h4><ul>${verwandt.map(v => `<li><a href="#/m/${v.id}"><span style="font-size:22px">${v.icon}</span><span><b>${esc(v.titel)}</b><br><small style="color:var(--text-3)">${esc(v.untertitel || '')}</small></span></a></li>`).join('')}</ul></div>` : ''}
      ${(m.tags || []).length ? `<div class="kasten"><h4>Stichwörter</h4><div class="tags">${m.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div></div>` : ''}
    </aside></div>`;
}

/* ---------------------------------------------------------------- Raster */
function rasterTabelle(r, opt = {}) {
  const ks = opt.ks || effektiv(r);
  const bereich = (b, name) => {
    const zeilen = ks.map((k, i) => ({ k, i })).filter(x => x.k.bereich === b);
    if (!zeilen.length) return '';
    const anteil = opt.ks ? zeilen.reduce((sum, x) => sum + x.k.prozent, 0) : r.gewichte[b];
    return `<tr class="bereich ${b === 'kolloquium' ? 'kollo' : ''}"><td colspan="7">${name} <span class="gewicht">(${zahl(anteil)} %)</span></td></tr>` +
      zeilen.map(({ k, i }) => {
        const info = opt.info ? opt.info(i) : {};
        const tag = opt.ohneEbene ? '' : `<span class="ebene-tag ${k.ebene}">${k.ebene === 'gruppe' ? 'Gruppe' : 'Einzeln'}</span>`;
        const abw = info.art === 'abweichend' ? `<span class="abw">für diese Person abweichend${opt.druck ? '' : ` <button type="button" data-reset="${i}" title="Wieder den Gruppenwert verwenden">↺ Gruppenwert</button>`}</span>` : '';
        return `<tr data-i="${i}" class="${info.gesperrt ? 'gesperrt' : ''}"><td class="krit">${esc(k.titel)}${opt.redaktion && k.pruefen ? `<span class="pruef-punkt" title="${esc(k.pruefen)}"></span>` : ''}<small>${zahl(k.prozent)} %${k.ref ? ' · Standardblock' : ''}</small>${tag}${abw}</td>
        ${k.stufen.map((t, s) => {
          const gew = opt.wahl && opt.wahl[i] === s;
          const p = opt.punkte && opt.punkte[i];
          let zusatz = '';
          if (gew && istMss() && STUFEN[s].punkte[0]) {
            if (opt.druck || info.art === 'gruppe') zusatz = `<b class="pkt-druck">${p ?? punkteMitte(s)} Punkte</b>`;
            else if (opt.punkte && !info.gesperrt) zusatz = `<span class="pkt-wahl">${[0, 1, 2].map(d => STUFEN[s].punkte[0] - d).map(q => `<button type="button" class="pkt ${p === q ? 'an' : ''}" data-pkt="${q}" data-i="${i}">${q}</button>`).join('')}</span>`;
          }
          return `<td class="zelle ${gew ? 'gewaehlt' : ''} ${gew && info.art === 'gruppe' ? 'geerbt' : ''}" style="--s-farbe:${STUFEN[s].farbe};--s-text:${STUFEN[s].text}" data-s="${s}" ${opt.editierbar ? 'contenteditable="true"' : ''}>${esc(t)}${zusatz}</td>`;
        }).join('')}</tr>`;
      }).join('');
  };
  return `<table class="raster"><thead><tr><th>Kriterium</th>${STUFEN.map(s => `<th class="stufe" style="--s-farbe:${s.farbe};--s-text:${s.text}">${s.name}<small class="stufe-wert">${skalaText(s)}</small></th>`).join('')}</tr></thead>
    <tbody>${bereich('fach', 'Fachkompetenz')}${bereich('methode', 'Methodenkompetenz')}${bereich('kolloquium', 'Mini-Kolloquium')}</tbody></table>`;
}

/* Werte einer Person: eigene Wahl, sonst (bei Gruppenkriterien) der Gruppenwert */
function wertFuer(b, ks, j) {
  const mg = b.mitglieder[j], g = b.gemeinsam, einzel = b.mitglieder.length === 1;
  const wahl = {}, punkte = {}, art = {};
  ks.forEach((k, i) => {
    if (mg.wahl[i] != null) { wahl[i] = mg.wahl[i]; punkte[i] = mg.punkte[i]; art[i] = k.ebene === 'gruppe' && !einzel ? 'abweichend' : 'eigen'; }
    else if (k.ebene === 'gruppe' && !einzel && g.wahl[i] != null) { wahl[i] = g.wahl[i]; punkte[i] = g.punkte[i]; art[i] = 'gruppe'; }
  });
  return { wahl, punkte, art };
}
/* Wo liegt die Inhalte-Checkliste? Bei der Gruppe, wenn „Vollständigkeit“ ein Gruppenkriterium ist */
function inhalteTraeger(b, ks, j) {
  const iP = ks.findIndex(k => k.prozent);
  if (iP < 0) return null;
  return ks[iP].ebene === 'gruppe' && b.mitglieder.length > 1 ? b.gemeinsam : b.mitglieder[j];
}

function rasterAnsicht(m) {
  const lehr = zustand.rolle === 'lehrkraft', red = zustand.rolle === 'redaktion';
  let r = rasterFuer(m);
  let modus = (lehr && zustand.rasterStart) || 'ansehen'; // ansehen | anpassen | bewerten
  zustand.rasterStart = null;
  const eigen = () => !!P.raster(m.id);

  /* ---- Bewertungen: SharePoint-Liste „Bewertungen“ (nur eigene) oder, falls nicht eingerichtet, nur lokal */
  let liste = P.bewertungen(m.id);
  let aktiv = (zustand.bewStart && liste.some(b => b.id === zustand.bewStart) ? zustand.bewStart : liste[0]?.id) || null;
  zustand.bewStart = null;
  const nurLokalInTeams = () => P.imTeams && !P.bewertungenZentral;
  let reiter = liste.find(b => b.id === aktiv)?.mitglieder.length > 1 ? 'gruppe' : 0;
  let formular = modus === 'bewerten' && !liste.length ? 'neu' : null; // null | 'neu' | 'namen'
  const bew = () => liste.find(b => b.id === aktiv);
  const sichere = () => { const b = bew(); if (b) P.speichereBewertung(m.id, b).catch(fehlerToast); };
  const ortText = () => P.bewertungenZentral
    ? 'Bewertungen werden in der SharePoint-Liste „Bewertungen“ der Schule gespeichert. Nur du siehst deine Bewertungen – Schüler:innen und andere Lehrkräfte nicht. Lösche sie, wenn du sie nicht mehr brauchst.'
    : 'Bewertungen werden nur in diesem Browser auf diesem Gerät gespeichert – nicht in SharePoint und nicht in der Cloud. Drucke die Feedbackbögen aus oder sichere sie als PDF und lösche die Bewertung danach.';
  const leer = () => ({ wahl: {}, punkte: {}, abgehakt: [], kommentar: '' });
  const datumText = d => new Date(d).toLocaleDateString('de-DE');
  const bewName = b => b.mitglieder.length === 1
    ? b.mitglieder[0].name + (b.gruppe ? ` (${b.gruppe})` : '')
    : b.gruppe || b.mitglieder.map(x => x.name).join(', ');

  // Formular: Einzel- oder Gruppenbewertung (Eingaben bleiben beim Umschalten erhalten)
  let bfArt = null, bfWerte = null;
  // Übernahme aus HeLP Desk (Konsolidierung): Namen, Gruppe und Inhalte der Lernaufgabe vorbelegen
  let uebInhalte = null, uebText = '';
  if (lehr && modus === 'bewerten' && zustand.uebernahme) {
    const u = zustand.uebernahme; zustand.uebernahme = null;
    formular = 'neu'; bfArt = u.namen.length > 1 ? 'gruppe' : 'einzeln'; bfWerte = { gruppe: u.gruppe, namen: u.namen.join('\n') };
    uebInhalte = u.inhalte.length ? u.inhalte : null;
    uebText = `Aus HeLP Desk${u.titel ? ` · „${u.titel}“` : ''}${uebInhalte ? ` – ${uebInhalte.length} inhaltliche Aspekte kommen als „Festgelegte Inhalte“ in diese Bewertung (dein Raster bleibt, wie es ist).` : ''}`;
  }
  const startFormular = b => {
    const bearbeiten = formular === 'namen' && b;
    const art = bfArt || (bearbeiten ? (b.mitglieder.length > 1 ? 'gruppe' : 'einzeln') : speicher.lies('bewArt', 'einzeln'));
    const w = bfWerte || { gruppe: bearbeiten ? b.gruppe : '', namen: bearbeiten ? b.mitglieder.map(x => x.name).join('\n') : '' };
    const einzelArt = art === 'einzeln';
    return `<div class="kasten bew-start"><h4>${bearbeiten ? (einzelArt ? 'Bewertung bearbeiten' : 'Gruppe bearbeiten') : 'Neue Bewertung'}</h4>
      ${uebText && !bearbeiten ? `<p class="ueb-hinweis">🎤 ${esc(uebText)}</p>` : ''}
      <div class="formular">
        <div class="segment bf-art">${[['einzeln', '👤 Einzelbewertung'], ['gruppe', '👥 Gruppenbewertung']].map(([k, t]) => `<button type="button" class="${art === k ? 'an' : ''}" data-bfart="${k}">${t}</button>`).join('')}</div>
        ${einzelArt
          ? `<label>Name der Schülerin / des Schülers<input type="text" id="bf-namen" value="${esc(w.namen.split('\n')[0] || '')}" placeholder="Vor- und Nachname" autocomplete="off"></label>
        <label>Klasse / Bezeichnung (optional)<input type="text" id="bf-gruppe" value="${esc(w.gruppe)}" placeholder="z. B. 11b"></label>`
          : `<label>Gruppe / Bezeichnung (optional)<input type="text" id="bf-gruppe" value="${esc(w.gruppe)}" placeholder="z. B. Gruppe 3 – 11b"></label>
        <label>Schüler:innen – ein Name pro Zeile<textarea id="bf-namen" rows="5" placeholder="Anna&#10;Ben&#10;Cem">${esc(w.namen)}</textarea></label>
        <small style="color:var(--text-3)">Jede:r bekommt eine eigene Note: Gruppenkriterien bewertest du einmal für alle, Einzelkriterien pro Person.</small>`}
        <div class="knopf-reihe"><button class="knopf primaer" id="bf-ok">${bearbeiten ? 'Übernehmen' : 'Bewertung starten'}</button>${liste.length ? '<button class="knopf geist" id="bf-abbr">Abbrechen</button>' : ''}</div>
        <div class="anonym">🔒 <span>${ortText()}</span></div>
      </div></div>`;
  };

  // In Teams: nicht bewerten (getrennter Speicher, kein Druck) – direkt in den Browser
  const teamsHTML = () => `<div class="kasten bew-teams"><h4>Bewerten im Browser</h4>
      <p>In Teams kann die Methodenbox nicht drucken, und Teams speichert getrennt vom Browser. Damit Gruppe, Namen, Bewertung und Feedbackbögen an einem Ort bleiben, bewertest du im Browser. Die Methode öffnet sich dort direkt im Bewertungsmodus.</p>
      <button class="knopf primaer" id="bew-extern">Im Browser bewerten ↗</button>
      ${liste.length ? `<p class="anonym" style="align-items:center;flex-wrap:wrap">In Teams liegen noch ${liste.length} früher angelegte Bewertung${liste.length > 1 ? 'en' : ''} (${esc(liste.map(bewName).join('; '))}). Sie lassen sich leider nicht in den Browser übertragen. <button class="knopf klein geist" id="bew-teams-weg">Löschen</button></p>` : ''}</div>`;

  const kolloHTML = b => {
    const ko = b.kolloquium || { an: false, gewicht: kolloStandard().gewicht };
    return `<div class="kollo-leiste ${ko.an ? 'an' : ''}">
      <label class="kollo-schalter"><input type="checkbox" id="kollo-an" ${ko.an ? 'checked' : ''}> <b>Mini-Kolloquium</b></label>
      ${ko.an ? `<label class="kollo-gewicht">zählt <input type="number" id="kollo-gewicht" min="5" max="50" step="5" value="${ko.gewicht}"> % der Note</label>
        <label class="kollo-gewicht" title="Wer das eigene Produkt nicht erklären kann, wird nicht durch ein gutes Produkt gerettet">Kappung: Note höchstens <select id="kollo-kappung">${[[0, '– (aus)'], [1, '1 Note'], [2, '2 Noten']].map(([v, t]) => `<option value="${v}" ${(+ko.kappung || 0) === v ? 'selected' : ''}>${t}</option>`).join('')}</select> besser als das Kolloquium</label>
        <details><summary>Leitfragen</summary><ul>${KOLLO_FRAGEN.map(f => `<li>${esc(f)}</li>`).join('')}</ul></details>`
      : '<span>Kurze Nachfragen pro Person: Hat sie ihr Produkt verstanden? Schützt davor, dass etwas nur mit KI erstellt und nicht gelesen wurde.</span>'}</div>`;
  };

  const bewertenHTML = () => {
    if (nurLokalInTeams()) return teamsHTML();
    const b = bew();
    if (!b || formular) return startFormular(b);
    const R = b.raster, ks = bewKs(b), einzel = b.mitglieder.length === 1;
    if (einzel) reiter = 0; else if (reiter !== 'gruppe' && !b.mitglieder[reiter]) reiter = 'gruppe';
    const gTab = reiter === 'gruppe';
    const anteilG = einzel ? 0 : ks.filter(k => k.ebene === 'gruppe').reduce((sum, k) => sum + k.prozent, 0);
    const istG = k => k.ebene === 'gruppe', istE = k => k.ebene === 'einzeln';
    const personNote = j => { const e = wertFuer(b, ks, j), k = kappe(b, ks, e, noteBerechnen(ks, e.wahl, e.punkte)); return { e, ges: k.n, kapp: k, offen: ks.length - Object.keys(e.wahl).length }; };

    let wahl, punkte, info, ergebnis;
    if (gTab) {
      wahl = b.gemeinsam.wahl; punkte = b.gemeinsam.punkte;
      info = i => ({ gesperrt: ks[i].ebene === 'einzeln' });
      const n = noteBerechnen(ks, wahl, punkte, istG);
      const offen = ks.filter((k, i) => istG(k) && wahl[i] == null).length;
      ergebnis = `<div><small>Gruppenteil</small><div class="note">${teilText(n)}</div></div>
        <div><small>${offen ? `Noch ${offen} ${offen > 1 ? 'Gruppenkriterien' : 'Gruppenkriterium'} offen` : 'Alle Gruppenkriterien bewertet'}</small><br>
        <small>Zählt mit ${zahl(anteilG)} % in die Note jeder Person. Die Einzelkriterien (${zahl(100 - anteilG)} %) bewertest du in den Reitern der Schüler:innen. Eine Gruppennote gibt es nicht.</small></div>`;
    } else {
      const { e, ges, kapp, offen } = personNote(reiter);
      wahl = e.wahl; punkte = e.punkte; info = i => ({ art: e.art[i] });
      const nG = noteBerechnen(ks, wahl, punkte, istG), nE = noteBerechnen(ks, wahl, punkte, istE);
      ergebnis = `<div><small>${istMss() ? 'Punkte' : 'Note'}${einzel ? '' : ` für ${esc(b.mitglieder[reiter].name)}`}</small><div class="note">${noteText(ges)}</div></div>
        <div><small>${offen ? `Noch ${offen} ${offen > 1 ? 'Kriterien' : 'Kriterium'} offen` : 'Alle Kriterien bewertet'}</small><br>
        <small>${einzel ? `Gewichteter Durchschnitt${istMss() ? ` (${teilText(ges)} Punkte)` : ''}.` : `Gruppenkriterien ${zahl(anteilG)} %: ${teilText(nG)} · Einzelkriterien ${zahl(100 - anteilG)} %: ${teilText(nE)}.`}${istMss() ? ' In der gewählten Zelle die genaue Punktzahl antippen.' : ''}</small>${kapp.gekappt ? `<br><small class="kapp-hinweis">⚠ ${kappText(kapp, +b.kolloquium.kappung)}</small>` : ''}</div>`;
    }

    // Checkliste „Festgelegte Inhalte“ – nur in dem Reiter, in dem Vollständigkeit bewertet wird
    const traeger = inhalteTraeger(b, ks, gTab ? 0 : reiter);
    const hier = traeger && (gTab ? traeger === b.gemeinsam : traeger !== b.gemeinsam);
    let inhalte = '';
    if (hier) {
      const inh = R.inhalte || [];
      if (!inh.length) inhalte = `<div class="kasten inhalte-box"><h4>Festgelegte Inhalte</h4><p style="margin:0;font-size:14px;color:var(--text-2)">Trage unter <b>Anpassen</b> die Inhalte ein, die die Schüler:innen erfassen sollen. Dann kannst du sie hier abhaken, und die Methodenbox wählt die Stufe für „Vollständigkeit“ automatisch.</p></div>`;
      else {
        const ab = new Set(traeger.abgehakt), pz = Math.round(ab.size / inh.length * 100);
        inhalte = `<div class="kasten inhalte-box"><h4>Festgelegte Inhalte – erfasst?</h4>
          <div class="inhalte-liste">${inh.map((t, j) => `<label><input type="checkbox" data-inhalt="${j}" ${ab.has(j) ? 'checked' : ''}> ${esc(t)}</label>`).join('')}</div>
          <p class="inhalte-ergebnis">${ab.size} von ${inh.length} Inhalten = <b>${pz} %</b> → Vollständigkeit: <b>${STUFEN[stufeAusProzent(pz)].name}</b>${istMss() ? ` (${punkteAusProzent(pz)} Punkte)` : ''}</p></div>`;
      }
    } else if (traeger && !gTab && (R.inhalte || []).length) {
      inhalte = `<p class="raster-fuss" style="margin:0 0 10px">Die festgelegten Inhalte hakst du im Reiter <b>👥 Gruppe</b> ab.</p>`;
    }

    const reiterLeiste = einzel ? '' : `<div class="segment bew-reiter">
      <button class="${gTab ? 'an' : ''}" data-reiter="gruppe">👥 Gruppe</button>
      ${b.mitglieder.map((x, j) => { const n = personNote(j).ges; return `<button class="${reiter === j ? 'an' : ''}" data-reiter="${j}">${esc(x.name)}<small>${noteText(n)}</small></button>`; }).join('')}</div>`;

    const ziel = gTab ? b.gemeinsam : b.mitglieder[reiter];
    const uebersicht = gTab ? `<div class="kasten"><h4>Übersicht</h4><table class="liste"><thead><tr><th>Name</th><th>${istMss() ? 'Punkte' : 'Note'}</th><th>Offen</th><th>Abweichend</th></tr></thead>
      <tbody>${b.mitglieder.map((x, j) => { const p = personNote(j); return `<tr><td><a href="#" data-reiter="${j}">${esc(x.name)}</a></td><td><b>${noteText(p.ges)}</b></td><td>${p.offen || '–'}</td><td>${Object.values(p.e.art).filter(a => a === 'abweichend').length || '–'}</td></tr>`; }).join('')}</tbody></table></div>` : '';
    const kommentar = `<div class="kasten"><h4>${gTab ? 'Feedback an die ganze Gruppe' : einzel ? 'Feedback' : `Feedback an ${esc(b.mitglieder[reiter].name)}`}</h4>
      <textarea id="bew-kommentar" placeholder="${gTab ? 'Steht auf jedem Feedbackbogen der Gruppe' : 'Was war gut? Was kannst du beim nächsten Mal verbessern?'}">${esc(ziel.kommentar || '')}</textarea></div>`;

    const rasterAlt = JSON.stringify(R) !== JSON.stringify(r);
    return `<div class="bew-kopf">
        <select id="bew-wahl" aria-label="Bewertung auswählen">${liste.map(x => `<option value="${x.id}" ${x.id === aktiv ? 'selected' : ''}>${esc(bewName(x))} · ${datumText(x.datum)}</option>`).join('')}</select>
        <button class="knopf klein" id="bew-neu">+ Neue Bewertung</button>
        <button class="knopf klein geist" id="bew-namen">Namen bearbeiten</button>
        <button class="knopf klein geist" id="bew-loeschen">Löschen</button>
        <span class="platz"></span>
        ${!gTab && !einzel ? `<button class="knopf klein" id="bew-druck-einer">⤓ Bogen ${esc(b.mitglieder[reiter].name)}</button>` : ''}
        <button class="knopf klein primaer" id="bew-druck">⤓ ${einzel ? 'Feedbackbogen' : 'Alle Feedbackbögen'} drucken</button>
      </div>
      ${rasterAlt ? `<div class="bew-hinweis">Das Raster wurde seit Beginn dieser Bewertung geändert. Die Bewertung nutzt noch den alten Stand. <button class="knopf klein" id="bew-raster-neu">Aktuelles Raster übernehmen</button></div>` : ''}
      ${reiterLeiste}
      <div class="ergebnis">${ergebnis}<button class="knopf klein" id="wahl-leeren">Zurücksetzen</button></div>
      ${inhalte}
      ${kolloHTML(b)}
      <div class="raster-wrap">${rasterTabelle(R, { ks, wahl, punkte, info, ohneEbene: einzel })}</div>
      <div class="raster-fuss">${gTab ? 'Hier nur die Gruppenkriterien anklicken – sie gelten für alle Mitglieder. Ausgegraute Zeilen werden einzeln bewertet.' : einzel ? 'Pro Zeile die zutreffende Stufe anklicken.' : 'Einzelkriterien für diese Person anklicken. Gruppenwerte sind blass hinterlegt – ein Klick auf eine andere Stufe bewertet sie für diese Person abweichend.'} ${P.bewertungenZentral ? 'Wird automatisch gespeichert (nur für dich sichtbar).' : 'Gespeichert wird nur in diesem Browser.'}</div>
      <div class="bew-unten">${kommentar}${uebersicht}</div>`;
  };

  const zeichne = () => {
    $('#raster-bereich').className = 'modus-' + modus;
    $('#raster-bereich').innerHTML = `
      <div class="raster-leiste">
        <div class="hinweis">${lehr ? (eigen() ? '✎ Du nutzt eine angepasste Fassung dieses Rasters.' : 'Standardraster der Methodenbox. Gewichte und Texte kannst du für deine Klasse anpassen.') : red ? 'Vorlage aus der Redaktion. Gelbe Punkte = bei der Übertragung geändert.' : 'So wird dein Handlungsprodukt bewertet.'}</div>
        <div class="knopf-reihe">
          <div class="segment" title="Notenskala">${[['noten', 'Noten 1–6'], ['mss', 'MSS 15–0']].map(([k, t]) => `<button class="${zustand.skala === k ? 'an' : ''}" data-skala="${k}">${t}</button>`).join('')}</div>
          ${lehr ? `<div class="segment">${[['ansehen', 'Ansehen'], ['anpassen', 'Anpassen'], ['bewerten', 'Bewerten']].map(([k, t]) => `<button class="${modus === k ? 'an' : ''}" data-modus="${k}">${t}</button>`).join('')}</div>` : ''}
          ${lehr || red ? '<button class="knopf klein" id="csv">CSV</button>' : ''}
          <button class="knopf klein" id="raster-pdf">⤓ Leeres Raster</button>
        </div>
      </div>
      ${!lehr && !red ? `<div class="raster-disclaimer" role="note"><b>ⓘ Hinweis</b> ${SCHUELER_DISCLAIMER}</div>` : ''}
      ${modus === 'bewerten' ? bewertenHTML() : `${modus === 'anpassen' ? gewichtEditor(r) : ''}
      <div class="raster-wrap">${rasterTabelle(r, { editierbar: modus === 'anpassen', redaktion: red })}</div>
      <div class="raster-fuss">${modus === 'anpassen' ? 'Zellen direkt anklicken und Text ändern. ' : ''}<b>Gruppe</b> = gilt für alle im Team, <b>Einzeln</b> = wird für jede Person bewertet. Fachkompetenz-Kriterien stammen aus dem gemeinsamen Standardblock.</div>`}`;
    binde();
  };

  const speichere = () => { P.speichereRaster(m.id, r).catch(fehlerToast); };
  const binde = () => {
    $$('[data-modus]').forEach(b => b.addEventListener('click', () => { modus = b.dataset.modus; if (modus === 'bewerten' && !liste.length) formular = 'neu'; zeichne(); }));
    $$('[data-skala]').forEach(b => b.addEventListener('click', () => { zustand.skala = b.dataset.skala; speicher.schreib('skala', zustand.skala); zeichne(); }));
    $('#csv')?.addEventListener('click', () => csvExport(m, r));
    $('#raster-pdf').addEventListener('click', () => druckeMethode(m, true, r));
    if (modus === 'bewerten') bindeBewerten();
    $('#inhalte-feld')?.addEventListener('input', e => { r.inhalte = e.target.value.split('\n').map(t => t.trim()).filter(Boolean); speichere(); });
    if (modus === 'anpassen') {
      $$('table.raster td.zelle').forEach(td => td.addEventListener('blur', () => {
        const i = +td.parentElement.dataset.i, s = +td.dataset.s, k = r.kriterien[i];
        const neu = td.textContent.trim();
        const alt = (k.stufen || FACH[k.ref].stufen);
        if (neu === alt[s]) return;
        k.stufen = [...alt]; k.stufen[s] = neu; speichere(); toast('Gespeichert');
      }));
      $('#gew-bereich')?.addEventListener('input', e => { r.gewichte.fach = +e.target.value; r.gewichte.methode = 100 - r.gewichte.fach; speichere(); zeichneTeil(); });
      $$('[data-gew]').forEach(inp => inp.addEventListener('input', () => { r.kriterien[+inp.dataset.gew].gewicht = Math.max(0, +inp.value || 0); speichere(); zeichneTeil(); }));
      $$('[data-ebene]').forEach(b => b.addEventListener('click', () => {
        const i = +b.dataset.ebene, k = r.kriterien[i];
        k.ebene = ebeneVon(kriterien(r)[i]) === 'gruppe' ? 'einzeln' : 'gruppe';
        speichere(); const y = scrollY; zeichne(); scrollTo(0, y);
      }));
      $('#raster-reset')?.addEventListener('click', async () => { await P.loescheRaster(m.id).catch(fehlerToast); r = kopie(m.raster); toast('Standardraster wiederhergestellt'); zeichne(); });
    }
  };

  const bindeBewerten = () => {
    if (nurLokalInTeams()) {
      $('#bew-extern')?.addEventListener('click', () => { P.oeffneExtern(`${P.appUrl()}#/m/${m.id}/raster/bewerten`); toast('Die Methodenbox öffnet sich im Browser'); });
      $('#bew-teams-weg')?.addEventListener('click', async () => {
        if (!await frage('Die in Teams angelegten Bewertungen löschen? Das kann nicht rückgängig gemacht werden.', 'Löschen', true)) return;
        for (const x of liste) await P.loescheBewertung(m.id, x.id).catch(fehlerToast);
        liste = []; aktiv = null; zeichne();
      });
      return;
    }
    const neuZeichnen = () => { const y = scrollY; zeichne(); scrollTo(0, y); };
    // Start- / Namensformular
    $$('[data-bfart]').forEach(x => x.addEventListener('click', () => {
      const alt = bfWerte?.namen || '';
      const namenNeu = $('#bf-namen').value;
      // beim Wechsel Gruppe → Einzel bleiben die übrigen Namen gemerkt
      bfWerte = { gruppe: $('#bf-gruppe').value, namen: $('#bf-namen').tagName === 'INPUT' ? [namenNeu, ...alt.split('\n').slice(1)].join('\n') : namenNeu };
      bfArt = x.dataset.bfart; speicher.schreib('bewArt', bfArt); zeichne();
    }));
    $('#bf-ok')?.addEventListener('click', () => {
      const namen = [...new Set($('#bf-namen').value.split('\n').map(t => t.trim()).filter(Boolean))];
      if (!namen.length) namen.push('Schüler:in 1');
      const gruppe = $('#bf-gruppe').value.trim();
      const b = bew();
      if (formular === 'namen' && b) {
        b.gruppe = gruppe;
        b.mitglieder = namen.map(n => b.mitglieder.find(x => x.name === n) || { name: n, ...leer() });
      } else {
        const neu = { id: Date.now().toString(36), gruppe, datum: new Date().toISOString(), raster: kopie(r), kolloquium: kolloStandard(), gemeinsam: leer(), mitglieder: namen.map(n => ({ name: n, ...leer() })) };
        if (uebInhalte) { neu.raster.inhalte = [...uebInhalte]; uebInhalte = null; uebText = ''; }
        liste.unshift(neu); aktiv = neu.id;
      }
      reiter = bew().mitglieder.length > 1 ? 'gruppe' : 0;
      formular = null; bfArt = bfWerte = null; sichere(); zeichne();
    });
    $('#bf-abbr')?.addEventListener('click', () => { formular = null; bfArt = bfWerte = null; uebInhalte = null; uebText = ''; zeichne(); });
    const b = bew();
    if (!b || formular) return;
    const ks = bewKs(b), einzel = b.mitglieder.length === 1;
    const gTab = reiter === 'gruppe';
    const ziel = gTab ? b.gemeinsam : b.mitglieder[reiter];

    $('#bew-wahl').addEventListener('change', e => { aktiv = e.target.value; reiter = bew().mitglieder.length > 1 ? 'gruppe' : 0; zeichne(); });
    $('#bew-neu').addEventListener('click', () => { formular = 'neu'; bfArt = bfWerte = null; zeichne(); });
    $('#bew-namen').addEventListener('click', () => { formular = 'namen'; bfArt = bfWerte = null; zeichne(); });
    $('#bew-loeschen').addEventListener('click', async () => {
      if (!await frage(`Bewertung „${bewName(b)}“ löschen? Das kann nicht rückgängig gemacht werden.`, 'Löschen', true)) return;
      try { await P.loescheBewertung(m.id, b.id); } catch (e) { fehlerToast(e); return; }
      liste = liste.filter(x => x.id !== b.id); aktiv = liste[0]?.id || null; formular = liste.length ? null : 'neu';
      reiter = liste[0] && liste[0].mitglieder.length > 1 ? 'gruppe' : 0; zeichne(); toast('Bewertung gelöscht');
    });
    $('#bew-druck').addEventListener('click', () => druckeFeedback(m, b));
    $('#bew-druck-einer')?.addEventListener('click', () => druckeFeedback(m, b, reiter));
    $('#bew-raster-neu')?.addEventListener('click', async () => {
      const gleich = r.kriterien.length === b.raster.kriterien.length;
      if (!gleich && !await frage('Das Raster hat jetzt andere Kriterien. Die bisherigen Klicks dieser Bewertung werden zurückgesetzt.', 'Übernehmen')) return;
      b.raster = kopie(r);
      if (!gleich) [b.gemeinsam, ...b.mitglieder].forEach(x => { x.wahl = {}; x.punkte = {}; x.abgehakt = []; });
      sichere(); zeichne();
    });
    $$('[data-reiter]').forEach(x => x.addEventListener('click', e => { e.preventDefault(); reiter = x.dataset.reiter === 'gruppe' ? 'gruppe' : +x.dataset.reiter; neuZeichnen(); }));
    $('#bew-kommentar').addEventListener('input', e => { ziel.kommentar = e.target.value; sichere(); });
    const kolloSetzen = neu => { b.kolloquium = { ...(b.kolloquium || kolloStandard()), ...neu }; speicher.schreib('kolloquium', b.kolloquium); sichere(); neuZeichnen(); };
    $('#kollo-an').addEventListener('change', e => {
      kolloSetzen({ an: e.target.checked });
      if (e.target.checked && gTab && !einzel) toast('Das Kolloquium bewertest du im Reiter jeder Person.');
    });
    $('#kollo-kappung')?.addEventListener('change', e => kolloSetzen({ kappung: +e.target.value }));
    $('#kollo-gewicht')?.addEventListener('change', e => kolloSetzen({ gewicht: Math.min(50, Math.max(5, Math.round(+e.target.value || 20))) }));
    $('#wahl-leeren').addEventListener('click', async () => {
      if (!await frage(gTab ? 'Alle Gruppenwerte und abgehakten Inhalte zurücksetzen?' : 'Alle Klicks für diese Person zurücksetzen?', 'Zurücksetzen', true)) return;
      ziel.wahl = {}; ziel.punkte = {}; ziel.abgehakt = []; sichere(); neuZeichnen();
    });
    $$('[data-reset]').forEach(x => x.addEventListener('click', e => { e.stopPropagation(); const i = +x.dataset.reset; delete ziel.wahl[i]; delete ziel.punkte[i]; sichere(); neuZeichnen(); }));
    $$('[data-pkt]').forEach(x => x.addEventListener('click', e => { e.stopPropagation(); ziel.punkte[+x.dataset.i] = +x.dataset.pkt; sichere(); neuZeichnen(); }));
    $$('[data-inhalt]').forEach(cb => cb.addEventListener('change', () => {
      const tr = inhalteTraeger(b, ks, gTab ? 0 : reiter);
      const ab = new Set(tr.abgehakt), j = +cb.dataset.inhalt;
      cb.checked ? ab.add(j) : ab.delete(j);
      tr.abgehakt = [...ab].sort((x, y) => x - y);
      const iP = ks.findIndex(k => k.prozent);
      const pz = Math.round(ab.size / b.raster.inhalte.length * 100);
      tr.wahl[iP] = stufeAusProzent(pz); tr.punkte[iP] = punkteAusProzent(pz);
      sichere(); neuZeichnen();
    }));
    $$('table.raster td.zelle').forEach(td => td.addEventListener('click', () => {
      const tr = td.parentElement;
      if (tr.classList.contains('gesperrt')) { toast('Dieses Kriterium wird einzeln bewertet – im Reiter der Person.'); return; }
      const i = +tr.dataset.i, s = +td.dataset.s;
      if (!gTab && !einzel && ks[i].ebene === 'gruppe') {
        // Gruppenkriterium für eine Person: nur abweichend setzen oder zurück zum Gruppenwert
        if (ziel.wahl[i] === s) { delete ziel.wahl[i]; delete ziel.punkte[i]; }
        else if (ziel.wahl[i] == null && b.gemeinsam.wahl[i] === s) return;
        else { ziel.wahl[i] = s; ziel.punkte[i] = punkteMitte(s); }
      } else if (ziel.wahl[i] === s) { delete ziel.wahl[i]; delete ziel.punkte[i]; }
      else { ziel.wahl[i] = s; ziel.punkte[i] = punkteMitte(s); }
      sichere(); neuZeichnen();
    }));
  };

  // Nur Tabelle und Prozentangaben neu zeichnen (Fokus im Eingabefeld bleibt)
  const zeichneTeil = () => {
    $('.raster-wrap').innerHTML = rasterTabelle(r, { editierbar: true });
    const ks = effektiv(r);
    $$('[data-eff]').forEach(el => { el.textContent = zahl(ks[+el.dataset.eff].prozent) + ' %'; });
    $('#bereich-anzeige').textContent = `Fach ${r.gewichte.fach} % · Methode ${r.gewichte.methode} %`;
    $$('table.raster td.zelle').forEach(td => td.addEventListener('blur', () => {
      const i = +td.parentElement.dataset.i, s = +td.dataset.s, k = r.kriterien[i];
      const alt = (k.stufen || FACH[k.ref].stufen); const neu = td.textContent.trim();
      if (neu !== alt[s]) { k.stufen = [...alt]; k.stufen[s] = neu; speichere(); toast('Gespeichert'); }
    }));
  };
  zeichne();
}

/* ---------------------------------------------------------------- Feedbackbögen drucken */
async function druckeFeedback(m, b, nur) {
  if (P.imTeams) {
    // In Teams kein Druck: Bewertung sichern und im Browser öffnen (dort aus SharePoint geladen)
    if (!P.bewertungenZentral) { toast('In Teams kann nicht gedruckt werden – öffne die Methodenbox im Browser.'); return; }
    try { await P.bewertungenSichern(); } catch (e) { fehlerToast(e); return; }
    P.oeffneExtern(`${P.appUrl()}#/m/${m.id}/raster/bewerten/${b.id}`);
    toast('Die Bewertung öffnet sich im Browser – dort auf „Drucken“ klicken');
    return;
  }
  const ks = bewKs(b), R = b.raster, einzel = b.mitglieder.length === 1;
  const anteilG = einzel ? 0 : ks.filter(k => k.ebene === 'gruppe').reduce((sum, k) => sum + k.prozent, 0);
  const fuss = `<div class="d-fuss"><span>HeLP Methodenbox 2.0 · Feedback ${esc(m.titel)}</span><span>Bewertet am ${new Date(b.datum).toLocaleDateString('de-DE')}</span></div>`;
  const bogen = j => {
    const mg = b.mitglieder[j], e = wertFuer(b, ks, j);
    const kapp = kappe(b, ks, e, noteBerechnen(ks, e.wahl, e.punkte)), ges = kapp.n, offen = ks.length - Object.keys(e.wahl).length;
    const nG = noteBerechnen(ks, e.wahl, e.punkte, k => k.ebene === 'gruppe'), nE = noteBerechnen(ks, e.wahl, e.punkte, k => k.ebene === 'einzeln');
    const andere = b.mitglieder.filter((x, k) => k !== j).map(x => x.name).join(', ');
    const tr = inhalteTraeger(b, ks, j), ab = new Set(tr?.abgehakt || []);
    const inhalte = tr && R.inhalte?.length ? `<div class="d-inhalte"><b>Festgelegte Inhalte</b> (${ab.size} von ${R.inhalte.length} erfasst): ${R.inhalte.map((t, k) => `<span>${ab.has(k) ? '☑' : '☐'} ${esc(t)}</span>`).join('')}</div>` : '';
    const komm = [[einzel ? '' : 'Feedback an die Gruppe', einzel ? '' : b.gemeinsam.kommentar], [einzel ? 'Feedback' : `Feedback an ${mg.name}`, mg.kommentar]]
      .filter(([, t]) => t && t.trim()).map(([l, t]) => `<div class="fb-kommentar"><b>${esc(l)}</b>${esc(t.trim())}</div>`).join('');
    return `<section class="d-raster d-feedback">
      <div class="fb-kopf"><div><h2>Feedback: ${esc(m.titel)}</h2>
        <div class="d-untertitel"><b>${esc(mg.name)}</b>${b.gruppe ? ` · ${esc(b.gruppe)}` : ''}${andere ? ` · mit ${esc(andere)}` : ''}</div>
        ${einzel ? '' : `<div class="fb-teile">Gruppenkriterien (${zahl(anteilG)} %): ${teilText(nG)} · Einzelkriterien (${zahl(100 - anteilG)} %): ${teilText(nE)}</div>`}
        ${kapp.gekappt ? `<div class="fb-teile">${kappText(kapp, +b.kolloquium.kappung)}</div>` : ''}</div>
        <div class="fb-note"><small>${istMss() ? 'Punkte' : 'Note'}</small><b>${noteText(ges)}</b>${offen ? `<small>${offen} ${offen > 1 ? 'Kriterien' : 'Kriterium'} nicht bewertet</small>` : ''}</div></div>
      ${rasterTabelle(R, { ks, wahl: e.wahl, punkte: e.punkte, druck: true, ohneEbene: einzel, info: i => ({ art: e.art[i] }) })}
      ${inhalte}${komm}${fuss}</section>`;
  };
  const idx = nur == null ? b.mitglieder.map((x, j) => j) : [nur];
  $('#druck').innerHTML = idx.map(bogen).join('');
  setTimeout(() => window.print(), 50);
}

function gewichtEditor(r) {
  const ks = effektiv(r);
  const zeilen = b => ks.map((k, i) => ({ k, i })).filter(x => x.k.bereich === b).map(({ k, i }) =>
    `<div class="gew-zeile"><span>${esc(k.titel)}</span><button type="button" class="ebene-knopf ${k.ebene}" data-ebene="${i}" title="Umschalten: Gruppen- oder Einzelleistung">${k.ebene === 'gruppe' ? '👥 Gruppe' : '👤 Einzeln'}</button><input type="number" min="0" step="1" value="${r.kriterien[i].gewicht}" data-gew="${i}" aria-label="Anteil ${esc(k.titel)}"><span class="eff" data-eff="${i}">${zahl(k.prozent)} %</span></div>`).join('');
  return `<div class="kasten" style="margin-bottom:14px"><h4>Festgelegte Inhalte</h4>
      <p style="margin:0 0 8px;font-size:14px;color:var(--text-2)">Was sollen die Schüler:innen erfassen? Ein Inhalt pro Zeile. Beim Bewerten hakst du ab, was vorkommt – daraus ergibt sich die Stufe für „Vollständigkeit“ (ab 90 % sehr gut, ab 80 % gut, ab 65 % befriedigend, ab 50 % ausreichend, ab 30 % mangelhaft).</p>
      <div class="feld" style="margin:0"><textarea id="inhalte-feld" rows="5" placeholder="z. B.&#10;Definition Marketing-Mix&#10;Die 4 P&#10;Beispiel aus dem Einzelhandel">${esc((r.inhalte || []).join('\n'))}</textarea></div></div>
    <div class="gewicht-editor">
    <div class="kasten"><h4>Verhältnis der Bereiche</h4>
      <div class="bereich-regler"><span>Fach</span><input type="range" id="gew-bereich" min="0" max="100" step="5" value="${r.gewichte.fach}"><span>Methode</span></div>
      <p id="bereich-anzeige" style="margin:10px 0 0;font-weight:600">Fach ${r.gewichte.fach} % · Methode ${r.gewichte.methode} %</p>
      <p style="margin:12px 0 0;font-size:13px;color:var(--text-2)"><b>👥 Gruppe / 👤 Einzeln:</b> Gruppenkriterien bewertest du einmal für alle, Einzelkriterien für jede Person. So bekommt jede:r eine eigene Note.</p>
      <button class="knopf klein geist" id="raster-reset" style="margin-top:10px">↺ Standardraster wiederherstellen</button></div>
    <div class="kasten"><h4>Fachkompetenz – Anteile</h4>${zeilen('fach')}</div>
    <div class="kasten"><h4>Methodenkompetenz – Anteile</h4>${zeilen('methode')}</div>
  </div>`;
}

/* CSV: Semikolon + BOM, damit Excel/Numbers Umlaute richtig lesen.
   Die exakten Importformate von iDoceo und Teams Assignments sind noch
   abzugleichen – dafür je eine Beispieldatei aus beiden Programmen nötig. */
function csvExport(m, r) {
  const ks = effektiv(r);
  const zelle = v => /[;"\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
  const zeilen = [['Bereich', 'Kriterium', 'Gewichtung (%)', ...STUFEN.map(s => `${s.name} (${skalaText(s)})`)]];
  ks.forEach(k => zeilen.push([k.bereich === 'fach' ? 'Fachkompetenz' : 'Methodenkompetenz', k.titel, zahl(k.prozent, 2), ...k.stufen]));
  herunterladen(`Bewertungsraster_${m.titel.replace(/\W+/g, '_')}.csv`, '﻿' + zeilen.map(z => z.map(zelle).join(';')).join('\r\n'), 'text/csv;charset=utf-8');
  toast('CSV heruntergeladen');
}

/* ---------------------------------------------------------------- Reflexion */
function reflexionAnsicht(m) {
  const rolle = zustand.rolle;
  const alle = reflexionen(m.id);
  const sichtbar = alle.filter(r => !r.versteckt);
  const s = schnitt(m.id);
  const vert = [5, 4, 3, 2, 1].map(n => [n, sichtbar.filter(r => r.sterne === n).length]);
  const max = Math.max(1, ...vert.map(v => v[1]));
  const klassen = [...new Set(alle.map(r => r.klasse))].sort();
  let sterne = 0;

  const formular = `<div class="kasten" id="refl-form"><h4>Deine Reflexion</h4>
    <div class="formular">
      <label>Wie hilfreich war die Methode für dich?<div class="stern-wahl" role="radiogroup" aria-label="Sterne">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-st="${i}" aria-label="${i} Sterne">★</button>`).join('')}</div></label>
      <label>Was hat gut geklappt?<textarea id="rf-gut" rows="3" placeholder="z. B. Die Arbeitsteilung im Team …"></textarea></label>
      <label>Dein Tipp für andere<textarea id="rf-tipp" rows="2" placeholder="Was sollten andere beim nächsten Mal wissen?"></textarea></label>
      <div class="knopf-reihe"><button class="knopf primaer" id="rf-senden">Reflexion abgeben</button></div>
      <div class="anonym">🔒 <span>Andere sehen deinen Eintrag nur anonym. Deine Lehrkraft sieht deinen Namen.</span></div>
    </div></div>`;

  const eintraege = rolle === 'schueler'
    ? sichtbar.filter(r => r.gut || r.tipp).map(r => `<div class="tipp-eintrag"><div class="kopfzeile"><span>${sterneHTML(r.sterne)}</span><span>${new Date(r.datum).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}</span></div>
        ${r.gut ? `<p><span class="lbl">Gut</span>${esc(r.gut)}</p>` : ''}${r.tipp ? `<p><span class="lbl">Tipp</span>${esc(r.tipp)}</p>` : ''}</div>`).join('')
    : '';

  const tabelle = rolle !== 'schueler' ? `<div class="kasten" style="overflow-x:auto">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px"><h4 style="margin:0">Einträge${rolle === 'lehrkraft' ? ' deiner Klassen' : ''}</h4>
        <div class="feld" style="margin:0;flex-direction:row;align-items:center;gap:8px">Klasse <select id="rf-klasse" style="width:auto"><option value="">Alle</option>${klassen.map(k => `<option>${esc(k)}</option>`).join('')}</select></div></div>
      <table class="liste"><thead><tr><th>Name</th><th>Klasse</th><th>Sterne</th><th>Gut / Tipp</th>${rolle === 'redaktion' ? '<th></th>' : ''}</tr></thead><tbody id="rf-zeilen"></tbody></table>
      <div class="anonym">${rolle === 'lehrkraft' ? '👁 Namen siehst nur du als Lehrkraft. Schülerinnen und Schüler sehen alle Einträge anonym.' : '🛡 Ausgeblendete Einträge sind für Schülerinnen und Schüler unsichtbar und zählen nicht in den Schnitt.'}</div></div>` : '';

  $('#refl-bereich').innerHTML = `<div class="refl-raster">
    <div style="display:flex;flex-direction:column;gap:14px">
      <div class="kasten refl-zusammen"><h4>Zusammenfassung</h4>
        ${s ? `<div style="display:flex;align-items:baseline;gap:10px"><span class="gross">${zahl(s.wert)}</span>${sterneHTML(s.wert)}</div><small style="color:var(--text-3)">aus ${s.anzahl} Reflexion${s.anzahl > 1 ? 'en' : ''}</small>
        <div class="verteilung">${vert.map(([n, c]) => `<div><span>${n}★</span><span class="balken"><i style="width:${c / max * 100}%"></i></span><span>${c}</span></div>`).join('')}</div>` : '<p style="color:var(--text-3)">Noch keine Reflexion zu dieser Methode.</p>'}
      </div>
      ${rolle === 'schueler' ? formular : ''}
    </div>
    <div>${rolle === 'schueler' ? `<h3 style="margin:0 0 12px;font-size:20px">Tipps von anderen</h3><div class="tipp-liste">${eintraege || '<div class="leer">Noch keine Tipps – sei die oder der Erste!</div>'}</div>` : tabelle}</div>
  </div>`;

  if (rolle === 'schueler') {
    $$('[data-st]').forEach(b => b.addEventListener('click', () => { sterne = +b.dataset.st; $$('[data-st]').forEach(x => x.classList.toggle('an', +x.dataset.st <= sterne)); }));
    $('#rf-senden').addEventListener('click', async () => {
      if (!sterne) { toast('Bitte zuerst Sterne vergeben'); return; }
      $('#rf-senden').disabled = true;
      try { await P.sendeReflexion({ methode: m.id, sterne, gut: $('#rf-gut').value.trim(), tipp: $('#rf-tipp').value.trim() }); }
      catch (e) { $('#rf-senden').disabled = false; fehlerToast(e); return; }
      toast('Danke für deine Reflexion!'); seiteMethode(m.id, 'reflexion');
    });
  } else {
    const zeichneZeilen = () => {
      const k = $('#rf-klasse').value;
      $('#rf-zeilen').innerHTML = alle.filter(r => !k || r.klasse === k).map(r => `<tr style="${r.versteckt ? 'opacity:.45' : ''}"><td>${esc(r.name)}</td><td>${esc(r.klasse)}</td><td>${sterneHTML(r.sterne)}</td>
        <td>${r.gut ? `<div><span class="lbl" style="color:var(--text-3);font-size:11px">GUT</span> ${esc(r.gut)}</div>` : ''}${r.tipp ? `<div><span style="color:var(--text-3);font-size:11px">TIPP</span> ${esc(r.tipp)}</div>` : ''}</td>
        ${rolle === 'redaktion' ? `<td><button class="knopf klein geist" data-verst="${r.id}">${r.versteckt ? 'Einblenden' : 'Ausblenden'}</button></td>` : ''}</tr>`).join('') || '<tr><td colspan="5" style="color:var(--text-3)">Keine Einträge.</td></tr>';
      $$('[data-verst]').forEach(b => b.addEventListener('click', async () => {
        const r = alle.find(x => String(x.id) === b.dataset.verst);
        b.disabled = true;
        try { await P.setzeVersteckt(r.id, !r.versteckt); } catch (e) { fehlerToast(e); }
        seiteMethode(m.id, 'reflexion');
      }));
    };
    $('#rf-klasse').addEventListener('change', zeichneZeilen); zeichneZeilen();
  }
}

/* =====================================================================
   PDF / DRUCK
   ===================================================================== */
function druckeMethode(m, mitRaster, r, ohneDialog) {
  r = r || rasterFuer(m);
  const nurRaster = mitRaster && location.hash.includes('/raster');
  if (ohneDialog) { fuelleDruck(m, false, r); return; }
  if (P.imTeams) {
    P.oeffneExtern(`${P.appUrl()}#/drucken/${m.id}${nurRaster ? '/raster' : ''}`);
    toast('Die Druckansicht öffnet sich im Browser');
    return;
  }
  fuelleDruck(m, nurRaster, r);
  // Bilder (Logo) laden lassen, dann drucken
  const bild = $('#druck img');
  const los = () => setTimeout(() => window.print(), 50);
  if (bild && !bild.complete) bild.addEventListener('load', los, { once: true }); else los();
}
function fuelleDruck(m, nurRaster, r) {
  const kopf = `<header class="d-kopf">
      <div class="d-titel">${blattSVG(m, 'd-blatt')}<div><h1>${esc(m.titel)}</h1><div class="untertitel">${esc(m.untertitel || '')}</div></div></div>
      <img class="logo" src="assets/logo.svg" alt="HeLP">
      <dl><dt>… eignet sich für</dt><dd>${esc(m.eignetSich)}</dd>
        <dt>Schwierigkeit</dt><dd><span class="niveau-text" style="--n-farbe:${niveau(m).farbe}">${niveau(m).name}</span></dd>
        <dt>Arbeitsaufwand</dt><dd>${skala(m.aufwand, 5, '🔨')}</dd><dt>Teammitglieder</dt><dd>${teamIcons(m.team)} <span class="d-klein">(${teamText(m.team)})</span></dd></dl></header>`;
  const verwandt = (m.verwandt || []).map(methode).filter(Boolean).map(v => v.titel).join(' · ');
  const fuss = `<div class="d-fuss"><span>HeLP Methodenbox 2.0 · ${esc(m.titel)}</span><span>Stand ${new Date().toLocaleDateString('de-DE')}</span></div>`;
  const raster = r ? `<section class="d-raster"><h2>Bewertungsraster ${esc(m.titel)}</h2>
      <div class="d-untertitel">Fachkompetenz ${zahl(r.gewichte.fach)} % · Methodenkompetenz ${zahl(r.gewichte.methode)} %</div>
      ${zustand.rolle === 'schueler' ? `<div class="d-disclaimer">${SCHUELER_DISCLAIMER}</div>` : ''}
      ${rasterTabelle(r)}${r.inhalte?.length ? `<div class="d-inhalte"><b>Festgelegte Inhalte</b> (Anteil erfasst → Stufe „Vollständigkeit“): ${r.inhalte.map(t => `<span>☐ ${esc(t)}</span>`).join('')}</div>` : ''}<div class="raster-fuss">Name: ______________________ &nbsp; Klasse: ________ &nbsp; Datum: __________ &nbsp; Note: ______</div>${fuss}</section>` : '';
  $('#druck').innerHTML = `${nurRaster ? '' : `${kopf}<div class="d-inhalt">${bausteineHTML(m)}${verwandt ? `<div class="verwandt">Passt dazu: ${esc(verwandt)}</div>` : ''}${r ? '' : fuss}</div>`}
    ${raster}`;
}

/* =====================================================================
   REDAKTIONS-EDITOR
   ===================================================================== */
const SCHEMA = {
  text:     { name: 'Textabschnitt', felder: [['titel', 'zeile', 'Überschrift (optional)'], ['text', 'md', 'Text']] },
  schritte: { name: 'Schritte', felder: [['titel', 'zeile', 'Überschrift'], ['schritte', 'liste', 'Schritt', [['titel', 'zeile', 'Titel'], ['text', 'md', 'Text'], ['warum', 'md', 'Warum? – Begründung für die Lernenden (optional)']]]] },
  tools:    { name: 'Tool-Kacheln', felder: [['titel', 'zeile', 'Überschrift'], ['tools', 'liste', 'Tool', [['name', 'zeile', 'Name'], ['plus', 'zeilen', '✅ Vorteile (eine pro Zeile)'], ['achtung', 'zeilen', '❗ Achtung (eine pro Zeile)'], ['tipp', 'zeile', '💡 Tipp']]]] },
  tipp:     { name: 'Tipp-Kasten', felder: [['titel', 'zeile', 'Überschrift'], ['text', 'md', 'Text']] },
  merke:    { name: 'Merke-Kasten', felder: [['titel', 'zeile', 'Überschrift'], ['text', 'md', 'Text']] },
  achtung:  { name: 'Achtung-Kasten', felder: [['titel', 'zeile', 'Überschrift'], ['text', 'md', 'Text']] },
  auftrag:  { name: 'Arbeitsauftrag', felder: [['text', 'md', 'Auftrag']] },
  zitat:    { name: 'Zitat', felder: [['text', 'md', 'Zitat'], ['quelle', 'zeile', 'Quelle']] },
  video:    { name: 'Video (YouTube, eingebettet)', felder: [['titel', 'zeile', 'Überschrift'], ['url', 'zeile', 'YouTube-Adresse (https://…)'], ['untertitel', 'zeile', 'Titel für den Druck (optional)'], ['text', 'md', 'Hinweis/Auftrag zum Video (optional)']] },
  links:    { name: 'Links & Videos (mit QR)', felder: [['titel', 'zeile', 'Überschrift'], ['links', 'liste', 'Link', [['titel', 'zeile', 'Titel'], ['url', 'zeile', 'Adresse (https://…)']]]] },
  tabelle:  { name: 'Tabelle', felder: [['titel', 'zeile', 'Überschrift'], ['kopf', 'zellen1', 'Kopfzeile (Spalten mit | trennen)'], ['zeilen', 'zellen', 'Zeilen (eine pro Zeile, Spalten mit | trennen)']] },
  bild:     { name: 'Bild', felder: [['titel', 'zeile', 'Überschrift'], ['src', 'zeile', 'Bildadresse (https://… oder assets/…)'], ['alt', 'zeile', 'Beschreibung für Screenreader'], ['unterschrift', 'zeile', 'Bildunterschrift'], ['pdf', 'zeile', 'PDF-Version (optional)']] },
  karte:    { name: 'Lernkarte', felder: [['vorne', 'zeile', 'Vorderseite'], ['hinten', 'zeile', 'Rückseite']] },
  cornell:  { name: 'Cornell-Schema', felder: [] },
  kanban:   { name: 'Kanban-Board', felder: [['spalten', 'json', 'Spalten (JSON)']] },
  rollen:   { name: 'Rollen', felder: [['rollen', 'liste', 'Rolle', [['titel', 'zeile', 'Rolle'], ['wer', 'zeile', 'Wer'], ['text', 'md', 'Aufgabe']]]] },
};
const NEUE_BAUSTEINE = ['text', 'schritte', 'tools', 'tipp', 'merke', 'achtung', 'auftrag', 'zitat', 'video', 'links', 'tabelle', 'bild', 'karte'];

const pfadLesen = (o, p) => p.split('.').reduce((a, k) => a?.[k], o);
function pfadSetzen(o, p, v) { const t = p.split('.'); const l = t.pop(); t.reduce((a, k) => a[k], o)[l] = v; }

function seiteEditor(id) {
  if (zustand.rolle !== 'redaktion') { $('#app').innerHTML = `<div class="leer">Der Editor ist nur für die Redaktion. Oben rechts auf <b>Redaktion</b> umschalten.</div>`; navigation(''); return; }
  navigation(id === 'neu' ? 'neu' : '');
  const vorlage = id === 'neu' ? { id: '', titel: 'Neue Methode', untertitel: '', icon: '🧰', kategorie: 'produkt', kurz: '', eignetSich: '', aufwand: 2, niveau: 1, team: { min: 1, max: 4 }, tags: [], bloecke: [{ typ: 'text', titel: '', text: '' }], verwandt: [], raster: null } : methode(id);
  if (!vorlage) { location.hash = '#/'; return; }
  const d = kopie(vorlage);
  const istGeaendert = id !== 'neu' && P.istGeaendert(id);
  let offenRaster = new Set();

  const feldHTML = (pfad, art, label, extra) => {
    const v = pfadLesen(d, pfad);
    if (art === 'zeile') return `<label class="feld">${label}<input type="text" data-pfad="${pfad}" data-art="zeile" value="${esc(v ?? '')}"></label>`;
    if (art === 'md') return `<label class="feld">${label}<textarea data-pfad="${pfad}" data-art="md" rows="${Math.min(10, Math.max(3, String(v || '').split('\n').length + 1))}">${esc(v ?? '')}</textarea></label>`;
    if (art === 'zeilen') return `<label class="feld">${label}<textarea data-pfad="${pfad}" data-art="zeilen" rows="3">${esc((v || []).join('\n'))}</textarea></label>`;
    if (art === 'zellen1') return `<label class="feld">${label}<input type="text" data-pfad="${pfad}" data-art="zellen1" value="${esc((v || []).join(' | '))}"></label>`;
    if (art === 'zellen') return `<label class="feld">${label}<textarea data-pfad="${pfad}" data-art="zellen" rows="4">${esc((v || []).map(z => z.join(' | ')).join('\n'))}</textarea></label>`;
    if (art === 'json') return `<label class="feld">${label}<textarea data-pfad="${pfad}" data-art="json" rows="8" style="font-family:ui-monospace,Menlo,monospace;font-size:12px">${esc(JSON.stringify(v, null, 2))}</textarea></label>`;
    if (art === 'liste') {
      const [name, unter] = [label, extra];
      return `<div class="unterliste">${(v || []).map((_, i) => `<div class="unter-eintrag"><div class="zeilenkopf"><span>${name} ${i + 1}</span><span>
          <button class="ikon-knopf" data-akt="hoch" data-liste="${pfad}" data-i="${i}" title="Nach oben">↑</button><button class="ikon-knopf" data-akt="runter" data-liste="${pfad}" data-i="${i}" title="Nach unten">↓</button><button class="ikon-knopf" data-akt="weg" data-liste="${pfad}" data-i="${i}" title="Entfernen">✕</button></span></div>
          ${unter.map(([f, a, l]) => feldHTML(`${pfad}.${i}.${f}`, a, l)).join('')}</div>`).join('')}
        <button class="knopf klein" data-akt="neu-eintrag" data-liste="${pfad}" data-vorlage='${esc(JSON.stringify(Object.fromEntries(unter.map(([f, a]) => [f, a === 'zeilen' ? [] : '']))))}'>+ ${name}</button></div>`;
    }
    return '';
  };

  const rasterEditor = () => {
    if (!d.raster) return `<p style="color:var(--text-2);font-size:14px;margin:0 0 10px">Diese Methode hat kein Bewertungsraster (z. B. Lern- oder Organisationsmethode).</p><button class="knopf klein" data-akt="raster-an">+ Bewertungsraster anlegen</button>`;
    const r = mitQuellen(d.raster);
    const refs = new Set(r.kriterien.filter(k => k.ref).map(k => k.ref));
    return `<div class="feld-reihe">${feldHTML('raster.gewichte.fach', 'zeile', 'Fachkompetenz (%)')}${feldHTML('raster.gewichte.methode', 'zeile', 'Methodenkompetenz (%)')}</div>
      <div class="feld">Fachkompetenz aus dem Standardblock</div>
      ${window.FACH_STANDARD.map(f => `<label style="display:flex;gap:8px;align-items:center;font-size:14px;margin-bottom:4px"><input type="checkbox" data-akt="fach-ref" data-ref="${f.id}" ${refs.has(f.id) ? 'checked' : ''}> ${esc(f.titel)}</label>`).join('')}
      <div class="feld" style="margin-top:12px">Methodenkompetenz – eigene Kriterien</div>
      ${r.kriterien.map((k, i) => k.ref ? '' : `<details class="baustein" data-key="k${i}" ${offenRaster.has('k' + i) ? 'open' : ''}><summary><span class="typ">Kriterium</span><span class="titel">${esc(k.titel || 'Ohne Titel')}</span>
          <button class="ikon-knopf" data-akt="krit-weg" data-i="${i}" title="Entfernen">✕</button></summary><div class="baustein-innen">
          <div class="feld-reihe">${feldHTML(`raster.kriterien.${i}.titel`, 'zeile', 'Kriterium')}${feldHTML(`raster.kriterien.${i}.gewicht`, 'zeile', 'Anteil')}</div>
          <div class="stufen-felder">${STUFEN.map((s, j) => `<label class="feld"><span><i style="background:${s.farbe}"></i>${s.name}</span><textarea data-pfad="raster.kriterien.${i}.stufen.${j}" data-art="md" rows="2">${esc(k.stufen?.[j] || '')}</textarea></label>`).join('')}</div>
          ${k.pruefen ? `<div class="redaktion-hinweise" style="margin:8px 0 0">${esc(k.pruefen)} <button class="knopf klein geist" data-akt="pruef-ok" data-i="${i}">✓ Geprüft</button></div>` : ''}
        </div></details>`).join('')}
      <button class="knopf klein" data-akt="krit-neu">+ Kriterium</button>
      <button class="knopf klein geist" data-akt="raster-aus" style="margin-left:6px">Raster entfernen</button>`;
  };

  const zeichne = () => {
    const offen = new Set($$('.editor-form details[open]').map(x => x.dataset.key));
    offenRaster = offen;
    $('#app').innerHTML = `<a class="zurueck" href="${id === 'neu' ? '#/' : '#/m/' + id}">← ${id === 'neu' ? 'Abbrechen' : 'Zurück zur Methode'}</a>
      <div class="raster-leiste"><h2 style="font-size:28px;font-weight:400">${id === 'neu' ? 'Neue Methode' : `${esc(vorlage.titel)} <span style="color:var(--text-3)">bearbeiten</span>`}</h2>
        <div class="knopf-reihe">${istGeaendert ? '<button class="knopf geist klein" id="ed-verwerfen">↺ Auf Original zurücksetzen</button>' : ''}<button class="knopf klein" id="ed-json">JSON exportieren</button><button class="knopf primaer" id="ed-speichern">Veröffentlichen</button></div></div>
      <div class="editor">
        <div class="editor-form">
          <div class="abschnitt"><h3>Kopf</h3>
            <div class="feld-reihe" style="grid-template-columns:80px 1fr">${feldHTML('icon', 'zeile', 'Symbol')}${feldHTML('titel', 'zeile', 'Titel')}</div>
            ${feldHTML('untertitel', 'zeile', 'Untertitel')}
            ${feldHTML('kurz', 'zeile', 'Kurzbeschreibung (Karte in der Übersicht)')}
            ${feldHTML('eignetSich', 'md', '… eignet sich für')}
            <div class="kasten ed-frisch">
              <label style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" id="ed-aktualisiert" ${id === 'neu' ? 'disabled' : ''}> <span>Beim Veröffentlichen als „aktualisiert“ markieren</span></label>
              <small>${id === 'neu' ? 'Neue Methoden erscheinen automatisch 30 Tage lang als „Neu“ und im Fähnchen auf der Startseite.' : `Erscheint dann 30 Tage lang als „↻ Aktualisiert“ und im Fähnchen auf der Startseite. Nur bei echten inhaltlichen Änderungen nutzen, nicht bei Tippfehlern.${d.aktualisiert ? ` Zuletzt markiert: ${datumKurz(d.aktualisiert)}.` : ''}${d.angelegt ? ` Angelegt: ${datumKurz(d.angelegt)}.` : ''}`}</small>
              ${id === 'neu' ? '' : feldHTML('aktualisiertHinweis', 'zeile', 'Was ist neu? (optional, z. B. „Video ergänzt“)')}
            </div>
            <div class="feld-reihe">
              <label class="feld">Art<select data-pfad="kategorie" data-art="zeile">${Object.entries(KAT).map(([k, v]) => `<option value="${k}" ${d.kategorie === k ? 'selected' : ''}>${v.name}</option>`).join('')}</select></label>
              <label class="feld">Schwierigkeit<select data-pfad="niveau" data-art="zahl">${Object.entries(NIV).map(([n, v]) => `<option value="${n}" ${(d.niveau || 2) === +n ? 'selected' : ''}>${v.name}</option>`).join('')}</select></label>
              <label class="feld">Aufwand (1–5)<input type="number" min="1" max="5" data-pfad="aufwand" data-art="zahl" value="${d.aufwand}"></label>
              <label class="feld">Team min.<input type="number" min="1" max="12" data-pfad="team.min" data-art="zahl" value="${d.team.min}"></label>
              <label class="feld">Team max.<input type="number" min="1" max="12" data-pfad="team.max" data-art="zahl" value="${d.team.max}"></label>
            </div>
            <label class="feld">Stichwörter (mit Komma trennen)<input type="text" data-pfad="tags" data-art="komma" value="${esc((d.tags || []).join(', '))}"></label>
            <label class="feld">Passt dazu<select multiple data-pfad="verwandt" data-art="mehrfach" size="4">${alleMethoden().filter(x => x.id !== d.id).map(x => `<option value="${x.id}" ${(d.verwandt || []).includes(x.id) ? 'selected' : ''}>${esc(x.titel)}</option>`).join('')}</select></label>
          </div>
          <div class="abschnitt"><h3>Inhalt <small style="font-weight:400;color:var(--text-3)">${d.bloecke.length} Bausteine</small></h3>
            ${d.bloecke.map((b, i) => {
              const sch = SCHEMA[b.typ] || { name: b.typ, felder: [] };
              return `<details class="baustein" data-key="b${i}" ${offen.has('b' + i) ? 'open' : ''}><summary><span class="typ">${sch.name}</span><span class="titel">${esc(b.titel || b.name || String(b.text || '').slice(0, 60) || '')}</span>
                <button class="ikon-knopf" data-akt="hoch" data-liste="bloecke" data-i="${i}" title="Nach oben">↑</button><button class="ikon-knopf" data-akt="runter" data-liste="bloecke" data-i="${i}" title="Nach unten">↓</button><button class="ikon-knopf" data-akt="weg" data-liste="bloecke" data-i="${i}" title="Entfernen">✕</button></summary>
                <div class="baustein-innen">${sch.felder.length ? sch.felder.map(([f, a, l, u]) => feldHTML(`bloecke.${i}.${f}`, a, l, u)).join('') : '<small style="color:var(--text-3)">Fester Baustein ohne Einstellungen.</small>'}</div></details>`;
            }).join('')}
            <div class="feld" style="margin-top:12px">Baustein hinzufügen</div>
            <div class="baustein-palette">${NEUE_BAUSTEINE.map(t => `<button class="chip" data-akt="baustein-neu" data-typ="${t}">+ ${SCHEMA[t].name}</button>`).join('')}</div>
            <p style="font-size:12.5px;color:var(--text-3);margin:12px 0 0">Text: **fett**, *kursiv*, Zeilen mit „- “ werden zur Aufzählung, Leerzeile = neuer Absatz.</p>
          </div>
          <div class="abschnitt" data-key="raster"><h3>Bewertungsraster</h3>${rasterEditor()}</div>
        </div>
        <div class="editor-vorschau"><div class="vorschau-label">Live-Vorschau</div><div id="vorschau"></div></div>
      </div>`;
    vorschau(); binde();
  };
  const vorschau = () => {
    if (!$("#vorschau")) return;
    let r = '';
    if (d.raster) { try { r = `<h3 style="margin:24px 0 10px;font-size:20px">Bewertungsraster</h3><div class="raster-wrap">${rasterTabelle(d.raster)}</div>`; } catch { r = ''; } }
    $('#vorschau').innerHTML = kopfHTML(d) + `<div style="height:18px"></div>` + bausteineHTML(d) + r;
  };
  let vt;
  const binde = () => {
    $$('[data-pfad]').forEach(el => el.addEventListener('input', () => {
      const a = el.dataset.art, p = el.dataset.pfad;
      let v = el.value;
      if (a === 'zahl') v = +v || 0;
      if (a === 'zeilen') v = v.split('\n').map(s => s.trim()).filter(Boolean);
      if (a === 'zellen1') v = v.split('|').map(s => s.trim());
      if (a === 'zellen') v = v.split('\n').filter(s => s.trim()).map(z => z.split('|').map(s => s.trim()));
      if (a === 'komma') v = v.split(',').map(s => s.trim()).filter(Boolean);
      if (a === 'mehrfach') v = [...el.selectedOptions].map(o => o.value);
      if (a === 'json') { try { v = JSON.parse(v); el.style.borderColor = ''; } catch { el.style.borderColor = '#E8202A'; return; } }
      if (p.startsWith('raster.gewichte.') || /raster\.kriterien\.\d+\.gewicht$/.test(p)) v = +v || 0;
      pfadSetzen(d, p, v);
      clearTimeout(vt); vt = setTimeout(vorschau, 120);
    }));
    $$('[data-pfad][data-art="mehrfach"], select[data-pfad]').forEach(el => el.addEventListener('change', () => el.dispatchEvent(new Event('input'))));
    $$('[data-akt]').forEach(el => el.addEventListener('click', async e => {
      const a = el.dataset.akt;
      if (a === 'fach-ref') return; // per change
      e.preventDefault(); e.stopPropagation();
      const liste = el.dataset.liste ? pfadLesen(d, el.dataset.liste) : null, i = +el.dataset.i;
      if (a === 'hoch' && i > 0) [liste[i - 1], liste[i]] = [liste[i], liste[i - 1]];
      if (a === 'runter' && i < liste.length - 1) [liste[i + 1], liste[i]] = [liste[i], liste[i + 1]];
      if (a === 'weg' && await frage('Diesen Eintrag entfernen?', 'Entfernen', true)) liste.splice(i, 1);
      if (a === 'neu-eintrag') liste.push(JSON.parse(el.dataset.vorlage));
      if (a === 'baustein-neu') {
        const t = el.dataset.typ, neu = { typ: t };
        SCHEMA[t].felder.forEach(([f, art]) => neu[f] = art === 'liste' || art === 'zeilen' || art === 'zellen' || art === 'zellen1' ? [] : '');
        d.bloecke.push(neu);
        zeichne(); const det = $$('.editor-form .baustein[data-key]'); const letzter = det[d.bloecke.length - 1]; if (letzter) { letzter.open = true; letzter.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        return;
      }
      if (a === 'raster-an') d.raster = { gewichte: { fach: 50, methode: 50 }, kriterien: [...window.FACH_STANDARD.map(f => ({ ref: f.id, gewicht: 1 })), { bereich: 'methode', titel: 'Neues Kriterium', gewicht: 1, stufen: ['', '', '', '', '', ''] }] };
      if (a === 'raster-aus' && await frage('Bewertungsraster entfernen?', 'Entfernen', true)) d.raster = null;
      if (a === 'krit-neu') d.raster.kriterien.push({ bereich: 'methode', titel: 'Neues Kriterium', gewicht: 1, stufen: ['', '', '', '', '', ''] });
      if (a === 'krit-weg' && await frage('Kriterium entfernen?', 'Entfernen', true)) d.raster.kriterien.splice(i, 1);
      if (a === 'pruef-ok') delete d.raster.kriterien[i].pruefen;
      zeichne();
    }));
    $$('[data-akt="fach-ref"]').forEach(el => el.addEventListener('change', () => {
      const r = d.raster, ref = el.dataset.ref;
      if (el.checked) r.kriterien.splice(r.kriterien.filter(k => k.ref).length, 0, { ref, gewicht: 1 });
      else r.kriterien = r.kriterien.filter(k => k.ref !== ref);
      if (ref === 'f-quellen') { if (el.checked) delete r.quellenAus; else r.quellenAus = true; }
      zeichne();
    }));
    $('#ed-speichern').addEventListener('click', () => {
      if (!d.titel.trim()) { toast('Bitte einen Titel eingeben'); return; }
      if (!d.id) d.id = d.titel.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'methode-' + Date.now();
      if (d.raster && (+d.raster.gewichte.fach + +d.raster.gewichte.methode) !== 100) { toast('Fach- und Methodenkompetenz müssen zusammen 100 % ergeben'); return; }
      if (!d.angelegt && id === 'neu') d.angelegt = jetzt();
      if ($('#ed-aktualisiert')?.checked) d.aktualisiert = jetzt();
      $('#ed-speichern').disabled = true;
      P.speichereMethode(d).then(() => { toast('Veröffentlicht'); location.hash = '#/m/' + d.id; })
        .catch(e => { $('#ed-speichern').disabled = false; fehlerToast(e); });
    });
    $('#ed-json').addEventListener('click', () => herunterladen(`${d.id || 'methode'}.json`, JSON.stringify(d, null, 2), 'application/json'));
    $('#ed-verwerfen')?.addEventListener('click', async () => {
      if (!await frage('Alle Änderungen an dieser Methode verwerfen und das Original wiederherstellen?', 'Verwerfen', true)) return;
      P.setzeMethodeZurueck(id); toast('Original wiederhergestellt'); seiteEditor(id);
    });
  };
  zeichne();
}

/* =====================================================================
   TEAMS: KONFIGURATION DER REGISTERKARTE (Freigabe für die Klasse)
   ===================================================================== */
async function seiteKonfig() {
  navigation('');
  $('.kopf').hidden = true; $('.fuss').hidden = true;
  const T = P.teamsSDK();
  let vorher = { aufgabe: '', ids: [] };
  if (T) {
    try {
      const cfg = await T.pages.getConfig();
      if (cfg?.contentUrl) { const u = new URL(cfg.contentUrl); vorher = { aufgabe: u.searchParams.get('aufgabe') || '', ids: (u.searchParams.get('freigabe') || '').split(',').filter(Boolean) }; }
    } catch { /* neue Registerkarte */ }
  }
  const auswahl = new Set(vorher.ids);
  const app = $('#app');
  const zeichne = () => {
    app.innerHTML = `<div class="konfig">
      <h1 style="font-size:28px;font-weight:400;margin:0 0 6px">Methodenbox für diesen Kanal</h1>
      <p style="color:var(--text-2);margin:0 0 18px">Wähle aus, aus welchen Handlungsprodukten die Klasse wählen darf. Ohne Auswahl sieht die Klasse alle Methoden.</p>
      <label class="feld">Aufgabe (erscheint als Name der Registerkarte)<input id="k-aufgabe" type="text" placeholder="z. B. LA 3 – Marketingkampagne" value="${esc(vorher.aufgabe)}"></label>
      <div class="knopf-reihe" style="margin:6px 0 12px"><button class="knopf klein" id="k-alle">Alle Handlungsprodukte</button><button class="knopf klein geist" id="k-keine">Auswahl leeren</button><span style="color:var(--text-3);font-size:14px" id="k-zahl"></span></div>
      <div class="konfig-liste">${alleMethoden().map(m => `<label class="konfig-eintrag ${auswahl.has(m.id) ? 'an' : ''}" style="--k-farbe:${(KAT[m.kategorie] || KAT.produkt).farbe}">
        <input type="checkbox" data-id="${m.id}" ${auswahl.has(m.id) ? 'checked' : ''}>
        <span class="mkarte-icon" style="width:40px;height:40px;font-size:22px">${m.icon || '🧰'}</span>
        <span><b>${esc(m.titel)}</b><br><small style="color:var(--text-3)">${esc(KAT[m.kategorie]?.name || '')} · ${niveau(m).name}${m.raster ? ' · mit Raster' : ''}</small></span></label>`).join('')}</div>
      ${T ? '' : '<p class="redaktion-hinweise" style="margin-top:16px">Diese Seite wird von Teams beim Hinzufügen der Registerkarte geöffnet. Außerhalb von Teams kann sie nur angesehen werden.</p>'}
    </div>`;
    $('#k-zahl').textContent = auswahl.size ? `${auswahl.size} ausgewählt` : 'keine Auswahl = alle Methoden';
    $$('.konfig-eintrag input').forEach(cb => cb.addEventListener('change', () => { cb.checked ? auswahl.add(cb.dataset.id) : auswahl.delete(cb.dataset.id); cb.closest('label').classList.toggle('an', cb.checked); $('#k-zahl').textContent = auswahl.size ? `${auswahl.size} ausgewählt` : 'keine Auswahl = alle Methoden'; }));
    $('#k-aufgabe').addEventListener('input', e => { vorher.aufgabe = e.target.value; });
    $('#k-alle').addEventListener('click', () => { alleMethoden().filter(m => m.kategorie === 'produkt').forEach(m => auswahl.add(m.id)); zeichne(); });
    $('#k-keine').addEventListener('click', () => { auswahl.clear(); zeichne(); });
  };
  zeichne();
  if (T) {
    T.pages.config.registerOnSaveHandler(async (ereignis) => {
      const aufgabe = $('#k-aufgabe').value.trim();
      const ziel = new URL(P.appUrl());
      ziel.searchParams.set('teams', '1');
      if (auswahl.size) ziel.searchParams.set('freigabe', [...auswahl].join(','));
      if (aufgabe) ziel.searchParams.set('aufgabe', aufgabe);
      const web = new URL(ziel); web.searchParams.delete('teams');
      try {
        await T.pages.config.setConfig({
          entityId: 'methodenbox-' + Date.now().toString(36),
          contentUrl: ziel.href, websiteUrl: web.href,
          suggestedDisplayName: aufgabe ? aufgabe.slice(0, 30) : 'Methodenbox',
        });
        ereignis.notifySuccess();
      } catch (e) { ereignis.notifyFailure(String(e.message || e)); }
    });
    T.pages.config.setValidityState(true);
  }
}

/* =====================================================================
   EINRICHTEN (Redaktion, Microsoft 365)
   ===================================================================== */
async function seiteEinrichten() {
  navigation('einrichten');
  if (zustand.rolle !== 'redaktion' || P.modus !== 'm365') { $('#app').innerHTML = '<div class="leer">Nur für die Redaktion im Microsoft-365-Betrieb.</div>'; return; }
  const app = $('#app');
  app.innerHTML = '<div class="leer">Prüfe SharePoint …</div>';
  let st;
  try { st = await P.einrichtungsStatus(); } catch (e) { app.innerHTML = `<div class="redaktion-hinweise"><b>SharePoint nicht erreichbar</b>${esc(e.message)}<br>Stimmen <code>sharepoint.host</code> und <code>sharepoint.pfad</code> in <code>config.json</code>, und hast du Zugriff auf die Seite?</div>`; return; }
  const listen = ['methoden', 'reflexionen', 'tipps', 'raster', 'bewertungen'];
  const fehlen = listen.filter(k => !st[k].vorhanden);
  app.innerHTML = `<h1 style="font-size:30px;font-weight:400;margin:0 0 18px">Einrichten</h1>
    <div class="spalten"><div style="display:flex;flex-direction:column;gap:16px">
      <div class="kasten"><h4>1 · SharePoint-Listen</h4>
        <table class="liste"><tbody>${listen.map(k => `<tr><td>${st[k].vorhanden ? '✅' : '⬜️'}</td><td><b>${esc(st[k].name)}</b></td><td style="color:var(--text-3)">${{ methoden: 'Inhalte der Methodenkarten', reflexionen: 'Reflexionen mit Namen (nur Lehrkräfte)', tipps: 'anonyme Tipps für alle', raster: 'angepasste Raster der Lehrkräfte', bewertungen: 'Bewertungen mit Noten (nur die eigenen)' }[k]}</td></tr>`).join('')}</tbody></table>
        <div class="knopf-reihe" style="margin-top:12px"><button class="knopf ${fehlen.length ? 'primaer' : ''}" id="e-listen" ${fehlen.length ? '' : 'disabled'}>${fehlen.length ? `${fehlen.length} Liste${fehlen.length > 1 ? 'n' : ''} anlegen` : 'Alle Listen vorhanden'}</button></div></div>
      <div class="kasten"><h4>2 · Methoden übernehmen</h4>
        <p style="margin:0 0 10px">${st.anzahlMethoden} Methode${st.anzahlMethoden === 1 ? '' : 'n'} in SharePoint · ${window.METHODEN.length} in der Vorlage (<code>js/daten.js</code>).</p>
        <button class="knopf ${st.anzahlMethoden ? '' : 'primaer'}" id="e-import" ${st.methoden.vorhanden ? '' : 'disabled'}>Fehlende Methoden aus der Vorlage importieren</button>
        ${st.abweichend.length ? `<div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--linie)">
          <p style="margin:0 0 8px"><b>In der Vorlage geändert:</b> Diese Methoden sind in <code>js/daten.js</code> neuer bzw. anders als in SharePoint. Aktualisieren überschreibt auch Änderungen, die im Editor gemacht wurden.</p>
          ${st.abweichend.map(m => `<label style="display:flex;gap:8px;align-items:center;font-size:14px;margin-bottom:4px"><input type="checkbox" data-aktual="${m.id}" checked> ${esc(m.titel)}</label>`).join('')}
          <button class="knopf" id="e-aktual" style="margin-top:8px">Ausgewählte aus der Vorlage aktualisieren</button></div>` : ''}</div>
      <div class="kasten"><h4>Protokoll</h4><pre id="e-log" style="margin:0;white-space:pre-wrap;font-size:13px;color:var(--text-2)">–</pre></div>
    </div>
    <aside class="seitenleiste"><div class="kasten"><h4>3 · Von Hand in SharePoint</h4>
      <ol style="margin:0;padding-left:18px;font-size:14px;display:flex;flex-direction:column;gap:6px">
        <li><b>Reflexionen</b> → Listeneinstellungen → Erweitert: Lesezugriff „Elemente, die vom Benutzer erstellt wurden“, Bearbeiten ebenso.</li>
        <li><b>Raster</b>: gleiche Einstellung.</li>
        <li><b>Bewertungen</b>: Berechtigungen nicht mehr erben, nur noch die Lehrkräfte-Gruppe mit „Mitwirken“ (keine Schüler:innen, nicht „Alle Einträge lesen“). Erweitert: Lesen und Bearbeiten nur eigene Elemente.</li>
        <li><b>Methoden</b> und <b>Tipps</b>: Schüler:innen nur Lesen.</li>
        <li>Power-Automate-Fluss „Reflexion → Tipp“ anlegen.</li>
      </ol><p style="font-size:13px;color:var(--text-3);margin:10px 0 0">Details: TEAMS-EINRICHTUNG.md</p></div></aside></div>`;
  const log = t => { const el = $('#e-log'); el.textContent = (el.textContent === '–' ? '' : el.textContent + '\n') + t; };
  $('#e-listen').addEventListener('click', async () => { $('#e-listen').disabled = true; try { await P.legeListenAn(log); log('Fertig.'); setTimeout(seiteEinrichten, 1200); } catch (e) { log('Fehler: ' + e.message); $('#e-listen').disabled = false; } });
  $('#e-aktual')?.addEventListener('click', async () => {
    const ids = $$('[data-aktual]:checked').map(c => c.dataset.aktual);
    if (!ids.length || !await frage(`${ids.length} Methode(n) mit der Vorlage überschreiben?`, 'Überschreiben', true)) return;
    $('#e-aktual').disabled = true;
    try { await P.aktualisiereAusVorlage(ids, log); log('Fertig. Seite neu laden, um die Änderungen zu sehen.'); } catch (e) { log('Fehler: ' + e.message); $('#e-aktual').disabled = false; }
  });
  $('#e-import').addEventListener('click', async () => { $('#e-import').disabled = true; try { const n = await P.importiereMethoden(log); log(`Fertig – ${n} importiert. Seite neu laden, um sie zu sehen.`); } catch (e) { log('Fehler: ' + e.message); $('#e-import').disabled = false; } });
}

/* =====================================================================
   ÜBER DIE METHODENBOX
   ===================================================================== */
/* =====================================================================
   ÜBERNAHME AUS HeLP DESK: #/uebernahme/<base64url-JSON>
   { v: 1, methode, gruppe, titel, namen: [], inhalte: [] } – Konsolidierung einer Lernaufgabe bewerten.
   Die Namen stehen nur im Link-Anker (geht an keinen Server) und werden sofort aus der Adresse entfernt.
   ===================================================================== */
const normTitel = t => String(t || '').toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-zäöüß0-9]/g, '');
function uebernahmeLesen(b64) {
  try {
    const t = b64.replace(/-/g, '+').replace(/_/g, '/');
    const d = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t + '==='.slice((t.length + 3) % 4)), c => c.charCodeAt(0))));
    const liste = v => (Array.isArray(v) ? v : []).map(x => String(x ?? '').trim()).filter(Boolean).slice(0, 60);
    return { methode: String(d.methode || '').trim(), gruppe: String(d.gruppe || '').trim(), titel: String(d.titel || '').trim(), namen: [...new Set(liste(d.namen))], inhalte: liste(d.inhalte) };
  } catch { return null; }
}
function methodeZuTitel(titel) {
  const n = normTitel(titel); if (!n) return null;
  const mit = alleMethoden().filter(m => m.raster);
  return mit.find(m => normTitel(m.titel) === n) || mit.find(m => { const t = normTitel(m.titel); return Math.min(t.length, n.length) > 4 && (t.startsWith(n) || n.startsWith(t)); }) || null;
}
function seiteUebernahme(b64) {
  if (b64) {
    const d = uebernahmeLesen(b64);
    history.replaceState(null, '', location.pathname + location.search + '#/uebernahme');
    letzterHash = location.hash;
    if (!d) { navigation(''); $('#app').innerHTML = '<div class="leer">Der Link aus HeLP Desk ist unvollständig. Öffne ihn bitte noch einmal aus HeLP Desk.</div>'; return; }
    zustand.uebernahme = d;
  }
  const d = zustand.uebernahme;
  navigation('');
  if (!d) { $('#app').innerHTML = '<div class="leer">Nichts zu übernehmen. <a href="#/">Zur Übersicht</a></div>'; return; }
  if (zustand.rolle !== 'lehrkraft') {
    $('#app').innerHTML = `<div class="leer">Bewerten können nur Lehrkräfte. Melde dich als Lehrkraft an und öffne den Link aus HeLP Desk danach noch einmal.</div>`; return;
  }
  const m = methodeZuTitel(d.methode);
  if (m) { location.hash = `#/m/${m.id}/raster/bewerten`; return; }
  const mit = alleMethoden().filter(x => x.raster).sort((a, b) => a.titel.localeCompare(b.titel, 'de'));
  $('#app').innerHTML = `<div class="kasten" style="max-width:760px;margin:24px auto">
      <h4>Bewertung aus HeLP Desk</h4>
      <p><b>${esc(d.gruppe || 'Konsolidierung')}</b>${d.titel ? ` – ${esc(d.titel)}` : ''}<br><span style="color:var(--text-2)">${esc(d.namen.join(', ') || 'ohne Namen')}</span></p>
      <p>${d.methode ? `Für „${esc(d.methode)}“ gibt es in der Methodenbox kein Bewertungsraster.` : 'Die Methode ist nicht angegeben.'} Wähle ein Raster – Namen${d.inhalte.length ? ' und inhaltliche Aspekte' : ''} werden übernommen.</p>
      <div class="ueb-wahl">${mit.map(x => `<a class="knopf geist" href="#/m/${esc(x.id)}/raster/bewerten">${esc(x.icon || '')} ${esc(x.titel)}</a>`).join('')}</div>
    </div>`;
}

function seiteUeber() {
  navigation('ueber');
  const n = alleMethoden().length;
  $('#app').innerHTML = `<div class="ueber">
    <section class="held" style="padding-top:8px">
      <div><h1>Über die <b>Methoden</b><span class="pink">box</span></h1>
        <p>Die Methodenbox gehört zum HeLP-Konzept: Ihr wählt – sofern eure Lehrkraft es zulässt – selbst, mit welchem Handlungsprodukt ihr zeigt, was ihr gelernt habt. Jede Methodenkarte erklärt die Methode, gibt Tipps und Tools mit und zeigt bei bewertbaren Produkten das Bewertungsraster.</p></div>
      <div class="held-bild"><img src="assets/baum-gross.png" alt=""></div>
    </section>
    <div class="ueber-raster">
      <div class="kasten"><h4>Von Lehrkräften für Lernende</h4>
        <p>Die Methodenbox wird von <b>Heike, Jasmin und Jan</b> an der BBS II Kaiserslautern entwickelt und gepflegt. Aktuell enthält sie ${n} Methoden.</p></div>
      <div class="kasten"><h4>Wünsche, Kritik, Lob?</h4>
        <p>Fehlt eine Methode? Ist etwas unklar oder falsch? Habt ihr ein Handlungsprodukt ausprobiert, das hier reinpasst? <b>Sprecht uns an oder schreibt uns in Teams</b> – wir freuen uns über jede Rückmeldung.</p>
        <p style="margin-bottom:0">Und: Nach jedem Handlungsprodukt hilft eure <b>Reflexion</b> auf der Methodenkarte allen, die nach euch kommen.</p></div>
      <div class="kasten"><h4>So funktioniert die Bewertung</h4>
        <p style="margin-bottom:0">Jedes Raster hat zwei Teile: <b>Fachkompetenz</b> – wie vollständig und richtig habt ihr die festgelegten Inhalte erfasst – und <b>Methodenkompetenz</b> – wie gut habt ihr die Methode umgesetzt. Die Gewichtung legt eure Lehrkraft fest.</p></div>
    </div>
  </div>`;
}

/* =====================================================================
   ROUTER
   ===================================================================== */
function route() {
  $('#app').onclick = null;
  $('.kopf').hidden = false; $('.fuss').hidden = false;
  const teile = (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean);
  if (teile[0] === 'm' && teile[1]) { zustand.rasterStart = teile[3] === 'bewerten' ? 'bewerten' : null; zustand.bewStart = teile[4] || null; seiteMethode(teile[1], teile[2] || 'methode'); }
  else if (teile[0] === 'uebernahme') seiteUebernahme(teile[1]);
  else if (teile[0] === 'editor' && teile[1]) seiteEditor(teile[1]);
  else if (teile[0] === 'druck' && methode(teile[1])) { seiteMethode(teile[1]); druckeMethode(methode(teile[1]), true, null, true); }
  else if (teile[0] === 'drucken' && methode(teile[1])) {
    const nurRaster = teile[2] === 'raster';
    seiteMethode(teile[1], nurRaster ? 'raster' : 'methode');
    setTimeout(() => druckeMethode(methode(teile[1]), nurRaster), 300);
  }
  else if (teile[0] === 'konfig') seiteKonfig();
  else if (teile[0] === 'einrichten') seiteEinrichten();
  else if (teile[0] === 'ueber') seiteUeber();
  else seiteStart();
}
let letzterHash = location.hash;
window.addEventListener('hashchange', () => {
  const neuSeite = location.hash.split('/').slice(0, 3).join('/') !== letzterHash.split('/').slice(0, 3).join('/');
  letzterHash = location.hash; route(); if (neuSeite) scrollTo(0, 0);
});

/* ---------------------------------------------------------------- Start */
(async () => {
  // Übernahme aus HeLP Desk über eine Anmeldung (Weiterleitung zu Microsoft) hinweg retten – danach sofort wieder löschen
  const UEB = 'methodenbox-uebernahme';
  if (location.hash.startsWith('#/uebernahme/')) sessionStorage.setItem(UEB, location.hash.slice('#/uebernahme/'.length));
  const app = $('#app');
  const meldung = t => { app.innerHTML = `<div class="leer lade"><span class="lade-punkt"></span>${esc(t)}</div>`; };
  meldung('Methodenbox wird geladen …');
  try {
    await P.start(meldung);
  } catch (e) {
    console.error(e);
    app.innerHTML = `<div class="leer" style="max-width:560px;margin:40px auto;text-align:left">
      <h2 style="font-size:22px;margin-bottom:10px">Die Methodenbox konnte nicht starten</h2>
      <p>${esc(e.message || String(e))}</p>
      ${P.imTeams ? `<button class="knopf" id="extern">Im Browser öffnen</button>` : '<button class="knopf" onclick="location.reload()">Erneut versuchen</button>'}</div>`;
    $('#extern')?.addEventListener('click', () => P.oeffneExtern(P.appUrl()));
    return;
  }
  if (P.modus === 'm365') zustand.rolle = P.rolleMax; // nach der Anmeldung in der eigenen Rolle starten
  rollenwahlEinrichten();
  { const u = sessionStorage.getItem(UEB); sessionStorage.removeItem(UEB); if (u && !location.hash.startsWith('#/uebernahme/')) { history.replaceState(null, '', location.pathname + location.search + '#/uebernahme/' + u); letzterHash = location.hash; } }
  if (P.hinweise.length && P.rolleMax === 'redaktion') setTimeout(() => toast(P.hinweise[0]), 400);
  route();
})();
})();
