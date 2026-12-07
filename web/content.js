// Contenu éditorial : familles d'intérêts, questions, formations, métiers.
// Coûts et métiers : indicatifs, à valider (ONISEP).
const FAM = {
  crea: { nom: 'Créer', titre: 'Esprit créatif', color: '#FF7A45', bg: '#FFE6DA', desc: "Tu as besoin d'imaginer, de fabriquer du beau et de t'exprimer. Les métiers de l'image, du son, de l'écriture ou du design peuvent te plaire. C'est une vraie force." },
  comp: { nom: 'Comprendre', titre: 'Esprit curieux', color: '#5B3DF5', bg: '#E6E1FF', desc: "Tu aimes chercher, analyser et comprendre comment le monde fonctionne. Sciences, numérique et santé sont de belles pistes à creuser." },
  fab: { nom: 'Fabriquer', titre: 'Esprit concret', color: '#1E9E5A', bg: '#DDF5E8', desc: "Tu préfères agir que parler, et voir le résultat de ton travail. Les métiers manuels et techniques te permettent de créer du concret, et d'en être fier·e." },
  aide: { nom: 'Aider', titre: 'Esprit solidaire', color: '#E5487A', bg: '#FFE0EA', desc: "Les autres comptent beaucoup pour toi. Soigner, accompagner ou transmettre : les métiers du lien humain te ressemblent. Ta gentillesse est un vrai talent." },
  lead: { nom: 'Entreprendre', titre: 'Esprit leader', color: '#E09B00', bg: '#FFF1CC', desc: "Tu aimes lancer des projets, convaincre et décider. Commerce, événementiel ou création d'entreprise peuvent te motiver. Tu as de l'élan !" },
  orga: { nom: 'Organiser', titre: 'Esprit méthodique', color: '#1A8FB3', bg: '#DDF2F9', desc: "Tu es fiable, précis·e et tu aimes que les choses tournent bien. Gestion, finance et logistique pourraient t'aller comme un gant." }
};
const ORDER = ['crea', 'comp', 'fab', 'aide', 'lead', 'orga'];
const LEVELS = ['Pas du tout', 'Pas vraiment', 'Ça dépend', 'Plutôt oui', 'Carrément'];
const QS = [
  { f: 'crea', g: 'lead', t: "Dessiner, filmer ou écrire des histoires, ça me fait vibrer." },
  { f: 'comp', g: 'fab', t: "Je veux comprendre comment marchent les choses : le corps, les planètes, les ordis…" },
  { f: 'fab', g: 'crea', t: "Je préfère faire avec mes mains plutôt que rester assis·e." },
  { f: 'aide', g: 'orga', t: "Écouter les autres et les aider, c'est mon truc." },
  { f: 'lead', g: 'aide', t: "J'aime lancer des projets et embarquer les autres avec moi." },
  { f: 'orga', g: 'comp', t: "J'aime quand tout est bien rangé et planifié." },
  { f: 'comp', g: 'orga', t: "Résoudre une énigme ou un problème de logique, j'adore." },
  { f: 'crea', g: 'comp', t: "J'aime imaginer des choses qui n'existent pas encore." },
  { f: 'aide', g: 'lead', t: "Expliquer quelque chose à quelqu'un, ça me plaît." },
  { f: 'fab', g: 'comp', t: "Réparer, monter ou bricoler un objet, c'est satisfaisant." },
  { f: 'orga', g: 'lead', t: "Les chiffres, les tableaux et les listes, ça me rassure." },
  { f: 'lead', g: 'orga', t: "Prendre des décisions ne me fait pas peur." }
];
const FORM = {
  cap: { nom: 'CAP / Bac pro', court: 'CAP / Bac pro', duree: '2 à 3 ans après la 3e, ou 2 ans après le bac', pub: [0, 0], priv: null, note: "Gratuit en lycée professionnel public. En apprentissage, tu es même rémunéré·e." },
  bts: { nom: 'BTS', court: 'BTS', duree: '2 ans après le bac', pub: [0, 200], priv: [4000, 9000], note: "En lycée public les frais sont très faibles. Beaucoup de BTS existent aussi en alternance, donc gratuits et rémunérés." },
  but: { nom: 'BUT', court: 'BUT', duree: '3 ans après le bac, en IUT', pub: [118, 178], priv: null, note: "Droits d'inscription nationaux 2026-2027 : 178 € (118 € à taux réduit), plus la CVEC de 105 € (gratuite pour les boursiers). Possible en alternance." },
  lic: { nom: 'Licence universitaire', court: 'Licence', duree: '3 ans après le bac', pub: [118, 178], priv: [3000, 8000], note: "Droits d'inscription nationaux 2026-2027 : 178 € (118 € à taux réduit), plus la CVEC de 105 € (gratuite pour les boursiers)." },
  dnm: { nom: 'DN MADE', court: 'DN MADE', duree: '3 ans après le bac (niveau licence)', pub: [180, 500], priv: [5000, 9000], note: "Diplôme en arts, design et métiers d'art, proposé en lycée, université ou école privée." },
  ing: { nom: "École d'ingénieurs", court: 'École d’ingénieurs', duree: '5 ans après le bac (ou 3 ans après un BUT / BTS)', pub: [420, 2620], priv: [6000, 10000], note: "Écoles publiques : 630 € par an (420 € à taux réduit), jusqu'à 2 620 € dans les écoles centrales. Beaucoup d'écoles proposent l'apprentissage, donc des études gratuites." },
  ifsi: { nom: 'IFSI (soins infirmiers)', court: 'IFSI', duree: '3 ans après le bac, via Parcoursup', pub: [170, 280], priv: null, note: "Frais d'inscription faibles. Les régions financent souvent une partie des études." },
  soc: { nom: 'École de travail social', court: 'Travail social', duree: '3 ans après le bac', pub: [200, 1500], priv: null, note: "Le coût varie selon la région et l'école. Des aides régionales existent." },
  meef: { nom: 'Master MEEF (enseignement)', court: 'Master MEEF', duree: '2 ans après une licence, puis concours', pub: [167, 255], priv: null, note: "Droits d'inscription nationaux 2026-2027 en master : 255 € (167 € à taux réduit), plus la CVEC de 105 €." },
  com: { nom: 'École de commerce', court: 'École de commerce', duree: '3 à 5 ans après le bac', pub: null, priv: [7800, 20000], note: "Moyenne des grandes écoles ≈ 13 000 € par an, de 7 850 € (IMT BS) à 20 050 € (HEC) selon L'Étudiant (2025). L'alternance peut rendre les études gratuites. Demande les frais complets à l'école." },
  art: { nom: "École d'art et de design", court: 'École d’art', duree: '3 à 5 ans après le bac', pub: [200, 800], priv: [5000, 10000], note: "Les écoles publiques coûtent bien moins cher, mais l'entrée est plus sélective." },
  sante: { nom: 'Études de santé (médecine, pharmacie, kiné…)', court: 'Études de santé', duree: '4 à 11 ans après le bac selon le métier', pub: [118, 255], priv: [5000, 9000], note: "Droits d'inscription universitaires pour la plupart des cursus ; certains instituts (kiné, ergothérapie) sont privés ou régionaux, avec des frais plus élevés." }
};
const METIERS = [
  { id: 'graphiste', f: 'crea', g: 'lead', fk: ['dnm', 'but', 'art'], nom: 'Graphiste', niveau: 'Bac+2 à Bac+5', resume: "Tu crées des logos, affiches, sites et visuels pour faire passer un message.", missions: ["Comprendre ce que veut le client", "Dessiner des propositions sur ordinateur", "Préparer les fichiers pour l'impression ou le web"], qualites: ['Créativité', 'Sens du détail', 'Écoute'], etapes: ['Bac général, techno STD2A ou pro', 'DN MADE graphisme ou BUT MMI', 'Stage en agence ou en studio'] },
  { id: 'monteur', f: 'crea', g: 'fab', fk: ['bts', 'lic', 'art'], nom: 'Monteur·se vidéo', niveau: 'Bac+2 à Bac+3', resume: "Tu assembles les images et le son pour raconter une histoire : film, clip, pub ou vidéo web.", missions: ['Trier les rushes', 'Monter, couper et rythmer les séquences', 'Ajouter musique, sons et effets'], qualites: ['Patience', 'Sens du rythme', 'Créativité'], etapes: ['Bac général ou techno', 'BTS Métiers de l’audiovisuel (option montage)', 'Premiers projets et portfolio'] },
  { id: 'archi', f: 'crea', g: 'fab', fk: ['dnm', 'art'], nom: 'Architecte d’intérieur', niveau: 'Bac+3 à Bac+5', resume: "Tu imagines et aménages des espaces pour qu'ils soient beaux et pratiques à vivre.", missions: ['Visiter les lieux et prendre des mesures', 'Dessiner des plans et des rendus 3D', 'Suivre les travaux avec les artisans'], qualites: ['Imagination', 'Sens de l’espace', 'Organisation'], etapes: ['Bac général ou STD2A', 'DN MADE espace', 'Diplôme d’école spécialisée (Bac+5)'] },
  { id: 'dev', f: 'comp', g: 'crea', fk: ['but', 'bts', 'ing'], nom: 'Développeur·se web', niveau: 'Bac+2 à Bac+5', resume: "Tu écris le code des sites et des applis que tout le monde utilise.", missions: ['Programmer de nouvelles fonctionnalités', 'Chercher et corriger les bugs', 'Travailler en équipe avec designers et testeurs'], qualites: ['Logique', 'Curiosité', 'Persévérance'], etapes: ['Bac général (maths ou NSI conseillés)', 'BUT Informatique ou BTS SIO', 'Possible ensuite : école d’ingénieurs ou master'] },
  { id: 'labo', f: 'comp', g: 'fab', fk: ['bts', 'but'], nom: 'Technicien·ne de laboratoire', niveau: 'Bac+2 à Bac+3', resume: "Tu réalises des analyses et des expériences pour la santé, l'environnement ou l'industrie.", missions: ['Préparer des échantillons', 'Faire des analyses avec des appareils précis', 'Noter et vérifier les résultats'], qualites: ['Rigueur', 'Précision', 'Curiosité'], etapes: ['Bac STL ou général scientifique', 'BTS Analyses de biologie médicale ou BUT Génie biologique', 'Stage en laboratoire'] },
  { id: 'data', f: 'comp', g: 'orga', fk: ['but', 'lic', 'ing'], nom: 'Data analyst', niveau: 'Bac+3 à Bac+5', resume: "Tu fais parler les données pour aider une entreprise à prendre de bonnes décisions.", missions: ['Collecter et nettoyer des données', 'Créer des graphiques et tableaux de bord', 'Expliquer ce que les chiffres montrent'], qualites: ['Logique', 'Esprit d’analyse', 'Clarté'], etapes: ['Bac général avec maths', 'BUT Science des données', 'Master en statistiques ou data'] },
  { id: 'elec', f: 'fab', g: 'orga', fk: ['cap', 'bts'], nom: 'Électricien·ne', niveau: 'CAP à Bac+2', resume: "Tu installes et répares les réseaux électriques des maisons, bureaux et bâtiments.", missions: ['Lire des plans et tirer des câbles', 'Installer prises, tableaux et éclairages', 'Vérifier que tout est aux normes de sécurité'], qualites: ['Précision', 'Prudence', 'Habileté manuelle'], etapes: ['CAP Électricien', 'Bac pro MELEC', 'Possible ensuite : BTS Électrotechnique'] },
  { id: 'meca', f: 'fab', g: 'comp', fk: ['cap', 'bts'], nom: 'Mécanicien·ne auto', niveau: 'CAP à Bac+2', resume: "Tu entretiens et répares les voitures, de l'huile moteur à l'électronique embarquée.", missions: ['Diagnostiquer les pannes', 'Changer les pièces usées', 'Conseiller les clients'], qualites: ['Habileté manuelle', 'Logique', 'Sens du service'], etapes: ['CAP Maintenance des véhicules', 'Bac pro Maintenance des véhicules', 'Possible ensuite : BTS Maintenance des véhicules'] },
  { id: 'menuisier', f: 'fab', g: 'crea', fk: ['cap'], nom: 'Menuisier·ère', niveau: 'CAP à Bac', resume: "Tu fabriques et poses des meubles, portes, escaliers ou fenêtres en bois.", missions: ['Choisir et découper le bois', 'Assembler et finir les pièces', 'Poser chez le client'], qualites: ['Minutie', 'Habileté manuelle', 'Sens de l’esthétique'], etapes: ['CAP Menuisier fabricant', 'Brevet professionnel ou Bac pro', 'Souvent en apprentissage'] },
  { id: 'infirmier', f: 'aide', g: 'comp', fk: ['ifsi'], nom: 'Infirmier·ère', niveau: 'Bac+3', resume: "Tu soignes les patients et tu les accompagnes à l'hôpital, en clinique ou à domicile.", missions: ['Faire les soins et donner les traitements', 'Surveiller l’état des patients', 'Rassurer les patients et leurs proches'], qualites: ['Empathie', 'Sang-froid', 'Rigueur'], etapes: ['Bac général ou ST2S', 'Candidature en IFSI via Parcoursup', 'Diplôme d’État en 3 ans'] },
  { id: 'educ', f: 'aide', g: 'orga', fk: ['soc'], nom: 'Éducateur·rice spécialisé·e', niveau: 'Bac+3', resume: "Tu accompagnes des jeunes ou des adultes en difficulté pour qu'ils trouvent leur place.", missions: ['Monter des activités et des projets', 'Écouter et soutenir au quotidien', 'Travailler avec familles et partenaires'], qualites: ['Écoute', 'Patience', 'Solidité'], etapes: ['Bac général, ST2S ou pro', 'Formation en école de travail social', 'Diplôme d’État en 3 ans'] },
  { id: 'prof', f: 'aide', g: 'crea', fk: ['lic', 'meef'], nom: 'Professeur·e des écoles', niveau: 'Bac+5', resume: "Tu apprends aux enfants à lire, écrire, compter et à vivre ensemble.", missions: ['Préparer les leçons', 'Faire la classe et adapter aux élèves', 'Échanger avec les parents'], qualites: ['Pédagogie', 'Patience', 'Énergie'], etapes: ['Bac général', 'Licence (Professorat ou autre)', 'Master MEEF puis concours'] },
  { id: 'commercial', f: 'lead', g: 'aide', fk: ['bts', 'but', 'com'], nom: 'Commercial·e', niveau: 'Bac+2 à Bac+5', resume: "Tu trouves des clients et tu leur proposes les produits ou services qui leur conviennent.", missions: ['Prospecter de nouveaux clients', 'Présenter et négocier une offre', 'Suivre la relation dans la durée'], qualites: ['Aisance à l’oral', 'Persévérance', 'Écoute'], etapes: ['Bac général, STMG ou pro', 'BTS NDRC ou BUT Techniques de commercialisation', 'Possible ensuite : école de commerce'] },
  { id: 'event', f: 'lead', g: 'crea', fk: ['bts', 'lic', 'com'], nom: 'Chef·fe de projet événementiel', niveau: 'Bac+2 à Bac+5', resume: "Tu organises concerts, salons, festivals ou soirées d'entreprise de A à Z.", missions: ['Imaginer le concept et le budget', 'Coordonner prestataires et équipes', 'Gérer le jour J et les imprévus'], qualites: ['Organisation', 'Réactivité', 'Sens du contact'], etapes: ['Bac général ou STMG', 'BTS Tourisme ou Communication', 'Bachelor ou master en événementiel'] },
  { id: 'entrepreneur', f: 'lead', g: 'crea', fk: ['but', 'com'], nom: 'Créateur·rice d’entreprise', niveau: 'Aucun diplôme exigé', resume: "Tu transformes une idée en activité : produit, service, boutique ou appli.", missions: ['Tester une idée auprès de clients', 'Trouver des financements', 'Recruter et piloter une équipe'], qualites: ['Audace', 'Autonomie', 'Résilience'], etapes: ['Tous les bacs possibles', 'BTS, BUT ou école de commerce aident', 'Incubateurs et dispositifs étudiants-entrepreneurs'] },
  { id: 'compta', f: 'orga', g: 'comp', fk: ['bts', 'lic'], nom: 'Comptable', niveau: 'Bac+2 à Bac+5', resume: "Tu tiens les comptes d'une entreprise et tu vérifies que tout est juste.", missions: ['Enregistrer les dépenses et recettes', 'Préparer les bilans', 'Conseiller sur la gestion'], qualites: ['Rigueur', 'Discrétion', 'Aisance avec les chiffres'], etapes: ['Bac STMG ou général', 'BTS Comptabilité et gestion', 'DCG puis DSCG pour aller plus loin'] },
  { id: 'gestion', f: 'orga', g: 'aide', fk: ['bts', 'but'], nom: 'Assistant·e de gestion', niveau: 'Bac+2', resume: "Tu es le bras droit d'une petite entreprise : clients, factures, planning et fournisseurs.", missions: ['Gérer les devis et factures', 'Organiser les plannings', 'Répondre aux clients et fournisseurs'], qualites: ['Organisation', 'Polyvalence', 'Fiabilité'], etapes: ['Bac STMG ou pro', 'BTS Gestion de la PME', 'Possible ensuite : licence pro'] },
  { id: 'logistique', f: 'orga', g: 'fab', fk: ['bts', 'but', 'lic'], nom: 'Logisticien·ne', niveau: 'Bac pro à Bac+3', resume: "Tu fais en sorte que les marchandises arrivent au bon endroit, au bon moment.", missions: ['Gérer les stocks', 'Planifier les livraisons', 'Optimiser les circuits'], qualites: ['Organisation', 'Réactivité', 'Esprit d’équipe'], etapes: ['Bac pro Logistique ou STMG', 'BTS Gestion des transports et logistique associée', 'Possible ensuite : BUT ou licence pro'] },
  {
    "id": "photographe",
    "f": "crea",
    "g": "fab",
    "fk": [
     "bts",
     "art"
    ],
    "nom": "Photographe",
    "niveau": "Bac+2 à Bac+3",
    "resume": "Tu racontes le monde en images : reportage, portrait, mode, produit ou événement.",
    "missions": [
     "Préparer la prise de vue et le matériel",
     "Photographier et choisir les meilleures images",
     "Retoucher et livrer au client"
    ],
    "qualites": [
     "Œil artistique",
     "Patience",
     "Sens du contact"
    ],
    "etapes": [
     "Bac général, techno ou pro",
     "BTS Photographie ou école d’art",
     "Portfolio et premières commandes"
    ]
   },
   {
    "id": "styliste",
    "f": "crea",
    "g": "fab",
    "fk": [
     "dnm",
     "art"
    ],
    "nom": "Styliste de mode",
    "niveau": "Bac+3 à Bac+5",
    "resume": "Tu dessines des vêtements et des accessoires, de l'idée au prototype.",
    "missions": [
     "Chercher des inspirations et tendances",
     "Dessiner les modèles",
     "Suivre la fabrication des prototypes"
    ],
    "qualites": [
     "Créativité",
     "Sens des couleurs",
     "Minutie"
    ],
    "etapes": [
     "Bac général ou STD2A",
     "DN MADE mode",
     "Master ou école de mode (sur concours)"
    ]
   },
   {
    "id": "anim3d",
    "f": "crea",
    "g": "comp",
    "fk": [
     "dnm",
     "art"
    ],
    "nom": "Animateur·rice 3D",
    "niveau": "Bac+3 à Bac+5",
    "resume": "Tu donnes vie à des personnages et des décors pour le cinéma, le jeu vidéo ou la pub.",
    "missions": [
     "Modéliser des personnages et décors",
     "Animer les mouvements",
     "Travailler avec réalisateurs et graphistes"
    ],
    "qualites": [
     "Créativité",
     "Patience",
     "Sens du mouvement"
    ],
    "etapes": [
     "Bac général ou techno",
     "DN MADE animation ou école spécialisée",
     "Show reel (démo de tes travaux)"
    ]
   },
   {
    "id": "journaliste",
    "f": "crea",
    "g": "lead",
    "fk": [
     "lic"
    ],
    "nom": "Journaliste",
    "niveau": "Bac+3 à Bac+5",
    "resume": "Tu cherches l'information, tu la vérifies et tu la racontes à l'écrit, à la radio ou en vidéo.",
    "missions": [
     "Enquêter et interviewer",
     "Écrire ou monter des reportages",
     "Vérifier les sources"
    ],
    "qualites": [
     "Curiosité",
     "Plume",
     "Rigueur"
    ],
    "etapes": [
     "Bac général",
     "Licence puis école de journalisme (sur concours)",
     "Stages en rédaction"
    ]
   },
   {
    "id": "cyber",
    "f": "comp",
    "g": "orga",
    "fk": [
     "but",
     "ing"
    ],
    "nom": "Expert·e en cybersécurité",
    "niveau": "Bac+3 à Bac+5",
    "resume": "Tu protèges les systèmes informatiques contre les pirates et les pannes.",
    "missions": [
     "Chercher les failles de sécurité",
     "Surveiller les attaques en temps réel",
     "Former les équipes aux bons réflexes"
    ],
    "qualites": [
     "Logique",
     "Curiosité",
     "Sang-froid"
    ],
    "etapes": [
     "Bac général (maths ou NSI conseillés)",
     "BUT Réseaux et télécoms ou école d’ingénieurs",
     "Spécialisation en sécurité"
    ]
   },
   {
    "id": "environnement",
    "f": "comp",
    "g": "fab",
    "fk": [
     "bts",
     "but"
    ],
    "nom": "Technicien·ne en environnement",
    "niveau": "Bac+2 à Bac+3",
    "resume": "Tu mesures et réduis l'impact des activités humaines sur l'eau, l'air et les sols.",
    "missions": [
     "Prélever et analyser des échantillons",
     "Suivre les rejets des entreprises",
     "Proposer des solutions écologiques"
    ],
    "qualites": [
     "Rigueur",
     "Curiosité",
     "Sens de la nature"
    ],
    "etapes": [
     "Bac général, STL ou pro",
     "BTS Métiers de l’eau ou BUT Génie biologique",
     "Possible ensuite : licence pro"
    ]
   },
   {
    "id": "chercheur",
    "f": "comp",
    "g": "crea",
    "fk": [
     "lic",
     "ing"
    ],
    "nom": "Chercheur·se",
    "niveau": "Bac+8",
    "resume": "Tu explores une question que personne n'a encore résolue : santé, climat, matériaux, espace…",
    "missions": [
     "Formuler des hypothèses",
     "Mener des expériences et des calculs",
     "Publier et présenter tes résultats"
    ],
    "qualites": [
     "Curiosité",
     "Persévérance",
     "Esprit critique"
    ],
    "etapes": [
     "Bac général scientifique",
     "Licence puis master",
     "Doctorat (thèse de 3 ans)"
    ]
   },
   {
    "id": "boulanger",
    "f": "fab",
    "g": "crea",
    "fk": [
     "cap"
    ],
    "nom": "Boulanger·ère-pâtissier·ère",
    "niveau": "CAP à Bac pro",
    "resume": "Tu fabriques le pain, les viennoiseries et les gâteaux que les gens mangent chaque jour.",
    "missions": [
     "Préparer les pâtes et surveiller la cuisson",
     "Façonner et décorer les produits",
     "Accueillir et conseiller les clients"
    ],
    "qualites": [
     "Habileté manuelle",
     "Endurance",
     "Sens du goût"
    ],
    "etapes": [
     "CAP Boulanger ou Pâtissier",
     "Brevet professionnel ou Bac pro",
     "Souvent en apprentissage"
    ]
   },
   {
    "id": "plombier",
    "f": "fab",
    "g": "orga",
    "fk": [
     "cap",
     "bts"
    ],
    "nom": "Plombier·ère-chauffagiste",
    "niveau": "CAP à Bac+2",
    "resume": "Tu installes et dépannes l'eau, le chauffage et les énergies renouvelables des logements.",
    "missions": [
     "Lire les plans et poser les installations",
     "Dépanner les fuites et pannes",
     "Poser pompes à chaleur ou panneaux solaires"
    ],
    "qualites": [
     "Habileté manuelle",
     "Sens du service",
     "Logique"
    ],
    "etapes": [
     "CAP Installateur sanitaire ou thermique",
     "Bac pro TISEC",
     "Possible ensuite : BTS Fluides, énergies, domotique"
    ]
   },
   {
    "id": "aero",
    "f": "fab",
    "g": "comp",
    "fk": [
     "bts"
    ],
    "nom": "Technicien·ne de maintenance aéronautique",
    "niveau": "Bac+2",
    "resume": "Tu contrôles et répares les avions pour que chaque vol soit sûr.",
    "missions": [
     "Inspecter les appareils",
     "Remplacer les pièces et noter les interventions",
     "Respecter des règles de sécurité strictes"
    ],
    "qualites": [
     "Rigueur",
     "Sens des responsabilités",
     "Habileté manuelle"
    ],
    "etapes": [
     "Bac pro Aéronautique ou bac général",
     "BTS Maintenance des systèmes (option aéronefs)",
     "Licences de maintenance (formation continue)"
    ]
   },
   {
    "id": "paysagiste",
    "f": "fab",
    "g": "crea",
    "fk": [
     "cap",
     "bts"
    ],
    "nom": "Paysagiste",
    "niveau": "CAP à Bac+2",
    "resume": "Tu crées et entretiens parcs, jardins et espaces verts.",
    "missions": [
     "Dessiner et planifier un aménagement",
     "Planter, tailler et entretenir",
     "Choisir les végétaux selon le sol et le climat"
    ],
    "qualites": [
     "Goût du plein air",
     "Sens esthétique",
     "Endurance"
    ],
    "etapes": [
     "CAP Jardinier paysagiste",
     "Bac pro Aménagements paysagers",
     "Possible ensuite : BTS Aménagements paysagers"
    ]
   },
   {
    "id": "psy",
    "f": "aide",
    "g": "comp",
    "fk": [
     "lic"
    ],
    "nom": "Psychologue",
    "niveau": "Bac+5",
    "resume": "Tu aides les personnes à comprendre et traverser leurs difficultés psychologiques.",
    "missions": [
     "Écouter et mener des entretiens",
     "Évaluer par des tests ou bilans",
     "Accompagner dans la durée"
    ],
    "qualites": [
     "Écoute",
     "Discrétion",
     "Empathie"
    ],
    "etapes": [
     "Bac général",
     "Licence de psychologie",
     "Master de psychologie (titre protégé)"
    ]
   },
   {
    "id": "assistsocial",
    "f": "aide",
    "g": "orga",
    "fk": [
     "soc"
    ],
    "nom": "Assistant·e social·e",
    "niveau": "Bac+3",
    "resume": "Tu accompagnes les personnes en difficulté pour retrouver leurs droits, un logement, un emploi.",
    "missions": [
     "Écouter et évaluer la situation",
     "Monter des dossiers d’aide",
     "Travailler avec les associations et institutions"
    ],
    "qualites": [
     "Écoute",
     "Organisation",
     "Sang-froid"
    ],
    "etapes": [
     "Bac général, ST2S ou pro",
     "Formation en école de travail social",
     "Diplôme d’État en 3 ans"
    ]
   },
   {
    "id": "animateur",
    "f": "aide",
    "g": "lead",
    "fk": [
     "bts",
     "but"
    ],
    "nom": "Animateur·rice socioculturel·le",
    "niveau": "Bac+2 à Bac+3",
    "resume": "Tu organises activités et projets dans une MJC, un quartier ou une maison de retraite.",
    "missions": [
     "Imaginer des animations pour tous les âges",
     "Encadrer les groupes",
     "Monter les dossiers et budgets"
    ],
    "qualites": [
     "Énergie",
     "Sens du contact",
     "Organisation"
    ],
    "etapes": [
     "Bac général, techno ou pro",
     "BPJEPS, BUT Carrières sociales ou DEJEPS",
     "Stages ou service civique"
    ]
   },
   {
    "id": "marketing",
    "f": "lead",
    "g": "crea",
    "fk": [
     "but",
     "com"
    ],
    "nom": "Responsable marketing digital",
    "niveau": "Bac+3 à Bac+5",
    "resume": "Tu fais connaître une marque sur les réseaux, par e-mail et sur le web.",
    "missions": [
     "Analyser les audiences et les résultats",
     "Lancer des campagnes",
     "Piloter un budget publicitaire"
    ],
    "qualites": [
     "Créativité",
     "Esprit d’analyse",
     "Réactivité"
    ],
    "etapes": [
     "Bac général ou STMG",
     "BUT Techniques de commercialisation ou BTS",
     "Bachelor ou master en marketing"
    ]
   },
   {
    "id": "avocat",
    "f": "lead",
    "g": "aide",
    "fk": [
     "lic"
    ],
    "nom": "Avocat·e",
    "niveau": "Bac+5 puis école",
    "resume": "Tu conseilles et défends des personnes ou des entreprises dans leurs problèmes juridiques.",
    "missions": [
     "Analyser un dossier et chercher les lois",
     "Rédiger des actes et conclusions",
     "Plaider devant un tribunal"
    ],
    "qualites": [
     "Éloquence",
     "Rigueur",
     "Sens de la justice"
    ],
    "etapes": [
     "Bac général",
     "Licence puis master de droit",
     "Examen d’entrée à l’école d’avocats"
    ]
   },
   {
    "id": "com",
    "f": "lead",
    "g": "crea",
    "fk": [
     "bts",
     "but",
     "com"
    ],
    "nom": "Chargé·e de communication",
    "niveau": "Bac+2 à Bac+5",
    "resume": "Tu portes l'image d'une entreprise ou d'une association : supports, médias, réseaux, événements.",
    "missions": [
     "Définir un message et un plan de communication",
     "Rédiger et faire créer les supports",
     "Gérer les relations presse"
    ],
    "qualites": [
     "Plume",
     "Créativité",
     "Sens du contact"
    ],
    "etapes": [
     "Bac général ou STMG",
     "BTS Communication ou BUT Information-communication",
     "Licence pro ou master"
    ]
   },
   {
    "id": "paie",
    "f": "orga",
    "g": "comp",
    "fk": [
     "bts",
     "but"
    ],
    "nom": "Gestionnaire de paie",
    "niveau": "Bac+2",
    "resume": "Tu calcules et vérifies les salaires et les cotisations de toute une entreprise.",
    "missions": [
     "Établir les bulletins de paie",
     "Suivre congés et absences",
     "Appliquer les règles légales"
    ],
    "qualites": [
     "Rigueur",
     "Discrétion",
     "Aisance avec les chiffres"
    ],
    "etapes": [
     "Bac STMG ou général",
     "BTS Gestion de la PME ou BUT Gestion des entreprises",
     "Formation courte en paie"
    ]
   },
   {
    "id": "banque",
    "f": "orga",
    "g": "lead",
    "fk": [
     "bts",
     "but"
    ],
    "nom": "Conseiller·ère bancaire",
    "niveau": "Bac+2 à Bac+3",
    "resume": "Tu accompagnes des clients pour leur compte, leurs crédits et leur épargne.",
    "missions": [
     "Accueillir et conseiller les clients",
     "Étudier des demandes de crédit",
     "Proposer des produits adaptés"
    ],
    "qualites": [
     "Écoute",
     "Fiabilité",
     "Aisance avec les chiffres"
    ],
    "etapes": [
     "Bac STMG ou général",
     "BTS Management commercial ou BUT TC",
     "Formation en banque ou licence pro"
    ]
   },
   {
    "id": "controleur",
    "f": "orga",
    "g": "lead",
    "fk": [
     "lic",
     "com"
    ],
    "nom": "Contrôleur·se de gestion",
    "niveau": "Bac+5",
    "resume": "Tu suis les chiffres d'une entreprise pour l'aider à mieux dépenser et décider.",
    "missions": [
     "Construire des budgets",
     "Analyser les écarts",
     "Présenter des recommandations à la direction"
    ],
    "qualites": [
     "Rigueur",
     "Esprit d’analyse",
     "Clarté"
    ],
    "etapes": [
     "Bac général ou STMG",
     "Licence en gestion ou DCG",
     "Master CCA ou école de commerce"
    ]
   },
  {
    "id": "son",
    "f": "crea",
    "g": "fab",
    "fk": [
     "bts",
     "lic"
    ],
    "nom": "Ingénieur·e du son",
    "niveau": "Bac+2 à Bac+5",
    "resume": "Tu enregistres, mixes et règles le son d'un concert, d'un film, d'un jeu ou d'une émission.",
    "missions": [
     "Installer micros et matériel",
     "Enregistrer et mixer les pistes",
     "Régler le son en direct ou en studio"
    ],
    "qualites": [
     "Oreille fine",
     "Technique",
     "Sens du travail en équipe"
    ],
    "etapes": [
     "Bac général ou techno",
     "BTS Métiers de l’audiovisuel (option métiers du son) ou licence pro",
     "Stages en studio ou en salle de spectacle"
    ]
   },
   {
    "id": "uxui",
    "f": "crea",
    "g": "comp",
    "fk": [
     "dnm",
     "but"
    ],
    "nom": "Designer UX/UI",
    "niveau": "Bac+3 à Bac+5",
    "resume": "Tu conçois des applis et des sites faciles à comprendre et agréables à utiliser.",
    "missions": [
     "Observer et interroger les utilisateurs",
     "Dessiner les écrans et le parcours",
     "Tester et améliorer avec l’équipe"
    ],
    "qualites": [
     "Empathie",
     "Créativité",
     "Sens de la logique"
    ],
    "etapes": [
     "Bac général ou STD2A",
     "BUT MMI ou DN MADE numérique",
     "Portfolio de projets"
    ]
   },
   {
    "id": "architecte",
    "f": "crea",
    "g": "fab",
    "fk": [
     "art",
     "lic"
    ],
    "nom": "Architecte",
    "niveau": "Bac+5 à Bac+6",
    "resume": "Tu conçois des bâtiments et tu suis leur construction, en alliant beauté, solidité et usage.",
    "missions": [
     "Dessiner plans et maquettes",
     "Respecter règles et budget",
     "Suivre le chantier"
    ],
    "qualites": [
     "Imagination",
     "Sens de l’espace",
     "Rigueur"
    ],
    "etapes": [
     "Bac général (maths et arts conseillés)",
     "École nationale supérieure d’architecture (licence, master)",
     "Habilitation pour exercer en son nom"
    ]
   },
   {
    "id": "veto",
    "f": "comp",
    "g": "aide",
    "fk": [
     "sante"
    ],
    "nom": "Vétérinaire",
    "niveau": "Bac+7",
    "resume": "Tu soignes les animaux de compagnie, d'élevage ou sauvages, et tu conseilles leurs propriétaires.",
    "missions": [
     "Examiner et diagnostiquer",
     "Soigner et opérer",
     "Conseiller les éleveurs et propriétaires"
    ],
    "qualites": [
     "Sang-froid",
     "Amour des animaux",
     "Rigueur"
    ],
    "etapes": [
     "Bac général (SVT, maths ou physique-chimie)",
     "Classe prépa BCPST ou licence scientifique, puis concours",
     "École nationale vétérinaire (5 ans)"
    ]
   },
   {
    "id": "medecin",
    "f": "comp",
    "g": "aide",
    "fk": [
     "sante"
    ],
    "nom": "Médecin",
    "niveau": "Bac+9 et plus",
    "resume": "Tu écoutes, diagnostiques et soignes des patients, en cabinet, à l'hôpital ou en spécialiste.",
    "missions": [
     "Interroger et examiner les patients",
     "Établir un diagnostic et un traitement",
     "Suivre les patients dans la durée"
    ],
    "qualites": [
     "Empathie",
     "Résistance",
     "Rigueur"
    ],
    "etapes": [
     "Bac général avec spécialités scientifiques",
     "Parcours PASS ou LAS en 1re année",
     "Études de médecine : 9 à 11 ans selon la spécialité"
    ]
   },
   {
    "id": "pharmacien",
    "f": "comp",
    "g": "orga",
    "fk": [
     "sante"
    ],
    "nom": "Pharmacien·ne",
    "niveau": "Bac+6 et plus",
    "resume": "Tu prépares et délivres les médicaments et tu conseilles les patients, en officine, à l'hôpital ou dans l'industrie.",
    "missions": [
     "Vérifier les ordonnances",
     "Conseiller sur les traitements",
     "Gérer stocks et équipe"
    ],
    "qualites": [
     "Rigueur",
     "Sens du conseil",
     "Mémoire"
    ],
    "etapes": [
     "Bac général (chimie, SVT ou maths)",
     "PASS ou LAS en 1re année",
     "Études de pharmacie : 6 ans minimum"
    ]
   },
   {
    "id": "ingenergie",
    "f": "comp",
    "g": "fab",
    "fk": [
     "ing"
    ],
    "nom": "Ingénieur·e en énergie",
    "niveau": "Bac+5",
    "resume": "Tu conçois les solutions qui produisent et économisent l'énergie : solaire, éolien, réseaux, bâtiments.",
    "missions": [
     "Calculer et modéliser des installations",
     "Tester des solutions",
     "Suivre des projets avec des équipes techniques"
    ],
    "qualites": [
     "Esprit scientifique",
     "Rigueur",
     "Curiosité"
    ],
    "etapes": [
     "Bac général (maths et physique)",
     "Prépa ou BUT puis école d’ingénieurs",
     "Spécialisation énergie ou environnement"
    ]
   },
   {
    "id": "devjeux",
    "f": "comp",
    "g": "crea",
    "fk": [
     "but",
     "ing",
     "dnm"
    ],
    "nom": "Développeur·se de jeux vidéo",
    "niveau": "Bac+3 à Bac+5",
    "resume": "Tu programmes le moteur, les règles et les mécaniques d'un jeu.",
    "missions": [
     "Coder les mécaniques de jeu",
     "Corriger les bugs",
     "Travailler avec graphistes et game designers"
    ],
    "qualites": [
     "Logique",
     "Passion du jeu",
     "Esprit d’équipe"
    ],
    "etapes": [
     "Bac général (maths ou NSI)",
     "BUT Informatique, école de jeu vidéo ou d’ingénieurs",
     "Projets de jeux personnels (portfolio)"
    ]
   },
   {
    "id": "cuisinier",
    "f": "fab",
    "g": "crea",
    "fk": [
     "cap",
     "bts"
    ],
    "nom": "Cuisinier·ère",
    "niveau": "CAP à Bac+2",
    "resume": "Tu prépares les plats d'un restaurant, d'une cantine ou d'un traiteur.",
    "missions": [
     "Préparer les ingrédients",
     "Cuisiner et dresser les plats",
     "Respecter hygiène et sécurité"
    ],
    "qualites": [
     "Endurance",
     "Créativité",
     "Esprit d’équipe"
    ],
    "etapes": [
     "CAP Cuisine",
     "Bac pro Cuisine ou Brevet professionnel",
     "Possible ensuite : BTS Management en hôtellerie-restauration"
    ]
   },
   {
    "id": "chantier",
    "f": "fab",
    "g": "lead",
    "fk": [
     "bts",
     "but"
    ],
    "nom": "Chef·fe de chantier",
    "niveau": "Bac+2 à Bac+3",
    "resume": "Tu coordonnes les équipes et le planning d'un chantier de construction ou de rénovation.",
    "missions": [
     "Organiser le travail des équipes",
     "Vérifier qualité et sécurité",
     "Suivre budget et délais"
    ],
    "qualites": [
     "Leadership",
     "Organisation",
     "Sens du concret"
    ],
    "etapes": [
     "Bac STI2D, général ou pro",
     "BTS Bâtiment ou BUT Génie civil",
     "Possible ensuite : licence pro ou école d’ingénieurs"
    ]
   },
   {
    "id": "renouv",
    "f": "fab",
    "g": "comp",
    "fk": [
     "bts",
     "but"
    ],
    "nom": "Technicien·ne en énergies renouvelables",
    "niveau": "Bac+2 à Bac+3",
    "resume": "Tu installes, règles et entretiens panneaux solaires, éoliennes ou pompes à chaleur.",
    "missions": [
     "Installer les équipements",
     "Mesurer et régler le rendement",
     "Dépanner et entretenir"
    ],
    "qualites": [
     "Habileté manuelle",
     "Logique",
     "Sens de la sécurité"
    ],
    "etapes": [
     "Bac STI2D ou pro",
     "BTS Fluides, énergies, domotique ou BUT Génie thermique et énergie",
     "Licence pro énergies renouvelables possible"
    ]
   },
   {
    "id": "coiffeur",
    "f": "fab",
    "g": "crea",
    "fk": [
     "cap",
     "bts"
    ],
    "nom": "Coiffeur·se",
    "niveau": "CAP à Bac+2",
    "resume": "Tu coupes, colores et coiffes, et tu conseilles chaque client selon son style.",
    "missions": [
     "Écouter l’envie du client",
     "Couper, colorer et coiffer",
     "Conseiller soins et produits"
    ],
    "qualites": [
     "Créativité",
     "Sens du contact",
     "Habileté manuelle"
    ],
    "etapes": [
     "CAP Métiers de la coiffure",
     "Brevet professionnel",
     "Possible ensuite : BTS Métiers de la coiffure"
    ]
   },
   {
    "id": "educsport",
    "f": "aide",
    "g": "fab",
    "fk": [
     "lic"
    ],
    "nom": "Éducateur·rice sportif·ve",
    "niveau": "Bac+2 à Bac+3",
    "resume": "Tu fais progresser des enfants, des adultes ou des personnes fragiles par le sport.",
    "missions": [
     "Préparer et animer les séances",
     "Veiller à la sécurité",
     "Motiver et suivre chacun"
    ],
    "qualites": [
     "Énergie",
     "Pédagogie",
     "Sens du groupe"
    ],
    "etapes": [
     "Bac général ou techno",
     "Licence STAPS ou BPJEPS (diplôme d’animateur sportif)",
     "Stages en club ou structure sportive"
    ]
   },
   {
    "id": "kine",
    "f": "aide",
    "g": "comp",
    "fk": [
     "sante"
    ],
    "nom": "Kinésithérapeute",
    "niveau": "Bac+5",
    "resume": "Tu rééduques des patients après une blessure, une opération ou une maladie, avec des exercices et des soins.",
    "missions": [
     "Évaluer les capacités du patient",
     "Proposer et guider les exercices",
     "Suivre les progrès"
    ],
    "qualites": [
     "Empathie",
     "Patience",
     "Sens du contact"
    ],
    "etapes": [
     "Bac général (SVT ou physique-chimie)",
     "PASS, LAS ou licence selon l’institut",
     "Institut de formation en masso-kinésithérapie (4 ans)"
    ]
   },
   {
    "id": "sagefemme",
    "f": "aide",
    "g": "comp",
    "fk": [
     "sante"
    ],
    "nom": "Sage-femme",
    "niveau": "Bac+5",
    "resume": "Tu suis la grossesse, l'accouchement et le début de la vie des bébés et des mamans.",
    "missions": [
     "Faire les consultations de suivi",
     "Accompagner l’accouchement",
     "Conseiller les jeunes parents"
    ],
    "qualites": [
     "Empathie",
     "Calme",
     "Sens des responsabilités"
    ],
    "etapes": [
     "Bac général",
     "PASS ou LAS en 1re année",
     "École de sage-femme (5 ans)"
    ]
   },
   {
    "id": "ortho",
    "f": "aide",
    "g": "comp",
    "fk": [
     "sante"
    ],
    "nom": "Orthophoniste",
    "niveau": "Bac+5",
    "resume": "Tu aides les enfants et les adultes qui ont des difficultés de langage, de voix ou de lecture.",
    "missions": [
     "Évaluer les difficultés",
     "Faire des exercices adaptés",
     "Accompagner familles et enseignants"
    ],
    "qualites": [
     "Patience",
     "Écoute",
     "Précision"
    ],
    "etapes": [
     "Bac général",
     "Admission en centre de formation en orthophonie",
     "Études en université : 5 ans"
    ]
   },
   {
    "id": "immo",
    "f": "lead",
    "g": "orga",
    "fk": [
     "bts"
    ],
    "nom": "Agent·e immobilier·ère",
    "niveau": "Bac+2",
    "resume": "Tu fais visiter, tu conseilles et tu accompagnes des gens qui achètent, vendent ou louent un logement.",
    "missions": [
     "Estimer un bien",
     "Faire visiter et négocier",
     "Suivre les démarches jusqu’à la signature"
    ],
    "qualites": [
     "Aisance relationnelle",
     "Sens du négoce",
     "Fiabilité"
    ],
    "etapes": [
     "Bac STMG ou général",
     "BTS Professions immobilières",
     "Carte professionnelle (conditions de diplôme ou d’expérience)"
    ]
   },
   {
    "id": "rh",
    "f": "lead",
    "g": "aide",
    "fk": [
     "lic",
     "com"
    ],
    "nom": "Responsable ressources humaines",
    "niveau": "Bac+3 à Bac+5",
    "resume": "Tu recrutes, formes et accompagnes les salarié·e·s d'une entreprise.",
    "missions": [
     "Rédiger les offres et mener des entretiens",
     "Organiser les formations",
     "Résoudre les conflits et suivre le climat social"
    ],
    "qualites": [
     "Écoute",
     "Diplomatie",
     "Organisation"
    ],
    "etapes": [
     "Bac général ou STMG",
     "Licence ou BUT Gestion",
     "Master en ressources humaines"
    ]
   },
   {
    "id": "produit",
    "f": "lead",
    "g": "comp",
    "fk": [
     "but",
     "com"
    ],
    "nom": "Chef·fe de produit digital",
    "niveau": "Bac+3 à Bac+5",
    "resume": "Tu décides ce qu'une appli ou un site doit faire, avec les équipes techniques et design.",
    "missions": [
     "Écouter les utilisateurs",
     "Fixer les priorités",
     "Coordonner développeurs et designers"
    ],
    "qualites": [
     "Vision",
     "Esprit d’analyse",
     "Leadership"
    ],
    "etapes": [
     "Bac général ou STMG",
     "BUT MMI ou école de commerce",
     "Master en management du digital"
    ]
   },
   {
    "id": "juriste",
    "f": "orga",
    "g": "lead",
    "fk": [
     "lic"
    ],
    "nom": "Juriste d’entreprise",
    "niveau": "Bac+5",
    "resume": "Tu protèges une entreprise : contrats, litiges, règles à respecter.",
    "missions": [
     "Rédiger et relire des contrats",
     "Conseiller les équipes",
     "Gérer les litiges"
    ],
    "qualites": [
     "Rigueur",
     "Esprit d’analyse",
     "Discrétion"
    ],
    "etapes": [
     "Bac général",
     "Licence de droit",
     "Master droit des affaires"
    ]
   },
   {
    "id": "audit",
    "f": "orga",
    "g": "comp",
    "fk": [
     "lic",
     "com"
    ],
    "nom": "Auditeur·rice financier·ère",
    "niveau": "Bac+5",
    "resume": "Tu vérifies que les comptes d'une entreprise sont exacts et que les règles sont respectées.",
    "missions": [
     "Analyser comptes et procédures",
     "Détecter les erreurs ou les risques",
     "Rédiger des rapports"
    ],
    "qualites": [
     "Rigueur",
     "Esprit critique",
     "Aisance avec les chiffres"
    ],
    "etapes": [
     "Bac STMG ou général",
     "DCG ou licence",
     "DSCG ou master, puis expertise comptable"
    ]
   }
];
const QSL = [
  { f: "crea", g: "lead", t: "Dessiner, filmer ou écrire des histoires, ça me fait vibrer." },
  { f: "comp", g: "fab", t: "Je veux comprendre comment marchent les choses : le corps, les planètes, les ordis…" },
  { f: "fab", g: "crea", t: "Je préfère faire avec mes mains plutôt que rester assis·e." },
  { f: "aide", g: "orga", t: "Écouter les autres et les aider, c'est mon truc." },
  { f: "lead", g: "aide", t: "J'aime lancer des projets et embarquer les autres avec moi." },
  { f: "orga", g: "comp", t: "J'aime quand tout est bien rangé et planifié." },
  { f: "crea", g: "comp", t: "J'aime imaginer des choses qui n'existent pas encore." },
  { f: "comp", g: "orga", t: "Résoudre une énigme ou un problème de logique, j'adore." },
  { f: "fab", g: "comp", t: "Réparer, monter ou bricoler un objet, c'est satisfaisant." },
  { f: "aide", g: "lead", t: "Expliquer quelque chose à quelqu'un, ça me plaît." },
  { f: "lead", g: "orga", t: "Prendre des décisions ne me fait pas peur." },
  { f: "orga", g: "lead", t: "Les chiffres, les tableaux et les listes, ça me rassure." },
  { f: "crea", g: "orga", t: "Je remarque tout de suite quand une affiche ou un site est bien (ou mal) conçu." },
  { f: "comp", g: "aide", t: "Je regarde ou je lis des documentaires scientifiques par plaisir." },
  { f: "fab", g: "aide", t: "Être dehors ou en mouvement toute la journée, ça me convient." },
  { f: "aide", g: "comp", t: "Mes amis viennent facilement me confier leurs soucis." },
  { f: "lead", g: "crea", t: "Convaincre quelqu'un avec mon idée, ça m'amuse." },
  { f: "orga", g: "aide", t: "Je respecte les délais et les consignes." },
  { f: "crea", g: "aide", t: "Jouer d'un instrument, chanter ou composer, ça compte pour moi." },
  { f: "comp", g: "fab", t: "J'aime faire des expériences pour vérifier si une idée est vraie." },
  { f: "fab", g: "crea", t: "Cuisiner, jardiner ou construire quelque chose, c'est un vrai plaisir." },
  { f: "aide", g: "comp", t: "Je m'intéresse à la santé et au bien-être des gens." },
  { f: "lead", g: "orga", t: "J'aime organiser des sorties ou des événements pour mon groupe." },
  { f: "orga", g: "comp", t: "Je vérifie deux fois pour ne pas me tromper." },
  { f: "crea", g: "fab", t: "J'aime customiser mes vêtements, ma chambre ou mes objets." },
  { f: "comp", g: "crea", t: "Je me pose souvent la question « pourquoi ? » sur tout." },
  { f: "fab", g: "orga", t: "J'aime utiliser des outils et des machines." },
  { f: "aide", g: "lead", t: "Je me sens utile quand je rends service." },
  { f: "lead", g: "crea", t: "L'idée de monter ma propre activité me tente." },
  { f: "orga", g: "lead", t: "Gérer un budget ou un planning, ça ne me dérange pas." }
];
const PCATS = [{"id": "sport", "nom": "Sport et mouvement"}, {"id": "art", "nom": "Création et art"}, {"id": "num", "nom": "Numérique et jeux"}, {"id": "nature", "nom": "Nature et animaux"}, {"id": "social", "nom": "Aider et s’engager"}, {"id": "vie", "nom": "Vie pratique et business"}];
const PASSIONS = [
 {
  "cat": "sport",
  "id": "sport_equipe",
  "nom": "Sport d’équipe",
  "f": "lead",
  "g": "aide",
  "metiers": [
   "animateur",
   "event",
   "prof",
   "marketing"
  , "educsport", "veto", "ingenergie"],
  "essai": "Prends le rôle de capitaine ou d’arbitre, ou aide à encadrer une équipe de plus jeunes."
 },
 {
  "cat": "sport",
  "id": "sport_solo",
  "nom": "Sport en solo, fitness",
  "f": "fab",
  "g": "comp",
  "metiers": [
   "animateur",
   "infirmier",
   "entrepreneur",
   "prof"
  , "educsport", "kine"],
  "essai": "Prépare un défi (course, trail) en suivant un plan d’entraînement que tu construis toi-même."
 },
 {
  "cat": "sport",
  "id": "scene",
  "nom": "Danse, théâtre, scène",
  "f": "crea",
  "g": "aide",
  "metiers": [
   "event",
   "animateur",
   "com",
   "prof"
  ],
  "essai": "Rejoins une troupe ou une impro, ou aide à organiser un spectacle."
 },
 {
  "cat": "art",
  "id": "dessin",
  "nom": "Dessin, illustration",
  "f": "crea",
  "g": "comp",
  "metiers": [
   "graphiste",
   "anim3d",
   "styliste",
   "archi"
  , "architecte", "uxui"],
  "essai": "Fais un portfolio en ligne avec 10 de tes dessins, ou crée l’affiche d’un événement."
 },
 {
  "cat": "art",
  "id": "photo_video",
  "nom": "Photo, vidéo, montage",
  "f": "crea",
  "g": "fab",
  "metiers": [
   "photographe",
   "monteur",
   "com",
   "journaliste"
  ],
  "essai": "Filme un court sujet (portrait, reportage) et monte-le de A à Z."
 },
 {
  "cat": "art",
  "id": "musique",
  "nom": "Musique",
  "f": "crea",
  "g": "orga",
  "metiers": [
   "monteur",
   "event",
   "animateur",
   "prof"
  , "son"],
  "essai": "Compose un morceau ou monte un groupe, puis joue pour un événement."
 },
 {
  "cat": "art",
  "id": "ecriture",
  "nom": "Écriture, lecture",
  "f": "crea",
  "g": "comp",
  "metiers": [
   "journaliste",
   "avocat",
   "com",
   "prof"
  ],
  "essai": "Tiens un blog, écris pour le journal du lycée ou une revue étudiante."
 },
 {
  "cat": "art",
  "id": "mode",
  "nom": "Mode, customisation",
  "f": "crea",
  "g": "fab",
  "metiers": [
   "styliste",
   "marketing",
   "commercial",
   "entrepreneur"
  , "coiffeur"],
  "essai": "Customise des vêtements et essaie de les vendre sur une appli de seconde main."
 },
 {
  "cat": "art",
  "id": "bricolage",
  "nom": "Bricolage, DIY",
  "f": "fab",
  "g": "crea",
  "metiers": [
   "menuisier",
   "archi",
   "elec",
   "plombier"
  , "chantier"],
  "essai": "Construis un meuble ou un petit objet utile, en suivant un tutoriel."
 },
 {
  "cat": "num",
  "id": "jeux_video",
  "nom": "Jeux vidéo",
  "f": "comp",
  "g": "crea",
  "metiers": [
   "dev",
   "anim3d",
   "cyber",
   "data"
  , "devjeux", "uxui"],
  "essai": "Crée un mini-jeu avec un outil gratuit, ou participe à une « game jam »."
 },
 {
  "cat": "num",
  "id": "coder",
  "nom": "Coder, créer des applis",
  "f": "comp",
  "g": "crea",
  "metiers": [
   "dev",
   "cyber",
   "data",
   "chercheur"
  , "uxui"],
  "essai": "Réalise un petit projet (site, appli, bot) et publie-le pour le montrer."
 },
 {
  "cat": "num",
  "id": "reseaux",
  "nom": "Réseaux sociaux, création de contenu",
  "f": "lead",
  "g": "crea",
  "metiers": [
   "marketing",
   "com",
   "journaliste",
   "monteur"
  ],
  "essai": "Lance une chaîne ou un compte sur un sujet qui te passionne et suis les statistiques."
 },
 {
  "cat": "num",
  "id": "electro",
  "nom": "Électronique, robots, drones",
  "f": "fab",
  "g": "comp",
  "metiers": [
   "elec",
   "aero",
   "cyber",
   "meca"
  , "renouv", "ingenergie"],
  "essai": "Monte un petit circuit ou un robot avec une carte pour débutants."
 },
 {
  "cat": "num",
  "id": "strategie",
  "nom": "Jeux de stratégie et de société",
  "f": "comp",
  "g": "orga",
  "metiers": [
   "data",
   "avocat",
   "controleur",
   "chercheur"
  , "produit", "juriste"],
  "essai": "Organise un tournoi ou crée ta propre règle de jeu."
 },
 {
  "cat": "nature",
  "id": "nature",
  "nom": "Nature, randonnée, écologie",
  "f": "comp",
  "g": "fab",
  "metiers": [
   "environnement",
   "paysagiste",
   "chercheur",
   "labo"
  ],
  "essai": "Participe à un chantier nature ou à un comptage d’oiseaux ou de plantes."
 },
 {
  "cat": "nature",
  "id": "animaux",
  "nom": "Animaux",
  "f": "aide",
  "g": "fab",
  "metiers": [
   "environnement",
   "paysagiste",
   "labo",
   "animateur"
  , "veto"],
  "essai": "Fais du bénévolat dans un refuge ou une ferme pédagogique."
 },
 {
  "cat": "nature",
  "id": "jardin",
  "nom": "Jardinage",
  "f": "fab",
  "g": "orga",
  "metiers": [
   "paysagiste",
   "environnement",
   "entrepreneur",
   "menuisier"
  ],
  "essai": "Entretiens un potager, un jardin partagé ou un balcon."
 },
 {
  "cat": "nature",
  "id": "mecanique",
  "nom": "Mécanique, moto, voitures",
  "f": "fab",
  "g": "comp",
  "metiers": [
   "meca",
   "aero",
   "elec",
   "plombier"
  , "renouv"],
  "essai": "Aide à entretenir un véhicule ou rejoins un atelier de réparation."
 },
 {
  "cat": "social",
  "id": "benevolat",
  "nom": "Bénévolat, associations",
  "f": "aide",
  "g": "lead",
  "metiers": [
   "assistsocial",
   "educ",
   "animateur",
   "infirmier"
  , "rh"],
  "essai": "Rejoins une association près de chez toi, ou fais un service civique."
 },
 {
  "cat": "social",
  "id": "ecouter",
  "nom": "Écouter et conseiller mes amis",
  "f": "aide",
  "g": "comp",
  "metiers": [
   "psy",
   "assistsocial",
   "educ",
   "banque"
  , "ortho"],
  "essai": "Deviens délégué·e, médiateur·rice ou bénévole d’écoute dans ton établissement."
 },
 {
  "cat": "social",
  "id": "enfants",
  "nom": "Garder, aider des enfants",
  "f": "aide",
  "g": "crea",
  "metiers": [
   "prof",
   "educ",
   "animateur",
   "psy"
  , "sagefemme", "ortho", "educsport"],
  "essai": "Passe le BAFA ou donne des cours de soutien."
 },
 {
  "cat": "social",
  "id": "debat",
  "nom": "Débat, actualité, politique",
  "f": "lead",
  "g": "crea",
  "metiers": [
   "avocat",
   "journaliste",
   "com",
   "marketing"
  , "juriste", "rh"],
  "essai": "Participe à un concours d’éloquence ou à un club de débat."
 },
 {
  "cat": "social",
  "id": "sante",
  "nom": "Santé, secourisme",
  "f": "aide",
  "g": "comp",
  "metiers": [
   "infirmier",
   "labo",
   "psy",
   "chercheur"
  , "medecin", "pharmacien", "kine", "sagefemme", "ortho"],
  "essai": "Passe le PSC1 (premiers secours) ou aide à une collecte de sang."
 },
 {
  "cat": "vie",
  "id": "cuisine",
  "nom": "Cuisine, pâtisserie",
  "f": "fab",
  "g": "crea",
  "metiers": [
   "boulanger",
   "entrepreneur",
   "event",
   "animateur"
  , "cuisinier"],
  "essai": "Prépare un repas pour 10 personnes, ou vends tes gâteaux à un événement."
 },
 {
  "cat": "vie",
  "id": "voyage",
  "nom": "Voyages, langues, cultures",
  "f": "lead",
  "g": "aide",
  "metiers": [
   "event",
   "commercial",
   "journaliste",
   "com"
  ],
  "essai": "Échange avec des correspondants, ou prépare un séjour de A à Z."
 },
 {
  "cat": "vie",
  "id": "organiser",
  "nom": "Organiser des sorties, des soirées",
  "f": "lead",
  "g": "orga",
  "metiers": [
   "event",
   "com",
   "marketing",
   "animateur"
  , "produit"],
  "essai": "Prends en charge un événement (budget, planning, invitations) du début à la fin."
 },
 {
  "cat": "vie",
  "id": "finance",
  "nom": "Argent, bourse, business",
  "f": "orga",
  "g": "lead",
  "metiers": [
   "banque",
   "controleur",
   "entrepreneur",
   "compta"
  , "audit", "juriste"],
  "essai": "Suis un portefeuille fictif ou monte un mini-projet avec un budget."
 },
 {
  "cat": "vie",
  "id": "collection",
  "nom": "Collections, ranger, trier",
  "f": "orga",
  "g": "comp",
  "metiers": [
   "logistique",
   "compta",
   "gestion",
   "paie"
  , "audit"],
  "essai": "Catalogue ta collection dans un tableur et trouve un système de classement."
 },
 {
  "cat": "vie",
  "id": "vente",
  "nom": "Vendre, négocier, brocante",
  "f": "lead",
  "g": "orga",
  "metiers": [
   "commercial",
   "entrepreneur",
   "marketing",
   "banque"
  , "immo"],
  "essai": "Tiens un stand à une brocante ou à un marché de lycée."
 },
 {
  "cat": "vie",
  "id": "sciences",
  "nom": "Sciences, expériences",
  "f": "comp",
  "g": "fab",
  "metiers": [
   "labo",
   "chercheur",
   "environnement",
   "data"
  , "pharmacien", "ingenergie"],
  "essai": "Monte une expérience pour une fête de la science, ou rejoins un club sciences."
 }
];
window.APPFUTUR = { FAM, ORDER, LEVELS, QS, QSL, FORM, METIERS, PCATS, PASSIONS };
