(function () {
  'use strict';
  const { FAM, ORDER, LEVELS, FORM, METIERS } = window.APPFUTUR;
  let QS = window.APPFUTUR.QS;
  const app = document.getElementById('app');
  const DEMO = [4, 3, 1, 4, 2, 0, 3, 4, 3, 1, 1, 2];
  const st = { screen: 'home', i: 0, answers: [], name: '', metier: null, fsel: null, favs: [], ville: '', center: null, school: 0 };
  let etabs = [];
  let dataInfo = { sample: true, source: '' };
  let map = null;

  (function () {
    const d = window.ETABS_DATA || { items: [] };
    etabs = d.items || [];
    dataInfo = { sample: !!d.sample, source: d.source || '' };
  })();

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
  function ranked() {
    const p = pct();
    return METIERS.map((m) => ({ m, match: Math.round(0.7 * p[m.f] + 0.3 * p[m.g]) })).sort((a, b) => b.match - a.match).slice(0, 6);
  }
  const go = (screen, extra) => { Object.assign(st, extra || {}, { screen }); render(); window.scrollTo(0, 0); };
  const cur = () => METIERS.find((m) => m.id === st.metier) || ranked()[0].m;

  function home() {
    return `<section class="screen">
      <div class="logo"><i></i>AppFutur</div>
      <div class="tiles">${ORDER.map((k) => `<div class="tile" style="background:${FAM[k].bg}">${FAM[k].nom}</div>`).join('')}</div>
      <h1 class="hero">Trouve ce qui te fait vibrer.</h1>
      <p class="muted" style="font-size:16px">Réponds à 12 questions sur ce que tu aimes. On te montre ton profil, des métiers, les formations post-bac pour y aller, leur coût et les écoles près de chez toi.</p>
      <div class="col"><label for="prenom">Ton prénom (facultatif)</label><input id="prenom" type="text" placeholder="Ex. Inès" value="${esc(st.name)}"></div>
      <button class="btn" data-a="start" data-m="short">Version rapide · 12 questions</button>
      <button class="btn ghost" data-a="start" data-m="long">Version complète · 30 questions</button>
      <p class="small" style="text-align:center">3 à 8 minutes · pas de bonne ou de mauvaise réponse · rien n'est enregistré</p>
      <button class="link" data-a="demo">Voir un exemple de résultat</button>
    </section>`;
  }
  function quiz() {
    const q = QS[st.i];
    return `<section class="screen">
      <div class="row"><button class="icon" data-a="qback" aria-label="Question précédente">←</button>
        <div class="progress"><b style="width:${Math.round((st.i / QS.length) * 100)}%"></b></div><b>${st.i + 1}/${QS.length}</b></div>
      <div class="qcard" style="background:${FAM[q.f].bg}"><span class="pill">Question ${st.i + 1}</span><h2>${esc(q.t)}</h2><p class="muted">Dans quelle mesure ça te ressemble ?</p></div>
      <div class="col" style="gap:8px">${LEVELS.map((l, v) => `<button class="opt" data-a="ans" data-v="${v}" aria-pressed="${st.answers[st.i] === v}">${l}</button>`).join('')}</div>
    </section>`;
  }
  function results() {
    const p = pct();
    const sorted = ORDER.slice().sort((a, b) => p[b] - p[a]);
    const top = FAM[sorted[0]], second = FAM[sorted[1]];
    const r = ranked();
    const fl = [];
    r.forEach((x) => x.m.fk.forEach((k) => { if (!fl.includes(k)) fl.push(k); }));
    return `<section class="screen">
      <div class="top" style="background:${top.bg}"><b style="font-size:14px">${st.name.trim() ? 'Bravo ' + esc(st.name.trim()) + ' !' : 'Bravo !'}</b>
        <p class="muted">Ton profil</p><h2>${top.titre} &amp; ${second.nom.toLowerCase()}</h2><p style="line-height:1.5">${top.desc}</p></div>
      <div class="col" style="gap:12px"><h3>Tes centres d'intérêt</h3>${sorted.map((k) => `<div class="bar"><span>${FAM[k].nom}</span><div><b style="width:${p[k]}%;background:${FAM[k].color}"></b></div><span>${p[k]}%</span></div>`).join('')}</div>
      <div class="col"><h3>Des métiers pour toi</h3>${r.map((x) => `<button class="card" data-a="metier" data-id="${x.m.id}"><span class="ini" style="background:${FAM[x.m.f].bg}">${x.m.nom[0]}</span><span class="t"><b>${x.m.nom}</b><span>${FAM[x.m.f].nom} · ${x.m.niveau}</span></span><span class="match" style="background:${FAM[x.m.f].bg}">${x.match}%</span></button>`).join('')}</div>
      <div class="col"><h3>Des formations à explorer</h3><div class="wrap">${fl.map((k) => `<span class="tag">${FORM[k].court}</span>`).join('')}</div></div>
      <button class="btn violet" data-a="ecoles-r">Trouver des écoles près de chez moi</button>
      <button class="btn ghost" data-a="restart">Refaire le test</button>
    </section>`;
  }
  function chips(m, withAll) {
    const sel = st.fsel && m.fk.includes(st.fsel) ? st.fsel : null;
    return (withAll ? `<button class="chip" data-a="fsel" data-k="" aria-pressed="${sel === null}">Vue d'ensemble</button>` : '') +
      m.fk.map((k) => `<button class="chip" data-a="fsel" data-k="${k}" aria-pressed="${(sel || (withAll ? null : m.fk[0])) === k}">${FORM[k].court}</button>`).join('');
  }
  function fiche() {
    const m = cur(), f = FAM[m.f];
    const sel = st.fsel && m.fk.includes(st.fsel) ? st.fsel : null;
    const q = encodeURIComponent(m.nom.replace(/·[a-zé]+/g, ''));
    let c;
    if (sel) {
      const x = FORM[sel];
      c = { title: 'Formation : ' + x.nom, duree: x.duree, pub: x.pub ? range(x.pub) : 'Non concerné', priv: range(x.priv), note: x.note, link: 'https://www.onisep.fr/recherche?context=formation&text=' + encodeURIComponent(x.nom), label: 'Voir ' + x.court + ' sur l’ONISEP' };
    } else {
      const pu = merge(m.fk, 'pub');
      c = { title: 'Coût général pour ce métier', duree: m.fk.length + ' voies possibles : ' + m.fk.map((k) => FORM[k].court).join(', '), pub: pu ? range(pu) : 'Non concerné', priv: range(merge(m.fk, 'priv')), note: "Choisis une formation ci-dessus pour voir son coût précis. L'alternance peut réduire le coût à zéro.", link: 'https://www.onisep.fr/recherche?context=metier&text=' + q, label: 'Voir le métier sur l’ONISEP' };
    }
    const fav = st.favs.includes(m.id);
    return `<section>
      <div class="head" style="background:${f.bg}">
        <div class="row" style="justify-content:space-between"><button class="icon" data-a="toresults" aria-label="Retour aux résultats">←</button>
        <button class="icon" data-a="fav" aria-pressed="${fav}" aria-label="${fav ? 'Retirer de mes pistes' : 'Ajouter à mes pistes'}" style="color:#D6336C">${fav ? '♥' : '♡'}</button></div>
        <span class="pill">${f.nom}</span><h2>${m.nom}</h2><p style="line-height:1.5">${m.resume}</p>
        <div class="facts"><div><small>Niveau d'études</small><b>${m.niveau}</b></div><div><small>Salaire débutant</small><b>[À compléter]</b></div></div></div>
      <div class="screen">
        <div class="col"><h3>Ce que tu ferais</h3>${m.missions.map((x) => `<div class="bullet"><i style="background:${f.color}"></i><span>${x}</span></div>`).join('')}</div>
        <div class="col"><h3>Les qualités utiles</h3><div class="wrap">${m.qualites.map((x) => `<span class="tag" style="background:${f.bg};border-color:${f.bg}">${x}</span>`).join('')}</div></div>
        <div class="col"><h3>Comment y aller</h3>${m.etapes.map((x, n) => `<div class="step"><b>${n + 1}</b><span>${x}</span></div>`).join('')}</div>
        <div class="col"><h3>Formations et coût</h3><div class="wrap">${chips(m, true)}</div>
          <div class="cost"><span class="small" style="font-weight:700">${c.title}</span><span style="font-weight:600;line-height:1.4">${c.duree}</span>
            <div class="two"><div style="background:#DDF5E8"><small>Public</small>${c.pub}</div><div style="background:#FFF1CC"><small>Privé</small>${c.priv}</div></div>
            <span class="muted" style="font-size:13px">${c.note}</span><a href="${c.link}" target="_blank" rel="noopener" style="font-weight:700;min-height:44px;display:flex;align-items:center">${c.label} ↗</a></div>
          <span class="small">Montants indicatifs par an, hors logement et vie quotidienne. À vérifier sur le site de l'établissement.</span></div>
        <div class="col" style="gap:8px"><h3>Pour aller plus loin</h3>
          <a class="linkbtn" href="https://www.onisep.fr/recherche?context=metier&text=${q}" target="_blank" rel="noopener">Fiche métier sur l'ONISEP ↗</a>
          <a class="linkbtn" href="https://www.parcoursup.gouv.fr/" target="_blank" rel="noopener">Parcoursup : chercher une formation ↗</a></div>
        <button class="btn violet" data-a="ecoles-f">Trouver des écoles près de chez moi</button>
        <button class="btn" data-a="fav">${fav ? 'Retirer de mes pistes' : 'Ajouter à mes pistes'}</button>
        <button class="link" data-a="toresults">Voir d'autres métiers</button>
      </div></section>`;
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
      <div class="row"><button class="icon" data-a="ebback" aria-label="Retour">←</button><h2 style="font-size:26px;line-height:1.1">Écoles près de chez toi</h2></div>
      ${dataInfo.sample ? `<div class="notice"><b>Données de test.</b> Ces établissements sont des exemples. La vraie liste sera chargée depuis les données officielles de l'ONISEP.</div>` : ''}
      <div class="col" style="gap:6px"><label for="ville">Ta ville ou ton code postal</label>
        <div class="row"><input id="ville" type="text" placeholder="Ex. Lyon ou 69003" value="${esc(st.ville)}"><button class="btn" data-a="search" style="min-height:48px;border-radius:16px">Chercher</button></div>
        <button class="link" data-a="geo" style="text-align:left">Utiliser ma position</button></div>
      <div class="wrap">${chips(m, false)}</div>
      <div id="map" role="region" aria-label="Carte des établissements"></div>
      <div class="col" id="schools">${st.center ? (list.length ? list.map((e, n) => `<button class="school" data-a="school" data-n="${n}" aria-pressed="${st.school === n}"><b>${esc(e.nom)}</b><span>${esc(e.formation || FORM[key].nom)} · ${esc(e.statut)} · ${esc(e.ville)} · ${e.d.toFixed(1)} km</span><span style="font-weight:600;color:#17162B">${e.cout == null ? 'Coût à demander à l’établissement' : eur(e.cout)}</span></button>`).join('') : '<p class="muted">Aucun établissement trouvé pour cette formation autour de ce lieu.</p>') : '<p class="muted">Indique ta ville ou utilise ta position pour voir les écoles les plus proches.</p>'}</div>
      <a class="linkbtn" href="https://www.openstreetmap.org/search?query=${encodeURIComponent(FORM[key].court + ' ' + (st.ville || 'France'))}" target="_blank" rel="noopener">Chercher aussi sur OpenStreetMap ↗</a>
      <p class="small">${dataInfo.source ? 'Source : ' + esc(dataInfo.source) : ''} Fond de carte © contributeurs OpenStreetMap, © CARTO.</p>
    </section>`;
  }
  function drawMap() {
    const el = document.getElementById('map');
    if (!el || typeof L === 'undefined') { if (el) el.textContent = 'La carte est indisponible hors connexion.'; return; }
    if (map) { map.remove(); map = null; }
    const { list } = nearby();
    const c = st.center || { lat: 46.6, lon: 2.4 };
    map = L.map(el).setView([c.lat, c.lon], st.center ? 11 : 5);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', { subdomains: 'abcd', maxZoom: 19, attribution: '© OpenStreetMap © CARTO' }).addTo(map);
    const pts = [];
    if (st.center) { L.circleMarker([c.lat, c.lon], { radius: 8, color: '#17162B', fillColor: '#17162B', fillOpacity: 1 }).addTo(map).bindTooltip('Toi'); pts.push([c.lat, c.lon]); }
    list.forEach((e, n) => {
      const mk = L.circleMarker([e.lat, e.lon], { radius: st.school === n ? 11 : 8, color: '#fff', weight: 2, fillColor: st.school === n ? '#5B3DF5' : '#E5487A', fillOpacity: 1 }).addTo(map);
      mk.bindTooltip(String(n + 1) + ' · ' + e.nom);
      mk.on('click', () => { st.school = n; render(); });
      pts.push([e.lat, e.lon]);
    });
    if (pts.length > 1) map.fitBounds(pts, { padding: [30, 30], maxZoom: 13 });
  }
  function locate() {
    const q = st.ville.trim().toLowerCase();
    if (!q) return;
    const hit = etabs.filter((e) => e.ville.toLowerCase().includes(q) || String(e.cp).startsWith(q));
    if (hit.length) st.center = { lat: hit.reduce((a, e) => a + e.lat, 0) / hit.length, lon: hit.reduce((a, e) => a + e.lon, 0) / hit.length };
    else { st.center = null; alert('Lieu introuvable dans les données. Essaie une grande ville ou un code postal.'); }
    st.school = 0;
  }

  function render() {
    const views = { home, quiz, result: results, fiche, ecoles };
    app.innerHTML = views[st.screen]();
    if (st.screen === 'ecoles') drawMap();
  }

  app.addEventListener('input', (e) => {
    if (e.target.id === 'prenom') st.name = e.target.value;
    if (e.target.id === 'ville') st.ville = e.target.value;
  });
  app.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'ville') { locate(); render(); } });
  app.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]');
    if (!b) return;
    const a = b.dataset.a;
    if (a === 'start') { QS = b.dataset.m === 'long' ? window.APPFUTUR.QSL : window.APPFUTUR.QS; go('quiz', { i: 0, answers: [] }); }
    else if (a === 'demo') { QS = window.APPFUTUR.QS; go('result', { answers: DEMO.slice(), i: QS.length - 1 }); }
    else if (a === 'qback') { if (st.i === 0) go('home'); else { st.i--; render(); } }
    else if (a === 'ans') {
      const v = Number(b.dataset.v);
      st.answers = st.answers.slice(0, st.i); st.answers.push(v);
      if (st.answers.length >= QS.length) go('result'); else { st.i++; render(); window.scrollTo(0, 0); }
    }
    else if (a === 'metier') go('fiche', { metier: b.dataset.id, fsel: null });
    else if (a === 'toresults') go('result');
    else if (a === 'restart') go('home', { i: 0, answers: [] });
    else if (a === 'fsel') { st.fsel = b.dataset.k || null; st.school = 0; render(); }
    else if (a === 'fav') { const m = cur(); st.favs = st.favs.includes(m.id) ? st.favs.filter((x) => x !== m.id) : st.favs.concat(m.id); render(); }
    else if (a === 'ecoles-r') go('ecoles', { metier: ranked()[0].m.id, fsel: null, school: 0, back: 'result' });
    else if (a === 'ecoles-f') go('ecoles', { school: 0, back: 'fiche' });
    else if (a === 'ebback') go(st.back === 'fiche' ? 'fiche' : 'result');
    else if (a === 'search') { locate(); render(); }
    else if (a === 'school') { st.school = Number(b.dataset.n); render(); }
    else if (a === 'geo') {
      if (!navigator.geolocation) return alert('La géolocalisation n’est pas disponible sur cet appareil.');
      navigator.geolocation.getCurrentPosition((p) => { st.center = { lat: p.coords.latitude, lon: p.coords.longitude }; st.ville = 'ma position'; st.school = 0; render(); }, () => alert('Position refusée. Tape ta ville à la place.'));
    }
  });
  render();
})();
