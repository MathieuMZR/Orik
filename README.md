# AppFutur

Appli web mobile d'orientation post-bac (17-18 ans) : questionnaire d'intérêts nuancé, profil, métiers avec compatibilité, formations et coûts, carte des écoles autour d'un lieu.

## Lancer en local

```
cd web
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000 sur ordinateur ou téléphone (même réseau).
Aucune dépendance à installer ; la carte utilise Leaflet et les tuiles OpenStreetMap (connexion requise).

## Données

- `web/content.js` : questions, familles, métiers et coûts indicatifs de formation (écrits à la main, à valider avec l'ONISEP).
- `web/data/etablissements.json` : établissements. Actuellement des **données de test fictives** (`"sample": true`).
- `scripts/build_data.py` : télécharge les données ouvertes ONISEP « Idéo – Actions de formation initiale, enseignement supérieur » sur data.gouv.fr et régénère le fichier ci-dessus. Un premier essai a téléchargé le fichier ONISEP mais n'a extrait aucune formation : les colonnes restent à identifier (voir le journal d'exécution). Les données de test ont été remises en place.

Licence des données ONISEP : ODbL. Il faut citer la source et partager sous la même licence toute base dérivée.

## À faire

- Identifier les colonnes réelles du fichier ONISEP et corriger l'import.
- Valider contenus et coûts, remplir les salaires.
- Choisir un hébergement (par exemple GitHub Pages sur le dossier `web`).
