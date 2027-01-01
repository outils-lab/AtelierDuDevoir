/* École du repreneur : navigation, quiz, sauvegarde, outils */
{
const C = window.COURS, V = document.getElementById('v'), $ = i => document.getElementById(i);
const COURT = {securite:'Sécurité', droit:'Droit et impôts', ia:'IA', reprise:'Reprendre', rh:'Équipe', devis:'Devis', secteur:'Choisir', metallerie:'Métallerie', menuiserie:'Menuiserie', fermetures:'Fermetures'};
const court = m => COURT[m.id] || m.t;
/* Une couleur du carnet par matière et par page */
const TON = {entreprise:'orange', metier:'brown', compta:'blue', devis:'teal', tresorerie:'gold', commercial:'salmon', communication:'pink', production:'sand', rh:'violet', securite:'butter', droit:'lav', pilotage:'sage', ia:'moss', secteur:'rose', metallerie:'brown', menuiserie:'gold', fermetures:'blue', reprise:'peach', accueil:'butter', seance:'orange', dossier:'rose', outils:'sage', resultats:'teal', test:'violet', revisions:'salmon'};
const BLOC = {"Comprendre":'orange', "L'argent":'blue', 'Vendre et parler':'salmon', 'Produire et encadrer':'violet', 'Les règles':'lav', 'Diriger':'sage', 'Choisir son secteur':'rose', 'Reprendre':'peach'};
const ton = x => `--c:var(--${x});--w:var(--${x}-w);--t:var(--${x}-t)`;
/* Entête de page : flèche, titre surligné, sous-titre */
const tete = (fil, titre, sous, lien) => { const w = fil.length * 8.4 + 40, t = lien ? 'a' : 'span'; return `<div class="top"><${t} class="arrow"${lien ? ` href="${lien}"` : ''}><svg width="${w}" height="32" viewBox="0 0 ${w} 32" aria-hidden="true"><path d="M2 4H${w - 24}L${w - 4} 16L${w - 24} 28H2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><text x="11" y="21">${esc(fil)}</text></svg></${t}><h1>${titre}</h1><p>${sous}</p></div>`; };
const LEC = {}; C.forEach(m => m.l.forEach((l, i) => LEC[l.id] = {l, m, i}));
const TOUTES = C.flatMap(m => m.l);

/* ---------- Sauvegarde : dans ce navigateur, et en ligne quand la page tourne dans Claude ---------- */
const CLE = 'ecole-repreneur-v1';
let P = {}, db = null;
try { P = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) {}
const local = () => { try { localStorage.setItem(CLE, JSON.stringify(P)); } catch (e) {} };
let sb = null, moi = null;
function envoyer(id) {
  if (db) db.doc('progression/' + id).set(P[id]).catch(() => {});
  else if (sb && moi) sb.from('ecole_progression').upsert({user_id: moi, id, donnees: P[id], maj_le: new Date().toISOString()}).then(r => { if (r.error) etat('local'); }, () => etat('local'));
}
function garder(id, o) { P[id] = {...o, d: Date.now()}; local(); envoyer(id); }
let sauvegarde = 'local';
const etat = x => { sauvegarde = x; const e = $('sauv'); if (e) e.innerHTML = TXT_SAUV[x](); };
const TXT_SAUV = {
  ligne: () => 'Ta progression est enregistrée en ligne : tu la retrouves sur tous tes appareils.',
  local: () => 'Ta progression est enregistrée <b>sur cet appareil seulement</b>.' + (sb ? ' Pour la retrouver partout, exécute une fois le script <code>ecole-repreneur/supabase.sql</code> dans Supabase.' : '')
};
function fusionner(lignes) {
  let neuf = false; const vus = {};
  lignes.forEach(([id, r]) => { vus[id] = r; if (r && (!P[id] || P[id].d < r.d)) { P[id] = {...r}; neuf = true; } });
  if (neuf) { local(); if (!enCours && !/^(TEXTAREA|INPUT)$/.test((document.activeElement || {}).tagName)) afficher(false); }
  return vus;
}
const renvoyer = vus => Object.keys(P).forEach(id => { if (!vus[id] || vus[id].d < P[id].d) envoyer(id); });
async function relierClaude() {
  try { db = await window.claude.use('db'); } catch (e) { return; }
  if (!db) return;
  let pousse = false; etat('ligne');
  db.collection('progression').onSnapshot(s => {
    const vus = fusionner(s.docs.map(x => [x.id, x.data()]));
    if (!(s.metadata && s.metadata.fromCache) && !pousse) { pousse = true; renvoyer(vus); }
  }, () => etat('local'));
}
/* Sur le site : même verrou que le passage secret. est_admin() est vérifié par Supabase, pas ici. */
function porte(titre, texte, lien, libelle) {
  $('haut').hidden = true; document.querySelector('footer').hidden = true;
  V.innerHTML = tete('Passage secret', titre, texte) + `<div class="row" style="justify-content:center"><a class="btn" href="${lien}">${libelle}</a></div>`;
}
async function entrer() {
  if (window.CHEZ_CLAUDE) { ouvrir(); if (window.claude && window.claude.use) relierClaude(); return; }
  porte('Un instant…', 'Vérification de ton compte.', '../passage-secret.html', 'Retour au passage secret');
  try {
    sb = supabase.createClient('https://rwqsvrmjjoihuhmvbwuu.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ3cXN2cm1qam9paHVobXZid3V1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQzNjQxNTMsImV4cCI6MjA5OTk0MDE1M30.VtdOnI169-erf48NpxLPCC0th6kHqBcsBuCauOx52HI');
    const s = await sb.auth.getSession();
    if (!s.data.session) return porte('Cette porte est fermée', 'Connecte-toi avec le compte de la famille pour entrer.', '../connexion.html', 'Se connecter');
    const a = await sb.rpc('est_admin');
    if (a.error || a.data !== true) return porte('Cet espace est privé', 'Il est réservé à un seul compte.', '../index.html', 'Retour à l’accueil');
    moi = s.data.session.user.id;
    ouvrir();
    const r = await sb.from('ecole_progression').select('id,donnees').limit(1000);
    if (r.error) { moi = null; return etat('local'); }
    etat('ligne'); renvoyer(fusionner(r.data.map(x => [x.id, x.donnees])));
  } catch (e) { if (!pret) porte('Connexion impossible', 'Vérifie internet, puis recharge la page.', 'index.html', 'Réessayer'); }
}

/* ---------- Texte ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N = '\u00a0';
const fr = s => esc(s).replace(/ ([?:;!»€%])/g, N + '$1').replace(/« /g, '«' + N).replace(/(\d) (?=\d{3}(\D|$))/g, '$1' + N).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const nb = s => /^[−+-]?[\d ,.]+( ?[€%])?$/.test(s.replace(/\*/g, ''));
function md(t) {
  const L = t.split('\n').filter(x => x.trim()); let h = '', i = 0;
  while (i < L.length) {
    if (L[i].startsWith('- ')) { h += '<ul>'; while (i < L.length && L[i].startsWith('- ')) h += '<li>' + fr(L[i++].slice(2)) + '</li>'; h += '</ul>'; }
    else if (L[i].startsWith('|')) {
      const R = []; while (i < L.length && L[i].startsWith('|')) R.push(L[i++].trim().slice(1, -1).split('|').map(c => c.trim()));
      h += '<div class="scroll"><table><thead><tr>' + R[0].map((c, k) => `<th${R[1] && nb(R[1][k] || 'x') ? ' style="text-align:right"' : ''}>${fr(c)}</th>`).join('') + '</tr></thead><tbody>'
        + R.slice(1).map(r => '<tr>' + r.map(c => `<td${c && nb(c) ? ' class="n"' : ''}>${fr(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
    }
    else if (L[i].startsWith('# ')) h += '<h3>' + fr(L[i++].slice(2)) + '</h3>';
    else h += '<p>' + fr(L[i++]) + '</p>';
  }
  return h;
}
const liste = a => '<ul>' + a.map(x => '<li>' + fr(x) + '</li>').join('') + '</ul>';
const eur = n => (isFinite(n) ? Math.round(n).toLocaleString('fr-FR') : '–') + N + '€';

/* ---------- Progression ---------- */
const JOUR = 864e5, DELAIS = [1, 1, 3, 7, 16, 35, 70];
const minuit = () => new Date().setHours(0, 0, 0, 0);
/* Note d'une leçon sur 20 : exercice écrit 12 points, quiz 8 points. Validée à partir de 18 (90 %). */
const SEUIL = 18, noteL = id => (P['g-' + id] || {}).note, faite = id => noteL(id) >= SEUIL;
const n20 = x => String(Math.round(x * 2) / 2).replace('.', ',');
const avance = m => m.l.filter(l => faite(l.id)).length;
const suivante = () => TOUTES.find(l => !faite(l.id));
const question = k => { const [id, n] = k.split('-'), x = LEC[id]; return x && x.l.q[n] ? {k, q: x.l.q[n], l: x.l, m: x.m} : null; };
const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pris = (a, n) => melange(a).slice(0, n);
const clesDe = m => m.l.flatMap(l => l.q.map((_, n) => l.id + '-' + n));
/* Mémoire : chaque question vue devient une carte. b = boîte (0 à 6), v = date de retour, r = dernière réponse juste, f = sûr de soi mais faux */
const cartes = () => (P.cartes || {}).k || {};
const dues = () => Object.keys(cartes()).filter(k => question(k) && cartes()[k].v <= minuit() + JOUR - 1);
const erreurs = () => Object.keys(cartes()).filter(k => question(k) && !cartes()[k].r).sort((a, b) => (cartes()[b].f || 0) - (cartes()[a].f || 0));
const solides = m => clesDe(m).filter(k => (cartes()[k] || {}).b >= 3).length;
/* conf : 2 sûr, 1 hésite, 0 au hasard, null = épreuve sans aide */
function memoriser(rep) {
  const k = {...cartes()}, c = {...((P.confiance || {}).c || {})}; let conf = false;
  rep.forEach(({k: q, ok, conf: z}) => {
    const a = k[q] || {b: 0, n: 0}, tot = a.v <= minuit() + JOUR - 1 || !a.n;
    let b = !ok ? 0 : z === 0 ? Math.min(a.b, 1) : z === 1 ? Math.max(1, a.b) : tot ? Math.min(6, a.b + 1) : a.b;
    k[q] = {b, n: a.n + 1, r: ok ? 1 : 0, f: !ok && z === 2 ? 1 : 0, v: minuit() + DELAIS[b] * JOUR};
    if (z != null) { const u = c[z] || [0, 0]; c[z] = [u[0] + 1, u[1] + (ok ? 1 : 0)]; conf = true; }
  });
  garder('cartes', {k}); if (conf) garder('confiance', {c});
}
const calc = id => window.CALCULS.find(x => x.id === id), calcsDe = m => window.CALCULS.filter(x => x.m === m.id);
const suite3 = id => (((P.calculs || {}).k || {})[id] || {}).s || 0;
function noterCalcul(id, ok) { const k = {...((P.calculs || {}).k || {})}, a = k[id] || {s: 0, n: 0}; k[id] = {s: ok ? a.s + 1 : 0, n: a.n + 1}; garder('calculs', {k}); }
/* Les cinq preuves de maîtrise d'une matière */
function preuves(m) {
  const q = P['q-' + m.id], c = calcsDe(m), ex = m.l.filter(l => ((P['x-' + l.id] || {}).p || []).length >= 2).length, n = clesDe(m).length, so = solides(m);
  const p = [['Comprendre', 'leçons à 18/20 ou plus', avance(m), m.l.length], ['Expliquer', 'avec mes mots, 2 points sur 3', ex, m.l.length], ['Retenir', 'questions retrouvées plusieurs jours après', Math.min(so, Math.ceil(n * .7)), Math.ceil(n * .7)], ['Réussir seul', 'interro à 80 %', q && q.s / q.t >= .8 ? 1 : 0, 1]];
  if (c.length) p.splice(2, 0, ['Calculer', '3 fois de suite sans aide', c.filter(x => suite3(x.id) >= 3).length, c.length]);
  return p;
}
const pct = m => { const p = preuves(m); return Math.round(p.reduce((a, x) => a + x[2] / x[3], 0) / p.length * 100); };
const niveau = m => { const x = pct(m); return x === 100 ? 'Maîtrisé' : x >= 60 ? 'Solide' : x > 0 ? 'En cours' : 'À découvrir'; };

/* ---------- Entraînement : réponse, degré de certitude, correction immédiate ---------- */
let enCours = null;
function quiz(cible, cles, fin) {
  const S = {i: 0, s: 0, rep: [], det: {}, cles}; enCours = null;
  const pose = () => {
    const x = question(cles[S.i]), ordre = melange(x.q[1].map((_, k) => k)); let choix = null;
    cible.innerHTML = `<p>Question ${S.i + 1} sur ${cles.length}${cles.length > 3 ? ' · ' + esc(court(x.m)) : ''}</p><p class="q">${fr(x.q[0])}</p>${ordre.map(k => `<button class="opt" data-k="${k}">${fr(x.q[1][k])}</button>`).join('')}<div class="fb" aria-live="polite"></div>`;
    const O = cible.querySelectorAll('.opt'), F = cible.querySelector('.fb');
    O.forEach(b => b.onclick = () => {
      enCours = S; choix = +b.dataset.k; O.forEach(o => o.classList.toggle('sel', o === b));
      if (F.innerHTML) return;
      F.innerHTML = '<p><b>Tu en es sûr ?</b></p><div class="conf"><button data-z="2">Sûr</button><button data-z="1">J’hésite</button><button data-z="0">Au hasard</button></div>';
      F.querySelectorAll('[data-z]').forEach(c => c.onclick = () => {
        const ok = choix === x.q[2], z = +c.dataset.z; if (ok) S.s++; S.det[x.k] = ok ? 1 : 0; S.rep.push({k: x.k, ok, conf: z});
        O.forEach(o => { o.disabled = true; o.classList.remove('sel'); if (+o.dataset.k === x.q[2]) o.classList.add('ok'); else if (+o.dataset.k === choix) o.classList.add('ko'); });
        const dit = ok ? (z === 2 ? 'Juste.' : z === 1 ? 'Juste, tu peux te faire confiance.' : 'Juste, mais au hasard : elle reviendra demain.') : z === 2 ? 'Faux, alors que tu en étais sûr. C’est l’erreur la plus utile à corriger : elle reviendra en premier.' : 'Pas tout à fait.';
        F.innerHTML = `<p><b>${dit}</b> ${fr(x.q[3])}</p><button class="btn">${S.i + 1 < cles.length ? 'Question suivante' : 'Terminer'}</button>`;
        F.querySelector('.btn').onclick = () => { S.i++; if (S.i < cles.length) pose(); else { enCours = null; memoriser(S.rep); fin(S); } };
      });
    });
  };
  pose();
}
/* ---------- Épreuve : aucune correction avant la fin, « je ne sais pas » accepté ---------- */
function epreuveSeule(cible, items, fin) {
  const S = {i: 0, s: 0, t: items.length, r: []};
  const note = (ok, x, dite) => { if (ok) S.s++; S.r.push({...x, ok, dite}); S.i++; if (S.i < items.length) pose(); else { enCours = null; memoriser(S.r.filter(y => y.k).map(y => ({k: y.k, ok: y.ok, conf: null}))); fin(S); } };
  const pose = () => {
    const it = items[S.i], tete = `<p>Question ${S.i + 1} sur ${items.length}</p>`;
    if (it.startsWith('calc:')) {
      const c = calc(it.slice(5)), e = c.g();
      cible.innerHTML = `${tete}<p class="q">${fr(e.q)}</p>${champ(e.u)}<div class="row"><button class="btn" id="va">Valider</button><button class="btn b2" id="ns">Je ne sais pas</button></div>`;
      const v = () => { const n = lire($('rep').value); if (isNaN(n)) return $('rep').focus(); enCours = S; note(juste(n, e), {q: e.q, c: e.c, m: C.find(m => m.id === c.m)}, $('rep').value + ' ' + e.u); };
      $('va').onclick = v; $('rep').onkeydown = z => { if (z.key === 'Enter') v(); }; $('ns').onclick = () => note(false, {q: e.q, c: e.c, m: C.find(m => m.id === c.m)}, null);
    } else {
      const x = question(it);
      cible.innerHTML = `${tete}<p class="q">${fr(x.q[0])}</p>${melange(x.q[1].map((_, k) => k)).map(k => `<button class="opt" data-k="${k}">${fr(x.q[1][k])}</button>`).join('')}<div class="row"><button class="btn b2" id="ns">Je ne sais pas</button></div>`;
      const base = {k: x.k, q: x.q[0], c: '**' + x.q[1][x.q[2]] + '**. ' + x.q[3], m: x.m};
      cible.querySelectorAll('.opt').forEach(b => b.onclick = () => { enCours = S; note(+b.dataset.k === x.q[2], base, x.q[1][b.dataset.k]); }); $('ns').onclick = () => note(false, base, null);
    }
  };
  pose();
}
const corrige = S => { const f = S.r.filter(x => !x.ok); return f.length ? '<h3>À reprendre</h3>' + f.map(x => `<div class="cor"><b>${fr(x.q)}</b><p>${x.dite ? 'Ta réponse : ' + fr(x.dite) : 'Tu as dit : je ne sais pas'}</p>${md(x.c)}</div>`).join('') : ''; };

/* ---------- Calculs à chiffres variables ---------- */
const lire = s => parseFloat(String(s).replace(/[\s\u00a0\u202f€%]/g, '').replace('−', '-').replace(',', '.'));
const proche = (a, b, t) => Math.abs(a - b) <= Math.max(Math.abs(b) * t, .011);
const juste = (n, e) => proche(n, e.r, e.t);
const champ = u => `<label class="rep" for="rep"><span>Ta réponse</span><input id="rep" inputmode="text" autocomplete="off"><b>${u}</b></label>`;
function calculer(cible, id, apres) {
  const c = calc(id), e = c.g(); let essai = 0; enCours = e;
  cible.innerHTML = `<p><b>${fr(c.t)}</b> · ${Math.min(3, suite3(id))} / 3 de suite</p><p class="q">${fr(e.q)}</p>${champ(e.u)}<div class="row"><button class="btn" id="va">Valider</button></div><div class="fb" aria-live="polite"></div>`;
  const F = cible.querySelector('.fb'), fini = ok => { enCours = null; noterCalcul(id, ok && !essai); $('va').disabled = $('rep').disabled = true;
    F.innerHTML = `<p><b>${ok ? (essai ? 'Juste au deuxième essai. Refais-en un pour l’ancrer.' : 'Juste, du premier coup.') : 'La bonne méthode :'}</b></p>${md(e.c)}<div class="row"><button class="btn" id="enc">Un autre, chiffres différents</button>${apres ? '<button class="btn b2" id="sui">Continuer</button>' : ''}</div>`;
    $('enc').onclick = () => calculer(cible, id, apres); if (apres) $('sui').onclick = apres; };
  const v = () => { const n = lire($('rep').value); if (isNaN(n)) return $('rep').focus(); if (juste(n, e)) return fini(true); const d = e.f.find(x => proche(n, x[0], .01)); if (essai++) { essai = 2; return fini(false); }
    F.innerHTML = `<p><b>Pas encore.</b> ${fr(d ? d[1] : e.a)} Essaie une deuxième fois.</p>`; $('rep').select(); };
  $('va').onclick = v; $('rep').onkeydown = z => { if (z.key === 'Enter' && !$('va').disabled) v(); };
}
function score(id, s, t) { const a = P[id] || {}; const mieux = !a.t || s / t >= a.s / a.t; garder(id, {s: mieux ? s : a.s, t: mieux ? t : a.t, dernier: s, n: (a.n || 0) + 1}); }

/* ---------- Pages ---------- */
function accueil() {
  const s = suivante(), f = TOUTES.filter(l => faite(l.id)).length, du = dues().length;
  V.innerHTML = tete('Romain', 'École du repreneur', `Partir de zéro, et finir par reprendre une entreprise.`) + `<div class="in">
  <section class="box" style="margin-top:6px"><h2>Ma progression</h2><span class="total">${f} / ${TOUTES.length}</span><p>leçon${f > 1 ? 's' : ''} validée${f > 1 ? 's' : ''} à 90 %</p>
    <div class="row">${P.test || f ? `<a class="btn" href="#seance">Ma séance du jour${du ? ` : ${du} à revoir` : ''}</a>` : '<a class="btn" href="#test">Commencer par le test de niveau</a>'}${s ? `<a class="btn b2" href="#l-${s.id}">${noteL(s.id) != null ? 'Recommencer : ' + fr(s.t) : f ? 'Leçon suivante' : 'Aller à la première leçon'}</a>` : ''}</div>
    <div class="rail">${C.map(m => `<a href="#m-${m.id}" style="${ton(TON[m.id])}" aria-label="${esc(m.t)}, ${pct(m)} %">${pct(m) ? `<i style="height:${pct(m)}%"></i>` : ''}<span>${esc(court(m))}</span></a>`).join('')}</div><p class="cap">Un barreau est plein quand la matière est maîtrisée.</p></section>
  ${[...new Set(C.map(m => m.bloc))].map(b => { const k = window.CAS.find(x => x.b === b), pk = (P['k-' + k.id] || {}).p; return `<section class="box" style="${ton(BLOC[b])}"><h2>${esc(b)}</h2>${C.filter(m => m.bloc === b).map(m => `<a class="mat" href="#m-${m.id}" style="${ton(TON[m.id])}"><span><b>${esc(m.t)}</b><small>${fr(m.d)}</small></span><em>${niveau(m)}</em><div class="bar"><i style="width:${pct(m)}%"></i></div></a>`).join('')}<a class="mat" href="#k-${k.id}"><span><b>Mise en situation</b><small>${fr(k.t)}</small></span><em>${pk ? pk.length + ' / 5' : 'À faire'}</em></a></section>`; }).join('')}<p id="sauv" style="margin:28px 0 0">${TXT_SAUV[sauvegarde]()}</p></div>`;
}
function matiere(m) {
  const r = P['q-' + m.id], c = calcsDe(m);
  V.innerHTML = tete(m.bloc, esc(m.t), fr(m.d), '#accueil') + `<div class="read">
  <section class="box" style="margin-top:6px"><h2>${niveau(m)}</h2><div class="pre">${preuves(m).map(([a, b, x, n]) => `<div><span><b>${a}</b> <small>${b}</small></span><em class="${x >= n ? 'ok' : ''}">${n === 1 ? (x ? 'Fait' : 'À faire') : x + ' / ' + n}</em><div class="bar"><i style="width:${x / n * 100}%"></i></div></div>`).join('')}</div></section>
  <section class="box"><h2>Les leçons</h2>${m.l.map((l, i) => { const p = noteL(l.id); return `<a class="les" href="#l-${l.id}"><span>${i + 1}</span><b>${fr(l.t)}<small>${fr(l.o)}</small></b><em class="${faite(l.id) ? 'ok' : ''}">${p != null ? n20(p) + ' / 20' + (faite(l.id) ? '' : ' · à refaire') : 'À faire'}</em></a>`; }).join('')}</section>
  <div class="row"><a class="btn" href="#q-${m.id}">${r ? 'Refaire l’interro' : 'Passer l’interro'}</a>${r ? `<p style="align-self:center;margin:0">Meilleure note : <b>${r.s} / ${r.t}</b></p>` : ''}</div>
  ${c.length ? `<section class="box"><h2>Les calculs</h2>${c.map(x => `<a class="les" href="#c-${x.id}"><b>${fr(x.t)}</b><em class="${suite3(x.id) >= 3 ? 'ok' : ''}">${suite3(x.id) >= 3 ? 'Acquis' : suite3(x.id) + ' / 3 de suite'}</em></a>`).join('')}</section>` : ''}
  <div class="ia"><h3>Ce que l'IA fait dans cette matière</h3><p><b>Elle fait tout, tu contrôles</b></p>${liste(m.seule)}<p><b>Elle prépare, tu décides</b></p>${liste(m.prep)}<p><b>Ça reste pour toi</b></p>${liste(m.toi)}
  <p><b>Questions à lui poser</b></p><ul class="ask">${m.ask.map((a, i) => `<li><span>${fr(a)}</span><button data-c="${i}">Copier</button></li>`).join('')}</ul></div></div>`;
  V.querySelectorAll('[data-c]').forEach(b => b.onclick = () => copier(m.ask[b.dataset.c], b));
}
function copier(t, b) { const a = b.textContent; const dit = x => { b.textContent = x; setTimeout(() => b.textContent = a, 1800); }; try { navigator.clipboard.writeText(t).then(() => dit('Copié'), () => dit('Copie refusée')); } catch (e) { dit('Copie refusée'); } }
function lecon({l, m, i}) {
  const k = TOUTES.indexOf(l), av = TOUTES[k - 1], ap = TOUTES[k + 1], carnet = P['n-' + l.id], x0 = P['x-' + l.id] || {}, E0 = 'e-' + l.id;
  V.innerHTML = tete(court(m), fr(l.t), `Leçon ${i + 1} sur ${m.l.length}. ${fr(l.o)}${noteL(l.id) != null ? `<br>Meilleure note : ${n20(noteL(l.id))}/20` : ''}`, '#m-' + m.id) + `<article class="read"><div class="cours">${md(l.x)}</div>
  <div class="cas"><h3>À l'Atelier Bertin</h3>${md(l.cas)}</div>
  <div class="ia"><h3>Et l'IA là-dedans ?</h3>${md(l.ia)}</div>
  <section class="quiz"><h2>1. À toi de répondre</h2><p>Sur 12 points</p>${md(l.ex[0])}<label for="rx">Ta réponse</label><textarea id="rx"></textarea><div id="ex" aria-live="polite"></div></section>
  <section class="quiz"><h2>2. Quiz</h2><p>Sur 8 points</p><div id="qz"></div></section>
  <section class="note" id="nl" aria-live="polite"></section>
  <section class="quiz"><h2>3. Explique avec tes mots</h2><label for="exp">Pour mieux retenir, sans compter dans la note. Sans remonter dans la page, explique cette leçon comme si tu parlais à un collègue.</label><textarea id="exp"></textarea><div class="row"><button class="btn" id="voir">Comparer avec les points clés</button></div><div id="pc"></div></section>
  <h3>Mes notes</h3><label for="note">Ce que tu as vu sur le terrain, ou veux demander.</label><textarea id="note"></textarea>
  <div class="row">${av ? `<a class="btn b2" href="#l-${av.id}">Leçon précédente</a>` : ''}${ap ? `<a class="btn b2" href="#l-${ap.id}">Leçon suivante</a>` : ''}</div></article>`;
  const R = $('rx'), ex = () => P[E0] || {};
  /* Exercice écrit : un premier essai avec des pistes, un second qui compte */
  const exo = () => {
    const e = ex(); R.value = e.txt || ''; R.disabled = !!e.fini;
    if (e.fini) {
      $('ex').innerHTML = `<p class="big">${n20(e.r * 12)} / 12</p>${e.det.map(x => `<p class="crit ${x.v >= 1 ? 'ok' : x.v ? '' : 'ko'}"><b>${x.v >= 1 ? 'Trouvé' : x.v ? 'En partie' : 'Manque'}</b> ${fr(x.h)}</p>`).join('')}<div class="cas"><h3>Le corrigé</h3>${md(l.ex[1])}</div>${e.corr ? `<div class="cas"><h3>La correction de Claude</h3>${md(e.corr)}</div>` : e.r < 1 && e.txt ? `<div class="row"><button class="btn b2" id="rel" ${e.rel ? 'disabled' : ''}>${e.rel ? 'Relecture demandée' : 'Ma réponse est juste, dite autrement'}</button></div><p id="relt">${e.rel ? 'Dans Claude, écris : « corrige mes réponses ».' : ''}</p>` : ''}`;
      if ($('rel')) $('rel').onclick = () => { garder(E0, {...ex(), rel: 1}); exo(); };
      return;
    }
    $('ex').innerHTML = `${e.essai ? `<p><b>Pas encore complet.</b> Complète ta réponse, puis valide une deuxième fois. Il reste à répondre à :</p><ul>${e.manque.map(h => `<li>${fr(h)}</li>`).join('')}</ul>` : ''}<div class="row"><button class="btn" id="val">${e.essai ? 'Valider définitivement' : 'Valider ma réponse'}</button><button class="btn b2" id="nsp">Je ne sais pas</button></div><p id="aide"></p>`;
    const finir = c => { garder(E0, {txt: R.value, fini: 1, r: c.r, det: c.d, h: [...(ex().h || []), {txt: R.value, r: c.r, le: Date.now()}].slice(-5)}); exo(); noteLecon(); };
    $('val').onclick = () => { if (!R.value.trim()) { $('aide').textContent = 'Écris d’abord ta réponse, même courte.'; return R.focus(); }
      const c = window.corrigerExo(l.id, R.value); if (c.r >= 1 || ex().essai) return finir(c);
      garder(E0, {...ex(), txt: R.value, essai: 1, manque: c.d.filter(x => x.v < 1).map(x => x.h)}); exo(); };
    $('nsp').onclick = () => finir(window.corrigerExo(l.id, ''));
  };
  let te; R.oninput = () => { clearTimeout(te); te = setTimeout(() => { if (!ex().fini) garder(E0, {...ex(), txt: R.value}); }, 700); };
  const qz = () => { const p = P[l.id];
    if (p && p.run) { $('qz').innerHTML = `<p class="big">${n20(p.dernier / 3 * 8)} / 8</p><p>${p.dernier} bonne${p.dernier > 1 ? 's' : ''} réponse${p.dernier > 1 ? 's' : ''} sur 3. Ces questions reviendront dans tes séances, de plus en plus espacées.</p>`; return; }
    quiz($('qz'), l.q.map((_, n) => l.id + '-' + n), S => { score(l.id, S.s, 3); garder(l.id, {...P[l.id], run: 1}); qz(); noteLecon(); }); };
  const noteLecon = () => { const e = ex(), p = P[l.id] || {}, N = $('nl');
    if (!e.fini || !p.run) { N.innerHTML = `<h2>Ma note</h2><p>${e.fini ? 'Il te reste le quiz.' : p.run ? 'Il te reste l’exercice écrit.' : 'Réponds à l’exercice et au quiz pour avoir ta note.'} Il faut 18/20, soit 90 %, pour valider la leçon.</p>`; return; }
    const t = e.r * 12 + p.dernier / 3 * 8, g = P['g-' + l.id] || {}, ok = t >= SEUIL - .01;
    if (g.run !== e.h.length) garder('g-' + l.id, {note: Math.max(g.note || 0, t), der: t, run: e.h.length, n: (g.n || 0) + 1});
    N.className = 'note ' + (ok ? 'bon' : 'non');
    N.innerHTML = `<h2>Ma note</h2><p class="big">${n20(t)} / 20</p><p>${ok ? '<b>Leçon validée.</b>' : `<b>Moins de 90 % : on recommence.</b> ${e.r < 1 && p.dernier < 3 ? 'Relis la leçon et le corrigé' : e.r < 1 ? 'C’est l’exercice écrit qui coince : relis le corrigé' : 'C’est le quiz qui coince : relis la leçon'}, puis refais tout sans regarder.`}</p><div class="row">${ok ? (ap ? `<a class="btn" href="#l-${ap.id}">Suivante : ${fr(ap.t)}</a>` : '') : ''}<button class="btn ${ok ? 'b2' : ''}" id="tout">Recommencer la leçon</button></div>`;
    $('tout').onclick = () => { garder(E0, {txt: '', h: ex().h}); garder(l.id, {...P[l.id], run: 0}); afficher(); }; onglets(); };
  exo(); qz(); noteLecon();
  const E = $('exp'), cl = window.CLES[l.id]; E.value = x0.txt || '';
  const points = () => { const p = (P['x-' + l.id] || {}).p || []; $('pc').innerHTML = '<p><b>Coche honnêtement ce qui était dans ton explication :</b></p>' + cl.map((c, n) => `<label class="chk"><input type="checkbox" id="pc${n}" ${p.includes(n) ? 'checked' : ''}><span>${fr(c)}</span></label>`).join('') + '<div class="row"><button class="btn b2" id="cc">Copier pour que Claude me corrige</button></div>';
    cl.forEach((_, n) => $('pc' + n).onchange = () => garder('x-' + l.id, {txt: E.value, p: cl.map((_, i) => i).filter(i => $('pc' + i).checked)}));
    $('cc').onclick = () => copier(`Leçon « ${l.t} » (${m.t}). Voici mon explication :\n${E.value}\n\nPoints attendus : ${cl.join(' ; ')}.\nDis-moi ce qui est juste, ce qui manque, ce qui est faux, puis pose-moi une question difficile.`, $('cc')); };
  $('voir').onclick = () => { if (E.value.trim().length < 40) { $('pc').innerHTML = '<p>Écris d’abord au moins deux phrases : c’est l’effort de retrouver qui fait retenir.</p>'; return E.focus(); } garder('x-' + l.id, {txt: E.value, p: (P['x-' + l.id] || {}).p || []}); points(); };
  if (x0.p) points();
  const z = $('note'); z.value = carnet ? carnet.txt : ''; let t;
  z.oninput = () => { clearTimeout(t); t = setTimeout(() => garder('n-' + l.id, {txt: z.value}), 700); };
}
const cadre = (t, x) => { V.innerHTML = tete('École', t, x, '#accueil') + `<div class="read"><div id="qz"></div></div>`; return $('qz'); };
function interro(m) {
  const Z = cadre('Interro : ' + esc(m.t), 'Tu es seul : aucune correction avant la fin. Il faut 80 % pour valider. Dis « je ne sais pas » plutôt que de deviner.');
  epreuveSeule(Z, melange([...pris(clesDe(m), 10), ...pris(calcsDe(m), 2).map(c => 'calc:' + c.id)]), S => { score('q-' + m.id, S.s, S.t);
    Z.innerHTML = `<p class="big">${S.s} / ${S.t}</p><p>${S.s / S.t >= .8 ? 'Validé.' : 'Pas encore à 80 %. Reprends ce qui suit, puis repasse-la dans quelques jours, pas tout de suite.'}</p>${corrige(S)}<div class="row"><a class="btn" href="#m-${m.id}">Retour à la matière</a></div>`; });
}
function test() {
  const Z = cadre('Test de niveau', 'Deux questions par matière, sans correction immédiate. Le but est de savoir par où commencer : réponds sans chercher, et dis « je ne sais pas » sans hésiter.');
  epreuveSeule(Z, C.flatMap(m => pris(clesDe(m), 2)), S => {
    const n = C.map(m => ({m, s: S.r.filter(x => x.m === m && x.ok).length})); garder('test', {s: S.s, t: S.t, m: Object.fromEntries(n.map(x => [x.m.id, x.s]))});
    const o = [['À apprendre en premier', 0], ['À consolider', 1], ['Déjà de bonnes bases', 2]];
    Z.innerHTML = `<p class="big">${S.s} / ${S.t}</p><p>C’est ton point de départ, pas une note. Refais ce test dans deux mois pour mesurer le chemin.</p>${o.map(([t, k]) => { const l = n.filter(x => x.s === k); return l.length ? `<h3>${t}</h3>${l.map(x => `<a class="les" href="#m-${x.m.id}"><b>${esc(x.m.t)}</b><em>${x.s} / 2</em></a>`).join('')}` : ''; }).join('')}<div class="row"><a class="btn" href="#accueil">Retour à l’accueil</a></div>`; });
}
/* Séance du jour : rappel espacé et mélangé, un calcul, puis du neuf */
function seance() {
  const Z = cadre('Ma séance du jour', 'Environ 15 minutes : d’abord retrouver ce que tu as déjà vu, ensuite un calcul, et enfin du nouveau.');
  const vus = C.filter(m => m.l.some(l => P[l.id])), k = pris(erreurs().filter(x => dues().includes(x)), 6), q = melange([...new Set([...k, ...pris(dues(), 12)])].slice(0, 12)), s = suivante();
  const ca = window.CALCULS.filter(x => vus.some(m => m.id === x.m)).sort((a, b) => suite3(a.id) - suite3(b.id) || Math.random() - .5)[0];
  const neuf = () => { enCours = null; Z.innerHTML = `<h2>${s ? 'Étape 3 : du nouveau' : 'Séance terminée'}</h2><p style="margin-top:10px">${s ? 'Une seule leçon suffit. Mieux vaut 15 minutes par jour que deux heures le dimanche.' : 'Tu as vu toutes les leçons. Continue les séances : c’est ce qui fait durer.'}</p><div class="row">${s ? `<a class="btn" href="#l-${s.id}">${fr(s.t)}</a>` : ''}<a class="btn b2" href="#accueil">M'arrêter là</a></div>`; };
  const deux = () => { if (!ca) return neuf(); Z.innerHTML = '<h2>Étape 2 : un calcul</h2><div id="cz" style="margin-top:12px"></div>'; calculer($('cz'), ca.id, neuf); };
  if (!q.length) { Z.innerHTML = `<p>Rien à revoir aujourd’hui.${vus.length ? '' : ' Tes séances se rempliront dès ta première leçon.'}</p><div class="row"><button class="btn" id="go">Continuer</button></div>`; $('go').onclick = deux; return; }
  Z.innerHTML = `<h2>Étape 1 : ${q.length} question${q.length > 1 ? 's' : ''} à retrouver</h2><div id="cz" style="margin-top:12px"></div>`;
  quiz($('cz'), q, S => { Z.innerHTML = `<p class="big">${S.s} / ${q.length}</p><p>Ce que tu as su reviendra plus tard, ce que tu as raté reviendra demain.</p><div class="row"><button class="btn" id="go">Étape suivante</button></div>`; $('go').onclick = deux; });
}
function revisions() {
  const e = erreurs(), Z = cadre('Révisions', 'Tes erreurs, en commençant par celles dont tu étais sûr.');
  if (!e.length) { Z.innerHTML = '<p>Aucune erreur en attente.</p><div class="row"><a class="btn" href="#accueil">Retour à l’accueil</a></div>'; return; }
  quiz(Z, e.slice(0, 12), S => { Z.innerHTML = `<p class="big">${S.s} / ${S.cles.length}</p><div class="row"><a class="btn" href="#resultats">Voir mes résultats</a></div>`; });
}
function situation(k) {
  const p = P['k-' + k.id] || {}, Z = cadre(fr(k.t), 'Mise en situation : ' + esc(k.b) + '. Il n’y a pas une seule bonne réponse, mais il y a des oublis qui coûtent cher.');
  Z.innerHTML = `${md(k.x)}<label for="exp">Ta réponse. Écris ou dicte ce que tu ferais vraiment.</label><textarea id="exp" style="min-height:220px"></textarea><div class="row"><button class="btn" id="voir">Voir la grille de correction</button></div><div id="pc"></div>`;
  const E = $('exp'); E.value = p.txt || ''; let t; E.oninput = () => { clearTimeout(t); t = setTimeout(() => garder('k-' + k.id, {...P['k-' + k.id], txt: E.value}), 700); };
  const grille = () => { const q = (P['k-' + k.id] || {}).p || []; $('pc').innerHTML = '<h3>Ma grille</h3><p>Coche seulement ce que tu avais écrit.</p>' + k.g.map((c, n) => `<label class="chk"><input type="checkbox" id="pc${n}" ${q.includes(n) ? 'checked' : ''}><span>${fr(c)}</span></label>`).join('') + '<div class="row"><button class="btn" id="cc">Copier pour que Claude me corrige</button></div>';
    k.g.forEach((_, n) => $('pc' + n).onchange = () => garder('k-' + k.id, {txt: E.value, p: k.g.map((_, i) => i).filter(i => $('pc' + i).checked)}));
    $('cc').onclick = () => copier(`Mise en situation « ${k.t} » :\n${k.x}\n\nMa réponse :\n${E.value}\n\nCritères : ${k.g.join(' ; ')}.\nNote-moi sur 20 sans complaisance, critère par critère. Montre-moi ma plus grosse erreur, puis complique la situation et demande-moi ce que je fais.`, $('cc')); };
  $('voir').onclick = () => { if (E.value.trim().length < 120) { $('pc').innerHTML = '<p>Développe un peu plus avant de regarder la grille : cinq ou six phrases.</p>'; return E.focus(); } garder('k-' + k.id, {txt: E.value, p: (P['k-' + k.id] || {}).p || []}); grille(); };
  if (p.p) grille();
}
function dossier() {
  const f = (P.dossier || {}).f || {}, n = window.DOSSIER.reduce((a, b) => a + b[1].length, 0);
  const fait = () => Object.values(((P.dossier || {}).f) || {}).filter(Boolean).length;
  V.innerHTML = tete('École', 'Mon dossier de reprise', `<b id="nd"></b> étapes faites sur ${n}. Coche au fur et à mesure, dans la vraie vie.`, '#accueil') + `<div class="read">
  ${window.DOSSIER.map(([t, a], i) => `<section class="box" style="${ton(['orange', 'salmon', 'blue', 'gold', 'teal'][i])}${i ? '' : ';margin-top:6px'}"><h2>${t}</h2>${a.map((x, j) => `<label class="chk"><input type="checkbox" id="d${i}-${j}" ${f[i + '-' + j] ? 'checked' : ''}><span>${fr(x)}</span></label>`).join('')}</section>`).join('')}
  <h3>Mes critères, mes interdits, mes contacts</h3><label for="crit">Garde ici ce que tu cherches et ce que tu refuses. N'y mets aucun nom d'entreprise couvert par un accord de confidentialité.</label><textarea id="crit" style="min-height:180px"></textarea></div>`;
  $('nd').textContent = fait();
  V.querySelectorAll('.chk input').forEach(c => c.onchange = () => { garder('dossier', {f: {...((P.dossier || {}).f || {}), [c.id.slice(1)]: c.checked}}); $('nd').textContent = fait(); });
  const z = $('crit'); z.value = (P.criteres || {}).txt || ''; let t; z.oninput = () => { clearTimeout(t); t = setTimeout(() => garder('criteres', {txt: z.value}), 700); };
}
function resultats() {
  const e = erreurs(), c = (P.confiance || {}).c || {}, sur = c[2], L = {2: 'Sûr', 1: 'J’hésite', 0: 'Au hasard'};
  V.innerHTML = tete('École', 'Mon livret', 'Une matière est maîtrisée quand toutes les preuves sont réunies : comprendre, expliquer, calculer, retenir dans le temps, et réussir seul.', '#accueil') + `<div class="read"><section class="box" style="margin-top:6px"><h2>Mes matières</h2>
  ${C.map(m => `<a class="mat" href="#m-${m.id}" style="${ton(TON[m.id])}"><span><b>${esc(m.t)}</b><small>${preuves(m).map(([a, , x, n]) => a + ' ' + (n === 1 ? (x ? 'oui' : 'non') : x + '/' + n)).join(' · ')}</small></span><em>${niveau(m)}</em><div class="bar"><i style="width:${pct(m)}%"></i></div></a>`).join('')}</section>
  <h3>Est-ce que tu sais ce que tu sais ?</h3>${sur ? `<table><thead><tr><th>Quand tu réponds</th><th style="text-align:right">Fois</th><th style="text-align:right">Juste</th></tr></thead><tbody>${[2, 1, 0].filter(z => c[z]).map(z => `<tr><td>${L[z]}</td><td class="n">${c[z][0]}</td><td class="n">${Math.round(c[z][1] / c[z][0] * 100)} %</td></tr>`).join('')}</tbody></table><p style="margin-top:12px">${sur[1] / sur[0] >= .85 ? 'Quand tu es sûr, tu as raison : ton jugement est fiable.' : 'Tu es parfois sûr à tort. Pour un patron, c’est le plus dangereux : vérifie avant de décider.'}</p>` : '<p>Réponds à quelques quiz pour le découvrir.</p>'}
  <div class="row"><button class="btn" id="cb">Copier mon bilan pour Claude</button><a class="btn b2" href="#revisions">Réviser mes erreurs (${e.length})</a><a class="btn b2" href="#test">${P.test ? 'Refaire' : 'Faire'} le test de niveau</a></div>
  ${e.length ? '<h3>À corriger en premier</h3>' + e.slice(0, 15).map(k => { const x = question(k); return `<a class="les" href="#l-${x.l.id}"><b>${fr(x.q[0])}<small>${esc(x.m.t)}${cartes()[k].f ? ' · tu en étais sûr' : ''}</small></b></a>`; }).join('') : ''}</div>`;
  $('cb').onclick = () => copier('Mon livret École du repreneur :\n' + C.map(m => `- ${m.t} : ${niveau(m)} (${preuves(m).map(([a, , x, n]) => a + ' ' + x + '/' + n).join(', ')})`).join('\n') + (P.test ? `\nTest de niveau : ${P.test.s}/${P.test.t}` : '') + (sur ? `\nQuand je suis sûr, j'ai raison ${Math.round(sur[1] / sur[0] * 100)} % du temps.` : '') + '\nErreurs en cours :\n' + (e.map(k => '- ' + question(k).q[0] + (cartes()[k].f ? ' (j’en étais sûr)' : '')).join('\n') || '- aucune') + '\nDis-moi franchement où ça coince, et donne-moi des exercices ciblés.', $('cb'));
}

/* ---------- Outils ---------- */
const OUTILS = [
 {id:'dv', t:'Calculateur de devis', p:'Exemple rempli : le garde-corps de 10 m de la leçon « Construire un prix ». Remplace par tes chiffres.',
  f:[['mat','Matière, chutes comprises (€)',650],['st','Sous-traitance, finition (€)',380],['et','Heures d’étude et de relevé',3],['at','Heures d’atelier',16],['po','Heures de pose par personne',5],['np','Nombre de poseurs',2],['dp','Déplacement, location, fixations (€)',90],['tv','Prix de vente de l’heure (€)',85],['tc','Coût réel de l’heure (€)',75.6],['mm','Marge sur matière et sous-traitance (%)',15],['al','Aléas (%)',3],['ta','TVA (%)',20]],
  r:x => { const h = x.et + x.at + x.po * x.np, b = x.mat + x.st + x.dp + h * x.tv + (x.mat + x.st) * x.mm / 100, ht = b * (1 + x.al / 100), c = x.mat + x.st + x.dp + h * x.tc, g = ht - c;
   return ['Prix de vente HT', eur(ht), [['Prix TTC', eur(ht * (1 + x.ta / 100))], ['Heures vendues', h.toLocaleString('fr-FR') + N + 'h'], ['Coût de revient : ton plancher', eur(c)], ['Ce qui te reste', eur(g)], ['Marge sur le prix', (g / ht * 100).toFixed(1).replace('.', ',') + N + '%'], ['Acompte de 30 % TTC', eur(ht * (1 + x.ta / 100) * .3)]],
    g < 0 ? 'Tu vends à perte : revois les heures ou le prix.' : `Si la pose dérape de 4 heures à deux, il te restera ${eur(g - 8 * x.tc)}.`]; }},
 {id:'ch', t:'Coût horaire et seuil de rentabilité', p:'Exemple rempli : l’Atelier Bertin.',
  f:[['n','Personnes qui produisent',5],['h','Heures vendables par personne et par an',1350],['ff','Frais fixes de l’année : salaires, loyer, machines… (€)',510000],['ca','Chiffre d’affaires prévu (€)',900000],['cv','Matière et sous-traitance (€)',330000]],
  r:x => { const c = x.ff / (x.n * x.h), t = 1 - x.cv / x.ca, s = x.ff / t, m = s / x.ca * 12;
   return ['Coût de revient d’une heure', c.toFixed(2).replace('.', ',') + N + '€', [['Heures vendables', (x.n * x.h).toLocaleString('fr-FR') + N + 'h'], ['Seuil de rentabilité', eur(s)], ['Résultat avant impôt', eur(x.ca - x.cv - x.ff)], ['Chaque euro vendu laisse', (t * 100).toFixed(1).replace('.', ',') + N + 'centimes']],
    t <= 0 ? 'La matière coûte plus que tes ventes : revois les chiffres.' : m > 12 ? 'Avec ce chiffre d’affaires, tu perds de l’argent sur l’année.' : `Tu commences à gagner de l’argent après ${m.toFixed(1).replace('.', ',')} mois d’activité.`]; }},
 {id:'ra', t:'Est-ce que ce rachat tient ?', p:'Exemple rempli : le rachat de l’Atelier Bertin avant renégociation. Essaie un prix négocié de 140 000 € et un crédit vendeur sur 5 ans.',
  f:[['eb','EBE affiché (€)',90000],['co','Corrections : salaire normal du patron, loyer… (€, en négatif)',-40000],['mu','Multiple',4],['de','Dettes bancaires de l’entreprise (€)',70000],['tr','Trésorerie de l’entreprise (€)',40000],['pn','Prix négocié des parts (0 = estimation)',0],['fr','Frais et conseils (€)',15000],['cs','Coussin de trésorerie (€)',25000],['ap','Ton apport (€)',50000],['ph','Prêt d’honneur sur 5 ans (€)',30000],['cr','Crédit vendeur (€)',20000],['dc','Durée du crédit vendeur (ans)',3],['tx','Taux de la banque (%)',4],['du','Durée du prêt bancaire (ans)',7],['ae','Ancien emprunt à rembourser par an (€)',14000],['is','Impôt estimé par an (€)',2500]],
  r:x => { const E = x.eb + x.co, est = E * x.mu - x.de + x.tr, px = x.pn || est, b = Math.max(0, px + x.fr + x.cs - x.ap - x.ph - x.cr), i = x.tx / 100, an = i ? b * i / (1 - Math.pow(1 + i, -x.du)) : b / x.du, R = an + x.ph / 5 + (x.dc ? x.cr / x.dc : 0), D = E - x.is - x.ae, q = D / R;
   return ['Couverture des remboursements', isFinite(q) ? q.toFixed(2).replace('.', ',') + N + 'fois' : '–', [['EBE retraité', eur(E)], ['Prix des parts estimé', eur(est)], ['À emprunter à la banque', eur(b)], ['À rembourser par an', eur(R)], ['Disponible par an', eur(D)], ['Avec 15 % d’EBE en moins', ((D - E * .15) / R).toFixed(2).replace('.', ',') + N + 'fois']],
    q >= 1.3 ? 'Zone de confort. Teste quand même la perte du premier client.' : q >= 1 ? 'Trop tendu : baisse le prix, allonge le crédit vendeur ou augmente l’apport.' : 'L’entreprise ne peut pas rembourser à ces conditions.']; }}];
function outils() {
  const m = (P.outils || {}).v || {};
  V.innerHTML = tete('École', 'Outils', 'Trois calculateurs pour t’entraîner sur de vrais chiffres. Ils donnent un ordre de grandeur, pas un avis d’expert.', '#accueil') + `<div class="in">${OUTILS.map((o, i) => `<section class="calc" style="${ton(['teal', 'gold', 'peach'][i])}"><h2>${o.t}</h2><p>${fr(o.p)}</p><div>${o.f.map(([k, l, d]) => `<label for="${o.id}-${k}"><span>${fr(l)}</span><input id="${o.id}-${k}" inputmode="decimal" value="${esc(m[o.id + '-' + k] ?? String(d).replace('.', ','))}"></label>`).join('')}<div class="row"><button class="btn b2" data-r="${o.id}">Remettre l'exemple</button></div></div><div class="out" id="${o.id}-out" aria-live="polite"></div></section>`).join('')}</div>`;
  let t;
  const compte = o => { const x = {}; o.f.forEach(([k]) => x[k] = parseFloat($(o.id + '-' + k).value.replace(/[\s\u00a0\u202f]/g, '').replace('−', '-').replace(',', '.')) || 0); const [a, b, l, c] = o.r(x); $(o.id + '-out').innerHTML = `${a}<b class="big">${b}</b>${l.map(([p, q]) => `<div><span>${fr(p)}</span><b>${q}</b></div>`).join('')}<p>${c}</p>`; };
  const sauver = () => { const v = {}; V.querySelectorAll('.calc input').forEach(i => v[i.id] = i.value); garder('outils', {v}); };
  OUTILS.forEach(o => { compte(o); o.f.forEach(([k]) => $(o.id + '-' + k).oninput = () => { compte(o); clearTimeout(t); t = setTimeout(sauver, 700); }); });
  V.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const o = OUTILS.find(z => z.id === b.dataset.r); o.f.forEach(([k, , d]) => $(o.id + '-' + k).value = String(d).replace('.', ',')); compte(o); sauver(); });
}

/* ---------- Navigation ---------- */
function onglets() {
  const h = location.hash.slice(1) || 'accueil', a = h.startsWith('l-') && LEC[h.slice(2)] ? 'm-' + LEC[h.slice(2)].m.id : h.startsWith('q-') ? 'm-' + h.slice(2) : h.startsWith('c-') && calc(h.slice(2)) ? 'm-' + calc(h.slice(2)).m : h;
  const T = [['accueil', 'Accueil'], ['seance', 'Séance'], ...C.map(m => ['m-' + m.id, court(m)]), ['dossier', 'Dossier'], ['outils', 'Outils'], ['resultats', 'Livret']];
  $('tabs').innerHTML = T.map(([k, t]) => `<a href="#${k}" style="${ton(TON[k.replace(/^m-/, '')])}"${k === a ? ' aria-current="page"' : ''}>${esc(t)}</a>`).join('');
  const cas = h.startsWith('k-') && window.CAS.find(x => x.id === h.slice(2));
  V.style.cssText = ton(cas ? BLOC[cas.b] : TON[a.replace(/^m-/, '')] || 'butter');
  const c = $('tabs').querySelector('[aria-current]'); if (c) $('tabs').scrollLeft = c.offsetLeft - $('tabs').clientWidth / 2 + c.offsetWidth / 2;
}
function afficher(haut = true) {
  const h = location.hash.slice(1), m = C.find(x => x.id === h.slice(2)); enCours = null; onglets();
  if (h.startsWith('l-') && LEC[h.slice(2)]) lecon(LEC[h.slice(2)]);
  else if (h.startsWith('m-') && m) matiere(m);
  else if (h.startsWith('q-') && m) interro(m);
  else if (h.startsWith('c-') && calc(h.slice(2))) { const c = calc(h.slice(2)); calculer(cadre('Calcul : ' + fr(c.t), `Les chiffres changent à chaque fois. C’est acquis après 3 réussites de suite, du premier coup. <a href="#m-${c.m}">Retour à la matière</a>`), c.id); }
  else if (h.startsWith('k-') && window.CAS.some(x => x.id === h.slice(2))) situation(window.CAS.find(x => x.id === h.slice(2)));
  else if (h === 'test') test(); else if (h === 'seance') seance(); else if (h === 'revisions') revisions();
  else if (h === 'dossier') dossier(); else if (h === 'outils') outils(); else if (h === 'resultats') resultats(); else accueil();
  if (haut) scrollTo(0, 0);
}
/* Thème : automatique, clair, sombre, comme dans le carnet */
const MODES = ['auto', 'light', 'dark'], DIT = {auto:'automatique', light:'clair', dark:'sombre'}, racine = document.documentElement;
let mode = 'auto'; try { mode = localStorage.getItem('ecole-theme') || 'auto'; } catch (e) {}
function theme() {
  if (mode !== 'auto') racine.dataset.theme = mode; else if (!window.CHEZ_CLAUDE || racine.dataset.choisi) delete racine.dataset.theme;
  const b = $('theme'); b.title = 'Thème : ' + DIT[mode]; b.setAttribute('aria-label', b.title);
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + {auto:'<circle cx="12" cy="12" r="8"/><path d="M12 4v16M12 8h6M12 12h8M12 16h6"/>', light:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.5 1.5M16.9 16.9l1.5 1.5M5.6 18.4l1.5-1.5M16.9 7.1l1.5-1.5"/>', dark:'<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>'}[mode] + '</svg>';
}
$('theme').onclick = () => { mode = MODES[(MODES.indexOf(mode) + 1) % 3]; racine.dataset.choisi = 1; try { localStorage.setItem('ecole-theme', mode); } catch (e) {} theme(); };
theme();
let pret = false;
function ouvrir() { pret = true; $('haut').hidden = false; document.querySelector('footer').hidden = false; addEventListener('hashchange', () => afficher()); afficher(); }
entrer();
}
