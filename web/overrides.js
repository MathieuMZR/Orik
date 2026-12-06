// Tes corrections et compléments, appliqués par-dessus les données ONISEP.
// Aucune action nécessaire en dehors de ce fichier : enregistre, recharge la page.
//
// Pour corriger ou compléter un métier : clé = identifiant ONISEP (ex. "MET.780"),
// que tu trouves en ouvrant la fiche d'un métier puis la console du navigateur (F12) : CATALOG.find(m => /graphiste/.test(m.nom)).id
// Champs possibles : salaire, resume, missions (liste), qualites (liste), etapes (liste),
// fk (formations parmi : cap, bts, but, lic, dnm, ing, ifsi, soc, meef, com, art, sante).
window.OVERRIDES = {
  // "MET.780": { salaire: "Environ 2 000 € brut par mois", fk: ["bts", "but"] },
};
