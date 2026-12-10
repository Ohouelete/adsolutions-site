# AD SOLUTIONS · Studio

Site une page dans le décor « Studio » (proposition 5 du canevas) : graphite, blanc cassé et une seule couleur d'accent, utilisée franchement. Son cœur : tout bouge avec le défilement vertical. HTML, CSS et JavaScript simples, sans étape de compilation.

## Mettre en ligne
Envoyer le dossier tel quel chez l'hébergeur (`index.html` à la racine).

## Tester en local
Ouvrir via un petit serveur HTTP (pas en double-cliquant le fichier), par exemple sur http://127.0.0.1:5182/.

## À régler
Dans `assets/js/studio.js`, en haut :
- `CONFIG.whatsapp` : numéro au format international sans `+` ni espaces. Tant qu'il est vide, le devis part par e-mail et la ligne WhatsApp du pied de page reste cachée.
- `CONFIG.email` : adresse de contact.
- `CONFIG.accent` : la couleur d'accent. Toutes ses nuances (clair, doux, moyen, profond) en sont tirées automatiquement.
- `CONFIG.accentPicker` : affiche en bas à gauche un réglage provisoire pour essayer orange, ambre, bleu canard ou violet. **Mettre `false` avant la mise en ligne.**

## Comment ça marche
Une seule boucle (`update()` dans `studio.js`) lit la position de défilement et donne à chaque bloc une progression `--p` de 0 à 1 :
- les blocs `data-pin` restent à l'écran (« épinglés ») pendant que `--p` avance ; leur durée se règle avec `--len` dans le HTML (en hauteurs d'écran) ;
- les blocs `data-view` reçoivent `--p` pendant qu'ils traversent l'écran ;
- les blocs `data-bg` changent la couleur de fond de toute la page quand ils passent au milieu de l'écran.

Le CSS transforme `--p` en mouvement. Les positions sont mises en cache et recalculées seulement si la page change de taille.

## Les séquences
| Bloc | Ce qui se passe au défilement |
|---|---|
| Héros | Le titre s'écarte, la touche AD rejoint le centre en tournant, cinq anneaux aux nuances de l'accent s'ouvrent, puis « Une seule équipe. Tout votre numérique. » |
| Bandeaux | Deux lignes géantes glissent en sens inverse |
| Manifeste (fond accent) | Les mots montent un à un, la phrase s'allume, le croquis se dessine et se colore |
| Ce qu'on construit | 4 cartes (accent, accent profond, graphite, blanc cassé) s'empilent ; le code s'écrit, les commandes (exemple) arrivent, la maquette se trace, les barres montent |
| Chiffres | Les compteurs défilent (3, 1, 24 h, 8), puis une phrase s'allume mot à mot |
| Réalisations | Défilement horizontal des 3 projets réels, avec parallaxe des captures |
| Services (fond clair) | 8 lignes qui se tracent et glissent ; au survol, la ligne se remplit de couleur et ouvre le devis |
| Méthode | Les 5 étapes passent de « en attente » à « en cours » puis « OK » |
| Formules | Les 4 cartes montent l'une après l'autre |
| Équipe | Les compétences flottent à des vitesses différentes |
| Contact | Un cercle orange grandit jusqu'à remplir l'écran |
| Pied de page | Les lettres « AD SOLUTIONS » montent une à une |

Également : défilement fluide (Lenis), barre de progression à la couleur d'accent, chapitre en cours dans l'en-tête, menu plein écran, devis composé en direct. Si l'appareil demande moins de mouvement, rien n'est épinglé et tout s'affiche à plat.

Aucun lieu n'est mentionné dans le site (choix de l'entreprise).

