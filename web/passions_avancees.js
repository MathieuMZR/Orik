// Menu « passions avancé » : des passions plus précises, rangées par catégorie puis par sous-catégorie.
// Chaque passion : id, nom, f/g (famille principale et secondaire), kw (mots-clés cherchés dans les métiers ONISEP).
// Chaque sous-catégorie a une idée « pour essayer ».
window.PASSIONS_AV = [
  { cat: 'sport', sub: 'Sports collectifs', essai: 'Propose de coacher une équipe de plus jeunes ou passe ton diplôme d’arbitre au club.', items: [
    { id: 'av_foot', nom: 'Football, futsal', f: 'lead', g: 'fab', kw: 'sport|football|entra[iî]neur|[ée]ducateur sportif|arbitre' },
    { id: 'av_basket', nom: 'Basket, hand, volley', f: 'lead', g: 'aide', kw: 'sport|entra[iî]neur|[ée]ducateur sportif|arbitre' },
    { id: 'av_rugby', nom: 'Rugby', f: 'fab', g: 'lead', kw: 'sport|entra[iî]neur|pr[ée]parateur physique|pompier|militaire' },
    { id: 'av_ecurie', nom: 'Gérer un club, une équipe', f: 'orga', g: 'lead', kw: 'club|manager.{0,10}sport|directeur.{0,6}(sportif|de club|de magasin de sport)|juriste du sport|agent sportif|sport' }
  ] },
  { cat: 'sport', sub: 'Sports individuels et santé', essai: 'Construis ton propre plan d’entraînement sur 6 semaines et note tes progrès.', items: [
    { id: 'av_course', nom: 'Course, trail, athlétisme', f: 'fab', g: 'comp', kw: 'sport|pr[ée]parateur physique|entra[iî]neur|kin[ée]|di[ée]t[ée]ti' },
    { id: 'av_muscu', nom: 'Musculation, fitness', f: 'fab', g: 'aide', kw: 'coach|fitness|sport|pr[ée]parateur physique|di[ée]t[ée]ti|kin[ée]' },
    { id: 'av_combat', nom: 'Sports de combat, arts martiaux', f: 'fab', g: 'lead', kw: 'sport|police|gendarme|militaire|agent de s[ée]curit|surveillant|pompier' },
    { id: 'av_raquette', nom: 'Tennis, badminton, padel', f: 'fab', g: 'comp', kw: 'sport|moniteur|entra[iî]neur|[ée]ducateur sportif' },
    { id: 'av_natation', nom: 'Natation, sauvetage', f: 'aide', g: 'fab', kw: 'nageur|ma[iî]tre-nageur|sauveteur|sport|secour|pompier' },
    { id: 'av_nutri', nom: 'Nutrition, bien manger', f: 'aide', g: 'comp', kw: 'di[ée]t[ée]ti|nutrition|alimentaire|agroalimentaire|cuisin' }
  ] },
  { cat: 'sport', sub: 'Plein air et sensations', essai: 'Passe un brevet (secourisme, plongée, moniteur) ou encadre une sortie dans un club.', items: [
    { id: 'av_escalade', nom: 'Escalade, montagne, ski', f: 'fab', g: 'comp', kw: 'montagne|guide|moniteur|ski|pisteur|cordiste|sport' },
    { id: 'av_glisse', nom: 'Surf, voile, sports nautiques', f: 'fab', g: 'aide', kw: 'nautique|voile|marin|moniteur|plong|matelot|maritime|sport' },
    { id: 'av_equitation', nom: 'Équitation', f: 'aide', g: 'fab', kw: '[ée]quitation|[ée]quin|[ée]questre|cheval|palefrenier|mar[ée]chal|lad|jockey|soigneur' },
    { id: 'av_vtt', nom: 'Vélo, VTT, glisse urbaine', f: 'fab', g: 'crea', kw: 'cycle|v[ée]lo|moniteu|sport' },
    { id: 'av_motor', nom: 'Sports mécaniques, karting', f: 'fab', g: 'comp', kw: 'm[ée]canicien|pilote|automobile|moto|v[ée]hicule|motoriste' }
  ] },
  { cat: 'sport', sub: 'Scène et expression', essai: 'Monte une petite représentation avec des amis, de l’idée jusqu’à l’affiche.', items: [
    { id: 'av_danse', nom: 'Danse', f: 'crea', g: 'fab', kw: 'danse|chor[ée]graph|spectacle|artiste|professeur de danse' },
    { id: 'av_theatre', nom: 'Théâtre, impro', f: 'crea', g: 'lead', kw: 'com[ée]dien|th[ée][aâ]tre|spectacle|artiste|metteur en sc[èe]ne' },
    { id: 'av_cirque', nom: 'Cirque, magie', f: 'crea', g: 'fab', kw: 'cirque|artiste|spectacle|acrobat|cascad|clown' },
    { id: 'av_humour', nom: 'Humour, stand-up', f: 'crea', g: 'lead', kw: 'com[ée]dien|spectacle|humor|auteur|sc[ée]nariste|artiste' },
    { id: 'av_coulisses', nom: 'Coulisses : lumière, son, décor', f: 'fab', g: 'crea', kw: 'r[ée]gisseur|machiniste|[ée]clairag|technicien (du |son|lumi)|d[ée]corat|accessoir|spectacle' }
  ] },

  { cat: 'art', sub: 'Dessin et arts visuels', essai: 'Réalise une série de 10 dessins sur un même thème et montre-les en ligne ou au lycée.', items: [
    { id: 'av_manga', nom: 'Manga, BD', f: 'crea', g: 'comp', kw: 'dessin|illustr|bande dessin[ée]e|sc[ée]nariste|animation|graphi' },
    { id: 'av_digital', nom: 'Dessin sur tablette', f: 'crea', g: 'comp', kw: 'graphi|illustr|infograph|anim|designer|motion|3d' },
    { id: 'av_peinture', nom: 'Peinture, street art', f: 'crea', g: 'fab', kw: 'peintre|artiste|plasticien|d[ée]corat|restaurateur.{0,6}d.(oe|œ)uvres|fresqu|graff' },
    { id: 'av_tatouage', nom: 'Tatouage, calligraphie', f: 'crea', g: 'fab', kw: 'tatou|graveu|illustr|graphi|calligraph|enseign(?:iste)' },
    { id: 'av_archi', nom: 'Architecture, maisons', f: 'crea', g: 'comp', kw: 'architecte(?! (iot|web|r[ée]seau|logiciel|produit|cloud|des syst|si\\b))|urbanist|paysag|dessinateur|d[ée]corat|b[âa]timent' }
  ] },
  { cat: 'art', sub: 'Image et vidéo', essai: 'Tourne un court-métrage de 3 minutes avec ton téléphone et participe à un festival jeunes.', items: [
    { id: 'av_photo', nom: 'Photographie', f: 'crea', g: 'comp', kw: 'photograph|image|reporter|retouch' },
    { id: 'av_cinema', nom: 'Cinéma, séries', f: 'crea', g: 'comp', kw: 'cin[ée]ma|r[ée]alisat|sc[ée]nariste|cadreu|audiovisuel|producteur|assistant.{0,4} r[ée]al|perch' },
    { id: 'av_montage', nom: 'Montage vidéo', f: 'crea', g: 'orga', kw: 'monteu(?:r|se).{0,8}(vid|film|truq|son)|chef.{0,4} monteu|montage|truqu|vid[ée]o|motion' },
    { id: 'av_anim', nom: 'Animation, 3D, effets spéciaux', f: 'crea', g: 'comp', kw: 'film d.animation|animation|3d|effets sp[ée]ciaux|infograph|modeleur|truqu|motion' }
  ] },
  { cat: 'art', sub: 'Musique et son', essai: 'Enregistre un morceau (même simple) avec un logiciel gratuit, puis mixe-le.', items: [
    { id: 'av_instru', nom: 'Jouer d’un instrument', f: 'crea', g: 'orga', kw: 'musicien|instrument|luthier|professeur de musique|orchestre|musique' },
    { id: 'av_chant', nom: 'Chant', f: 'crea', g: 'lead', kw: 'chanteu|choriste|artiste lyrique|musicien|spectacle|com[ée]dien' },
    { id: 'av_mao', nom: 'Beatmaking, DJ, son', f: 'crea', g: 'comp', kw: 'son|ing[ée]nieur du son|musique|audio|mixage|dj|r[ée]gisseur' },
    { id: 'av_concerts', nom: 'Concerts, festivals', f: 'lead', g: 'orga', kw: '[ée]v[ée]nement|festival|spectacle|r[ée]gisseu|tourneu|programmat|producteur|ing[ée]nieur du son' }
  ] },
  { cat: 'art', sub: 'Écrire et raconter', essai: 'Écris une nouvelle ou un article et envoie-le à un concours d’écriture ou au journal du lycée.', items: [
    { id: 'av_roman', nom: 'Écrire des histoires', f: 'crea', g: 'comp', kw: '[ée]crivain|auteur|sc[ée]nariste|r[ée]dact|[ée]dit' },
    { id: 'av_lecture', nom: 'Lire beaucoup', f: 'comp', g: 'crea', kw: 'libraire|biblioth|documentaliste|[ée]dit|correcteur|professeur.{0,6}(de lettres|documentaliste)|lettres' },
    { id: 'av_journalisme', nom: 'Journalisme, actu', f: 'comp', g: 'lead', kw: 'journalis|reporter|r[ée]dact|pr[ée]sentat|m[ée]dia' },
    { id: 'av_langues', nom: 'Langues étrangères', f: 'comp', g: 'aide', kw: 'traduct|interpr[èe]te|langue|international|tourisme|diplomat|professeur de langue' },
    { id: 'av_histoire', nom: 'Histoire, patrimoine', f: 'comp', g: 'orga', kw: 'histor|patrimoine|arch[ée]olog|archiv|conservat|mus[ée]e|guide' }
  ] },
  { cat: 'art', sub: 'Mode, beauté et objets', essai: 'Crée une petite pièce (vêtement, bijou, objet) et présente-la comme une mini-collection.', items: [
    { id: 'av_couture', nom: 'Couture, stylisme', f: 'crea', g: 'fab', kw: 'couture|couturier|styl|mod[ée]liste|textile|habill|costum' },
    { id: 'av_maquillage', nom: 'Maquillage, soins beauté', f: 'crea', g: 'aide', kw: 'maquill|esth[ée]ti|cosm[ée]t|beaut[ée]|coiff|parfum' },
    { id: 'av_coiffure', nom: 'Coiffure', f: 'crea', g: 'aide', kw: 'coiff|barbier|perruqu|esth[ée]ti' },
    { id: 'av_bijoux', nom: 'Bijoux, céramique, artisanat d’art', f: 'crea', g: 'fab', kw: 'bijout|joaill|c[ée]ram|potier|artisan d.art|verrier|[ée]b[ée]niste|maroquin|sellier|souffleur' },
    { id: 'av_deco', nom: 'Déco, aménagement intérieur', f: 'crea', g: 'orga', kw: 'd[ée]corat|architecte d.int[ée]rieur|design|tapissier|agencement|[ée]b[ée]niste' }
  ] },

  { cat: 'num', sub: 'Jeux vidéo', essai: 'Crée un mini-jeu en 48 h pendant une game jam en ligne, seul ou en équipe.', items: [
    { id: 'av_esport', nom: 'Compétition, e-sport', f: 'lead', g: 'comp', kw: 'e-sportif|jeu vid[ée]o|jeux vid[ée]o|community manager|[ée]v[ée]nementiel' },
    { id: 'av_gamedesign', nom: 'Inventer des jeux, game design', f: 'crea', g: 'comp', kw: 'game|jeu vid[ée]o|jeux vid[ée]o|level|sc[ée]nariste|ludo' },
    { id: 'av_gameart', nom: 'Graphismes et univers de jeux', f: 'crea', g: 'fab', kw: 'animation|3d|graphi|infograph|illustr|concepteur.{0,8}jeux|jeu vid[ée]o' },
    { id: 'av_streaming', nom: 'Streaming, Twitch', f: 'lead', g: 'crea', kw: 'community manager|vid[ée]o|journalis|pr[ée]sentat|animateur.{0,6}radio|e-sportif' }
  ] },
  { cat: 'num', sub: 'Code et informatique', essai: 'Publie un petit projet (site, bot, appli) et demande des retours à des amis.', items: [
    { id: 'av_web', nom: 'Créer des sites web', f: 'comp', g: 'crea', kw: 'web|d[ée]veloppeu(?:r|se)(?! foncier| rural)|int[ée]grateu|ux|ergonom|front|back-end' },
    { id: 'av_appli', nom: 'Créer des applis', f: 'comp', g: 'crea', kw: 'd[ée]veloppeu(?:r|se)(?! foncier| rural)|logiciel|application|programm|informatique|ux' },
    { id: 'av_ia', nom: 'Intelligence artificielle, données', f: 'comp', g: 'orga', kw: 'donn[ée]es|data|intelligence artificielle|statisti|math[ée]mat|informatique' },
    { id: 'av_hack', nom: 'Cybersécurité, hacking éthique', f: 'comp', g: 'orga', kw: 'cyber|s[ée]curit[ée].{0,4}informatique|pentest|hacker|r[ée]seau.{0,6}informati|administrateur.{0,10}(syst|r[ée]seau)|informatique' },
    { id: 'av_pc', nom: 'Monter et réparer des PC', f: 'fab', g: 'comp', kw: 'technicien.{0,15}informati|technicien.{0,10}r[ée]seau|informatique|t[ée]l[ée]com|support|helpdesk|administrateur.{0,10}(syst|r[ée]seau)' }
  ] },
  { cat: 'num', sub: 'Tech et objets', essai: 'Monte un petit robot ou objet connecté avec un kit pour débutants.', items: [
    { id: 'av_robot', nom: 'Robots, électronique', f: 'fab', g: 'comp', kw: 'robot|[ée]lectronici|automat|m[ée]catron|[ée]lectrotech|syst[èe]mes embarqu' },
    { id: 'av_drone', nom: 'Drones, aviation, espace', f: 'fab', g: 'comp', kw: 'drone|a[ée]ronaut|pilote|avion|spatial|a[ée]rospatial|contr[ôo]leur a[ée]rien|h[ée]licopt' },
    { id: 'av_impression3d', nom: 'Impression 3D, fabrication', f: 'fab', g: 'crea', kw: 'mod[ée]lis|prototyp|usinage|industriel|plasturg|dessinateur|design' },
    { id: 'av_auto', nom: 'Voitures, motos', f: 'fab', g: 'comp', kw: 'm[ée]canicien|automobile|moto|carross|v[ée]hicule|motoriste|garage|d[ée]panneur' }
  ] },
  { cat: 'num', sub: 'Réseaux sociaux et contenu', essai: 'Lance un compte sur un thème que tu aimes pendant un mois et regarde ce qui marche.', items: [
    { id: 'av_tiktok', nom: 'Créer des vidéos courtes', f: 'crea', g: 'lead', kw: 'vid[ée]o|monteu(?:r|se).{0,8}(vid|film)|community manager|communication digitale|motion|audiovisuel' },
    { id: 'av_podcast', nom: 'Podcast, radio', f: 'crea', g: 'comp', kw: 'radio|journalis|ing[ée]nieur du son|pr[ée]sentat|designer.{0,6}sonore|r[ée]alisateur.{0,8}radio' },
    { id: 'av_influence', nom: 'Marques, influence, pub', f: 'lead', g: 'crea', kw: 'marketing|publicit|communic|community|marque|chef de produit|commercial' },
    { id: 'av_design_ui', nom: 'Design d’applis et de logos', f: 'crea', g: 'comp', kw: 'graphi|design|ux|ergonom|webdesign|identit[ée] visuelle|directeur artistique' }
  ] },
  { cat: 'num', sub: 'Jeux de réflexion', essai: 'Organise un tournoi au lycée ou invente la règle d’un nouveau jeu de société.', items: [
    { id: 'av_echecs', nom: 'Échecs, énigmes, escape games', f: 'comp', g: 'orga', kw: 'analyste|math[ée]mat|statisti|actuaire|cryptolog|enqu[êe]t|d[ée]tective|data' },
    { id: 'av_societe', nom: 'Jeux de société, jeux de rôle', f: 'crea', g: 'lead', kw: 'ludoth|sc[ée]nariste|concepteur.{0,8}jeux|auteur|game' },
    { id: 'av_maths', nom: 'Maths, défis logiques', f: 'comp', g: 'orga', kw: 'math[ée]mat|statisti|actuaire|analyste|donn[ée]es|data|financ|[ée]conom[eè]tr' }
  ] },

  { cat: 'nature', sub: 'Animaux', essai: 'Fais un stage ou du bénévolat dans un refuge, une clinique vétérinaire ou une ferme.', items: [
    { id: 'av_chiens', nom: 'Chiens, chats, animaux de compagnie', f: 'aide', g: 'fab', kw: 'v[ée]t[ée]rinaire|toilett|[ée]ducateur canin|cynotech|animalier|soigneur|animaux' },
    { id: 'av_chevaux', nom: 'Chevaux', f: 'aide', g: 'fab', kw: '[ée]quin|[ée]questre|cheval|palefrenier|mar[ée]chal|lad|jockey|[ée]quitation' },
    { id: 'av_faune', nom: 'Animaux sauvages, zoo', f: 'comp', g: 'aide', kw: 'soigneur|zoo|faune|garde|[ée]colog|biolog|naturaliste|animalier' },
    { id: 'av_ferme', nom: 'Élevage, ferme', f: 'fab', g: 'orga', kw: '[ée]leveu|[ée]levage|agricult|exploitant|berger|ferme|apicult' },
    { id: 'av_mer', nom: 'Mer, océans, poissons', f: 'comp', g: 'fab', kw: 'oc[ée]an|marin|maritime|aquacult|p[êe]che|plong|biolog|hydro' }
  ] },
  { cat: 'nature', sub: 'Plantes et environnement', essai: 'Participe à un chantier nature, une plantation d’arbres ou un comptage d’espèces.', items: [
    { id: 'av_potager', nom: 'Potager, plantes', f: 'fab', g: 'orga', kw: 'maraîch|mara[iî]ch|horticult|jardin|p[ée]pini|agricult|botan' },
    { id: 'av_fleurs', nom: 'Fleurs, compositions', f: 'crea', g: 'fab', kw: 'fleur|horticult|paysag|p[ée]pini' },
    { id: 'av_foret', nom: 'Forêt, arbres', f: 'fab', g: 'comp', kw: 'for[êe]t|bûcheron|b[ûu]cheron|[ée]lagu|sylvicult|bois|garde|paysag' },
    { id: 'av_climat', nom: 'Climat, écologie', f: 'comp', g: 'aide', kw: 'environnement|[ée]colog|climat|biodiversit|d[ée]veloppement durable|[ée]nergie|d[ée]chet|eau' },
    { id: 'av_energie', nom: 'Énergies renouvelables', f: 'comp', g: 'fab', kw: '[ée]nergie|[ée]olien|solaire|photovolta|thermique|[ée]lectric|g[ée]nie climatique' }
  ] },
  { cat: 'nature', sub: 'Sciences et découverte', essai: 'Fais une expérience à la maison et note tes observations comme un vrai carnet de labo.', items: [
    { id: 'av_astro', nom: 'Astronomie, espace', f: 'comp', g: 'crea', kw: 'astro|spatial|satellite|physicien|a[ée]rospatial|t[ée]l[ée]d[ée]tect|optici' },
    { id: 'av_chimie', nom: 'Chimie, expériences', f: 'comp', g: 'fab', kw: 'chimi|laborat|pharmac|cosm[ée]t|parfum|aromatic|formulat|biochim' },
    { id: 'av_corps', nom: 'Corps humain, médecine', f: 'comp', g: 'aide', kw: 'm[ée]decin|biolog|sant[ée]|infirm|pharmac|kin[ée]|chirurg|radio|laborat' },
    { id: 'av_geologie', nom: 'Volcans, roches, géographie', f: 'comp', g: 'fab', kw: 'g[ée]olog|g[ée]ograph|g[ée]oth|carto|g[ée]om[èe]tre|topograph|hydro|sismo' },
    { id: 'av_meteo', nom: 'Météo, phénomènes naturels', f: 'comp', g: 'orga', kw: 'm[ée]t[ée]o|climat|pr[ée]visionniste|g[ée]ograph|physicien|environnement' }
  ] },
  { cat: 'nature', sub: 'Mains dans le concret', essai: 'Lance-toi dans un vrai petit chantier : réparer un vélo, rénover un meuble, construire une cabane.', items: [
    { id: 'av_bois', nom: 'Travail du bois', f: 'fab', g: 'crea', kw: 'menuis|[ée]b[ée]niste|charpent|bois|tonnelier|luthier|agencement' },
    { id: 'av_renov', nom: 'Rénover, construire', f: 'fab', g: 'orga', kw: 'ma[çc]on|b[âa]timent|plaquiste|carreleu|peintre en b[âa]timent|couvreur|chantier|conducteur de travaux' },
    { id: 'av_elec', nom: 'Électricité, câblage', f: 'fab', g: 'comp', kw: '[ée]lectric|[ée]lectrotech|domotique|installat|câbl|c[âa]bl' },
    { id: 'av_meca', nom: 'Démonter, réparer des moteurs', f: 'fab', g: 'comp', kw: 'm[ée]canicien|motoriste|m[ée]canique|d[ée]panneu|carross' },
    { id: 'av_metal', nom: 'Métal, soudure', f: 'fab', g: 'crea', kw: 'soud|chaudronn|ferronn|m[ée]tall|forgeron|serrur|tuyaut' }
  ] },

  { cat: 'social', sub: 'Prendre soin', essai: 'Passe ton PSC1 (premiers secours) ou fais du bénévolat auprès de personnes âgées.', items: [
    { id: 'av_secours', nom: 'Secourisme, pompiers', f: 'aide', g: 'fab', kw: 'pompier|secour|ambulanc|urgence|infirm|sauveteur' },
    { id: 'av_soin', nom: 'Soigner, accompagner les malades', f: 'aide', g: 'comp', kw: 'infirm|aide-soignant|m[ée]decin|sage-femme|soins|auxiliaire|kin[ée]' },
    { id: 'av_ages', nom: 'Personnes âgées', f: 'aide', g: 'orga', kw: 'g[ée]rontolog|personnes [âa]g|aide-soignant|auxiliaire de vie|aide [àa] domicile|ergoth[ée]rap|accompagnant.{0,4} [ée]ducatif|animateur.{0,6}socio' },
    { id: 'av_handicap', nom: 'Handicap, inclusion', f: 'aide', g: 'comp', kw: 'handicap|[ée]ducateur sp[ée]cialis|ergoth[ée]rap|psychomotric|orthophon|accompagnant|moniteur-[ée]ducateur' },
    { id: 'av_psy', nom: 'Psychologie, écouter les autres', f: 'aide', g: 'comp', kw: 'psycholog|psychoth|conseill.{0,6}(conjugal|principal|d.orientation|en insertion)|m[ée]diat.{0,6}(familial|social)|orthophon|service social' }
  ] },
  { cat: 'social', sub: 'Enfants et transmission', essai: 'Passe ton BAFA et anime une colo pendant les vacances.', items: [
    { id: 'av_petits', nom: 'Petits enfants', f: 'aide', g: 'crea', kw: 'petite enfance|pu[ée]ricult|[ée]ducateu.{0,12}jeunes enfants|assistant.{0,4} maternel|atsem|professeur.{0,4} des [ée]coles|cr[èe]che' },
    { id: 'av_ados', nom: 'Animer des groupes de jeunes', f: 'aide', g: 'lead', kw: 'animateur|[ée]ducateur|moniteur|jeunesse|conseiller principal' },
    { id: 'av_expliquer', nom: 'Expliquer, faire réviser', f: 'aide', g: 'comp', kw: 'professeur|enseignant|formateur|conseiller p[ée]dagog|[ée]ducat' },
    { id: 'av_signes', nom: 'Langue des signes', f: 'aide', g: 'comp', kw: 'interpr[èe]te|langue des signes|orthophon|[ée]ducateur sp[ée]cialis|handicap' }
  ] },
  { cat: 'social', sub: 'S’engager pour une cause', essai: 'Rejoins une association pendant un an, ou lance une action solidaire au lycée.', items: [
    { id: 'av_humanitaire', nom: 'Humanitaire, solidarité', f: 'aide', g: 'lead', kw: 'humanitaire|solidar|ong|association|insertion|logisticien|international' },
    { id: 'av_justice', nom: 'Justice, droits', f: 'orga', g: 'lead', kw: 'avocat|juriste|magistrat|greffi|notaire|huissier|commissaire de justice|droit' },
    { id: 'av_politique', nom: 'Politique, société', f: 'lead', g: 'comp', kw: 'politi|diplomat|attach[ée] territorial|collectivit|parlementaire|sociolog|lobby|affaires publiques' },
    { id: 'av_securite', nom: 'Protéger, sécurité', f: 'lead', g: 'aide', kw: 'police|gendarme|militaire|douan|surveillant|p[ée]nitentiaire|agent de s[ée]curit|soldat|officier' },
    { id: 'av_debats', nom: 'Débattre, éloquence', f: 'lead', g: 'comp', kw: 'avocat|journalis|politi|n[ée]gocia|m[ée]diat|porte-parole|diplomat' }
  ] },
  { cat: 'social', sub: 'Bien-être', essai: 'Initie-toi au yoga, à la relaxation ou au massage, et propose une séance à tes proches.', items: [
    { id: 'av_yoga', nom: 'Yoga, méditation', f: 'aide', g: 'fab', kw: 'sophrolog|relaxat|bien-[êe]tre|psychomotric|coach|professeur de (yoga|danse)|sport' },
    { id: 'av_massage', nom: 'Massage, soins du corps', f: 'aide', g: 'fab', kw: 'kin[ée]|masseur|esth[ée]ti|spa|ost[ée]opath|podolog|thermal' }
  ] },

  { cat: 'vie', sub: 'Cuisine et goût', essai: 'Prépare un repas complet pour ta famille, de la liste de courses jusqu’au dessert.', items: [
    { id: 'av_patisserie', nom: 'Pâtisserie', f: 'crea', g: 'fab', kw: 'p[âa]tiss|chocolat|confis|glacier|boulang' },
    { id: 'av_cuisine', nom: 'Cuisiner des plats', f: 'fab', g: 'crea', kw: 'cuisin|chef.{0,4} de cuisine|restauration|traiteu|commis|second de cuisine' },
    { id: 'av_boulange', nom: 'Pain, viennoiseries', f: 'fab', g: 'orga', kw: 'boulang|p[âa]tiss|meunier|minotier' },
    { id: 'av_vin', nom: 'Produits du terroir, fromages', f: 'comp', g: 'lead', kw: 'sommeli|fromag|caviste|vin|viticult|[oœ]nolog|agroalimentaire|bouche' },
    { id: 'av_service', nom: 'Accueillir, servir', f: 'aide', g: 'lead', kw: 'serveur|barman|ma[iî]tre d.h[ôo]tel|r[ée]ceptionn|h[ôo]tel|restaur|barista' }
  ] },
  { cat: 'vie', sub: 'Voyages et découverte', essai: 'Prépare l’itinéraire complet d’un voyage (budget, trajets, visites) même si tu ne le fais pas tout de suite.', items: [
    { id: 'av_voyages', nom: 'Voyager, organiser des voyages', f: 'orga', g: 'lead', kw: 'tourisme|voyage|agent de voyages|guide|r[ée]ceptif|h[ôo]tel|h[ôo]tesse' },
    { id: 'av_avion', nom: 'Avions, aéroports', f: 'fab', g: 'aide', kw: 'pilote|h[ôo]tesse|steward|navigant|a[ée]roport|a[ée]ronaut|contr[ôo]leur a[ée]rien' },
    { id: 'av_trains', nom: 'Trains, transports', f: 'orga', g: 'fab', kw: 'conducteu(?:r|se).{0,10}(train|bus|m[ée]tro|tram|autocar|poids|routier)|ferroviaire|train|transport|aiguill|chauffeu|routier' },
    { id: 'av_cultures', nom: 'Cultures du monde', f: 'comp', g: 'aide', kw: 'international|traduct|interpr[èe]te|diplomat|anthropolog|ethnolog|commerce international' }
  ] },
  { cat: 'vie', sub: 'Business et argent', essai: 'Lance une mini-activité (vente, service) avec un petit budget et tiens tes comptes.', items: [
    { id: 'av_entreprendre', nom: 'Monter son projet, entreprendre', f: 'lead', g: 'crea', kw: 'cr[ée]ateur.{0,8}d.entreprise|chef.{0,4} d.entreprise|entrepreneu|g[ée]rant|franchis|start|business' },
    { id: 'av_vendre', nom: 'Vendre, négocier', f: 'lead', g: 'aide', kw: 'commercial|vendeu|n[ée]gocia|acheteu|immobili|conseiller client' },
    { id: 'av_bourse', nom: 'Bourse, crypto, finance', f: 'orga', g: 'comp', kw: 'financ|bours|trader|analyste|banq|gestionnaire de patrimoine|actuaire|assurance' },
    { id: 'av_compta', nom: 'Gérer un budget, chiffres', f: 'orga', g: 'comp', kw: 'comptab|gestion|contr[ôo]leur de gestion|audit|paie|fiscal|tr[ée]sor' },
    { id: 'av_immo', nom: 'Immobilier, maisons à vendre', f: 'lead', g: 'orga', kw: 'immobili|agent immobilier|n[ée]gociateur|syndic|gestionnaire locatif|notaire' }
  ] },
  { cat: 'vie', sub: 'Organiser et ranger', essai: 'Prends en charge l’organisation d’un événement (anniversaire, sortie, tournoi) du début à la fin.', items: [
    { id: 'av_events', nom: 'Organiser des événements', f: 'orga', g: 'lead', kw: '[ée]v[ée]nement|organisat|wedding|festival|salon|r[ée]gisseur|chef de projet' },
    { id: 'av_rangement', nom: 'Ranger, trier, classer', f: 'orga', g: 'fab', kw: 'archiv|documentaliste|magasinier|secr[ée]tair|assistant.{0,6}(de direction|administratif)|gestionnaire de stock|biblioth' },
    { id: 'av_logistique', nom: 'Logistique, colis, flux', f: 'orga', g: 'fab', kw: 'logisti|supply|magasinier|transport|cariste|approvisionn|entrep[ôo]t' },
    { id: 'av_collection', nom: 'Collectionner (cartes, objets…)', f: 'orga', g: 'comp', kw: 'collection|antiquaire|brocant|commissaire-priseur|conservat|mus[ée]e|numismat|archiv' }
  ] }
];
