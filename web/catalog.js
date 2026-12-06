// Construit le catalogue de métiers à partir des fiches ONISEP (data/metiers_onisep.js, licence ODbL).
// Chaque métier reçoit : un vecteur de familles d'intérêts (d'après les « centres d'intérêt » officiels
// de l'ONISEP), un rang de niveau d'études et des pistes de formations (FORM) déduites du niveau et du secteur.
(function () {
  'use strict';
  const src = window.METIERS_ONISEP;
  if (!src || !src.length) return;

  const CI = {
    "j'ai le sens du contact": { aide: 0.6, lead: 0.4 },
    "j'aime me déplacer, voyager": { lead: 0.4, fab: 0.3, aide: 0.3 },
    "j'aime organiser, planifier": { orga: 1 },
    "j'ai envie de créer, construire, rénover": { crea: 0.5, fab: 0.5 },
    "j'ai le sens du service public": { aide: 0.6, orga: 0.4 },
    "j'aime le travail manuel": { fab: 1 },
    "j'aime les nouvelles technologies": { comp: 1 },
    "j'aime communiquer, convaincre": { lead: 0.6, crea: 0.4 },
    "j'ai le souci du détail": { orga: 0.6, comp: 0.4 },
    "j'aime diriger": { lead: 1 },
    "j'aime manier les chiffres": { orga: 0.6, comp: 0.4 },
    "je souhaite protéger et secourir": { aide: 0.7, fab: 0.3 },
    "j'aime faire des découvertes": { comp: 1 },
    "je souhaite faire respecter la loi, les règles": { orga: 0.5, lead: 0.5 },
    "je souhaite prendre soin des autres": { aide: 1 },
    "je suis un / une artiste": { crea: 1 },
    "je souhaite protéger la planète": { comp: 0.5, fab: 0.5 },
    "j'ai le sens des affaires": { lead: 0.7, orga: 0.3 },
    "j'aime la nature": { fab: 0.5, comp: 0.5 },
    "j'aime les sensations fortes": { fab: 1 },
    "j'aime dessiner": { crea: 1 },
    "je souhaite m'occuper d'enfants": { aide: 1 },
    "je souhaite enseigner, transmettre": { aide: 0.7, lead: 0.3 },
    "j'ai envie de travailler dans les coulisses du spectacle": { crea: 0.6, orga: 0.4 },
    "j'ai envie de piloter, conduire": { fab: 1 },
    "j'aime le sport, l'activité physique": { fab: 0.7, aide: 0.3 },
    "j'aime m'occuper d'animaux": { aide: 0.5, fab: 0.5 },
    "j'aime jouer avec les mots": { crea: 0.7, comp: 0.3 },
    "j'aime cuisiner": { fab: 0.6, crea: 0.4 },
    "je m'intéresse à d'autres cultures": { aide: 0.5, crea: 0.5 }
  };
  const norm = (s) => String(s || '').toLowerCase().replace(/[’‘]/g, "'").trim();

  function lvlRank(n) {
    const s = norm(n);
    if (!s || s === 'sans diplôme' || s === '3e' || s.indexOf('brevet') >= 0) return 0;
    if (s.indexOf('cap') === 0) return 1;
    if (s === 'bac ou équivalent' || s === 'autre formation') return 2;
    const m = s.match(/bac\s*\+\s*(\d)/);
    if (m) { const k = Number(m[1]); return k <= 2 ? 3 : k === 3 ? 4 : k === 4 ? 5 : k === 5 ? 6 : 7; }
    return 2;
  }
  function niveauLabel(n) {
    const s = norm(n);
    const m = s.match(/bac\s*\+\s*(\d)(.*)/);
    if (m) return 'Bac+' + m[1] + (m[2] && m[2].indexOf('plus') >= 0 ? ' et plus' : '');
    if (!s) return 'Niveau variable';
    return s.replace(/^cap/, 'CAP').replace(/^./, (c) => c.toUpperCase());
  }
  function formKeys(m, lvl) {
    const sec = (m.secteurs || []).join(' ').toLowerCase();
    const nom = norm(m.nom);
    const out = [];
    const add = (k) => { if (k && out.indexOf(k) < 0) out.push(k); };
    if (/infirmi/.test(nom)) add('ifsi');
    if (/santé/.test(sec) && lvl >= 4) add('sante');
    if (/enseignement/.test(sec) && lvl >= 6) add('meef');
    if (/social/.test(sec) && lvl >= 4) add('soc');
    if (/art et design|arts du spectacle|mode et luxe|artisanat d'art|jeu vidéo/.test(sec) && lvl >= 3) { add('dnm'); add('art'); }
    if (/informatique|électronique|énergie|recherche|industrie|aéronautique|mécanique/.test(sec) && lvl >= 6) add('ing');
    if (/commerce|marketing|banque|audit|comptabilité|communication|immobilier|tourisme/.test(sec) && lvl >= 3) add('com');
    if (lvl <= 2) { add('cap'); if (lvl === 2) add('bts'); }
    if (lvl === 3) { add('bts'); add('but'); }
    if (lvl === 4) { add('but'); add('lic'); }
    if (lvl >= 5) { add('lic'); }
    if (!out.length) add(lvl <= 2 ? 'cap' : 'lic');
    return out.slice(0, 3);
  }

  const out = [];
  src.forEach((s) => {
    const vec = {};
    let tot = 0;
    (s.ci || []).forEach((c) => {
      const w = CI[norm(c)];
      if (!w) return;
      Object.keys(w).forEach((f) => { vec[f] = (vec[f] || 0) + w[f]; tot += w[f]; });
    });
    if (!tot) return;
    Object.keys(vec).forEach((f) => { vec[f] /= tot; });
    const fam = Object.keys(vec).sort((a, b) => vec[b] - vec[a]);
    const lvl = lvlRank(s.niveau);
    out.push({
      id: s.id, nom: s.nom, f: fam[0], g: fam[1] || fam[0], vec, lvl,
      niveau: niveauLabel(s.niveau),
      resume: s.court || s.accroche,
      missions: s.nature || [], qualites: s.qualites || [],
      etapes: s.acces ? [s.acces] : [],
      salaire: s.salaire || '', secteurs: s.secteurs || [], syn: s.syn || [], ci: s.ci || [],
      fk: formKeys(s, lvl), onisep: true
    });
  });
  const ov = window.OVERRIDES || {};
  out.forEach((m) => { if (ov[m.id]) Object.assign(m, ov[m.id]); });
  window.CATALOG = out;
})();
