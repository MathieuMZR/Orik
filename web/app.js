(function () {
  'use strict';
  const { FAM, ORDER, LEVELS, FORM, METIERS, PCATS, PASSIONS } = window.APPFUTUR;
  let QS = window.APPFUTUR.QS;
  const app = document.getElementById('app');
  const DEMO = [4, 3, 1, 4, 2, 0, 3, 4, 3, 1, 1, 2];
  const st = { screen: 'home', i: 0, answers: [], name: 'Méline', metier: null, fsel: null, lvl: 'all', favs: [], passions: [], pcat: 'sport', porigin: 'home', ret: 'result', hist: [], open: [], ville: '', center: null, school: 0 };
  // Favoris gardés sur le téléphone (stockage local du navigateur), sans compte.
  const FKEY = 'orik.favs';
  try { const f = JSON.parse(localStorage.getItem(FKEY) || '[]'); if (Array.isArray(f)) st.favs = f.filter((x) => typeof x === 'string'); } catch (e) { /* pas de stockage : favoris le temps de la session */ }
 // Dernier test fait (réponses, version courte ou longue, passions), gardé sur le téléphone.
  const LKEY = 'orik.last';
  let last = null;
  try { last = JSON.parse(localStorage.getItem(LKEY) || 'null'); if (!last || !Array.isArray(last.answers)) last = null; } catch (e) { last = null; }
  function saveLast() {
    if (st.demo || st.answers.length < QS.length) return;
    last = { answers: st.answers.slice(), m: QS === window.APPFUTUR.QSL ? 'long' : 'short', passions: st.passions.slice(), date: Date.now() };
    try { localStorage.setItem(LKEY, JSON.stringify(last)); } catch (e) { /* ignoré */ }
  }
  const saveFavs = () => { try { localStorage.setItem(FKEY, JSON.stringify(st.favs)); } catch (e) { /* ignoré */ } };
  let etabs = [];
  let dataInfo = { sample: true, source: '' };
  let map = null;

  (function () {
    const d = window.ETABS_DATA || { items: [] };
    etabs = d.items || [];
    dataInfo = { sample: !!d.sample, source: d.source || '' };
  })();

  const BACK = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg>';
  const ICONS = {
    crea: '<path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="M2 2l7.6 7.6"></path><circle cx="11" cy="11" r="2"></circle>',
    comp: '<path d="M9 18h6"></path><path d="M10 22h4"></path><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"></path>',
    fab: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>',
    aide: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path>',
    lead: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"></path>',
    orga: '<path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>',
    go: '<path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path>',
    list: '<path d="M8 6h13"></path><path d="M8 12h13"></path><path d="M8 18h13"></path><path d="M3 6h.01"></path><path d="M3 12h.01"></path><path d="M3 18h.01"></path>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>',
    pin: '<path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z"></path><circle cx="12" cy="10" r="2.5"></circle>',
    refresh: '<path d="M23 4v6h-6"></path><path d="M1 20v-6h6"></path><path d="M3.5 9a9 9 0 0 1 14.8-3.4L23 10"></path><path d="M1 14l4.7 4.4A9 9 0 0 0 20.5 15"></path>',
    search: '<circle cx="11" cy="11" r="7"></circle><path d="M21 21l-4.3-4.3"></path>',
    locate: '<circle cx="12" cy="12" r="3"></circle><path d="M12 2v4"></path><path d="M12 18v4"></path><path d="M2 12h4"></path><path d="M18 12h4"></path>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><path d="M15 3h6v6"></path><path d="M10 14L21 3"></path>',
    spark: '<path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6z"></path>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>'
  };
  const ico = (name, size) => '<svg class="ic" width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const eur = (a) => (a === 0 ? 'Gratuit' : '≈ ' + num(a) + ' €/an');
  const range = (r) => (!r ? 'Pas de formation privée courante' : r[0] === r[1] ? eur(r[0]) : 'de ' + num(r[0]) + ' à ' + num(r[1]) + ' €/an');
  const merge = (list, key) => {
    const rs = list.map((k) => FORM[k][key]).filter(Boolean);
    return rs.length ? [Math.min(...rs.map((r) => r[0])), Math.max(...rs.map((r) => r[1]))] : null;
  };
  const km = (a, b) => {
    const R = 6371, d = Math.PI / 180;
    const x = (b.lon - a.lon) * d * Math.cos(((a.lat + b.lat) / 2) * d), y = (b.lat - a.lat) * d;
    return R * Math.sqrt(x * x + y * y);
  };

  function pct() {
    const s = {}, mx = {};
    ORDER.forEach((k) => { s[k] = 0; mx[k] = 0; });
    st.answers.forEach((v, i) => { s[QS[i].f] += v; mx[QS[i].f] += 4; s[QS[i].g] += v / 2; mx[QS[i].g] += 2; });
    const p = {};
    ORDER.forEach((k) => { p[k] = mx[k] ? Math.round((s[k] / mx[k]) * 100) : 0; });
    return p;
  }
  // Menu avancé : passions précises (passions_avancees.js), rangées par catégorie puis sous-catégorie.
  const SUBS = window.PASSIONS_AV || [];
  const PAV = [];
  SUBS.forEach((s) => s.items.forEach((x) => PAV.push(Object.assign({}, x, {
    cat: s.cat, sub: s.sub, essai: x.essai || s.essai, av: true,
    rx: new RegExp('(?:^|[^a-zà-ÿœ])(?:' + x.kw + ')', 'i')
  }))));
  const ALLP = PASSIONS.concat(PAV);
  const chosen = () => ALLP.filter((x) => st.passions.includes(x.id));
  const nAv = () => PAV.filter((x) => st.passions.includes(x.id)).length;
  const pCap = () => (nAv() ? 20 : 15);
  const ALL = (window.CATALOG && window.CATALOG.length) ? window.CATALOG
    : METIERS.map((m) => Object.assign({}, m, { vec: { [m.f]: 0.7, [m.g]: 0.3 }, lvl: 4, salaire: '', secteurs: [] }));
  // Réorientations « au cas où » : 3 métiers voisins calculés automatiquement pour chaque fiche.
  // Proximité = centres d'intérêt ONISEP et secteurs en commun (les plus rares comptent davantage),
  // familles d'intérêts, mots du nom, formations communes et niveau d'études proche. Mis en cache.
  const VCACHE = {};
  const inter = (a, b) => (a || []).filter((x) => (b || []).includes(x));
  const STOP = /^(de|du|des|la|le|les|en|et|à|au|aux|d|l|chef|cheffe|agent|agente|responsable|technicien|technicienne|ingénieur|ingénieure|assistant|assistante|conseiller|conseillère|chargé|chargée)$/;
  const words = (s) => String(s || '').toLowerCase().replace(/\/[a-zéèêàç]+|·[a-zé]+|\(.*?\)|'/g, ' ').split(/[^a-zà-ÿœ]+/).filter((w) => w.length > 2 && !STOP.test(w));
  let IDF = null;
  function idf() {
    const c = {};
    ALL.forEach((o) => (o.ci || []).concat(o.secteurs || []).forEach((k) => { c[k] = (c[k] || 0) + 1; }));
    IDF = {};
    Object.keys(c).forEach((k) => { IDF[k] = Math.log(ALL.length / c[k]); });
  }
  const wj = (a, b) => {
    const A = a || [], B = b || [];
    const u = Array.from(new Set(A.concat(B)));
    const tot = u.reduce((s, k) => s + (IDF[k] || 1), 0);
    return tot ? inter(A, B).reduce((s, k) => s + (IDF[k] || 1), 0) / tot : 0;
  };
  function voisins(m) {
    if (VCACHE[m.id]) return VCACHE[m.id];
    if (!IDF) idf();
    const n2 = (v) => Math.sqrt(Object.values(v).reduce((s, x) => s + x * x, 0)) || 1;
    const cos = (o) => Object.keys(m.vec).reduce((s, f) => s + m.vec[f] * (o.vec[f] || 0), 0) / (n2(m.vec) * n2(o.vec));
    const mw = words(m.nom);
    const cands = ALL.filter((o) => o.id !== m.id && o.nom !== m.nom).map((o) => {
      const d = o.lvl - m.lvl;
      const lv = d === 0 ? 1 : Math.abs(d) === 1 ? 0.85 : d === -2 ? 0.5 : d === 2 ? 0.35 : 0;
      const ci = wj(m.ci, o.ci), se = wj(m.secteurs, o.secteurs), fk = wj(m.fk, o.fk);
      const nw = inter(mw, words(o.nom)).length ? 1 : 0;
      const s = 0.3 * ci + 0.22 * se + 0.12 * cos(o) + 0.08 * fk + 0.2 * lv + 0.08 * nw;
      return { o, s, ci, se, nw, d };
    }).filter((x) => x.s > 0.15).sort((a, b) => b.s - a.s);
    const out = [];
    let same = 0;
    for (const x of cands) {
      if (out.length >= 3) break;
      if (x.nw) { if (same) continue; same++; } // une seule variante du même métier, le reste ailleurs
      out.push(x);
    }
    out.forEach((x) => {
      const secs = inter(m.secteurs, x.o.secteurs).sort((a, b) => (IDF[b] || 0) - (IDF[a] || 0));
      const why = x.nw ? 'Une variante de ton métier' : secs.length && x.se >= x.ci ? 'Même secteur : ' + secs[0].toLowerCase()
        : x.ci > 0 ? 'Les mêmes envies au départ' : 'Des qualités proches';
      x.why = why + ' · ' + (x.d === 0 ? 'même niveau d’études' : x.d < 0 ? 'des études plus courtes' : 'un peu plus d’études');
    });
    return (VCACHE[m.id] = out);
  }
  const PKW = {
    sport_equipe: 'sport|entra[iî]n|animateur|coach', sport_solo: 'sport|entra[iî]n|coach|kin[ée]|physique',
    scene: 'spectacle|danse|th[ée][aâ]tre|com[ée]dien|sc[èe]ne|artiste', dessin: 'dessin|illustr|graphi|design|architect|anim',
    photo_video: 'photo|vid[ée]o|cin[ée]ma|audiovisuel|image|monteur|r[ée]alisat', musique: 'musi|son\\b|chant|instrument|audio|spectacle',
    ecriture: 'journalis|[ée]crivain|r[ée]dact|[ée]dit|libraire|biblioth|auteur|traduct', mode: 'mode|styl|couture|textile|luxe|habill',
    bricolage: 'menuis|bois|bricol|b[âa]timent|plomb|[ée]lectric|ma[çc]on|r[ée]novation|artisan', jeux_video: 'jeu vid[ée]o|jeux vid[ée]o|game|informatique|d[ée]velopp',
    coder: 'd[ée]velopp|informatique|logiciel|web|programm|donn[ée]es|cyber|r[ée]seau|num[ée]rique', reseaux: 'communic|community|marketing|r[ée]seaux sociaux|digital|publicit',
    electro: '[ée]lectro|robot|drone|a[ée]ronaut|automat|m[ée]catron|syst[èe]mes', strategie: 'strat[ée]g|analyste|juriste|avocat|stat|donn[ée]es',
    nature: 'nature|environnement|forest|paysag|agricult|garde|[ée]colog|biodiversit', animaux: 'animal|v[ée]t[ée]rin|[ée]levage|[ée]questre|[ée]quin|soigneur|zoo|chien',
    jardin: 'jardin|paysag|horticul|fleur|plante|espaces verts|maraîch', mecanique: 'm[ée]canic|moto|automobile|v[ée]hicule|carrosse|motoriste',
    benevolat: 'social|humanitaire|association|insertion|solidar|[ée]ducateur', ecouter: 'psycho|conseill|m[ée]diat|social|accompagn|orthophon',
    enfants: 'enfant|petite enfance|professeur|enseignant|[ée]ducateur|animateur|puéricult', debat: 'avocat|juriste|journalis|politi|diplomat|magistrat|d[ée]bat',
    sante: 'sant[ée]|infirm|m[ée]decin|soins|pharmac|kin[ée]|aide-soignant|secouris', cuisine: 'cuisin|p[âa]tiss|boulang|chef|restaur|traiteur|boucher',
    voyage: 'voyage|tourisme|h[ôo]tess|guide|traduct|interpr[èe]te|international|navigant', organiser: '[ée]v[ée]nement|organis|planning|logisti|festival',
    finance: 'banq|financ|bours|assurance|comptab|gestion|audit|patrimoine', collection: 'archiv|conservat|biblioth|logisti|stock|collection|mus[ée]e|gestion',
    vente: 'commerc|vente|vendeur|n[ée]gocia|acheteur|commercial|immobilier', sciences: 'chercheur|laborat|scientif|chimi|physi|biolog|ing[ée]nieur recherche|recherche'
  };
  const PRX = {};
  Object.keys(PKW).forEach((k) => { PRX[k] = new RegExp(PKW[k], 'i'); });
  const hay = (m) => m.nom + ' ' + (m.secteurs || []).join(' ') + ' ' + (m.syn || []).join(' ');
  // Les passions précises ne cherchent que dans le nom du métier et ses synonymes, pour rester ciblées.
  const hayN = (m) => m._hn || (m._hn = (m.nom + ' ' + (m.syn || []).join(' ')).toLowerCase());
  function pHit(p, m) { return p.av ? p.rx.test(hayN(m)) : PRX[p.id] ? PRX[p.id].test(hay(m)) : false; }
  function passScore(m) {
    return chosen().reduce((s, p) => s + (pHit(p, m) ? (p.av ? 3 : 2) : 0) + 0.5 * ((m.vec[p.f] || 0) + 0.5 * (m.vec[p.g] || 0)), 0);
  }
  const nHit = (m) => chosen().filter((p) => pHit(p, m) || (m.vec[p.f] || 0) >= 0.5).length;
  const LVLS = [['all', 'Tous niveaux'], ['bts', 'Jusqu’à bac+2'], ['lic', 'Bac+3 / bac+4'], ['mas', 'Bac+5 et plus']];
  const lvlOk = (m) => st.lvl === 'all' || (st.lvl === 'bts' && m.lvl <= 3) || (st.lvl === 'lic' && m.lvl >= 4 && m.lvl <= 5) || (st.lvl === 'mas' && m.lvl >= 6);
  const score = (m, p) => Object.keys(m.vec).reduce((s, f) => s + m.vec[f] * (p[f] || 0), 0);
  function pranked() {
    const done = st.answers.length >= QS.length;
    const p = done ? pct() : null;
    const all = ALL.map((m) => ({ m, s: passScore(m), n: nHit(m), q: p ? score(m, p) : 0 }))
      .filter((x) => x.s >= 1.2 && x.n > 0).sort((a, b) => b.s - a.s || b.q - a.q);
    // Chaque passion choisie a au moins un métier dans la liste (les plus précises d'abord), puis on complète par score.
    const out = [];
    chosen().sort((a, b) => (b.av ? 1 : 0) - (a.av ? 1 : 0)).forEach((ps) => {
      if (out.length >= 10) return;
      const hit = all.find((x) => !out.includes(x) && pHit(ps, x.m));
      if (hit) out.push(hit);
    });
    all.forEach((x) => { if (out.length < 10 && !out.includes(x)) out.push(x); });
    return out.sort((a, b) => b.s - a.s || b.q - a.q);
  }
  function topFam(list) {
    const c = {};
    list.forEach((x) => { c[x.f] = (c[x.f] || 0) + 1; });
    return Object.keys(c).sort((a, b) => c[b] - c[a])[0] || 'comp';
  }
  function ranked() {
    const p = pct();
    return ALL.filter(lvlOk).map((m) => ({ m, match: Math.min(99, Math.round(score(m, p)) + Math.min(pCap(), Math.round(passScore(m) * 3))) }))
      .sort((a, b) => b.match - a.match).slice(0, 8);
  }
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let busy = false;
  let afterWipe = false;
  function band(c1, c2, label, mid) {
    if (reduced) { mid(); return; }
    busy = true;
    const w = document.createElement('div');
    w.className = 'wipe';
    // Sur mobile, la barre d'adresse change la hauteur visible : on cale le bandeau sur la zone vraiment affichée
    // pour que le texte reste au centre de l'écran.
    const vv = window.visualViewport;
    if (vv) w.style.cssText = 'inset:auto;left:' + vv.offsetLeft + 'px;top:' + vv.offsetTop + 'px;width:' + vv.width + 'px;height:' + vv.height + 'px';
    w.innerHTML = '<i style="background:' + c1 + '"></i><i style="background:' + c2 + '"><b>' + esc(label) + '</b></i>';
    document.body.appendChild(w);
    setTimeout(mid, 340);
    setTimeout(() => { w.remove(); busy = false; }, 760);
  }
  function bandFor(screen) {
    if (screen === 'quiz') return ['#5B3DF5', '#FFE6DA', 'C’est parti !'];
    if (screen === 'result') {
      const p = pct(); const k = ORDER.slice().sort((a, b) => p[b] - p[a])[0];
      return [FAM[k].color, FAM[k].bg, 'Voici ton profil'];
    }
    if (screen === 'fiche') { const m = cur(); return [FAM[m.f].color, FAM[m.f].bg, m.nom]; }
    if (screen === 'ecoles') return ['#1E9E5A', '#DDF5E8', 'Près de chez toi'];
    if (screen === 'passions') return ['#E5487A', '#FFE0EA', 'Tes passions'];
    if (screen === 'passav') return ['#E5487A', '#FFE0EA', 'En détail'];
    if (screen === 'favs') return ['#E5487A', '#FFE0EA', 'Mes favoris'];
    if (screen === 'pres') { const F = FAM[topFam(chosen())]; return [F.color, F.bg, 'Tes pistes']; }
    return ['#17162B', '#FFFBF4', 'Orik'];
  }
  const go = (screen, extra) => {
    if (busy) return;
    Object.assign(st, extra || {}, { screen });
    const [c1, c2, label] = bandFor(screen);
    band(c1, c2, label, () => { afterWipe = !reduced; render(); window.scrollTo(0, 0); });
  };
  const buzz = (ms) => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* ignoré */ } };
  function wave(color) {
    if (reduced) return;
    const box = document.getElementById('waves');
    if (!box) return;
    for (let i = 0; i < 16; i++) {
      const el = document.createElement('i');
      const size = 18 + Math.round(Math.random() * 62);
      const sat = 30 + Math.round(Math.random() * 70);
      el.className = 'bubble';
      el.style.cssText = 'left:' + Math.round(Math.random() * 92) + '%;width:' + size + 'px;height:' + size + 'px;' +
        'background:color-mix(in srgb,' + color + ' ' + sat + '%,#fff);--o:' + (0.28 + Math.random() * 0.45).toFixed(2) +
        ';--dx:' + Math.round(Math.random() * 80 - 40) + 'px;animation-duration:' + (1.8 + Math.random() * 1.6).toFixed(2) +
        's;animation-delay:' + Math.round(Math.random() * 450) + 'ms';
      box.appendChild(el);
      setTimeout(() => el.remove(), 4200);
    }
  }
  // Petits cœurs qui montent, même animation que les bulles des passions.
  function hearts() {
    if (reduced) return;
    const box = document.getElementById('waves');
    if (!box) return;
    const cols = ['#E5487A', '#D6336C', '#FF7A9C', '#F06595', '#C2255C'];
    for (let i = 0; i < 16; i++) {
      const el = document.createElement('i');
      const size = 18 + Math.round(Math.random() * 46);
      el.className = 'bubble heartb';
      el.textContent = '♥';
      el.style.cssText = 'left:' + Math.round(Math.random() * 92) + '%;font-size:' + size + 'px;color:' + cols[i % cols.length] +
        ';--o:' + (0.35 + Math.random() * 0.45).toFixed(2) + ';--dx:' + Math.round(Math.random() * 80 - 40) + 'px;animation-duration:' +
        (1.8 + Math.random() * 1.6).toFixed(2) + 's;animation-delay:' + Math.round(Math.random() * 450) + 'ms';
      box.appendChild(el);
      setTimeout(() => el.remove(), 4200);
    }
  }
  // Cœur réutilisable : sur la fiche, sur les cartes métier et dans « Mes favoris ».
  const heartBtn = (id, cls, delay) => {
    const on = st.favs.includes(id);
    return `<button class="${cls}" data-a="fav" data-id="${esc(id)}" aria-pressed="${on}" aria-label="${on ? 'Retirer de mes favoris' : 'Ajouter à mes favoris'}"${delay != null ? ` style="animation-delay:${delay}ms"` : ''}>${on ? '♥' : '♡'}</button>`;
  };
  // Mise à jour sur place (sans redessiner l'écran, pour ne pas rejouer les animations des cartes).
  function toggleFav(id) {
    const on = !st.favs.includes(id);
    st.favs = on ? st.favs.concat(id) : st.favs.filter((x) => x !== id);
    saveFavs();
    document.querySelectorAll('[data-a="fav"]').forEach((el) => {
      if (el.dataset.id !== id) return;
      el.setAttribute('aria-pressed', String(on));
      el.setAttribute('aria-label', on ? 'Retirer de mes favoris' : 'Ajouter à mes favoris');
      el.textContent = on ? '♥' : '♡';
      el.classList.remove('beat'); void el.offsetWidth; el.classList.add('beat');
    });
    document.querySelectorAll('[data-favcount]').forEach((el) => { el.textContent = st.favs.length; });
    if (on) { hearts(); buzz([10, 30, 10]); } else buzz(8);
  }
  // Carte métier des listes : la carte ouvre la fiche, le cœur (à gauche du badge) est un bouton à part.
  const mcard = (m, n, ret, badge, delayStep) => `<div class="cardw"><button class="card${n === 0 && badge ? ' best' : ''} hasfav" style="--oc:${FAM[m.f].color};animation-delay:${n * delayStep}ms" data-a="metier" data-ret="${ret}" data-id="${esc(m.id)}"><span class="ini" style="background:${FAM[m.f].bg}">${esc(m.nom[0])}</span><span class="t"><b>${esc(m.nom)}</b><span>${FAM[m.f].nom} · ${esc(m.niveau)}</span></span>${badge || `<span class="go" style="color:${FAM[m.f].color}">›</span>`}</button>${heartBtn(m.id, 'favc', n * delayStep)}</div>`;
  function countUp() {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const n = Number(el.dataset.count); const t0 = performance.now();
      const step = (t) => { const k = Math.min(1, (t - t0) / 800); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + '%'; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  function confetti() {
    if (reduced) return;
    const cols = ['#5B3DF5', '#E5487A', '#FF7A45', '#1E9E5A', '#E09B00', '#1A8FB3'];
    const box = document.createElement('div'); box.className = 'confetti';
    for (let i = 0; i < 36; i++) {
      const s = document.createElement('s');
      s.style.cssText = 'left:' + Math.round(Math.random() * 100) + '%;background:' + cols[i % cols.length] + ';animation-delay:' + Math.round(Math.random() * 300) + 'ms;--dx:' + Math.round(Math.random() * 120 - 60) + 'px;--r:' + Math.round(Math.random() * 720 - 360) + 'deg';
      box.appendChild(s);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 2400);
  }
  const cur = () => ALL.find((m) => m.id === st.metier) || ranked()[0].m;

  function lastWhen() {
    const d = new Date(last.date || 0), now = new Date();
    const days = Math.round((new Date(now.toDateString()) - new Date(d.toDateString())) / 864e5);
    return '· ' + (days <= 0 ? 'aujourd’hui' : days === 1 ? 'hier' : 'le ' + d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }));
  }
  function home() {
    const words = 'Trouve ce qui te fait'.split(' ').map((w, n) => `<span class="w" style="animation-delay:${420 + n * 70}ms">${w}</span>`).join(' ');
    const bubs = [[6, 4, 90, '#FFE6DA', 0], [78, 10, 120, '#E6E1FF', 1.5], [70, 62, 80, '#DDF5E8', 0.7], [-4, 70, 110, '#FFE0EA', 2.2]]
      .map((b) => `<i class="bub soft" style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}px;height:${b[2]}px;background:${b[3]};animation-duration:${9 + b[4]}s;animation-delay:-${b[4]}s"></i>`).join('');
    return `<section class="screen home">
      <div class="bubs" aria-hidden="true">${bubs}</div>
      <div class="logo drop"><img src="logo.png" alt="" width="44" height="44">Orik</div>
      <p class="hello up" style="animation-delay:300ms">Salut ${esc(st.name)} ! 👋</p>
      <p class="muted up" style="margin-top:-6px;animation-delay:380ms">Contents de te voir ici. On va chercher ensemble ce qui te plaît vraiment, à ton rythme.</p>
      <div class="tiles">${ORDER.map((k, n) => `<div class="tile pop-in" style="background:${FAM[k].bg};animation-delay:${120 + n * 80}ms,${900 + n * 200}ms"><span class="ico" style="color:${FAM[k].color}">${ico(k, 18)}</span>${FAM[k].nom}</div>`).join('')}</div>
      <h1 class="hero" aria-label="Trouve ce qui te fait vibrer.">${words} <span class="w vib" style="animation-delay:${420 + 5 * 70}ms">vibrer.</span></h1>
      <p class="muted up" style="font-size:16px;animation-delay:900ms">Réponds tranquillement à quelques questions sur ce que tu aimes. Ensuite, on te montre ton profil, des métiers qui pourraient te plaire, les formations pour y arriver, leur coût et les écoles près de chez toi.</p>
      <button class="btn shine up" style="animation-delay:1100ms" data-a="start" data-m="short">${ico('go')}Version rapide · 12 questions</button>
      <button class="btn ghost up" style="animation-delay:1180ms" data-a="start" data-m="long">${ico('list')}Version complète · 30 questions</button>
      <p class="small up" style="text-align:center;animation-delay:1250ms">3 à 8 minutes · aucune mauvaise réponse, juste toi · rien ne sort de ton téléphone</p>
      ${last ? `<button class="btn violet up" style="animation-delay:1200ms" data-a="last">${ico('refresh')}<span>Revoir mon dernier test <small class="when">${lastWhen()}</small></span></button>` : ''}
      <button class="btn pink up" style="animation-delay:1220ms" data-a="passions" data-b="home">${ico('spark')}Partir de mes passions</button>
      ${st.favs.length ? `<button class="btn ghost favbtn up" style="animation-delay:1260ms" data-a="favs" data-b="home"><span class="hrt">♥</span><span>Mes métiers favoris (<span data-favcount>${st.favs.length}</span>)</span></button>` : ''}
      <button class="link up" style="animation-delay:1300ms" data-a="demo">${ico('eye', 18)}Voir un exemple de résultat</button>
      <p class="sub up" style="text-align:center;font-size:12px;animation-delay:1400ms">Données : <a href="https://www.onisep.fr" target="_blank" rel="noopener">ONISEP</a>, sous licence <a href="https://opendatacommons.org/licenses/odbl/" target="_blank" rel="noopener">ODbL</a>. Aucun compte, aucun suivi.</p>
    </section>`;
  }
  function passionsScreen() {
    const n = st.passions.length;
    return `<section class="screen" style="--oc:#E5487A">
      <div class="row"><button class="icon back" data-a="pback" aria-label="Retour">${BACK}</button><h2 style="font-size:28px;line-height:1.1">Tes passions</h2></div>
      <p class="muted">Touche tout ce qui te fait du bien, même les petits plaisirs du quotidien. Tes passions disent beaucoup de toi : elles peuvent devenir un métier, ou t'aider à choisir ta voie.</p>
      ${SUBS.length ? `<button class="advcard" data-a="passav">${ico('spark', 22)}<span><b>Envie d’aller plus loin ?</b>Le menu avancé te propose ${PAV.length} passions plus précises, rangées par thème, pour affiner encore tes pistes.${nAv() ? ` <em>${nAv()} choisie${nAv() > 1 ? 's' : ''}</em>` : ''}</span></button>` : ''}
      ${PCATS.map((c) => `<div class="col"><h3>${c.nom}</h3><div class="wrap">${PASSIONS.filter((x) => x.cat === c.id).map((x) => `<button class="chip hob" data-a="hob" data-id="${x.id}" aria-pressed="${st.passions.includes(x.id)}" style="--hc:${FAM[x.f].color};--hb:${FAM[x.f].bg}"><i>${ico(x.f, 16)}</i>${x.nom}</button>`).join('')}</div></div>`).join('')}
      <div class="sticky"><button class="btn pink" data-a="pgo" ${n ? '' : 'disabled'}>${ico('go')}${n ? 'Voir mes pistes (' + n + ')' : 'Choisis au moins une passion pour commencer'}</button></div>
    </section>`;
  }
  function passav() {
    const n = st.passions.length;
    const cat = PCATS.find((c) => c.id === st.pcat) || PCATS[0];
    const cnt = (id) => PAV.filter((x) => x.cat === id && st.passions.includes(x.id)).length;
    return `<section class="screen" style="--oc:#E5487A">
      <div class="row"><button class="icon back" data-a="passions" data-b="pres" aria-label="Retour aux passions">${BACK}</button><h2 style="font-size:28px;line-height:1.1">Tes passions en détail</h2></div>
      <p class="muted">Ici, tu peux être plus précise : pas juste « le sport », mais le sport qui te fait vraiment vibrer. Plus tu choisis ce qui te ressemble, plus tes pistes seront justes. Prends ton temps, rien n’est obligatoire.</p>
      <div class="ptabs" role="tablist">${PCATS.map((c) => `<button class="chip" role="tab" data-a="pcat" data-k="${c.id}" aria-pressed="${c.id === cat.id}" aria-selected="${c.id === cat.id}">${c.nom}${cnt(c.id) ? `<span class="cnt">${cnt(c.id)}</span>` : ''}</button>`).join('')}</div>
      ${SUBS.filter((s) => s.cat === cat.id).map((s) => `<div class="subcat"><h3>${s.sub}</h3><div class="wrap">${PAV.filter((x) => x.sub === s.sub && x.cat === s.cat).map((x) => `<button class="chip hob" data-a="hob" data-id="${x.id}" aria-pressed="${st.passions.includes(x.id)}" style="--hc:${FAM[x.f].color};--hb:${FAM[x.f].bg}"><i>${ico(x.f, 16)}</i>${x.nom}</button>`).join('')}</div></div>`).join('')}
      <div class="sticky"><button class="btn pink" data-a="pgo" ${n ? '' : 'disabled'}>${ico('go')}${n ? 'Voir mes pistes (' + n + ')' : 'Choisis au moins une passion pour commencer'}</button></div>
    </section>`;
  }
  function pres() {
    const list = pranked();
    const sel = chosen();
    const fam = topFam(sel);
    const F = FAM[fam];
    const done = st.answers.length >= QS.length;
    const bubs = [[10, 10, 80, 0], [72, 6, 110, 1.2], [60, 60, 60, 0.6], [4, 64, 50, 2]].map((b) => `<i class="bub" style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}px;height:${b[2]}px;animation-duration:${6 + b[3]}s;animation-delay:-${b[3]}s;background:${b[2] > 70 ? F.color + '33' : 'rgba(255,255,255,.65)'}"></i>`).join('');
    return `<section class="screen" style="--oc:${F.color}">
      <div class="row"><button class="icon back" data-a="passions" data-b="pres" aria-label="Modifier mes passions">${BACK}</button></div>
      <div class="top" style="background:${F.bg}">${bubs}<p class="muted">Tes passions</p><h2>Ce que tes passions disent de toi</h2>
        <div class="wrap">${sel.map((x) => `<span class="tag" style="background:#fff;border-color:#fff">${x.nom}</span>`).join('')}</div></div>
      <div class="col"><h3>Des métiers où tes passions ont toute leur place</h3>${list.map((x, n) => mcard(x.m, n, 'pres', `<span class="match" style="background:${FAM[x.m.f].bg}">${x.n} passion${x.n > 1 ? 's' : ''}</span>`, 60)).join('')}</div>
      <div class="col"><h3>Pour essayer, sans pression</h3>${sel.filter((x, k) => sel.findIndex((y) => y.essai === x.essai) === k).slice(0, 8).map((x) => `<div class="try" style="border-color:${FAM[x.f].bg}"><i style="color:${FAM[x.f].color};background:${FAM[x.f].bg}">${ico(x.f, 18)}</i><span><b>${x.nom}</b>${x.essai}</span></div>`).join('')}</div>
      ${done ? `<button class="btn" data-a="toresults2">${ico('go')}Voir mon profil complet</button>` : `<button class="btn" data-a="start" data-m="short">${ico('go')}Affiner avec le questionnaire</button>`}
      ${SUBS.length ? `<button class="btn pink" data-a="passav">${ico('spark')}${nAv() ? 'Affiner encore mes passions en détail' : 'Affiner avec le menu passions avancé'}</button>` : ''}
      <button class="btn ghost favbtn" data-a="favs" data-b="pres"><span class="hrt">♥</span><span>Mes métiers favoris (<span data-favcount>${st.favs.length}</span>)</span></button>
      <button class="btn ghost" data-a="passions" data-b="pres">${ico('spark')}Modifier mes passions</button>
      <p class="small">Ce sont des idées pour t'inspirer, pas des obligations. Prends le temps d'explorer, et regarde sur l'ONISEP si une piste te donne envie d'en savoir plus.</p>
    </section>`;
  }
  function cheer() {
    const n = QS.length, i = st.i;
    if (i === 0) return 'Prends ton temps, il n’y a pas de mauvaise réponse. Est-ce que ça te ressemble ?';
    if (i === n - 1) return 'Dernière question, tu y es presque ! Est-ce que ça te ressemble ?';
    if (i === Math.floor(n / 2)) return 'Déjà la moitié, bravo ! Est-ce que ça te ressemble ?';
    return 'Est-ce que ça te ressemble ? Écoute ce que tu ressens.';
  }
  function quiz() {
    const q = QS[st.i];
    const dl = afterWipe ? 320 : 0;
    return `<section class="screen">
      <div class="row"><button class="icon back" data-a="qback" aria-label="Question précédente">${BACK}</button>
        <div class="progress"><b style="width:${Math.round((st.i / QS.length) * 100)}%"></b></div><b>${st.i + 1}/${QS.length}</b></div>
      <div class="qcard qin" style="background:${FAM[q.f].bg};animation-delay:${dl}ms"><span class="pill pillin" style="animation-delay:${dl + 250}ms">${ico(q.f, 16)}Question ${st.i + 1}</span><h2 class="qtxt" style="animation-delay:${dl + 200}ms">${esc(q.t)}</h2><p class="muted qtxt" style="animation-delay:${dl + 380}ms">${cheer()}</p></div>
      <div class="col" style="gap:8px">${LEVELS.map((l, v) => `<button class="opt optin" style="animation-delay:${dl + 260 + v * 70}ms" data-a="ans" data-v="${v}" aria-pressed="${st.answers[st.i] === v}">${l}</button>`).join('')}</div>
    </section>`;
  }
  function results() {
    const p = pct();
    const sorted = ORDER.slice().sort((a, b) => p[b] - p[a]);
    const top = FAM[sorted[0]], second = FAM[sorted[1]];
    const r = ranked();
    const fl = [];
    r.forEach((x) => x.m.fk.forEach((k) => { if (!fl.includes(k)) fl.push(k); }));
    const bubbles = [[18, 8, 70, 0, 7], [70, 14, 46, 1.2, 6], [84, 58, 90, 0.5, 9], [8, 62, 54, 2, 8], [44, 76, 34, 0.8, 5], [58, 38, 22, 1.6, 6]]
      .map((b) => `<i class="bub" style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}px;height:${b[2]}px;animation-duration:${b[4]}s;animation-delay:-${b[3]}s;background:${b[2] > 50 ? top.color + '33' : 'rgba(255,255,255,.65)'}"></i>`).join('');
    return `<section class="screen" style="--oc:${top.color}">
      <div class="top" style="background:${top.bg}">${bubbles}<b style="font-size:14px">${st.name.trim() ? 'Bravo ' + esc(st.name.trim()) + ', merci d’avoir joué le jeu !' : 'Bravo, merci d’avoir joué le jeu !'}</b>
        <p class="muted">Voici ton profil</p><h2>${top.titre} &amp; ${second.nom.toLowerCase()}</h2><p style="line-height:1.5">${top.desc}</p><p class="small" style="margin-top:6px">Ce n'est pas une étiquette, c'est un point de départ. Tu as le droit de changer d'avis en chemin.</p></div>
      <div class="col" style="gap:12px"><h3>Tes centres d'intérêt</h3>${sorted.map((k) => `<div class="bar"><span class="lab"><i style="color:${FAM[k].color}">${ico(k, 16)}</i>${FAM[k].nom}</span><div><b style="width:${p[k]}%;background:${FAM[k].color};animation-delay:${ORDER.indexOf(k) * 90}ms"></b></div><span data-count="${p[k]}">${p[k]}%</span></div>`).join('')}</div>
      <div class="col"><h3>Des métiers qui pourraient te plaire</h3><div class="wrap">${LVLS.map((l) => `<button class="chip" data-a="lvl" data-k="${l[0]}" aria-pressed="${st.lvl === l[0]}">${l[1]}</button>`).join('')}</div>${r.map((x, n) => mcard(x.m, n, 'result', `<span class="match" style="background:${FAM[x.m.f].bg}" data-count="${x.match}">${x.match}%</span>`, 70)).join('')}</div>
      <div class="col"><h3>Des formations à explorer</h3><div class="wrap">${fl.map((k) => `<span class="tag">${FORM[k].court}</span>`).join('')}</div></div>
      ${st.passions.length ? `<div class="col"><h3>Tes passions</h3><div class="wrap">${chosen().map((x) => `<span class="tag" style="border-color:${FAM[x.f].bg};background:${FAM[x.f].bg}">${x.nom}</span>`).join('')}</div><p class="small">Elles ajoutent jusqu'à ${pCap()} points de compatibilité aux métiers liés${nAv() ? ', grâce à tes passions en détail' : ''}.</p></div>` : ''}
      <button class="btn pink" data-a="passions" data-b="result">${ico('spark')}${st.passions.length ? 'Modifier mes passions' : 'Ajouter mes passions pour mieux te connaître'}</button>
      <button class="btn ghost favbtn" data-a="favs" data-b="result"><span class="hrt">♥</span><span>Mes métiers favoris (<span data-favcount>${st.favs.length}</span>)</span></button>
      <button class="btn violet" data-a="ecoles-r">${ico('pin')}Trouver des écoles près de chez moi</button>
      <button class="btn ghost" data-a="restart">${ico('refresh')}Refaire le test quand tu veux</button>
    </section>`;
  }
  function chips(m, withAll) {
    const sel = st.fsel && m.fk.includes(st.fsel) ? st.fsel : null;
    return (withAll ? `<button class="chip" data-a="fsel" data-k="" aria-pressed="${sel === null}">Vue d'ensemble</button>` : '') +
      m.fk.map((k) => `<button class="chip" data-a="fsel" data-k="${k}" aria-pressed="${(sel || (withAll ? null : m.fk[0])) === k}">${FORM[k].court}</button>`).join('');
  }
  // Textes ONISEP parfois coupés en plein mot : on s'arrête à la dernière phrase complète.
  function clean(s) {
    s = String(s || '').trim();
    if (!s || /[.!?»)]$/.test(s)) return s;
    const k = s.lastIndexOf('. ');
    return k > 40 ? s.slice(0, k + 1) : s + '…';
  }
  function teaser(s) {
    const t = clean(s); const k = t.indexOf('. ');
    const first = k > 0 ? t.slice(0, k + 1) : t;
    return first.length <= 150 ? first : first.slice(0, 140).replace(/\s+\S*$/, '') + '…';
  }
  // Salaire ONISEP (« A partir de 2800 euros brut par mois… ») réduit à un chiffre court.
  function salShort(s) {
    s = String(s || '');
    let r = s.match(/^entre\s+(\d[\d\s]*)\s+et\s+(\d[\d\s]*)\s*euros/i);
    if (r) return num(r[1].replace(/\s/g, '')) + '–' + num(r[2].replace(/\s/g, '')) + ' €';
    r = s.match(/^a partir de\s+(\d[\d\s]*)\s*euros/i);
    if (r) return 'Dès ' + num(r[1].replace(/\s/g, '')) + ' €';
    return s ? 'Variable' : 'À voir';
  }
  const matchOf = (m) => Math.min(99, Math.round(score(m, pct())) + Math.min(pCap(), Math.round(passScore(m) * 3)));
  const acc = (id, title, body, extra) => `<details class="acc" data-k="${id}"${st.open.includes(id) ? ' open' : ''}><summary><span>${title}</span>${extra || ''}<i aria-hidden="true">›</i></summary><div class="accb">${body}</div></details>`;
  function fiche() {
    const m = cur(), f = FAM[m.f];
    const sel = st.fsel && m.fk.includes(st.fsel) ? st.fsel : null;
    const q = encodeURIComponent(m.nom.replace(/·[a-zé]+/g, ''));
    let c;
    if (sel) {
      const x = FORM[sel];
      c = { title: x.nom, duree: x.duree, pub: x.pub ? range(x.pub) : 'Non concerné', priv: range(x.priv), note: x.note, link: 'https://www.onisep.fr/recherche?context=formation&text=' + encodeURIComponent(x.nom), label: 'Voir ' + x.court + ' sur l’ONISEP' };
    } else {
      const pu = merge(m.fk, 'pub');
      c = { title: m.fk.length + ' voies possibles', duree: 'Touche une formation pour voir son coût précis.', pub: pu ? range(pu) : 'Non concerné', priv: range(merge(m.fk, 'priv')), note: 'L’alternance peut ramener le coût à zéro.' };
    }
    const vs = voisins(m);
    const sal = salShort(m.salaire);
    const est = /estimation/i.test(m.salaire || '');
    const stats = (st.answers.length ? [['Compatibilité', matchOf(m) + ' %']] : []).concat([['Salaire / mois', sal + (est ? '*' : '')], ['Niveau', m.niveau]]);
    const metierBody = `<p>${esc(clean(m.resume))}</p>
      ${m.missions && m.missions.length ? `<h4>Ce que tu ferais</h4>${m.missions.map((x) => `<div class="bullet"><i style="background:${f.color}"></i><span>${esc(x)}</span></div>`).join('')}` : ''}
      ${m.qualites && m.qualites.length ? `<h4>Les qualités utiles</h4><div class="wrap">${m.qualites.map((x) => `<span class="tag" style="background:${f.bg};border-color:${f.bg}">${esc(x)}</span>`).join('')}</div>` : ''}
      ${m.secteurs && m.secteurs.length ? `<h4>Secteurs</h4><p>${m.secteurs.map(esc).join(' · ')}</p>` : ''}
      <h4>Salaire</h4><p>${m.salaire ? esc(m.salaire.replace(/\s*\(estimation[^)]*\)/i, '')) + '.' : 'Pas de chiffre publié pour ce métier.'}${est ? ' C’est une estimation d’après le niveau d’études.' : ''} Il varie selon le poste, la région et l’expérience.</p>`;
    const formBody = `${m.etapes && m.etapes.length ? `<h4>Comment y aller</h4>${m.etapes.map((x) => `<p>${esc(clean(x))}</p>`).join('')}<h4>Les formations et leur coût</h4>` : ''}
      <div class="wrap">${chips(m, true)}</div>
      <div class="cost"><b>${c.title}</b><span class="sub">${c.duree}</span>
        <div class="two"><div style="background:#DDF5E8"><small>Public</small>${c.pub}</div><div style="background:#FFF1CC"><small>Privé</small>${c.priv}</div></div>
        <span class="sub">${c.note}</span>${c.link ? `<a href="${c.link}" target="_blank" rel="noopener">${c.label} ↗</a>` : ''}</div>
      <p class="sub">Montants indicatifs par an, hors logement. Ils varient selon l’école, ta situation (bourse, alternance) et l’année.</p>`;
    const autresBody = `<p>Pas de souci, ${st.name}, ça arrive à tout le monde ! Voici 3 pistes proches.</p>${vs.map((x) => `<button class="card" style="--oc:${FAM[x.o.f].color}" data-a="voisin" data-id="${x.o.id}"><span class="ini" style="background:${FAM[x.o.f].bg}">${esc(x.o.nom[0])}</span><span class="t"><b>${esc(x.o.nom)}</b><span>${esc(x.why)}</span></span><span class="go" style="color:${FAM[x.o.f].color}">›</span></button>`).join('')}`;
    const plusBody = `<a class="linkbtn" href="https://www.onisep.fr/recherche?context=metier&text=${q}" target="_blank" rel="noopener">${ico('book', 18)}Fiche complète sur l'ONISEP<span style="flex:1"></span>${ico('ext', 16)}</a>
      <a class="linkbtn" href="https://www.parcoursup.gouv.fr/" target="_blank" rel="noopener">${ico('search', 18)}Chercher une formation sur Parcoursup<span style="flex:1"></span>${ico('ext', 16)}</a>
      ${m.onisep ? '<p class="sub">Source : ONISEP (licence ODbL). Formations déduites du niveau et du secteur du métier.</p>' : ''}`;
    return `<section>
      <div class="head" style="background:${f.bg}">
        <div class="row" style="justify-content:space-between"><button class="icon back" data-a="fback" aria-label="${st.hist.length ? 'Revenir au métier d’avant' : st.ret === 'favs' ? 'Retour à mes favoris' : 'Retour aux résultats'}">${BACK}</button>
        ${heartBtn(m.id, 'icon favi')}</div>
        <span class="pill" style="color:${f.color}">${ico(m.f, 16)}<span style="color:#17162B">${f.nom}</span></span><h2>${m.nom}</h2><p class="lead">${esc(teaser(m.resume))}</p>
        <div class="facts n${stats.length}">${stats.map(([k, v]) => `<div><b>${esc(v)}</b><small>${k}</small></div>`).join('')}</div>
        ${est ? '<p class="sub">* estimé d’après le niveau d’études</p>' : ''}</div>
      <div class="screen fiche">
        <button class="btn violet" data-a="ecoles-f">${ico('pin')}Trouver une école près de chez moi</button>
        <div class="accs">
          ${acc('metier', 'Le métier en détail', metierBody)}
          ${acc('form', 'Formations et coûts', formBody)}
          ${vs.length ? acc('autres', 'Et si ça ne te plaît pas ?', autresBody) : ''}
          ${acc('plus', 'Pour aller plus loin', plusBody)}
        </div>
      </div></section>`;
  }
  const FBACK = { home: 'Retour au menu principal', result: 'Retour à mes résultats', pres: 'Retour à mes pistes' };
  function favsScreen() {
    const list = st.favs.map((id) => ALL.find((m) => m.id === id)).filter(Boolean);
    return `<section class="screen favs">
      <div class="row"><button class="icon back" data-a="favback" aria-label="${FBACK[st.fret] || FBACK.home}">${BACK}</button><h2 style="font-size:28px;line-height:1.1">Mes métiers favoris</h2></div>
      ${list.length ? `<p class="muted">Les métiers que tu as mis de côté. Touche une carte pour revoir sa fiche, ou le cœur pour le retirer.</p>
      <div class="col">${list.map((m, n) => mcard(m, n, 'favs', '', 60)).join('')}</div>
      <p class="small">Tes favoris restent sur ce téléphone, même si tu fermes l'appli. Rien n'est envoyé ailleurs.</p>`
      : `<div class="empty"><span class="hrt" aria-hidden="true">♡</span><p><b>Pas encore de favori.</b></p><p class="muted">Quand un métier te plaît, appuie sur le cœur à côté de lui : il viendra se ranger ici.</p></div>`}
      <button class="btn" data-a="favback">${ico('go')}${FBACK[st.fret] || FBACK.home}</button>
    </section>`;
  }
  function nearby() {
    const m = cur();
    const key = st.fsel && m.fk.includes(st.fsel) ? st.fsel : m.fk[0];
    if (!st.center) return { key, list: [] };
    const list = etabs.filter((e) => e.cat === key).map((e) => Object.assign({ d: km(st.center, e) }, e)).sort((a, b) => a.d - b.d).slice(0, 12);
    return { key, list };
  }
  function ecoles() {
    const m = cur();
    const { key, list } = nearby();
    return `<section class="screen">
      <div class="row"><button class="icon back" data-a="ebback" aria-label="Retour">${BACK}</button><h2 style="font-size:26px;line-height:1.1">Écoles près de chez toi</h2></div>
      ${dataInfo.sample ? `<div class="notice"><b>Données de test.</b> Ces établissements sont des exemples. La vraie liste sera chargée depuis les données officielles de l'ONISEP.</div>` : ''}
      <div class="col" style="gap:6px"><label for="ville">Ta ville ou ton code postal</label>
        <div class="row"><input id="ville" type="text" placeholder="Ex. Lyon ou 69003" value="${esc(st.ville)}"><button class="btn" data-a="search" aria-label="Chercher" style="min-height:48px;min-width:56px;padding:0 18px;border-radius:16px">${ico('search', 22)}</button></div>
        <button class="link" data-a="geo" style="justify-content:flex-start">${ico('locate', 18)}Utiliser ma position</button></div>
      <div class="wrap">${chips(m, false)}</div>
      <div id="map" role="region" aria-label="Carte des établissements"></div>
      <div class="col" id="schools">${st.center ? (list.length ? list.map((e, n) => `<button class="school" data-a="school" data-n="${n}" aria-pressed="${st.school === n}"><b>${esc(e.nom)}</b><span>${esc(e.formation || FORM[key].nom)} · ${esc(e.statut)} · ${esc(e.ville)} · ${e.d.toFixed(1)} km</span><span style="font-weight:600;color:#17162B">${e.cout == null ? 'NDA · à demander à l’établissement' : eur(e.cout)}</span></button>`).join('') : '<p class="muted">Pas encore d’école trouvée pour cette formation autour de ce lieu. Essaie une ville voisine, ou choisis une autre formation juste au-dessus.</p>') : '<p class="muted">Dis-nous ta ville ou utilise ta position, et on te montre les écoles les plus proches.</p>'}</div>
      <a class="linkbtn" href="https://www.openstreetmap.org/search?query=${encodeURIComponent(FORM[key].court + ' ' + (st.ville || 'France'))}" target="_blank" rel="noopener">${ico('pin', 18)}Chercher aussi sur OpenStreetMap<span style="flex:1"></span>${ico('ext', 16)}</a>
      <p class="est">Coûts estimés, issus de données ONISEP : ils peuvent varier selon l'année, le statut et ta situation. NDA = Pas de donnée disponible.</p>
      <p class="small">${dataInfo.source ? 'Source : ' + esc(dataInfo.source) : ''} Fond de carte © Esri.</p>
    </section>`;
  }
  let pins = [];
  const pinIcon = (n, sel) => L.divIcon({ className: 'pin' + (sel ? ' sel' : ''), html: '<span>' + n + '</span>', iconSize: sel ? [46, 46] : [28, 28], iconAnchor: sel ? [23, 23] : [14, 14] });
  function refreshPins() {
    pins.forEach((mk, n) => { mk.setIcon(pinIcon(n + 1, st.school === n)); mk.setZIndexOffset(st.school === n ? 1000 : 0); });
  }
  function selectSchool(n, fromMap) {
    st.school = n;
    document.querySelectorAll('.school').forEach((el) => el.setAttribute('aria-pressed', String(Number(el.dataset.n) === n)));
    const e = nearby().list[n];
    if (!map || !e) return;
    refreshPins();
    const el = document.getElementById('map');
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    map.flyTo([e.lat, e.lon], 15, { duration: reduced ? 0 : 0.9 });
    buzz(12);
  }
  function drawMap() {
    const el = document.getElementById('map');
    if (!el || typeof L === 'undefined') { if (el) el.textContent = 'La carte a besoin d’internet pour s’afficher. La liste des écoles juste en dessous marche quand même.'; return; }
    if (map) { map.remove(); map = null; }
    const { list } = nearby();
    const c = st.center || { lat: 46.6, lon: 2.4 };
    map = L.map(el).setView([c.lat, c.lon], st.center ? 11 : 5);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Tiles © Esri' }).addTo(map);
    const pts = [];
    if (st.center) { L.circleMarker([c.lat, c.lon], { radius: 8, color: '#fff', weight: 3, fillColor: '#17162B', fillOpacity: 1 }).addTo(map).bindTooltip('Toi'); pts.push([c.lat, c.lon]); }
    pins = list.map((e, n) => {
      const mk = L.marker([e.lat, e.lon], { icon: pinIcon(n + 1, st.school === n), zIndexOffset: st.school === n ? 1000 : 0, keyboard: false }).addTo(map);
      mk.bindTooltip(e.nom);
      mk.on('click', () => selectSchool(n, true));
      pts.push([e.lat, e.lon]);
      return mk;
    });
    if (pts.length > 1) map.fitBounds(pts, { padding: [30, 30], maxZoom: 13 });
  }
  function locate() {
    const q = st.ville.trim().toLowerCase();
    if (!q) return;
    const hit = etabs.filter((e) => e.ville.toLowerCase().includes(q) || String(e.cp).startsWith(q));
    if (hit.length) st.center = { lat: hit.reduce((a, e) => a + e.lat, 0) / hit.length, lon: hit.reduce((a, e) => a + e.lon, 0) / hit.length };
    else { st.center = null; alert('Oups, on ne trouve pas ce lieu. Essaie une grande ville proche ou ton code postal.'); }
    st.school = 0;
  }

  function ctxColor() {
    try {
      if (st.screen === 'quiz') return FAM[QS[Math.min(st.i, QS.length - 1)].f].color;
      if (st.screen === 'result') { const p = pct(); return FAM[ORDER.slice().sort((a, b) => p[b] - p[a])[0]].color; }
      if (st.screen === 'fiche' || st.screen === 'ecoles') return FAM[cur().f].color;
      if (st.screen === 'passions' || st.screen === 'passav') return '#E5487A';
      if (st.screen === 'pres') return FAM[topFam(chosen())].color;
      if (st.screen === 'favs') return '#E5487A';
    } catch (e) { /* couleur par défaut */ }
    return '#5B3DF5';
  }
  // Le cœur se place juste à gauche du badge (% ou passions), quelle que soit sa largeur.
  function placeHearts() {
    document.querySelectorAll('.cardw').forEach((w) => {
      const badge = w.querySelector('.card > :last-child'), h = w.querySelector('.favc');
      if (badge && h) h.style.right = (w.getBoundingClientRect().right - badge.getBoundingClientRect().left + 2) + 'px';
    });
  }
  let lastKey = '';
  // Écran en cours gardé le temps de l'onglet : un rafraîchissement rouvre le même écran, au même endroit.
  const SKEY = 'orik.state';
  const KEEP = ['screen', 'i', 'answers', 'metier', 'fsel', 'lvl', 'passions', 'pcat', 'porigin', 'ret', 'hist', 'open', 'ville', 'center', 'school', 'back', 'fret', 'demo'];
  let restored = false;
  function saveState() {
    const o = { qm: QS === window.APPFUTUR.QSL ? 'long' : 'short', y: window.scrollY };
    KEEP.forEach((k) => { o[k] = st[k]; });
    try { sessionStorage.setItem(SKEY, JSON.stringify(o)); } catch (e) { /* ignoré */ }
  }
  addEventListener('pagehide', saveState);
  function restoreState() {
    let o = null;
    try { o = JSON.parse(sessionStorage.getItem(SKEY) || 'null'); } catch (e) { o = null; }
    if (!o || !o.screen || o.screen === 'home') return 0;
    QS = o.qm === 'long' ? window.APPFUTUR.QSL : window.APPFUTUR.QS;
    KEEP.forEach((k) => { if (k in o && k !== 'screen') st[k] = o[k]; });
    // Garde-fous : si quelque chose ne colle plus (données changées), on repart de l'accueil.
    const ok = { quiz: st.i < QS.length, result: st.answers.length >= QS.length, fiche: ALL.some((m) => m.id === st.metier), ecoles: ALL.some((m) => m.id === st.metier),
      pres: st.passions.length > 0, passions: true, passav: true, favs: true };
    st.passions = st.passions.filter((id) => ALLP.some((x) => x.id === id));
    if (!ok[o.screen]) return 0;
    if (o.screen === 'quiz') st.answers = st.answers.slice(0, st.i);
    st.screen = o.screen;
    restored = true;
    return o.y || 0;
  }
  function render() {
    const views = { home, quiz, result: results, fiche, ecoles, passions: passionsScreen, passav, pres, favs: favsScreen };
    document.documentElement.style.setProperty('--ctx', ctxColor());
    const key = st.screen + (st.screen === 'quiz' ? ':' + st.i : '');
    const changed = key !== lastKey;
    lastKey = key;
    app.innerHTML = views[st.screen]();
    afterWipe = false;
    if (changed && st.screen !== 'quiz' && app.firstElementChild) app.firstElementChild.classList.add('enter');
    placeHearts();
    if (st.screen === 'ecoles') drawMap();
    if (st.screen === 'result') saveLast();
    if (st.screen === 'result' && changed) { countUp(); if (!restored) setTimeout(confetti, 450); }
    restored = false;
    saveState();
  }

  app.addEventListener('toggle', (e) => {
    const d = e.target;
    if (!d.classList || !d.classList.contains('acc')) return;
    const k = d.dataset.k;
    st.open = d.open ? st.open.filter((x) => x !== k).concat(k) : st.open.filter((x) => x !== k);
  }, true);
  app.addEventListener('input', (e) => {
    if (e.target.id === 'ville') st.ville = e.target.value;
  });
  app.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'ville') { locate(); render(); } });
  let acting = false;
  app.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]');
    if (!b || acting) return;
    if (reduced || b.dataset.a === 'ans' || b.dataset.a === 'fav') { act(b); return; }
    acting = true;
    // petit délai : l'onde et le rebond du bouton ont le temps de se jouer avant le changement d'écran
    setTimeout(() => { acting = false; act(b); }, 150);
  });
  function act(b) {
    const a = b.dataset.a;
    if (a !== 'ans' && a !== 'school' && a !== 'fav') buzz(8);
    if (a === 'start') { QS = b.dataset.m === 'long' ? window.APPFUTUR.QSL : window.APPFUTUR.QS; go('quiz', { i: 0, answers: [], demo: false }); }
    else if (a === 'demo') { QS = window.APPFUTUR.QS; go('result', { answers: DEMO.slice(), i: QS.length - 1, demo: true }); }
    else if (a === 'last' && last) {
      QS = last.m === 'long' ? window.APPFUTUR.QSL : window.APPFUTUR.QS;
      if (last.answers.length === QS.length) go('result', { answers: last.answers.slice(), i: QS.length - 1, passions: (last.passions || []).filter((id) => ALLP.some((x) => x.id === id)), demo: false, lvl: 'all' });
    }
    else if (a === 'qback') { if (st.i === 0) go('home'); else { st.i--; render(); } }
    else if (a === 'ans') {
      if (busy) return;
      busy = true;
      const v = Number(b.dataset.v);
      b.setAttribute('aria-pressed', 'true');
      b.classList.add('pop');
      buzz(v >= 3 ? [10, 30, 10] : 10);
      st.answers = st.answers.slice(0, st.i); st.answers.push(v);
      setTimeout(() => {
        busy = false;
        if (st.answers.length >= QS.length) go('result'); else { st.i++; render(); window.scrollTo(0, 0); }
      }, 300);
    }
    else if (a === 'metier') go('fiche', { metier: b.dataset.id, fsel: null, hist: [], open: [], ret: b.dataset.ret || 'result' });
    else if (a === 'favs') go('favs', { fret: b.dataset.b || 'home' });
    else if (a === 'favback') go(FBACK[st.fret] ? st.fret : 'home');
    else if (a === 'voisin') { st.hist.push(st.metier); go('fiche', { metier: b.dataset.id, fsel: null, open: [] }); }
    else if (a === 'fback') { if (st.hist.length) go('fiche', { metier: st.hist.pop(), fsel: null, open: [] }); else go(st.ret === 'pres' || st.ret === 'favs' ? st.ret : 'result'); }
    else if (a === 'toresults') go(st.ret === 'pres' || st.ret === 'favs' ? st.ret : 'result');
    else if (a === 'lvl') { st.lvl = b.dataset.k; render(); }
    else if (a === 'toresults2') go('result');
    else if (a === 'passions') go('passions', { porigin: b.dataset.b === 'pres' ? st.porigin : (b.dataset.b || 'home') });
    else if (a === 'pback') go(st.porigin === 'result' ? 'result' : 'home');
    else if (a === 'pgo') { if (st.passions.length) go('pres'); }
    else if (a === 'passav') go('passav');
    else if (a === 'pcat') { st.pcat = b.dataset.k; render(); }
    else if (a === 'hob') {
      const id = b.dataset.id; const had = st.passions.includes(id);
      st.passions = had ? st.passions.filter((x) => x !== id) : st.passions.concat(id);
      if (!had) { const p = ALLP.find((x) => x.id === id); wave(FAM[p.f].color); buzz(12); }
      render();
    }
    else if (a === 'restart') go('home', { i: 0, answers: [] });
    else if (a === 'fsel') { st.fsel = b.dataset.k || null; st.school = 0; render(); }
    else if (a === 'fav') toggleFav(b.dataset.id);
    else if (a === 'ecoles-r') go('ecoles', { metier: ranked()[0].m.id, fsel: null, school: 0, back: 'result' });
    else if (a === 'ecoles-f') go('ecoles', { school: 0, back: 'fiche' });
    else if (a === 'ebback') go(st.back === 'fiche' ? 'fiche' : 'result');
    else if (a === 'search') { locate(); render(); }
    else if (a === 'school') selectSchool(Number(b.dataset.n), false);
    else if (a === 'geo') {
      if (!navigator.geolocation) return alert('La position n’est pas disponible sur cet appareil. Tape ta ville, ça marche aussi !');
      navigator.geolocation.getCurrentPosition((p) => { st.center = { lat: p.coords.latitude, lon: p.coords.longitude }; st.ville = 'ma position'; st.school = 0; render(); }, () => alert('Pas de souci ! Tape simplement ta ville à la place.'));
    }
  }
  const PRESS = 'button,.linkbtn,.tile,.card,.school';
  // Couleur de l'onde : la couleur du bouton touché, en plus clair.
  // Fond coloré d'abord ; si le fond est blanc ou transparent, on prend la bordure ;
  // sinon la couleur de l'écran (--ctx).
  function rgbOf(c) {
    const m = c && c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    const a = v.length > 3 ? v[3] : 1;
    if (a < 0.3) return null;
    const lum = (0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]) / 255;
    const mx = Math.max(v[0], v[1], v[2]), sat = mx ? (mx - Math.min(v[0], v[1], v[2])) / mx : 0;
    if (lum > 0.82 && sat < 0.08) return null; // blanc, crème, gris très clair : pas de vraie couleur
    return v.slice(0, 3);
  }
  const hexToRgb = (c) => c.replace(/^#(..)(..)(..)$/i, (_, r, g, bb) => 'rgb(' + [r, g, bb].map((h) => parseInt(h, 16)).join(',') + ')');
  function rippleColor(b) {
    const cs = getComputedStyle(b);
    let rgb = rgbOf(cs.backgroundColor);
    if (!rgb) {
      const grad = cs.backgroundImage.match(/rgba?\([^)]+\)/);
      if (grad) rgb = rgbOf(grad[0]);
    }
    // Carte métier : la couleur de sa famille (celle de la lettre). Cœur : sa propre couleur.
    if (!rgb && b.style.getPropertyValue('--oc')) rgb = rgbOf(hexToRgb(b.style.getPropertyValue('--oc').trim()));
    if (!rgb && b.dataset.a === 'fav') rgb = rgbOf(cs.color);
    if (!rgb && parseFloat(cs.borderTopWidth) > 0) rgb = rgbOf(cs.borderTopColor);
    if (!rgb) rgb = rgbOf(hexToRgb(getComputedStyle(document.documentElement).getPropertyValue('--ctx').trim())) || [91, 61, 245];
    // plus clair : on mélange avec du blanc
    const light = rgb.map((x) => Math.round(x + (255 - x) * 0.5));
    return 'rgb(' + light.join(',') + ')';
  }
  app.addEventListener('pointerdown', (e) => {
    const b = e.target.closest(PRESS);
    if (!b) return;
    b.classList.add('down');
    if (reduced) return;
    const r = b.getBoundingClientRect();
    const s = document.createElement('i');
    s.className = 'rip';
    s.style.background = rippleColor(b);
    s.style.left = (e.clientX - r.left) + 'px';
    s.style.top = (e.clientY - r.top) + 'px';
    b.appendChild(s);
    setTimeout(() => s.remove(), 700);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => app.addEventListener(ev, (e) => {
    const b = e.target.closest && e.target.closest(PRESS);
    if (b) b.classList.remove('down');
  }, true));
  const y0 = restoreState();
  // Une entrée « piège » dans l'historique : le retour du téléphone revient sur la base, on le rattrape.
  if (!history.state || history.state.orik !== 'top') { history.replaceState({ orik: 'base' }, ''); history.pushState({ orik: 'top' }, ''); }
  render();
  if (y0) requestAnimationFrame(() => window.scrollTo(0, y0));
  // Bouton retour du téléphone / du navigateur : même effet que la flèche retour de l'écran.
  window.addEventListener('popstate', (e) => {
    if (!e.state || e.state.orik !== 'base') return;
    if (st.screen === 'home') { history.back(); return; } // depuis l'accueil, le retour quitte l'appli
    history.pushState({ orik: 'top' }, '');
    if (busy) return;
    const back = app.querySelector('.icon.back');
    if (back) act(back); else go('home');
  });
})();
