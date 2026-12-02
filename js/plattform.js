/* =====================================================================
   HeLP Methodenbox – Plattform-Schicht

   Zwei Modi mit derselben Schnittstelle:
   - "demo": alles im localStorage dieses Browsers (Prototyp, Test)
   - "m365": Anmeldung über Microsoft (in Teams per Nested App
             Authentication, im Browser per Weiterleitung), Daten in
             SharePoint-Listen über Microsoft Graph

   Die App liest synchron aus dem Zwischenspeicher (P.methoden() …)
   und schreibt asynchron (await P.sendeReflexion(…) …).
   ===================================================================== */
(() => {
'use strict';

const MSAL_URL = 'https://cdn.jsdelivr.net/npm/@azure/msal-browser@5.27.0/+esm';
const TEAMS_URL = 'https://res.cdn.office.net/teams-js/2.56.0/js/MicrosoftTeams.min.js';
const GRAPH = 'https://graph.microsoft.com/v1.0';
const SCOPES = ['User.Read', 'Sites.ReadWrite.All'];
const ROLLEN = ['schueler', 'lehrkraft', 'redaktion'];

const url = new URL(location.href);
const imTeams = url.searchParams.get('teams') === '1';

/* ---------------------------------------------------------------- localStorage */
const lokal = {
  lies(k, d) { try { const v = localStorage.getItem('mb.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  schreib(k, v) { try { localStorage.setItem('mb.' + k, JSON.stringify(v)); } catch { /* blockiert */ } },
  loesch(k) { try { localStorage.removeItem('mb.' + k); } catch { /* egal */ } },
};
const kopie = o => JSON.parse(JSON.stringify(o));
const ladeSkript = src => new Promise((ok, fehler) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => fehler(new Error('Konnte ' + src + ' nicht laden')); document.head.appendChild(s); });

/* ---------------------------------------------------------------- Zustand */
const P = {
  modus: 'demo',
  imTeams,
  config: null,
  nutzer: { name: 'Demo', id: 'demo' },
  rolleMax: 'redaktion',
  teams: { team: '', teamId: '', kanal: '', theme: 'default' },
  hinweise: [],            // Meldungen für die Redaktion (z. B. „Listen fehlen“)
  methodenAusVorlage: false,
  bewertungenZentral: false, // true: Bewertungen in der SharePoint-Liste, sonst nur lokal im Browser
};
const cache = { methoden: [], reflexionen: [], tipps: [], raster: {}, eigeneMethoden: {}, bewertungen: {} };

/* ====================================================================
   START
   ==================================================================== */
P.start = async (meldung = () => {}) => {
  try { const r = await fetch('config.json', { cache: 'no-store' }); if (r.ok) P.config = await r.json(); } catch { /* file:// oder offline */ }
  const c = P.config || {};
  if (c.listen && !c.listen.bewertungen) c.listen.bewertungen = 'Bewertungen';
  // ?demo=1 erzwingt den Demo-Modus (zum Testen, ohne Anmeldung)
  P.modus = c.clientId && c.tenantId && c.sharepoint?.host && url.searchParams.get('demo') !== '1' ? 'm365' : 'demo';

  if (imTeams) { meldung('Verbinde mit Teams …'); await teamsStart(); }

  if (P.modus === 'demo') { demoStart(); return P; }

  meldung('Anmeldung …');
  await anmelden();
  meldung('Lade Methoden …');
  await m365Laden();
  return P;
};

/* ---------------------------------------------------------------- Teams */
async function teamsStart() {
  await ladeSkript(TEAMS_URL);
  const T = window.microsoftTeams;
  const zeit = new Promise((_, nein) => setTimeout(() => nein(new Fehler('Teams antwortet nicht. Läuft die Methodenbox wirklich in Teams? Im Browser bitte die Adresse ohne „?teams=1“ öffnen.')), 8000));
  try { await Promise.race([T.app.initialize(), zeit]); }
  catch (e) {
    console.warn('Teams-Start:', e);
    throw new Fehler('Die Methodenbox wurde mit der Teams-Adresse geöffnet, läuft aber nicht in Teams. Im Browser bitte die normale Adresse ohne „?teams=1“ verwenden.');
  }
  const ctx = await T.app.getContext();
  P.teams = {
    team: ctx.team?.displayName || '',
    teamId: ctx.team?.groupId || '',
    kanal: ctx.channel?.displayName || '',
    theme: ctx.app?.theme || 'default',
    seite: ctx.page?.frameContext || '',
    nutzer: ctx.user?.displayName || '',
  };
  setzeTheme(P.teams.theme);
  T.app.registerOnThemeChangeHandler(setzeTheme);
}
function setzeTheme(t) {
  document.documentElement.dataset.theme = t === 'dark' || t === 'contrast' ? 'dark' : 'light';
}
P.teamsSDK = () => window.microsoftTeams;

/* Link außerhalb von Teams öffnen (z. B. für den PDF-Druck) */
P.oeffneExtern = (link) => {
  if (imTeams && window.microsoftTeams) window.microsoftTeams.app.openLink(link);
  else window.open(link, '_blank', 'noopener');
};
P.appUrl = () => (P.config?.appUrl || location.origin + location.pathname.replace(/[^/]*$/, ''));

/* Freigabe: in Teams aus der Registerkarten-Konfiguration (URL), sonst lokal */
P.freigabe = () => {
  if (url.searchParams.has('freigabe')) {
    const ids = url.searchParams.get('freigabe').split(',').filter(Boolean);
    return ids.length ? { aufgabe: url.searchParams.get('aufgabe') || '', ids, ausTeams: true } : null;
  }
  return lokal.lies('freigabe', null);
};
P.freigabeAusTeams = () => url.searchParams.has('freigabe');
P.setzeFreigabe = (fg) => { fg ? lokal.schreib('freigabe', fg) : lokal.loesch('freigabe'); };

/* ====================================================================
   DEMO
   ==================================================================== */
function demoStart() {
  P.rolleMax = 'redaktion';
  P.nutzer = { name: 'Du (Demo)', id: 'demo' };
  if (imTeams && P.teams.nutzer) P.nutzer.name = P.teams.nutzer;
  cache.eigeneMethoden = lokal.lies('methoden', {});
  cache.methoden = window.METHODEN.map(m => cache.eigeneMethoden[m.id] || m);
  Object.values(cache.eigeneMethoden).forEach(m => { if (!window.METHODEN.some(o => o.id === m.id)) cache.methoden.push(m); });
  const versteckt = new Set(lokal.lies('versteckt', []));
  cache.reflexionen = [...window.BEISPIEL_REFLEXIONEN.map((r, i) => ({ ...r, id: 'b' + i })), ...lokal.lies('reflexionen', [])]
    .map(r => ({ ...r, versteckt: versteckt.has(r.id) }));
  cache.raster = {};
  window.METHODEN.forEach(m => { const r = lokal.lies('raster.' + m.id, null); if (r) cache.raster[m.id] = r; });
}

/* ====================================================================
   MICROSOFT 365
   ==================================================================== */
let msal, pca, konto;

async function anmelden() {
  const c = P.config;
  msal = await import(MSAL_URL);
  const konf = {
    auth: { clientId: c.clientId, authority: `https://login.microsoftonline.com/${c.tenantId}`, redirectUri: P.appUrl() },
    cache: { cacheLocation: 'localStorage' },
  };
  if (imTeams) {
    if (!window.microsoftTeams.nestedAppAuth.isNAAChannelRecommended()) {
      throw new Fehler('Diese Teams-Version unterstützt die Anmeldung der Methodenbox noch nicht. Bitte das neue Teams verwenden oder die Methodenbox im Browser öffnen.', true);
    }
    pca = await msal.createNestablePublicClientApplication(konf);
    const anfrage = { scopes: SCOPES, account: pca.getActiveAccount() || undefined };
    try { konto = (await pca.ssoSilent(anfrage)).account; }
    catch { konto = (await pca.acquireTokenPopup(anfrage)).account; }
  } else {
    pca = await msal.createStandardPublicClientApplication(konf);
    const ergebnis = await pca.handleRedirectPromise();
    konto = ergebnis?.account || pca.getActiveAccount() || pca.getAllAccounts()[0];
    if (!konto) { await pca.loginRedirect({ scopes: SCOPES, redirectStartPage: location.href }); await new Promise(() => {}); }
  }
  pca.setActiveAccount(konto);

  const claims = konto.idTokenClaims || {};
  P.nutzer = { name: konto.name || claims.name || konto.username, id: claims.oid || konto.localAccountId };
  const gruppen = new Set(claims.groups || []);
  const g = c.gruppen || {};
  const gesucht = [g.redaktion, g.lehrkraefte].filter(Boolean);
  // Microsoft-365-Gruppen (z. B. „Kollegium“) stehen nicht immer im Token,
  // bei sehr vielen Gruppen fehlt der Anspruch ganz. Dann bei Graph nachfragen.
  if (gesucht.some(id => !gruppen.has(id))) {
    try {
      const mitglied = await alleSeiten('/me/transitiveMemberOf?$select=id&$top=999');
      mitglied.forEach(o => gruppen.add(o.id));
    } catch (e) {
      console.warn('Gruppenabfrage über Graph nicht möglich:', e);
      if (!claims.groups) P.hinweise.push('Gruppen konnten nicht ermittelt werden – alle gelten als Schüler:innen. Gruppenanspruch in der App-Registrierung prüfen.');
    }
  }
  P.rolleMax = g.redaktion && gruppen.has(g.redaktion) ? 'redaktion' : g.lehrkraefte && gruppen.has(g.lehrkraefte) ? 'lehrkraft' : 'schueler';
  P.gruppenGeprueft = [...gruppen].filter(id => gesucht.includes(id));
}

/* Listen anlegen braucht Sites.Manage.All – nur auf der Einrichten-Seite angefordert */
const SCOPES_EINRICHTEN = ['Sites.Manage.All'];
async function token(scopes = SCOPES) {
  try { return (await pca.acquireTokenSilent({ scopes, account: konto })).accessToken; }
  catch (e) {
    if (imTeams) return (await pca.acquireTokenPopup({ scopes })).accessToken;
    await pca.acquireTokenRedirect({ scopes, account: konto, redirectStartPage: location.href }); return new Promise(() => {});
  }
}
async function graph(pfad, opt = {}) {
  const { scopes, ...rest } = opt;
  const r = await fetch(pfad.startsWith('http') ? pfad : GRAPH + pfad, {
    ...rest, headers: { Authorization: 'Bearer ' + await token(scopes), 'Content-Type': 'application/json', Prefer: 'HonorNonIndexedQueriesWarningMayFailRandomly', ...(rest.headers || {}) },
  });
  if (r.status === 204) return null;
  const daten = await r.json().catch(() => null);
  if (!r.ok) {
    const text = daten?.error?.message || r.status;
    const tipp = r.status === 403 && scopes === SCOPES_EINRICHTEN ? ' – In der App-Registrierung fehlt vermutlich die Berechtigung Sites.Manage.All (mit Administratorzustimmung), oder du bist nicht Besitzer:in der SharePoint-Seite.' : '';
    throw new Fehler(`Microsoft Graph: ${text}${tipp}`, false, r.status);
  }
  return daten;
}
async function alleSeiten(pfad) {
  let liste = [], naechste = pfad;
  while (naechste) { const d = await graph(naechste); liste = liste.concat(d.value || []); naechste = d['@odata.nextLink']; }
  return liste;
}

/* SharePoint-Seite und Listen */
let siteId = null;
const listenIds = {};
async function site() {
  if (siteId) return siteId;
  const sp = P.config.sharepoint;
  siteId = (await graph(`/sites/${sp.host}:${sp.pfad}`)).id;
  return siteId;
}
async function liste(schluessel) {
  if (listenIds[schluessel] !== undefined) return listenIds[schluessel];
  const name = P.config.listen[schluessel];
  const d = await graph(`/sites/${await site()}/lists?$filter=displayName eq '${encodeURIComponent(name)}'&$select=id,displayName`);
  listenIds[schluessel] = d.value?.[0]?.id || null;
  return listenIds[schluessel];
}
async function eintraege(schluessel) {
  const id = await liste(schluessel);
  if (!id) return null;
  return alleSeiten(`/sites/${await site()}/lists/${id}/items?$expand=fields&$top=500`);
}
const feld = (e, f) => e.fields?.[f];

async function m365Laden() {
  const lehr = P.rolleMax !== 'schueler';
  const [methoden, tipps, refl, raster, bew] = await Promise.all([
    eintraege('methoden'), eintraege('tipps'), lehr ? eintraege('reflexionen') : Promise.resolve([]), eintraege('raster'),
    lehr ? eintraege('bewertungen').catch(() => null) : Promise.resolve(null),
  ]);
  if (lehr && bew === null) P.hinweise.push(`Liste „${P.config.listen.bewertungen}“ fehlt – Bewertungen werden bis dahin nur im Browser gespeichert.`);
  if (methoden === null) P.hinweise.push(`Liste „${P.config.listen.methoden}“ fehlt – unter „Einrichten“ anlegen.`);
  if (tipps === null) P.hinweise.push(`Liste „${P.config.listen.tipps}“ fehlt.`);
  if (lehr && refl === null) P.hinweise.push(`Liste „${P.config.listen.reflexionen}“ fehlt.`);
  if (raster === null) P.hinweise.push(`Liste „${P.config.listen.raster}“ fehlt.`);

  cache.methoden = (methoden || []).map(e => {
    try { const m = JSON.parse(feld(e, 'Daten')); m._item = e.id; m._reihenfolge = feld(e, 'Reihenfolge') ?? 999; return m; } catch { return null; }
  }).filter(Boolean).sort((a, b) => a._reihenfolge - b._reihenfolge);
  if (!cache.methoden.length) { cache.methoden = kopie(window.METHODEN); P.methodenAusVorlage = true; }

  cache.tipps = (tipps || []).map(e => ({
    id: e.id, quelle: feld(e, 'QuelleId'), methode: feld(e, 'Title'), sterne: +feld(e, 'Sterne') || 0, gut: feld(e, 'Gut') || '', tipp: feld(e, 'Tipp') || '',
    datum: e.createdDateTime, versteckt: !!feld(e, 'Ausgeblendet'), name: '', klasse: '',
  }));
  cache.reflexionen = (refl || []).map(e => ({
    id: e.id, methode: feld(e, 'Title'), sterne: +feld(e, 'Sterne') || 0, gut: feld(e, 'Gut') || '', tipp: feld(e, 'Tipp') || '',
    klasse: feld(e, 'Klasse') || '–', name: e.createdBy?.user?.displayName || '?', datum: e.createdDateTime, versteckt: !!feld(e, 'Ausgeblendet'),
  }));
  cache.raster = {};
  (raster || []).filter(e => e.createdBy?.user?.id === P.nutzer.id).forEach(e => {
    try { cache.raster[feld(e, 'Title')] = { ...JSON.parse(feld(e, 'Daten')), _item: e.id }; } catch { /* kaputt */ }
  });

  // Bewertungen: nur die eigenen (zusätzlich durch die Listenberechtigung abgesichert)
  P.bewertungenZentral = lehr && bew !== null;
  cache.bewertungen = {};
  (bew || []).filter(e => e.createdBy?.user?.id === P.nutzer.id).forEach(e => {
    try { const b = JSON.parse(feld(e, 'Daten')); cache.bewertungen[b.id] = b; bewItems[b.id] = e.id; } catch { /* kaputt */ }
  });
  if (P.bewertungenZentral) await lokaleBewertungenHochladen();
}

/* Bewertungen, die vorher nur im Browser bzw. in Teams lagen, einmalig nach SharePoint übernehmen */
async function lokaleBewertungenHochladen() {
  let schluessel = [];
  try { schluessel = Object.keys(localStorage).filter(k => k.startsWith('mb.bewertungen.')); } catch { return; }
  for (const k of schluessel) {
    const mid = k.slice('mb.bewertungen.'.length), alt = lokal.lies(k.slice(3), []);
    try {
      for (const b of alt) if (!cache.bewertungen[b.id]) { cache.bewertungen[b.id] = { ...b, methode: mid }; await bewHochladen(b.id); }
      lokal.loesch(k.slice(3));
    } catch (e) { console.warn('Lokale Bewertungen nicht übertragen', e); }
  }
}

/* ====================================================================
   LESEN (synchron aus dem Zwischenspeicher)
   ==================================================================== */
P.methoden = () => cache.methoden;
P.methode = id => cache.methoden.find(m => m.id === id);
P.istGeaendert = id => P.modus === 'demo' && !!cache.eigeneMethoden[id];
P.raster = id => cache.raster[id] ? kopie(cache.raster[id]) : null;
/* sicht "schueler": anonym; sonst mit Namen (nur Lehrkraft/Redaktion) */
P.reflexionen = (sicht) => {
  if (P.modus === 'demo') return sicht === 'schueler' ? cache.reflexionen.map(r => ({ ...r, name: '', klasse: '' })) : cache.reflexionen;
  return sicht === 'schueler' ? cache.tipps : cache.reflexionen;
};
P.rollen = () => ROLLEN.slice(0, ROLLEN.indexOf(P.rolleMax) + 1);
P.klasse = () => P.teams.team || (P.modus === 'demo' ? 'BG 11a' : 'ohne Klassenteam');

/* ====================================================================
   SCHREIBEN
   ==================================================================== */
P.sendeReflexion = async ({ methode, sterne, gut, tipp }) => {
  const eintrag = { methode, sterne, gut, tipp, klasse: P.klasse(), name: P.nutzer.name, datum: new Date().toISOString(), versteckt: false };
  if (P.modus === 'demo') {
    eintrag.id = 'e' + Date.now();
    const liste = lokal.lies('reflexionen', []); liste.push(eintrag); lokal.schreib('reflexionen', liste);
    cache.reflexionen.push(eintrag);
    return eintrag;
  }
  const id = await liste('reflexionen');
  const neu = await graph(`/sites/${await site()}/lists/${id}/items`, { method: 'POST', body: JSON.stringify({ fields: {
    Title: methode, Sterne: sterne, Gut: gut, Tipp: tipp, Klasse: P.klasse(), TeamId: P.teams.teamId || '',
  } }) });
  eintrag.id = neu.id;
  if (P.rolleMax !== 'schueler') cache.reflexionen.push(eintrag);
  // Der anonyme Tipp entsteht per Power-Automate-Fluss; bis dahin lokal anzeigen
  cache.tipps.push({ ...eintrag, name: '', klasse: '', quelle: neu.id, id: 't' + neu.id });
  return eintrag;
};

P.setzeVersteckt = async (id, wert) => {
  if (P.modus === 'demo') {
    const v = new Set(lokal.lies('versteckt', [])); wert ? v.add(id) : v.delete(id); lokal.schreib('versteckt', [...v]);
    cache.reflexionen.forEach(r => { if (r.id === id) r.versteckt = wert; });
    return;
  }
  const s = await site();
  const rl = await liste('reflexionen'), tl = await liste('tipps');
  await graph(`/sites/${s}/lists/${rl}/items/${id}/fields`, { method: 'PATCH', body: JSON.stringify({ Ausgeblendet: wert }) });
  cache.reflexionen.forEach(r => { if (r.id === id) r.versteckt = wert; });
  for (const t of cache.tipps.filter(t => t.quelle === id && !String(t.id).startsWith('t'))) {
    await graph(`/sites/${s}/lists/${tl}/items/${t.id}/fields`, { method: 'PATCH', body: JSON.stringify({ Ausgeblendet: wert }) });
    t.versteckt = wert;
  }
};

const rasterTimer = {};
P.speichereRaster = (methodeId, r) => {
  cache.raster[methodeId] = { ...kopie(r), _item: cache.raster[methodeId]?._item };
  if (P.modus === 'demo') { lokal.schreib('raster.' + methodeId, r); return Promise.resolve(); }
  clearTimeout(rasterTimer[methodeId]);
  return new Promise((ok, fehler) => {
    rasterTimer[methodeId] = setTimeout(async () => {
      try {
        const s = await site(), l = await liste('raster');
        const daten = JSON.stringify({ ...r, _item: undefined });
        const item = cache.raster[methodeId]._item;
        if (item) await graph(`/sites/${s}/lists/${l}/items/${item}/fields`, { method: 'PATCH', body: JSON.stringify({ Daten: daten }) });
        else cache.raster[methodeId]._item = (await graph(`/sites/${s}/lists/${l}/items`, { method: 'POST', body: JSON.stringify({ fields: { Title: methodeId, Daten: daten } }) })).id;
        ok();
      } catch (e) { fehler(e); }
    }, 700);
  });
};
P.loescheRaster = async (methodeId) => {
  const item = cache.raster[methodeId]?._item;
  delete cache.raster[methodeId];
  if (P.modus === 'demo') { lokal.loesch('raster.' + methodeId); return; }
  if (item) await graph(`/sites/${await site()}/lists/${await liste('raster')}/items/${item}`, { method: 'DELETE' });
};

/* ---------------------------------------------------------------- Bewertungen
   Ein Listeneintrag je Bewertung (Gruppe bzw. Einzelperson): Title = Methode, Daten = JSON.
   Speichern verzögert (Klicks bündeln) und pro Bewertung nacheinander (keine doppelten Einträge). */
const bewItems = {}, bewWarte = {}, bewKette = {};
P.bewertungen = mid => {
  if (!P.bewertungenZentral) return lokal.lies('bewertungen.' + mid, []);
  return kopie(Object.values(cache.bewertungen).filter(b => b.methode === mid)).sort((a, b) => String(b.datum).localeCompare(String(a.datum)));
};
async function bewHochladen(id) {
  const b = cache.bewertungen[id];
  if (!b) return;
  const s = await site(), l = await liste('bewertungen');
  const fields = { Title: b.methode, Daten: JSON.stringify(b) };
  if (bewItems[id]) await graph(`/sites/${s}/lists/${l}/items/${bewItems[id]}/fields`, { method: 'PATCH', body: JSON.stringify(fields) });
  else bewItems[id] = (await graph(`/sites/${s}/lists/${l}/items`, { method: 'POST', body: JSON.stringify({ fields }) })).id;
}
const bewInKette = (id, f) => (bewKette[id] = (bewKette[id] || Promise.resolve()).catch(() => {}).then(f));
P.speichereBewertung = (mid, b) => {
  const sauber = { ...kopie(b), methode: mid };
  if (!P.bewertungenZentral) {
    const l = lokal.lies('bewertungen.' + mid, []), i = l.findIndex(x => x.id === b.id);
    i >= 0 ? l[i] = sauber : l.unshift(sauber);
    lokal.schreib('bewertungen.' + mid, l);
    return Promise.resolve();
  }
  cache.bewertungen[b.id] = sauber;
  const vorher = bewWarte[b.id];
  if (vorher) { clearTimeout(vorher.timer); vorher.ok(); }
  return new Promise((ok, fehler) => {
    const los = () => { delete bewWarte[b.id]; return bewInKette(b.id, () => bewHochladen(b.id)).then(ok, fehler); };
    bewWarte[b.id] = { timer: setTimeout(los, 700), los, ok };
  });
};
P.loescheBewertung = async (mid, id) => {
  if (!P.bewertungenZentral) { lokal.schreib('bewertungen.' + mid, lokal.lies('bewertungen.' + mid, []).filter(x => x.id !== id)); return; }
  const w = bewWarte[id];
  if (w) { clearTimeout(w.timer); w.ok(); delete bewWarte[id]; }
  delete cache.bewertungen[id];
  await bewInKette(id, async () => {
    if (bewItems[id]) await graph(`/sites/${await site()}/lists/${await liste('bewertungen')}/items/${bewItems[id]}`, { method: 'DELETE' });
    delete bewItems[id];
  });
};
/* Ausstehendes sofort speichern (z. B. bevor der Browser geöffnet wird) */
P.bewertungenSichern = async () => {
  Object.values(bewWarte).forEach(w => { clearTimeout(w.timer); w.los(); });
  await Promise.all(Object.values(bewKette).map(p => p.catch(() => {})));
};

P.speichereMethode = async (m) => {
  const sauber = kopie(m); delete sauber._item; delete sauber._reihenfolge;
  if (P.modus === 'demo') {
    cache.eigeneMethoden[m.id] = sauber; lokal.schreib('methoden', cache.eigeneMethoden);
  } else {
    const s = await site(), l = await liste('methoden');
    if (!l) throw new Fehler('Die Liste „Methoden“ fehlt. Bitte zuerst unter „Einrichten“ anlegen.');
    const vorhanden = cache.methoden.find(x => x.id === m.id && x._item);
    if (vorhanden) await graph(`/sites/${s}/lists/${l}/items/${vorhanden._item}/fields`, { method: 'PATCH', body: JSON.stringify({ Title: m.titel, Daten: JSON.stringify(sauber) }) });
    else sauber._item = (await graph(`/sites/${s}/lists/${l}/items`, { method: 'POST', body: JSON.stringify({ fields: { Title: m.titel, MethodeId: m.id, Daten: JSON.stringify(sauber), Reihenfolge: cache.methoden.length + 1 } }) })).id;
    sauber._item = sauber._item || vorhanden._item;
  }
  const i = cache.methoden.findIndex(x => x.id === m.id);
  i >= 0 ? cache.methoden[i] = sauber : cache.methoden.push(sauber);
};
P.setzeMethodeZurueck = (id) => {
  if (P.modus !== 'demo') return;
  delete cache.eigeneMethoden[id]; lokal.schreib('methoden', cache.eigeneMethoden);
  const i = cache.methoden.findIndex(x => x.id === id), orig = window.METHODEN.find(x => x.id === id);
  if (i >= 0 && orig) cache.methoden[i] = orig; else if (i >= 0) cache.methoden.splice(i, 1);
};

/* ====================================================================
   EINRICHTUNG (nur Redaktion, nur M365)
   ==================================================================== */
const SPALTEN = {
  methoden: [{ name: 'MethodeId', text: {} }, { name: 'Daten', text: { allowMultipleLines: true, textType: 'plain' } }, { name: 'Reihenfolge', number: {} }],
  reflexionen: [{ name: 'Sterne', number: {} }, { name: 'Gut', text: { allowMultipleLines: true, textType: 'plain' } }, { name: 'Tipp', text: { allowMultipleLines: true, textType: 'plain' } },
    { name: 'Klasse', text: {} }, { name: 'TeamId', text: {} }, { name: 'Ausgeblendet', boolean: {} }],
  tipps: [{ name: 'Sterne', number: {} }, { name: 'Gut', text: { allowMultipleLines: true, textType: 'plain' } }, { name: 'Tipp', text: { allowMultipleLines: true, textType: 'plain' } },
    { name: 'QuelleId', text: {} }, { name: 'Ausgeblendet', boolean: {} }],
  raster: [{ name: 'Daten', text: { allowMultipleLines: true, textType: 'plain' } }],
  bewertungen: [{ name: 'Daten', text: { allowMultipleLines: true, textType: 'plain' } }],
};
P.einrichtungsStatus = async () => {
  const s = await site();
  const status = {};
  for (const k of Object.keys(SPALTEN)) { delete listenIds[k]; status[k] = { name: P.config.listen[k], vorhanden: !!await liste(k) }; }
  const m = await eintraege('methoden');
  status.anzahlMethoden = m ? m.length : 0;
  // Methoden, deren Vorlage (js/daten.js) sich vom Stand in SharePoint unterscheidet
  const inSp = Object.fromEntries((m || []).map(e => [feld(e, 'MethodeId'), feld(e, 'Daten')]));
  const norm = t => { try { return JSON.stringify(JSON.parse(t)); } catch { return ''; } };
  status.abweichend = window.METHODEN.filter(v => inSp[v.id] && norm(inSp[v.id]) !== JSON.stringify(v));
  status.siteId = s;
  return status;
};
P.legeListenAn = async (log) => {
  const s = await site();
  for (const [k, spalten] of Object.entries(SPALTEN)) {
    delete listenIds[k];
    if (await liste(k)) { log(`✓ Liste „${P.config.listen[k]}“ ist schon da`); continue; }
    await graph(`/sites/${s}/lists`, { method: 'POST', scopes: SCOPES_EINRICHTEN, body: JSON.stringify({ displayName: P.config.listen[k], columns: spalten, list: { template: 'genericList' } }) });
    delete listenIds[k];
    log(`＋ Liste „${P.config.listen[k]}“ angelegt`);
  }
};
P.aktualisiereAusVorlage = async (ids, log) => {
  const s = await site(), l = await liste('methoden');
  const items = (await eintraege('methoden')) || [];
  for (const id of ids) {
    const v = window.METHODEN.find(x => x.id === id), e = items.find(x => feld(x, 'MethodeId') === id);
    if (!v || !e) { log(`· ${id} übersprungen`); continue; }
    await graph(`/sites/${s}/lists/${l}/items/${e.id}/fields`, { method: 'PATCH', body: JSON.stringify({ Title: v.titel, Daten: JSON.stringify(v) }) });
    log(`↻ ${v.titel}`);
  }
};
P.importiereMethoden = async (log) => {
  const s = await site(), l = await liste('methoden');
  if (!l) throw new Fehler('Liste „Methoden“ fehlt.');
  const vorhanden = new Set(((await eintraege('methoden')) || []).map(e => feld(e, 'MethodeId')));
  let n = 0;
  for (const [i, m] of window.METHODEN.entries()) {
    if (vorhanden.has(m.id)) { log(`· ${m.titel} ist schon vorhanden`); continue; }
    // „Neu“ zählt ab dem Import in SharePoint
    const neu = { ...m, angelegt: new Date().toISOString() };
    await graph(`/sites/${s}/lists/${l}/items`, { method: 'POST', body: JSON.stringify({ fields: { Title: m.titel, MethodeId: m.id, Daten: JSON.stringify(neu), Reihenfolge: i + 1 } }) });
    log(`＋ ${m.titel}`); n++;
  }
  return n;
};

/* ---------------------------------------------------------------- Fehler */
class Fehler extends Error { constructor(text, extern = false, status = 0) { super(text); this.extern = extern; this.status = status; } }
P.Fehler = Fehler;

window.P = P;
})();