## Les effets « rêve »
- **Allumage** : à la première visite de la session, le symbole marche/arrêt se dessine, s'illumine, la couleur d'accent envahit l'écran puis s'efface sur la page (2,5 s). Sauté si l'utilisateur préfère moins d'animations ou a déjà vu la page dans la session (`sessionStorage` `ads-intro`). Les classes d'état sont `a-go`, `a-lit`, `a-out`, `a-gone` : ne pas les renommer en `lit`/`out`, déjà pris ailleurs.
- **Titre du héros** : les lettres montent une à une à la fin de l'allumage.
- **Titres de section** (`.words-in`) : mot à mot, au défilement.
- **Curseur et lumière** (souris uniquement) : un point d'accent, un anneau sur les liens, un disque avec une étiquette sur les éléments `data-cursor` (« VOIR ↗ », « DEVIS », « ALLUMER »). Un halo d'accent suit la main.
- **Vitesse** : les bandeaux et la galerie se penchent selon la vitesse du défilement (`--vel`).
- **Touche du héros** : un clic l'enfonce, lance trois ondes et un éclair.
- **Manifeste** : la couleur envahit l'écran en cercle avant le texte.
- **Galerie** : chaque capture se dévoile en glissant.
- **Boutons aimantés** (`data-mag`) et **« AD SOLUTIONS »** du pied de page, dont les lettres se soulèvent et s'allument sous la main.
- **Grain de film** : une texture de bruit générée une seule fois en canvas. Une version en filtre SVG plein écran bloquait le navigateur : ne pas y revenir.
- Les liens vers `studio.css` et `studio.js` portent `?v=N` : l'augmenter à chaque mise en ligne pour éviter les anciens fichiers en cache.

## Couleurs et styles

