# Orik

Appli web mobile d'orientation post-bac (17-18 ans) : questionnaire d'intérêts nuancé, profil, métiers avec compatibilité, formations et coûts, carte des écoles autour d'un lieu.

## En ligne

Adresse : https://mathieumzr.github.io/appfutur/ (publiée par `.github/workflows/pages.yml` à chaque changement de `web/` sur `main`).
La page s'installe sur l'écran d'accueil (manifest, icônes dans `web/icons/`) et marche hors ligne après une première visite (`web/sw.js`), sauf la carte qui a besoin d'internet.
Pas de compte, pas de suivi : rien n'est envoyé ni enregistré.

## Lancer en local

Double-cliquer sur `web/index.html` : il s'ouvre dans le navigateur, sans rien installer.
La carte utilise Leaflet et le fond de carte Esri, sans clé (connexion internet requise ; OpenStreetMap refuse les pages ouvertes depuis un fichier local et CARTO demande une clé).

## Données

- `web/content.js` : questions, familles, passions et coûts indicatifs de formation (écrits à la main, à valider avec l'ONISEP).
- `web/data/metiers_onisep.js` : 1 138 fiches métiers ONISEP (Idéo-Fiches métiers, ODbL), générées par `scripts/build_metiers.py`. `web/catalog.js` les relie aux familles d'intérêts grâce aux « centres d'intérêt » officiels de l'ONISEP et déduit des pistes de formations du niveau et du secteur.
- `web/data/etablissements.js` : établissements. Actuellement des **données de test fictives** (`"sample": true`).
- `scripts/build_data.py` : télécharge les données ouvertes ONISEP « Idéo – Actions de formation initiale, enseignement supérieur » sur data.gouv.fr et régénère le fichier ci-dessus. Un premier essai a téléchargé le fichier ONISEP et révélé ses colonnes, désormais renseignées dans le script, mais la correction n'a pas encore été exécutée. Les données de test sont en place.

Licence des données ONISEP : ODbL. Il faut citer la source et partager sous la même licence toute base dérivée.

## À faire

- Identifier les colonnes réelles du fichier ONISEP et corriger l'import.
- Valider contenus et coûts, remplir les salaires.