Le sélecteur provisoire, en bas à gauche, permet d'essayer :
- **les 12 couleurs de la palette AD SOLUTIONS**, celles du guide du logo : Orange AD, Rouge, Corail, Ambre, Vert, Émeraude, Turquoise, Bleu, Indigo, Violet, Magenta et Noir. Le texte posé sur l'accent passe tout seul en sombre ou en blanc selon la couleur, pour rester lisible : sombre sur Orange, Ambre, Vert ou Turquoise, blanc sur Rouge, Bleu, Indigo, Violet ou Magenta. En Noir, l'accent devient blanc cassé sur les fonds sombres et noir sur les sections claires ;
- **deux styles** :
  - **Studio** : le design d'origine ;
  - **KTUI** : le même site, les mêmes animations, mais dans la signature AD de `adsolutions-ktui/AD-SIGNATURE.md`. On y trouve :
    - un fond noir bleuté et des sections claires en blanc ;
    - des anneaux discrets en fond, un voile d'accent et des rails gradués sur les bords ;
    - une séparation numérotée entre les sections (filet, trait d'accent, losange, « 03 — SERVICES ») ;
    - des surfaces en noir transparent, avec des repères d'angle et une lueur d'accent sous la souris ;
    - un titre souligné d'un trait d'accent et des étiquettes en pastille ;
    - la police Inter en graisse 600.

    L'accent ne sert qu'à signaler. Le manifeste et le contact n'ont donc plus d'aplat de couleur : un plan d'anneaux s'ouvre depuis le centre à la place. Seule la formule recommandée garde un cadre d'accent.

Le choix est gardé d'une visite à l'autre (`localStorage` : `ads-accent`, `ads-style`). Avant la mise en ligne, fixer la couleur et le style dans `CONFIG` (`accent`, et `style: "ktui"` si on retient KTUI), puis passer `accentPicker` à `false`.

## Rêve, deuxième acte

- **La touche se fait tourner** : on la prend à la souris ou au doigt et on la lance. Elle tourne avec de l'élan, puis revient face à nous. Un simple clic envoie toujours l'onde.
- **Compteurs mécaniques** : les chiffres défilent sur des tambours, comme un compteur kilométrique.
- **Étiquettes décodées** : les étiquettes techniques et le chapitre en haut se décodent caractère par caractère.
- **Réalisations** : la capture d'écran se penche vers la souris en 3D, et un reflet la traverse.
- **Devis** : la fenêtre naît du bouton cliqué dans un cercle de la couleur d'accent, puis se referme vers lui.
- **Onglet** : quand on quitte l'onglet, son titre devient « On garde la lumière allumée ».

Ces effets sont désactivés quand le système demande moins d'animations (`prefers-reduced-motion`). Sur un écran tactile, il n’y a pas d’inclinaison.

## Textes pensés pour le client

Le site parle de ce que le client obtient, pas de technique. Les mots de développeur ont été retirés partout :
- les jargons comme API, DevOps, front-end, back-end, SaaS, HTTPS, UI / UX ou code source ;
- les noms de prestataires de paiement comme FedaPay, KKiaPay et Stripe ;
- la loupe « vue développeur » ;
- la carte « Du design au code », qui devient « De la maquette au site ». On y voit s'écrire la fiche du projet au lieu d'un extrait de code.

Avant d'ajouter un texte, se demander si le client comprend ce qu'il y gagne.

« Studio » est seulement le nom interne de ce design. Le site, lui, présente AD SOLUTIONS comme une entreprise de solutions numériques : « Solutions numériques pour ceux qui avancent », « On conçoit votre solution », « Notre équipe ». Le mot « studio » n'apparaît nulle part sur la page (titre, description et données Google comprises).

## Héros, version supérieure

- **Le mot qui change** : « pour ceux qui avancent, vendent, innovent, osent ». Le mot est en couleur d'accent et ses lettres basculent une à une. Les lecteurs d'écran lisent toujours la phrase complète.
- **Les lettres sous la main** : les lettres du grand titre proches de la souris se lèvent et prennent la couleur d'accent.
- **Des rayons de lumière** tournent lentement derrière la touche après l'allumage, puis s'éteignent au défilement.

## Chaque section, plus forte

- **Héros** : deux vrais boutons d'action.
  - « Demander un devis gratuit » ouvre le devis. Un reflet passe sur ce bouton de temps en temps.
  - « Voir nos réalisations » mène aux réalisations.
  - En dessous, une mention : « Réponse sous 24 h · sans engagement ».
- **Grands mots en contour** : SOLUTIONS, SERVICES, FORMULES, ÉQUIPE et QUESTIONS traversent leur section au défilement, en sens alterné.
- **Titres** : un trait d'accent se trace sous chaque titre une fois ses mots apparus.
- **Services** : au survol d'une ligne, un aperçu illustré et animé du service suit la souris avec un léger balancement. Il n'apparaît que sur ordinateur.
- **Formules** : les cartes arrivent en basculant en 3D, puis se penchent vers la souris avec un reflet.
- **Questions** : elles arrivent une à une depuis la droite. Une question ouverte ou survolée se décale avec un trait d'accent, et la réponse s'ouvre en douceur.

## Finitions (sans changer le design)

- Compteurs : ils tournent pendant un temps fixe et s'arrêtent toujours sur la bonne valeur.
- Manifeste : l'étiquette « CONTACT WHATSAPP » est lisible avec toutes les couleurs, avec un point vert.
- Boutiques en ligne : les statuts des commandes sont des pastilles colorées (payée, en cours, livrée, confirmée).
- Grands mots en contour : centrés verticalement et plus discrets, ils ne passent plus derrière les titres.
- Pied de page : bouton de devis, plan du site, contact, rappel du devis gratuit et bouton « haut de page ».

## FAQ refaite

- 17 vraies questions de clients, classées en 4 thèmes : prix et paiement, déroulé, votre site, après la mise en ligne. Les onglets filtrent la liste et affichent le nombre de questions.
- Les réponses ne promettent rien qu'on ne puisse tenir : pas de prix, pas de délai chiffré, pas de première place garantie sur Google.
- La colonne de gauche reste visible au défilement et se termine par la carte « Votre question n'est pas là ? » (devis et e-mail ou WhatsApp).
- Les questions sont numérotées et apparaissent à mesure qu'elles arrivent à l'écran.

## Lumière

- Les cartes (chiffres, étapes, formules, questions) s'éclairent sous le curseur. Une lueur douce suit la souris sur les sections sombres. Rien de tout ça sur écran tactile.
- La formule recommandée brille doucement, au rythme d'une respiration.

## Grande refonte (v12 → v13)

- **Héros** :
  - un quadrillage fin qui s'efface autour de la touche ;
  - un anneau de texte qui tourne autour de la touche (« Appuyez pour allumer · devis gratuit sous 24 h · sans engagement ») ;
  - en bas, un index cliquable des services (sites vitrines, boutiques, applications, Mobile Money), masqué sur mobile ;
  - un titre plus grand.
- **Manifeste** : le croquis est remplacé par une page de résultats de recherche. Au défilement, « Votre entreprise » passe d'une simple page Facebook, en 3e position, à un vrai site avec avis, WhatsApp et commande, qui monte à la 1re place. Une étiquette « Votre site, en premier » apparaît.
- **Chiffres** : chiffres géants en Montserrat 900, « 24 h » en couleur d'accent.
- **Services** : titres beaucoup plus grands, qui glissent au survol.
- **Méthode** : un grand numéro d'étape en contour (01 → 05) bascule à chaque étape.
- **Contact** : le titre monte lettre par lettre, et un badge rond tourne en bas à droite (« Devis gratuit · réponse sous 24 h ») et ouvre le devis.

## Encore plus loin (v13 → v14)

- **Héros** : appuyer sur la touche envoie une onde de lumière dans le quadrillage. Survoler l'index (sites, boutiques, applications, Mobile Money) fait apparaître l'aperçu du service. Les liens de l'index sont maintenant cliquables : le texte de sortie, invisible, les recouvrait.
- **Bandeaux** : chaque mot s'allume au survol.
- **Manifeste** : la recherche se tape toute seule quand elle apparaît.
- **Ce qu'on construit** : un grand numéro (01 à 04) sur chaque carte.
- **Réalisations** : les noms des projets défilent en très grand, en contour, derrière les cartes et dans le sens inverse.
- **Méthode** : un point lumineux avance au bout de la barre de progression.
- **Formules** : la carte survolée reste éclairée, les autres s'assombrissent.
- **Équipe** : les étiquettes s'écartent du curseur, puis reviennent.
- **Contact** : les lettres de « Contactez-nous » se soulèvent sous le curseur.

## Icônes à la place des numéros

Les numéros 01, 02, 03… sont remplacés par des icônes dessinées au trait, qui disent de quoi il s'agit. Elles sont définies dans `ICONS`, en haut de `studio.js`.
- Menu : couches, étoile, grille, parcours, boîte, point d'interrogation.
- Index du héros et cartes « Ce qu'on construit » : navigateur, sac, téléphone, portefeuille, couches, tableau de bord, fusée. Chaque carte porte aussi une grande icône en filigrane.
- Services : navigateur, sac, tableau de bord, téléphone, crayon, carte bancaire, fusée, bouclier.
- Méthode : bulle de discussion, devis validé, crayon, fusée, bouclier. La grande icône change à chaque étape, et le compteur affiche « ÉTAPE 3 SUR 5 ».
- FAQ : une icône par thème (étiquette prix, parcours, navigateur, bouée).
- Carte « Votre projet ici » : un « + ».
- Le chapitre en haut à droite n'affiche plus de numéro, et le compteur des réalisations affiche « 2 / 3 ».

## Bloc de chiffres retiré

Le bloc 3 / 1 / 24 h / 8 a été supprimé, parce qu'il répétait ce que le site dit déjà : les réalisations, le devis sous 24 h, la liste des services et le projet mené à distance. Il ne reste que la phrase « une seule équipe prend votre projet de A à Z ». Les styles et le code des compteurs restent dans les fichiers, mais ne servent plus.

## Plus de « devis sous 24 h », méthode en mots simples

- La promesse « 24 h » est retirée partout : méta, héros, anneau, formules, FAQ, contact, badge, pied de page et fenêtre de devis. À la place : « Devis gratuit · sans engagement », « Parlons de votre projet », « on vous répond rapidement ».
- « Méthode » devient « Comment ça se passe » : 4 étapes au lieu de 5 (on en parle · on vous propose · on construit avec vous · on lance, on reste là), une icône par étape. Le tableau de bord est retiré : barre de progression, « ÉTAPE 3/05 », « ✓ OK / EN ATTENTE », listes ↳. L'étape en cours s'éclaire toujours au défilement.
- Inspiration : les sites d'agences sélectionnés sur Websitevice (catégorie « Agency », par exemple Made by Field et Kinful) mettent leurs projets et leurs clients en avant, et non un processus technique. Ils concluent par un appel simple, du type « Un projet à discuter ? On serait ravis d'en parler ».

## Après l'étude des concurrents (Websitevice : Agency, Business, Corporate ; Kolonell)

- **Héros orienté résultat** : « Votre entreprise trouvée et [choisie · appelée · commandée · recommandée] ». Au-dessus, la ligne « AD SOLUTIONS · SOLUTIONS NUMÉRIQUES » rappelle le métier. La balise `<title>` et les méta n'ont pas changé.
- **« Nos réalisations » remonte** juste après le manifeste. Les étiquettes des projets indiquent le secteur du client (traiteur, portfolio, blog), pas la technique.
- **Nouvelle section « Et pour vous ? »** (`#pour-vous`) : le visiteur choisit son activité parmi six (restaurant, boutique, santé, services, formation, idée d'application). Pour chacune, on affiche :
  - ce que ferait son site ;
  - le projet type conseillé ;
  - une maquette dessinée en CSS ;
  - un bouton qui ouvre le devis sur le bon type, avec l'activité déjà écrite dans le message (`data-note`).

  Restaurant renvoie vers Thalia's, un vrai projet. Les autres secteurs ne citent aucun faux client.
- Menu et pied de page : « Pour votre activité » ajouté, « Méthode » devient « Comment ça se passe ».
- Volontairement absents : aucune photo de l'équipe (choix de ne pas s'exposer), aucun avis client tant qu'il n'y en a pas de vrai, aucun prix de départ tant que les montants ne sont pas fixés.

## La totale (textes généralistes + sections manquantes)

- Textes rendus généralistes :
  - L'anneau autour de la touche affiche « AD SOLUTIONS ✦ SITES WEB ✦ BOUTIQUES EN LIGNE ✦ APPLICATIONS MOBILES ».
  - Le manifeste dit « Être en ligne ne suffit plus. ». La recherche tape plusieurs métiers à la suite (`data-q`) et le bloc « vous » n'est plus lié à un secteur.
  - Le sélecteur d'activité s'ouvre sur « Entreprise · Services ».
- **Nos engagements** (`#engagements`) : 6 promesses que l'on tient réellement, sans délai chiffré.
- **Valeurs** (clarté, exigence, proximité), dans la section équipe, sans photo.
- **Conseils** (`#conseils`) : 3 fiches courtes qui s'ouvrent sur place.
- **Écrivez-nous** (`#ecrire`) : un formulaire qui compose le message et l'envoie par WhatsApp si `CONFIG.whatsapp` est rempli, sinon par e-mail. Rien n'est stocké sur le site.
- **Bouton de contact flottant** (`.fab`), affiché après le héros et masqué près du formulaire.
- **Pages** `mentions-legales.html`, `confidentialite.html` et `404.html`, mises en forme par `assets/css/legal.css`. Les champs `[À COMPLÉTER]` attendent les vraies informations : forme juridique, immatriculation, adresse, responsable, hébergeur, date.

## Corrections de fond (pas de promesses intenables)

- « Ce qu'on construit » devient **Notre approche** : « Vous avez une idée. On en fait quelque chose de remarquable. » Les quatre cartes décrivent une démarche (votre idée, un design qui vous ressemble, pensé pour vos clients, en ligne à votre nom), plus une liste de produits que la section Services répétait déjà.
- Plus aucune promesse de maquette à valider, d'interlocuteur unique ou de disponibilité sur WhatsApp. On met en avant l'écoute.
- La phrase « Du premier échange… » est remplacée par « Vous venez avec une idée, même floue… ».
- Le sélecteur d'activité se termine par « Et toute autre activité : parlez-nous de la vôtre → », qui ouvre le devis.

## Être carré : adresse, paiements, maintenance

- Plus aucune formule « à votre nom » ni « tout vous appartient », que l'on pouvait comprendre comme une remise d'accès. On dit désormais que le site est hébergé sur l'adresse que le client a choisie (exemple : votre-entreprise.com).
- Les « Paiements en ligne » ne sont plus un service à part : ils font partie des applications web et mobiles (et de l'e-commerce). Il reste 7 services. L'index du héros affiche Sites vitrines, Boutiques en ligne, Applications web et Applications mobiles.
- La maintenance est présentée comme un service payant, sur devis, au-delà de ce que la formule inclut. Plus de « on reste là » ni de « vous savez où nous trouver ».
- Phrase centrale : « Vous venez avec un projet. Vous repartez avec une présence en ligne qui vous ressemble, et qui vous démarque. »

## Maintenance rassurante + scène de recherche aux couleurs du site

- Maintenance : plus de « sur devis » ni de « service à part ». On annonce que les premières corrections après la mise en ligne sont offertes, puis un suivi adapté. AD BUSINESS (1 mois) et AD PREMIUM (3 mois) gardent leur maintenance incluse.
- La scène de recherche du manifeste reprend le style du site : panneau sombre, angles nets, barre à trois points, étiquettes mono, filets fins et accent. Le résultat « Votre entreprise » prend un liseré et un fond d'accent quand il passe en tête.

## Une page par entrée du menu

- Menu : deux colonnes sur ordinateur, taille maîtrisée, défilement possible. La page en cours est surlignée (`aria-current`).
- L'anneau de texte qui tournait autour de la touche du héros est supprimé.
- Pages : `realisations.html`, `activites.html`, `approche.html` (avec l'équipe et les valeurs), `services.html` (avec le manifeste), `methode.html`, `engagements.html`, `formules.html`, `questions.html` (FAQ et conseils) et `contact.html`. Chacune a un en-tête (fil d'Ariane, titre, grande icône), ses sections et un bloc « Page suivante » avec le devis. Le menu et le pied de page y renvoient. L'accueil garde toutes les sections en résumé.
- Les pages sont générées à partir des blocs de `index.html` par le script `../outils-studio/mkpages.sh` (hors du site, pour ne pas être mis en ligne). Si on modifie une section de l'accueil, il faut les régénérer, ou reporter la modification à la main.
- `studio.js` ne suppose plus que toutes les sections de l'accueil existent : chaque module vérifie la présence de ses éléments.
- En-tête des pages : une grande illustration dans l'esprit de la touche de l'accueil. Une touche en relief avec l'icône lumineuse de la page, deux orbites qui tournent avec des points d'accent, des rayons, et trois étiquettes propres à chaque page. L'ensemble suit légèrement la souris. Sur mobile, l'illustration passe au-dessus du titre. Elle est posée par `../outils-studio/mkart.sh`, à lancer après `mkpages.sh`.

## FAQ revue, plus aucune durée de maintenance

- Logo, textes, photos : ils peuvent être inclus dans le projet, selon ce que souhaite le client.
- Distance : « sans aucun problème », sans citer de client.
- Modifier son site : pas besoin de technique, on se charge gratuitement des premières modifications.
- Google : le site est conçu pour être bien compris par Google. Plus de promesse sur la fiche Google Maps, qui n'est pas notre métier (retirée aussi des activités, d'AD START et du devis).
- Paiements : « on intègre les moyens de paiement de votre choix », avec des exemples, « et bien d'autres ».
- Plus aucune durée de maintenance (1 mois, 3 mois) : on aide gratuitement pour les premières modifications, c'est tout.
- Les remplacements sont regroupés dans `../outils-studio/faq-v25.sed` et ont été appliqués à toutes les pages.

## Blog « Conseils »

- `conseils.html` liste les articles. Chaque article est une page : `conseil-site-qui-fait-contacter.html`, `conseil-vitrine-boutique-application.html`, `conseil-mobile-dabord.html`, `conseil-vitesse.html`, `conseil-preparer-projet.html`.
- Chaque article comprend un en-tête (fil d'Ariane, durée de lecture), le texte avec un chiffre clé mis en avant, un encadré « L'essentiel » et un bouton de devis qui restent visibles sur le côté, la liste des sources (liens vers les études) et deux suggestions « À lire aussi ».
- Les chiffres viennent de sources vérifiables : Google (2016), Deloitte (2020), Nielsen Norman Group, Stanford (2002), Baymard Institute, StatCounter (2026) et GSMA (2026).
- Sur l'accueil et la page Questions, le bloc Conseils affiche 3 cartes qui mènent aux articles. L'ancienne fiche Google Maps a été retirée, car ce n'est pas notre métier. « Conseils » est ajouté au menu.
- Les pages sont générées par `../outils-studio/mkblog.sh` : pour corriger un article, modifier ce script puis le relancer.

## FAQ réduite

- La FAQ passe de 17 à 8 questions, sur l'accueil et la page Questions. Les onglets de thèmes sont retirés, ils ne servaient plus à rien avec si peu de questions.
- Questions gardées : coût, devis gratuit, frais annuels, délai, logo/textes/photos, travail à distance, modifier son site, moyens de paiement.
- Les questions ne figurent plus sur l'accueil : un simple bloc « Une question avant de vous lancer ? » renvoie vers la page Questions.

## Accueil réorganisé (les pages dédiées portent le détail)

- Ordre : héros → bandeaux → manifeste → réalisations → « Vous faites quoi ? » → phrase → services (avec un lien vers la page) → projets types → **Travailler avec nous** → conseils → **4 questions** → contact.
- Retirés de l'accueil, car ils ont leur page : Notre approche (les cartes empilées), Comment ça se passe, Nos engagements, l'équipe et le formulaire.
- Nouveau bloc **Travailler avec nous** (`.hub`) : 3 cartes cliquables vers Notre approche, Comment ça se passe (avec les 4 étapes en miniature) et Nos engagements.
- La FAQ de l'accueil garde 4 questions : coût, délai, logo/textes/photos, paiements. Le bouton « Toutes les questions » mène à la page Questions.
- `mkpages.sh` prend désormais les sections dans `../outils-studio/sections-source.html`, la copie complète faite avant cette réorganisation.

## Pied de page professionnel

- Le même pied de page sur les 16 pages du site. Son modèle est dans `../outils-studio/footer.html`.
- De haut en bas :
  - un appel « Parlons de votre projet. » avec les boutons Devis et Nous écrire ;
  - 5 colonnes : la marque (logo, phrase de présentation, « Devis gratuit · par écrit · sans engagement »), Solutions, AD SOLUTIONS (les pages), Ressources (conseils, questions, contact) et Contact (e-mail, WhatsApp s'il est configuré, devis) ;
  - le grand « AD SOLUTIONS » ;
  - une ligne avec ©, Mentions légales, Confidentialité et Haut de page.
- Le bouton flottant « Écrivez-nous » se masque quand on arrive au pied de page.

## Accueil enrichi

- **Inclus dans chaque projet** (`.inclus`, après Services) : 6 bases présentes dans tous les projets. Adapté au téléphone, connexion sécurisée, pensé pour Google, pages légères, contact en un geste, prêt à évoluer.
- **Paiements en ligne** (`.pay`) : les moyens de paiement (MTN MoMo, Moov Money, Orange Money, Wave, carte bancaire, PayPal, et bien d'autres), illustrés par un téléphone qui affiche une commande. Bouton vers un devis boutique.
- La question « Intégrez-vous des moyens de paiement ? » quitte la FAQ de l'accueil, puisque la section Paiements y répond. Elle est remplacée par « Le devis est-il vraiment gratuit ? ». Les 8 questions restent sur la page Questions.
- Nouvelles icônes : lock, search, bolt, grow.

## Ajustements

- La section Paiements en ligne est retirée de l'accueil. « Intégrez-vous des moyens de paiement ? » revient dans les 4 questions de l'accueil.
- Le formulaire de contact (`.ecrire`) est de retour à la fin de l'accueil, après le contact final.

## Formulaire de devis ouvert

- **Défilement** : la fenêtre porte `data-lenis-prevent`. Lenis bloquait la molette dans la fenêtre de devis.
- **Fenêtre « Parlez-nous de votre projet. »** (modèle : `../outils-studio/dialog.html`) :
  1. l'idée racontée librement, seul champ obligatoire ;
  2. « Ça ressemble plutôt à… », facultatif, plusieurs choix possibles, dont « Refaire un site existant » et « Je ne sais pas encore » ;
  3. « Pour quand ? », facultatif ;
  4. le nom, l'entreprise (facultatif) et le moyen de répondre (téléphone ou e-mail).
- Il n'y a plus de type imposé, d'options figées, de compteur de pages ni de « projet conseillé ». Le message envoyé reprend l'idée telle quelle, puis les précisions données.
- Le formulaire du bas (`.ecrire`) propose « Je ne sais pas encore » par défaut. Dans ce cas, aucune ligne « Projet » n'est ajoutée au message.

## Version téléphone (refonte)

- Plus aucun défilement horizontal : les sections coupent tout dépassement (`overflow-x: clip`), et les lignes de Services ne glissent plus de côté sur mobile. Vérifié à 320 et 390 px de large sur toutes les pages.
- Manifeste, Réalisations et Comment ça se passe ne sont plus épinglés sur téléphone :
  - les réalisations s'empilent en cartes entières ;
  - la méthode devient une frise verticale avec les 4 descriptions.
- « Vous faites quoi ? » : les activités sont rangées sur deux colonnes au lieu d'une bande à faire glisser. Le texte des boutons passe à la ligne au lieu d'être coupé.
- En-tête des pages : le titre vient d'abord, l'illustration ensuite.
- Titres ajustés à la largeur de l'écran. Les étiquettes flottantes de l'équipe sont masquées. L'étiquette de la recherche Google est repositionnée.

## Noir absolu et brouillard

- Toutes les sections sombres sont en noir absolu (#000), y compris le menu, l'écran d'ouverture et la barre du navigateur (theme-color).
- Le brouillard (`body::before`) est fait de nappes de lumière à la couleur d'accent qui dérivent lentement. Il n'apparaît que sur les sections sombres.
- La palette de couleurs est en ligne (`accentPicker: true`).
- Couleur retenue : Indigo #4B45D6. La palette est masquée (`accentPicker: false`).
- Le header prend un fond flouté dès qu'on défile (classe `.solid`), pour que les textes ne se mélangent plus dessous.
- Fluidité : la galerie ne mesure plus rien pendant le défilement (positions en cache), la hauteur de page est mise en cache, la vitesse de défilement n'est posée que sur les bandeaux et la galerie, le curseur ne s'écrit plus quand la souris est immobile, le brouillard n'a plus de flou (les dégradés sont déjà doux), et les animations en boucle se mettent en pause hors de l'écran (classe `.off`).
