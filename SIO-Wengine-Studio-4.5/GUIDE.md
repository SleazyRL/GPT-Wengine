# SIO-Wengine Studio 4.5

Ouvre **index.html** dans un navigateur de bureau avec WebGL 2 ou utilise la version hébergée sur GitHub Pages. **F2** ouvre et ferme l’Atelier dans l’éditeur. Déplace la fenêtre par son titre et redimensionne-la par le coin inférieur droit.

## Créer une course

Ouvre **Démos → Démo Course** ou le fichier **Exemples/Course.wengine.json** pour modifier *Le sprint des nuages*. Pour jouer directement, ouvre **Exemples/Course.html**. Pour partir de zéro, choisis **Essential → F2 → Course → Créer un parcours exemple**. Une scène peut contenir un circuit, avec ses propres réglages et ses propres temps.

### Départ, arrivée et grille

1. Sélectionne un bloc. Dans **Actions → Événements**, clique sur **Départ ici**. Refais la même chose avec un autre bloc et **Arrivée ici**. Tu peux aussi choisir ces objets avec les deux menus de **Actions → Événements de course**. Désactive la collision d’une porte pour que les joueurs puissent la traverser. Les zones de course suivent le volume orienté de chaque bloc.
2. Choisis **Grille et compte à rebours** pour placer les joueurs automatiquement. En solo, **Au contact du bloc de départ** permet aussi de commencer à l’emplacement habituel du personnage puis de rejoindre la ligne pour déclencher la séquence. Le chrono démarre au signal GO, après le décompte. Mets le décompte à zéro et retire les plans d’intro pour un départ immédiat.
3. Dans **Grille et règles**, choisis de 1 à 20 places. La première rangée regarde l’arrivée. Pour la déplacer indépendamment du départ, clique sur **Créer un repère déplaçable**. Déplace ce repère et règle sa rotation Y avec les outils de gauche. Les places sont numérotées sur le sol, par rangées de cinq. Vérifie que le terrain et les obstacles laissent assez de place aux coureurs.
4. Pour déclencher de la musique, un message ou l’animation d’un obstacle, ajoute une action à un objet et choisis **Course · départ** ou **Course · arrivée** dans **Quand**.
5. Lance le test, indique un pseudo et choisis ta place. Utilise ZQSD ou WASD, Maj pour courir et Espace pour sauter. Le chrono en haut à gauche affiche des secondes. Il s’arrête au premier contact avec l’arrivée. Maintiens **Tab** ou clique sur le chrono pour consulter les temps. **B** relance la manche depuis le choix du pseudo.
6. Le classement local conserve le meilleur temps de chaque pseudo pour ce circuit dans le stockage du navigateur. Les temps ne sont pas inclus dans le projet exporté. Si tu modifies le circuit, tu peux remettre le classement à zéro dans **Course → Records**.

### Plans d’introduction et d’arrivée

1. Dans **F2 → Course → Caméras**, choisis **Intro** ou **Fin**. La démo Course contient deux plans d’introduction de 1,8 seconde chacun et un plan final de 1,8 seconde.
2. Pour une nouvelle séquence, clique sur **Capturer la vue actuelle**. Clique sur **Cadrer dans la scène**, change de point de vue puis rouvre l’Atelier et capture la deuxième vue. Tu peux aussi ajouter une caméra de la scène par son nom.
3. Règle la durée de chaque plan. **Déplacement fluide** déplace la caméra vers le prochain plan pendant cette durée. **Plan fixe puis coupe** maintient la vue jusqu’au changement de plan. La dernière vue reste fixe. Les flèches changent l’ordre des plans.
4. Le dessin à gauche montre le trajet vu du dessus. Le cercle jaune indique la position et un trait montre la direction. Le cadre à droite montre la vue de la caméra. Déplace le curseur ou clique sur un segment pour vérifier un instant précis. **Aperçu** joue toute la séquence, **Depuis le curseur** la joue à partir de la position choisie.
5. Pour changer le cadrage de tous les plans associés, déplace et tourne leur caméra dans la scène. **Remplacer par la vue** crée une nouvelle caméra pour un seul plan. **Retirer** supprime le plan et laisse sa caméra dans la scène.

La vue revient au personnage après le dernier plan. Un plan dont la caméra a été supprimée est ignoré. En solo, Espace ou Échap passe la séquence. Pendant une course, les plans de course remplacent le film d’introduction général.

### Salon en ligne

Ouvre le [guide du relais de course](course-server/README.md). L’hôte crée un salon et communique le code aux joueurs du même circuit. Les joueurs choisissent des pseudos distincts. La grille peut être pleine sans que la partie démarre. Seul l’hôte voit **Lancer la course**. Ce bouton ferme les inscriptions et déclenche la séquence de départ pour tout le salon. GitHub Pages peut servir le jeu. Le relais WebSocket, lui, nécessite un hébergement Node.js. La collaboration entre éditeurs utilise toujours son propre relais.

## Importer un ciel

Dans **Monde → Ciel panoramique et HDRI**, choisis **Soleil de coton** ou **Nuit boréale**, ou importe un fichier Radiance HDR, PNG, JPEG ou WebP. Privilégie un panorama équirectangulaire au rapport 2:1, par exemple 4096 × 2048 pixels. Une photo classique sera étirée autour de la scène. Règle la rotation, la luminosité et les reflets. Clique sur **Ciel standard** pour rétablir les couleurs du moteur. Une image importée est intégrée au projet et au jeu exporté.

## Collisions de la scène

Un nouveau décor importé est solide par défaut. Sélectionne-le et décoche **Scène → Collision du maillage** pour le traverser. Les objets des anciens projets conservent leur état, y compris les anciennes collisions désactivées. Réactive la case sur ces objets si besoin. Dans le test, **Voir les collisions** affiche le maillage en fil de fer. L’orange indique une collision désactivée.

La même case est disponible sur les blocs et les objets de jeu. Les pièces et les points de passage peuvent rester traversables tout en déclenchant leurs événements. Le personnage peut ignorer les objets avec **Collision avec les objets** décochée. **Collision du sol** est indépendante. Prévois une plateforme sous le personnage si tu coupes les collisions du sol. Les caméras sont des repères sans corps physique.

La capsule du joueur utilise les triangles du modèle importé, après l’éventuel allègement du maillage. Une ouverture géométrique reste donc praticable si elle est assez large. Les zones transparentes d’une texture ne percent pas la géométrie. Pour les gros modèles, l’indexation des triangles peut ralentir le premier contact. Le moteur suit le point d’appui sur les plateformes et découpe les mouvements rapides en sous-étapes. Les boîtes des cubes dynamiques restent une approximation pour leurs interactions entre eux.

## Créer une première aventure

1. Choisis **Essential**. Dans **Atelier → Terrains**, sélectionne Archipel, règle la graine et clique sur **Générer le terrain**. Générer remplace le relief et le matériau du sol. Utilise **Repeupler seulement** pour conserver le terrain.
2. Ouvre **Tracés**, place trois points sur le plan, choisis la surface puis clique sur **Poser la courbe**. Les routes sont peintes sur le terrain. Les rivières suivent le relief. Utilise le mode de peinture pour modifier le chemin.
3. Dans **Objets**, clique sur **Coffre**. Le coffre de départ donne trois bois et active l’aventure. Ajoute une boutique ou un guide. Leurs interactions se règlent en choisissant l’objet dans le menu supérieur. En cas de chevauchement, le prompt désigne l’objet le plus proche.
4. Dans **Aventure**, modifie la recette et les objectifs. Utilise le même nom d’objet dans les coffres et les quêtes, majuscules comprises. Le nom spécial `score` suit les collectes classiques.
5. Ouvre **Interface**. Active la mini-carte et le menu au lancement. Déplace les éléments sur la maquette. Ajoute un titre et des consignes.
6. Clique sur **Tester**, puis **Jouer**. Appuie sur **E** près du coffre et sur **I** pour ouvrir le sac. Fabrique une potion. Les deux objectifs proposés rapportent 20 XP. Débloque la vitesse, puis la détente ou la régénération.
7. Appuie sur **F6** pour sauvegarder la progression et **F7** pour la charger. La sauvegarde reste dans ce navigateur pour cette scène. Reviens en édition avec **R** et enregistre le projet modifiable.

Le fichier **Exemples/Lagon.wengine.json** contient cette aventure prête à modifier. **Exemples/Lagon.html** contient le jeu exporté.

## Personnage et commandes supplémentaires

Dans **Atelier → Personnage**, les options sont désactivées par défaut. **C** baisse le personnage et **Maj + C** déclenche une glissade. Appuie deux fois sur **Espace** pour le double saut. Maintiens **Espace** près d’un mur pour l’escalade ou dans l’eau pour remonter. **G** lance et arrête une chute articulée expérimentale sur un squelette importé. La correction des pieds dépend du nom des os et de leur hiérarchie. Les animations GLB ou FBX externes demandent un squelette compatible.

Avec une manette standard activée, le stick gauche déplace le joueur, le droit tourne la caméra. Le bouton inférieur saute, le bouton gauche interagit et le bouton supérieur ouvre le sac. Les menus restent utilisables au pointeur. Le support tactile et les animations complexes sont à vérifier sur l’appareil visé.

## Programmer et tester

Dans **Logique**, sélectionne un objet source, un événement et des actions avec leurs cibles. Enregistre le graphe. Les règles restent éditables dans le panneau Actions. Dans **Scripts**, chaque objet reçoit un programme JavaScript ou Lua interprété par le moteur.

```js
rotate(1.3)
if (near(2)) { say("Bienvenue !") }
```

```lua
local amplitude = 0.35
bob(amplitude, 2)
if first then say("Bienvenue !") end
```

Clique sur **Vérifier**, puis **Appliquer**. Les variables locales sont recalculées à chaque image. Les fonctions sont limitées à celles indiquées dans l’éditeur. Les boucles, modules, appels réseau et API système ne sont pas disponibles. **F3** modifie le programme pendant un test solo. Les modifications appliquées restent sur l’objet au retour en édition. Les paquets de comportements contiennent des modèles de scripts. Relis un modèle importé avant de l’utiliser.

## Scènes, versions et export

- Nomme chaque scène différemment dans **Scènes**. Pour une transition, sélectionne la scène suivante dans **Après la victoire**. Compile le C de chaque scène avant de la quitter. Vérifie la transition en test solo. La progression d’aventure est propre à chaque scène.
- **Historique** conserve les étapes récentes et permet de créer des copies locales. Le stockage du navigateur peut être effacé. Conserve aussi un fichier **.wengine.json**. Ouvre les anciennes sauvegardes dans une copie.
- **Rendu** permet d’activer séparément l’eau réfléchissante, la brume, la profondeur de champ et le SSAO. Essaie les effets un à un. **Optimisation** affiche le coût de la scène, le LOD et la portée. Les massifs végétaux sont visuels. Les collisions nécessitent des objets placés.
- **Assistant** peut proposer un niveau, un motif ou un dialogue par mots-clés hors ligne. Le bouton IA nécessite Chrome compatible ou une API configurée. La correction envoie le code C au modèle choisi. Relis les propositions avant de les appliquer. Ne place aucune clé dans un projet partagé.
- **Publication** permet d’exporter en HTML, de produire un ZIP web installable ou de générer les projets Electron et Capacitor. Le fichier LIRE.txt de chaque ZIP détaille la suite. Sers le ZIP web décompressé dans un dossier HTTPS dédié. L’installation dépend du navigateur. Les projets Windows et Android doivent être compilés localement. Un GLB est une copie statique de la géométrie.
- Pour un salon à plusieurs, suis [le guide du relais](relais43/README.md). Le mode à deux par codes reste disponible. Les positions des participants en test sont indicatives. Les règles et la physique ne sont pas partagées.

[Consulter les 100 fonctions et leurs limites](FONCTIONS-4.3.md)

## Essayer la démo des lucioles

1. Dans le menu, ouvre **Démos → Démo Luciole**. Le ZIP contient aussi la scène dans `Exemples/Lucioles.wengine.json`.
2. Clique sur **Tester**, puis appuie sur **E**. La porte descend dans le sol. Avance avec **Z**, **W** ou **↑**, collecte les cinq lueurs et franchis l’anneau.
3. Reviens en édition avec **R**. Dans **Actions**, sélectionne **#123 · Ouvrir le passage**. Les trois événements associés à **E** lancent l’animation, jouent un accord et affichent une consigne.
4. Déplie **Animation · images clés**. Sélectionne la deuxième clé et passe son temps de 1,15 à 2 secondes. Clique sur **Aperçu**. Tu peux modifier la durée, la translation, la rotation et l’échelle de chaque clé.
5. Ouvre **Monde** pour changer l’heure et la météo. Dans **Jeu → Écran de départ et interface**, personnalise le titre, les consignes, le texte de victoire, l’accent, le chronomètre et le score. **Enregistrer** conserve le projet modifiable. **Exporter** crée un jeu HTML autonome.

## Musique et bruitages

Pour essayer immédiatement le son, ouvre la démo **Le passage des lucioles** ou choisis un modèle vide puis **Audio → Essayer un morceau et 3 bruitages**. Lance **Tester** et saute avec **Espace**. Les quatre MP3 originaux se trouvent aussi dans le dossier `Exemples/Audio` du ZIP.

### Créer une playlist

1. Dans **Audio → + Musique**, sélectionne un ou plusieurs MP3. Tu peux aussi les déposer dans **Musique de fond**. Utilise les flèches pour modifier l’ordre. La croix retire un titre de la liste et le garde dans la bibliothèque.
2. Choisis la répétition de toute la liste ou d’un titre, la lecture unique de la liste ou le mode aléatoire. Règle le fondu d’entrée. L’option **Jouer au lancement du niveau** est activée par défaut.
3. Dans **Bibliothèque**, choisis un fichier, écoute-le et ajuste son volume. Dans **Mixage**, règle le volume général, la musique et les effets séparément. Pendant le test, **P** suspend le jeu et le son. **N** coupe ou réactive le son, y compris dans le jeu exporté.

### Ajouter un bruitage

- Avec **+ Bruitage**, importe tes MP3. Dans **Bruitages du jeu**, choisis un fichier pour le saut, la réception, la collecte, un checkpoint, la réapparition ou la victoire. Le petit bouton de lecture permet d’écouter chaque effet.
- Pour une ambiance locale, ouvre **Son sur un objet**, choisis un objet et un son, puis **Associer et ouvrir les réglages**. Active **Boucle au démarrage** et **Volume selon la distance**. Règle la distance à laquelle le volume tombe à la moitié.
- Pour jouer un son en entrant dans une zone, sélectionne la zone puis **Actions → Ajouter un événement**. Choisis **Entrée dans la zone**, **Jouer un son** et le fichier. Tu peux également démarrer, changer ou arrêter la musique depuis un événement.
- En C, `play_audio(3)` joue le son numéro 3 de la bibliothèque, `play_music(0)` lance la liste, `play_music(1)` lance le titre numéro 1 et `stop_music()` arrête la musique. Adapte les numéros aux identifiants affichés dans **Audio**. Un exemple figure dans `Exemples/Audio/audio-example.c`.

Les MP3 sont conservés dans le projet et dans le jeu HTML exporté. Les autres formats dépendent du navigateur. Les fichiers volumineux augmentent la taille du projet et le temps de partage à deux. Utilisez tous les deux la version 4.5 et évitez de modifier la playlist simultanément.

## Hiérarchie et préfabriqués

La hiérarchie s’affiche à gauche sur grand écran. Sur un écran plus petit, elle se trouve dans **Scène**. Recherche un objet par son nom ou par son numéro, par exemple `#123`. Double-clique pour le cadrer.

- Utilise **Ctrl** ou **Maj + clic** pour sélectionner plusieurs objets. Les touches **1**, **2**, **3** et **4** activent la sélection, le déplacement, la rotation et la mise à l’échelle. Le repère **Axes · Monde** bascule vers les axes locaux.
- **Lier** relie les autres objets à l’objet actif. Dans la liste, le premier élément sélectionné dans l’ordre d’affichage devient le parent. Pour choisir exactement le parent d’un objet, utilise le champ **Parent** de son inspecteur. **Délier** sépare le groupe sélectionné.
- Les enfants suivent le parent pendant les transformations et les animations. En jeu, un cube dynamique obéit à la physique. **Verrouiller la pose** évite les transformations et la suppression accidentelles. Retrouve l’objet dans la liste pour le déverrouiller.
- **Poser au sol** ajuste la hauteur au terrain. **Ctrl+D** duplique la sélection et ses enfants. Le bouton **Supprimer** demande confirmation pour un groupe.
- Dans **Préfabriqués**, nomme le groupe et clique sur **Créer**. Clique sur son nom pour en placer une copie près du centre de la vue. Les références entre objets du même groupe sont réattribuées. Une référence vers un objet extérieur continue à viser cet objet. Chaque exemplaire est indépendant et conserve les réglages au moment de sa création. Le fichier du projet garde la bibliothèque.

## Événements sans code

Dans **Scène**, crée une **Zone** ou sélectionne un objet, puis ouvre **Actions → Événements**. Une règle associe une condition à une action, avec un délai facultatif. Plusieurs règles peuvent répondre au même événement. Les nouvelles zones sont visibles en édition et invisibles dans le jeu.

| Pour obtenir… | Réglage conseillé |
| --- | --- |
| Une porte interactive | Sélectionne un bloc statique et applique le mouvement **Porte**. Ajoute un événement **Touche E à proximité → Lancer l’animation**, cible **Cet objet** et coche **Une seule fois**. |
| Un trampoline | Sur une plateforme, crée **Contact avec la boîte → Faire rebondir le joueur**. Essaie une impulsion de 12 m/s. |
| Une cinématique | Sur une zone, crée **Entrée dans la zone → Passer à la caméra**. Choisis une caméra fixe. Ajoute une autre règle avec la même condition, **Revenir au joueur** et un délai de 3 secondes. |
| Un objectif de collecte | Sur une zone, crée **Score atteint → Afficher un message**, puis choisis le nombre de collectibles requis. |
| Une lampe à interrupteur | Crée une **Lumière**, puis sur l’interrupteur associe **Touche E à proximité → Allumer / éteindre** et choisis la lampe. |
| Un téléporteur | Crée une deuxième zone à destination. Sur la première, choisis **Entrée dans la zone → Téléporter le joueur** et cible la seconde. |

L’entrée, la sortie et la touche E utilisent un rayon autour de l’objet. **Contact avec la boîte** utilise ses dimensions. Pour plusieurs interactions à portée, **E** active l’objet éligible le plus proche. **Minuteur** répète une action à la période choisie, sauf si **Une seule fois** est coché.

## Animation et navigation

**Actions → Animation** propose cinq mouvements de départ. Le curseur parcourt la piste. **＋ Clé** insère une clé au temps choisi ou en ajoute une à la fin si une clé existe déjà à cet instant. Les décalages sont en mètres, les rotations en degrés et les échelles sont des multiplicateurs. La lecture peut être unique, en boucle ou en aller-retour, avec une interpolation douce. Désactive **Lecture au démarrage** pour choisir le déclencheur avec une règle. Les caméras fixes acceptent aussi les pistes.

Pour créer un personnage non joueur, sélectionne un objet statique indépendant, par exemple un modèle GLB. Dans **Actions → Agent de navigation**, choisis une patrouille, le suivi du joueur ou une patrouille qui passe en poursuite à portée de détection. Pour une patrouille, ajoute des étapes depuis la liste ou crée un **Repère vide** et déplace-le. L’agent revient à sa position de départ après le dernier point.

La recherche de chemin A* s’appuie sur une grille du terrain. L’agent contourne les boîtes statiques, suit les pentes et se dirige vers une case accessible proche de la destination. Il ne planifie pas les sauts, les étages superposés ou l’évitement entre agents. Le rayon libre sert à ménager une marge autour des obstacles. Évite de combiner navigation et piste de mouvement sur le même objet.

Dans **Actions → Corps physique**, règle la masse, la gravité, le frottement et le rebond des cubes dynamiques. Les cubes dynamiques entre eux utilisent des boîtes alignées sur les axes du monde. La capsule du joueur suit la géométrie des obstacles.

## Rendu, son et matériaux

- **Monde** règle l’ambiance, la teinte du ciel, la direction du soleil, la lumière ambiante, la portée du brouillard, la pluie, la neige et les lucioles. Une portée de 0 utilise les distances automatiques. Active le brouillard dans **Jeu** si besoin.
- L’étalonnage ajoute l’exposition, le contraste, la saturation et le vignettage. L’éclat lumineux dépend aussi du réglage dans **Jeu**.
- **Scène → Lumière** crée un repère invisible en jeu. Dans **Actions → Lumière et particules**, choisis une source ponctuelle ou un projecteur. Le projecteur vise vers le bas dans son repère local. Tourne l’objet pour le diriger. Le soleil projette les ombres. Chaque lumière supplémentaire augmente le travail du GPU.
- **Scène → Particules** ajoute un effet local. Tu peux aussi émettre des particules depuis un objet existant et personnaliser leur teinte, leur rayon et leur vitesse.
- **Scène → Matériau** donne accès à l’émission lumineuse, l’opacité, les ombres et les cartes PBR. Importe des cartes PNG ou JPEG de normales au format OpenGL, de rugosité (canal vert) ou de métal (canal bleu). Une carte en niveaux de gris convient aux deux derniers usages. Ces cartes suivent les UV de la géométrie. Le personnage importé conserve ses matériaux propres.
- **Copier** puis **Appliquer au groupe** reprend la texture générale et les propriétés du matériau sur la sélection. Les UV et les images définies face par face restent ceux des objets cibles.
- Dans **Actions → Source audio**, importe un son pris en charge par le navigateur, par exemple un MP3 ou WAV. Active la boucle de fond ou utilise **Jouer un son → Son de l’objet** sur la cible. La distance au joueur peut moduler le volume. Quatre sons synthétisés sont aussi proposés. Le son importé est intégré au projet et au jeu exporté.

## Diagnostiquer et sauvegarder

- **Outils** affiche le temps par image, les appels de rendu, le nombre de triangles et les textures GPU. Une résolution de 50 % ou 75 % réduit la charge graphique de cette session. **Analyser la scène** signale notamment les actions sans cible, pistes absentes et points de départ hors carte.
- Pendant le test, **P** met en pause ou reprend la simulation. Utilise **＋ 1 image** pour avancer de 1/60 s. Le panneau affiche les coordonnées, le journal des événements, les collisions et la vitesse de simulation. **R** restaure les transformations initiales.
- **Outils → Copie de secours** utilise un emplacement IndexedDB dans le navigateur. La sauvegarde automatique en solo est facultative. Elle attend environ 3,5 secondes après une modification. La copie dépend du navigateur, de l’adresse du site et de l’espace disponible. Son effacement ou la suppression des données du site la supprime. Télécharge régulièrement le projet avec **Ctrl+S**.
- L’API C ajoute `game_time()`, `on_ground()`, `play_clip(id)`, `play_tone(index)` (0 à 3), `launch_player(speed)` et `set_solid(id, solid)`. Les déclarations sont visibles dans **Code C → API du moteur**.

## Peindre des chemins

1. Clique sur **Peinture** dans la barre de gauche ou sur **Terrain → Peinture** dans la barre de droite. **Vue du dessus** cadre la carte. **Grille** permet de vérifier les distances pendant que tu peins.
2. Choisis **Terre**, **Pavés**, **Gravier**, **Herbe**, **Sable** ou **Bitume**. Pour une route, sélectionne **Bitume** et coche **Marquage central en pointillés**. Tu peux aussi choisir une couleur unie ou importer un **PNG / JPEG** comme motif répétable.
3. Règle la **largeur** du trait de 0,2 à 14 m. L’**opacité** permet de mélanger les revêtements. **Bords doux** règle le fondu sur les côtés. **Taille du motif** change la largeur d’une répétition sans modifier la largeur du chemin.
4. Avec le **Pinceau**, clique et fais glisser sur le sol. Avec **Ligne**, maintiens le clic au départ et relâche à l’arrivée. Tu peux aussi maintenir **Maj** au début d’un geste pour tracer une ligne droite.
5. La **Gomme** fait réapparaître le matériau d’origine. Pour retirer toute la peinture d’une zone, règle l’opacité à 100 % et les bords doux à 0 %. **Effacer la peinture** supprime tous les traits après confirmation, en conservant le sol et le relief.
6. Appuie sur **Échap** pendant le geste pour l’annuler. Une fois le bouton relâché, **Ctrl+Z** annule le trait et **Ctrl+Maj+Z** le rétablit en solo. Clique sur **Terminer** pour quitter la peinture et sur **Tester** pour parcourir la carte.

**Exemple jouable.** Dans le ZIP, ouvre `Exemples/Sentier.wengine.json`. Le chemin de terre monte vers cinq billes dorées et un anneau d’arrivée. Une petite allée rejoint le banc sur la gauche. Lance **Tester** et avance avec **Z**, **W** ou **↑**. Reviens dans l’éditeur avec **R** pour prolonger le sentier.

Les traits suivent les bosses et les creux du terrain. Ils sont indépendants des réglages UV du sol. Ils changent l’apparence de la carte sans modifier la hauteur, les collisions ou la vitesse de marche. Les objets et les murs conservent leurs matériaux. Les images utilisées par les traits sont intégrées à la sauvegarde et au jeu exporté.

La peinture conserve ses coordonnées en mètres quand la carte grandit. Réduire la carte coupe la peinture et le relief hors des limites après confirmation. Sur les cartes étendues, les détails très fins sont moins visibles. Pour partager un projet peint, utilisez tous les deux la version 4.5 et peignez à tour de rôle.

## Importer un décor avec ses couleurs

1. Dans **Scène**, règle **Géométrie** et **Images** avant de cliquer sur **Importer modèle**. Pour créer une vignette réutilisable, passe par **Assets → Imports**. Les mêmes réglages se trouvent sous **Formats et textures**.
2. Sélectionne un seul modèle avec ses fichiers associés en maintenant **Ctrl** ou **Cmd**. Tu peux aussi déposer ces fichiers sur la scène. Si ton navigateur autorise le dépôt de dossiers, dépose le dossier contenant le modèle et ses textures.
3. Lis le bilan d’import. Il affiche les triangles avant et après traitement, le nombre de matériaux et textures détectés et la taille du GLB intégré au projet. S’il manque une image, relance l’import avec le fichier indiqué. Dans **Scène**, la touche **F** cadre le décor sélectionné.

| Modèle | Fichiers à fournir |
| --- | --- |
| OBJ | Sélectionne le fichier .obj, le ou les .mtl et leurs images ensemble. Sans MTL, le Studio peut appliquer une image unique si le modèle contient un seul matériau et des UV. Les couleurs RGB par sommet sont lues. |
| FBX | Les images intégrées sont lues directement. Pour les textures externes, ajoute les images d’origine, en gardant leurs noms. |
| GLB et glTF | Un GLB avec images intégrées suffit. Pour un glTF, ajoute le .bin et les images référencés. Les décodeurs Draco et Meshopt sont intégrés. |
| PLY et STL | Les couleurs de sommets sont utilisées si elles existent. Les STL sont souvent dépourvus de couleur. |
| BLEND | Lance le convertisseur local 4.5 décrit plus bas. Utilise **Fichier → Données externes → Empaqueter les ressources** dans Blender, ou joins les images externes à ton .blend en les sélectionnant ensemble. Si des images ont le même nom, empaquette-les. |

**Exemples dans le ZIP** — essaie `Exemples/Imports/palette.fbx` seul ou sélectionne les trois fichiers du dossier `Exemples/Imports/OBJ`. Le premier exemple comporte deux teintes et une image intégrée. Le second associe un matériau coloré et un matériau texturé. `draco.glb` est une surface compressée.

### Alléger les gros maillages

Les décors statiques n’ont plus le plafond d’un million de triangles ni celui de 100 Mo. Les modes **Léger** (60 000), **Auto** (250 000 par défaut), **Détaillé** (600 000) et **Sur mesure** visent un nombre de triangles pour l’ensemble du décor. Les coutures, les contours et les groupes de matériaux peuvent empêcher d’atteindre la valeur exacte. **Originale** désactive la réduction. Le moteur regroupe les maillages statiques, les recentre et ajuste leur taille pour l’éditeur.

Le réglage **Images** limite le grand côté des images à 1 024, 2 048 ou 4 096 pixels, ou conserve les dimensions d’origine. Commence avec **Léger** et **1 024 px** si tu poses beaucoup de copies. Le navigateur doit quand même décoder le fichier source. Si la mémoire manque, convertis le modèle en GLB ou simplifie-le dans Blender avant l’import.

### Préparer les matériaux

Les décors sont convertis en maillages statiques au format GLB. Les matériaux standards peuvent conserver la couleur, les normales, la rugosité, le métal, l’émission et l’occlusion ambiante. Les deux premiers jeux de coordonnées UV sont pris en charge à l’import. Les transformations manuelles de l’éditeur UV s’appliquent au premier jeu.

Les fichiers absents, les shaders spécifiques à un moteur et les graphes de nœuds procéduraux ne sont pas reconstruits automatiquement. Dans Blender, prépare les textures en images avec la fonction de cuisson (*Bake*), relie-les au shader Principled BSDF et exporte en GLB pour le transfert le plus fiable.

### Retoucher un matériau

Sélectionne le décor et ouvre **Scène → Matériaux du modèle**. Choisis un matériau dans la liste pour régler sa teinte ou clique sur **Changer l’image** pour corriger uniquement cette partie. Le bouton **Image d’origine** retire ce remplacement. **Aspect d’origine** rétablit les matériaux de l’import. Le bloc **Matériau** sous cette liste agit sur tout l’objet. Si l’image est étirée, ouvre **Éditeur UV**.

Les retouches sont conservées dans le projet et le jeu HTML. **GLB de l’import** télécharge le modèle préparé au moment de l’import, avant tes retouches. Conserve aussi ton fichier source. L’import de décors produit un maillage statique. Pour un avatar animé, passe par **Personnage**. Les matériaux procéduraux complexes, les shaders spécifiques à Blender et les images KTX2 doivent être convertis en textures compatibles, par exemple PNG ou JPEG. Le navigateur ne récupère pas les ressources externes sur Internet.

## Grands modèles et sauvegardes

L’import de **personnages** garde ses limites de 100 Mo et 2 millions de sommets. Le convertisseur local accepte un fichier **.blend** de 512 Mo maximum. Au-delà, exporte en GLB depuis Blender. Ici, 1 Mo correspond à 1 048 576 octets.

**Le Studio ne fixe aucune limite en Mo pour le projet complet.** Tu peux enregistrer, rouvrir, partager et exporter des projets de grande taille. Le navigateur, la mémoire vive et l’espace disque de ton appareil déterminent ce qui peut être traité. Pour le partage en direct, utilise la version 4.5 des deux côtés.

Pour les gros fichiers, si ton navigateur propose l’écriture directe, choisis le dossier de destination lorsque la fenêtre d’enregistrement s’ouvre. Laisse l’onglet ouvert jusqu’à la fin de l’écriture. Sinon, le navigateur peut créer une copie temporaire locale avant le téléchargement. Prévois alors assez d’espace pour cette copie et le fichier final. Si l’espace temporaire est plein, attends trois minutes après le dernier téléchargement et réessaie.

Un modèle binaire de 100 Mo occupe environ 133 Mo dans le fichier JSON. Les copies d’une même ressource partagent ses données. **Enregistrer** indique la taille du projet après sauvegarde. Les nouveaux fichiers `.wengine.json` contiennent un index de lecture. Le jeu HTML exporté reste autonome et utilise une section séparée pour chaque ressource.

Les maillages détaillés et les textures décompressées consomment de la mémoire dans le navigateur. Si le jeu ralentit, réduis la taille des textures et simplifie les parties peu visibles du modèle. Tu peux conserver les fichiers originaux séparément.

## Démarrer

Décompresse le ZIP et ouvre **`index.html`** dans un navigateur de bureau avec WebGL 2. Le fichier HTML contient tout le Studio. Si tu as téléchargé uniquement le HTML, tu peux l’ouvrir directement.

**Essaie les UV.** Clique sur **Ouvrir un projet** et choisis `Exemples/Atelier-UV.wengine.json` dans le ZIP. Sélectionne **Mur en briques** et augmente son échelle X. Les briques gardent leur taille. Sélectionne ensuite **Caisse SIO**, ouvre **Éditeur UV** et clique sur le dessus de la caisse pour régler le bois indépendamment du logo. Les deux objets figurent aussi dans **Mes décors**.

**Essaie le niveau jouable.** Clique sur **Ouvrir un projet**, choisis `Exemples/Clairiere.wengine.json`, puis clique sur **Tester**. Avance avec **Z**, **W** ou **↑**. Ramasse les cinq billes dorées et entre dans l’anneau en haut de la colline. Appuie sur **R** pour revenir à l’éditeur.

Pour un nouveau projet, choisis l’un des quatre modèles.

| Modèle | Scène de départ |
| --- | --- |
| **Essential** | Un sol plat et le personnage au centre. |
| **Classic Template** | Le personnage, un mur et trois cubes rouges avec physique. |
| **Platform Template** | Un petit parcours de saut en cubes rouges et gris. |
| **Carte sur mesure** | Un sol vide, de 8 à 200 m par axe, avec un départ au centre. L’affichage du joueur dans l’éditeur est facultatif. |

Le panneau **Scène** contient les objets, les caméras et leurs propriétés. Sélectionne un objet, puis utilise les outils de gauche pour le déplacer, le redimensionner, le tourner ou le dupliquer. **+ Caméra** crée une caméra fixe à partir de la vue actuelle. Le menu **Vue en jeu** permet de choisir cette caméra ou une vue du personnage, y compris pendant le test.

| Commande | Action |
| --- | --- |
| **R** | Basculer entre l’éditeur et le mode test. |
| **ZQSD**, **WASD** ou **flèches** | Déplacer le personnage en mode test. |
| **Maj** et **Espace** | Courir et sauter. |
| **N** | Couper ou réactiver le son en jeu. |
| **V** et **T** | Changer de caméra et réapparaître pendant le test. |
| **Ctrl+D** | Dupliquer l’objet sélectionné. |
| **Ctrl+Z** ou **Ctrl+Maj+Z** | Annuler ou rétablir une modification en solo. |
| **Échap** | Terminer le placement ou la sculpture, ou libérer la souris en test. |
| **M** | Revenir au menu des modèles. |

**Enregistrer** télécharge un projet modifiable `*.wengine.json`, avec sa scène, ses ressources importées et son code. **Ouvrir** recharge ce projet. **Exporter** génère un jeu HTML autonome jouable hors ligne.

## Modifier les UV

1. Sélectionne le mur ou l’objet. Ouvre **Éditeur UV** à gauche ou **Scène → Matériau → Éditer les UV**.
2. Sur un bloc, un mur ou une plateforme rectangulaire, choisis **Toutes les faces** pour poser une image de base. Pour personnaliser un côté, clique dessus dans l’aperçu 3D ou choisis-le dans **Surface active**. Utilise **Image de la face** pour importer un PNG ou un JPEG sur ce côté. **Hériter** reprend l’image de base. **Copier partout** applique l’image et les réglages de la face active aux six côtés.
3. Dans la vue 2D, fais glisser le cadre pour déplacer le motif ou ses coins pour le déformer. La molette zoome et le clic droit déplace la vue. Active **Grille** ou maintiens **Maj** pendant le déplacement pour avancer par pas de 0,05 UV. **Cadrer** ramène les points à l’écran.
4. Ajuste les axes U et V, le décalage, la rotation ou les miroirs. Fais tourner l’objet dans l’aperçu 3D pour vérifier les raccords.
5. Clique sur **Appliquer** pour valider l’ensemble ou **Annuler** pour revenir au réglage initial. En solo, **Ctrl+Z** annule l’ensemble de la modification après validation.

### Éviter les textures étirées

**Conserver la taille du motif** adapte la répétition aux dimensions de la surface. Cette option est active par défaut lors du premier import d’une image sur un bloc ou un sol sans réglages UV. Avec des facteurs de 1 × 1, le motif fait un mètre de haut et respecte le rapport largeur/hauteur de l’image. Un PNG de 512 × 256 px se répète donc cinq fois sur un mur de 10 m de large et dix fois sur un mur de 20 m.

Pour une affiche ou un logo qui doit toujours occuper toute une face, décoche cette option et règle les deux répétitions à 1. Les anciennes scènes conservent leurs répétitions d’origine. Tu peux activer le mode métrique sur ces objets dans **Matériau**.

### Régler un modèle importé

Conserve **UV du modèle** pour utiliser le dépliage d’origine ou choisis une projection plane **XY**, **XZ** ou **ZY**. Sur les modèles comptant au plus 15 000 coordonnées UV, **Modifier les sommets** permet de déplacer les points directement. Les points superposés se déplacent ensemble. Changer de projection efface ces déplacements individuels.

Les six images indépendantes sont réservées aux blocs rectangulaires du Studio. Pour un maillage complexe, prépare les coutures et le dépliage dans ton logiciel 3D avant l’import. L’apparence du joueur se règle dans **Personnage**.

## Animer un écran avec les UV

1. Dans le ZIP, ouvre **Exemples/Panneau-anime.wengine.json** ou sélectionne ton objet puis **Éditeur UV**.
2. Sur un cube, choisis une face. Sur une télévision importée, choisis le matériau de la dalle dans **Matériau à animer**. Si la dalle partage le matériau du boîtier, attribue-lui un matériau distinct dans Blender avant l’export.
3. Coche **Animation de texture / Diaporama** puis **Ajouter des images**. Sélectionne au moins deux PNG ou JPEG. Utilise les flèches pour les réordonner et **×** pour retirer une image.
4. Choisis la durée de chaque image entre 0,1 et 3 600 secondes. La valeur initiale est de 3 secondes. Pour une image unique sur toute la face, décoche **Conserver la taille du motif** et règle les répétitions à 1.
5. Vérifie l’aperçu puis clique sur **Appliquer**. Les images bouclent dans l’éditeur, le test et le jeu HTML. En test, la pause suspend le défilement. Décoche la case pour retrouver le matériau fixe en gardant la liste. **Annuler** ferme sans modifier le projet.

## Ajouter tes propres décors

- Ouvre **Assets** dans la barre gauche. Choisis **Modèles préfaits** pour les arbres, rochers et autres décors, ou **Imports** pour ta collection.
- Utilise **Importer un modèle** ou dépose les fichiers directement dans le panneau. **Renommer** modifie le nom de la vignette et des futurs exemplaires. Valide avec Entrée. Les objets déjà placés gardent leur nom.
- Glisse une vignette sur le sol ou le dessus d’un objet. L’aperçu translucide indique la position. Le placement respecte le pas de la grille. Clique sur la vignette si tu veux placer plusieurs copies. Échap termine cet outil.
- **Ajouter la sélection** crée une vignette à partir d’un bloc ou décor de la scène, avec ses matériaux, son diaporama et ses réglages de collision.
- Tu peux aussi ouvrir **Décors → Mes décors → ＋ Importer** et suis les étapes de la section [Importer un décor avec ses couleurs](#importer-un-décor-avec-ses-couleurs).
- Pour réutiliser un objet déjà dans la scène avec ses textures et ses UV, sélectionne-le puis clique sur **Scène → ＋ Ajouter à mes décors**.
- Clique sur une vignette, règle la taille et la rotation, puis clique sur le terrain pour placer chaque exemplaire. Clique sur **Terminer** pour reprendre l’édition. Chaque exemplaire reste modifiable séparément. Règle la collision dans **Scène**.
- La bibliothèque contient jusqu’à 60 éléments par projet. Retirer une vignette laisse les objets déjà placés dans la scène. **Enregistrer** conserve la bibliothèque dans le projet. Le jeu HTML exporté inclut uniquement les décors placés.

## Ouvrir un ancien projet

Utilise **Ouvrir un projet** avec ton fichier `.wengine.json`. Le Studio reconnaît les projets 3.x, 4.0, 4.1, 4.2, 4.3 et 4.4 et complète les réglages absents. La démo Sentier de la version 3.9 peut servir de test de migration. Les versions antérieures du Studio risquent de supprimer les données propres à la 4.5 si tu y réenregistres ton projet.

Garde ton original et enregistre la première copie 4.5 sous un autre nom. Les images et modèles réutilisés sont désormais regroupés dans le fichier, ce qui réduit les doublons. Les anciens éditeurs peuvent ne pas lire cette nouvelle sauvegarde. Un jeu HTML exporté est destiné à être joué. Garde toujours le fichier JSON pour continuer à éditer la scène.

## Importer ton personnage

1. Clique sur **Personnage** dans la barre de gauche, puis sur **Importer mon personnage**. Tu peux aussi ouvrir **Jeu → Apparence du personnage**.
2. Choisis un modèle de **100 Mo** et **2 millions de sommets** au maximum. Essaie `Exemples/Silex.glb`, le robot animé fourni dans le ZIP. Le fichier est intégré au projet lors de la sauvegarde.
3. Ajuste la **hauteur visuelle**, le **décalage vertical** et l’**orientation**. Clique sur **Cadrer** pour le voir de près. Utilise **Tourner de 180°** s’il se déplace à reculons.
4. Si le modèle contient des animations, choisis **Automatique**, un clip précis ou **Aucune**. Le mode automatique reconnaît notamment les noms Idle, Walk, Run et Jump. Utilise de préférence des animations sur place. Vérifie le résultat avec **Tester**.
5. Pour retrouver le modèle d’origine, clique sur **Revenir à la capsule**. La collision du joueur reste une capsule de 1,60 m de hauteur et 0,35 m de rayon, quelle que soit l’apparence.

Privilégie un **GLB** autonome avec textures et animations intégrées. Dans Blender, exporte en glTF 2.0 au format **glTF Binary (.glb)**. Les fichiers FBX peuvent aussi contenir des animations. Pour le personnage, les images doivent être intégrées au modèle. Le format OBJ donne un maillage statique. Tu peux appliquer une image au personnage depuis **Scène → Matériau**.

## Choisir la taille de la carte

Ouvre **Jeu → Dimensions de la carte**. Choisis un format ou saisis une largeur sur l’axe X et une profondeur sur l’axe Z entre 8 et 200 m. Clique sur **Redimensionner**. Le sol, la grille et leurs limites physiques se mettent à jour. Les objets gardent leurs coordonnées. **Cadrer la carte** affiche la vue d’ensemble et les dimensions sont enregistrées dans le projet et le jeu exporté.

Avec **Carte sur mesure**, choisis les dimensions avant de commencer. Le personnage peut rester caché dans l’éditeur. Il apparaît en mode test. Si tu réduis la taille d’une carte sculptée, la partie du relief située au-delà des nouvelles limites est supprimée après confirmation.

## Dessiner le paysage

- **Relief** dans la barre de gauche ouvre les pinceaux **Colline**, **Montagne**, **Creuser**, **Lisser** et **Aplanir**. Règle le rayon et la force, puis clique ou fais glisser sur le sol. Repasse sur un sommet pour le rehausser. Aplanir utilise la hauteur du premier clic. L’altitude est limitée à −12 m et +50 m par rapport au sol initial.
- **Vue du dessus** aide à tracer une crête. En vue orbitale, maintiens le bouton droit pour tourner la vue ou le bouton du milieu pour déplacer la caméra. Zoome avec la molette. Les couleurs de sol remplacent la texture du sol.
- **Décors** propose un chêne, un sapin, un rocher, un buisson, des fleurs, des champignons, une clôture, un banc et un panneau. Règle la taille et la rotation ou active la variation aléatoire. Clique pour poser chaque exemplaire, puis sur **Terminer** pour modifier le dernier objet dans **Scène**.
- Le personnage et les décors posés au sol suivent les déformations du terrain. Les objets solides utilisent leur maillage pour le contact avec la capsule. Tu peux désactiver la collision dans **Scène**. Le projet JSON et le jeu HTML exporté conservent le relief et les décors.

## Utiliser l’assistant IA

Ouvre **IA**, choisis le moteur, le modèle et le type d’aide, puis décris ce que tu veux faire. L’assistant peut proposer un script C, éclaircir une erreur ou suggérer un parcours. Tu peux inclure la scène actuelle et, sur demande, le code C et les diagnostics.

- **IA intégrée à Chrome** — utilise le modèle local sur un Chrome de bureau compatible. Le navigateur peut télécharger son modèle au premier lancement. [Compatibilité du navigateur](https://developer.chrome.com/docs/ai/prompt-api)
- **OpenAI · GPT** — [Clés de l’API OpenAI](https://platform.openai.com/api-keys).
- **Anthropic · Claude** — [Clés de la console Claude](https://platform.claude.com/settings/keys).
- **Google · Gemini** — [Clés de Google AI Studio](https://aistudio.google.com/apikey).

Les trois services en ligne nécessitent une **clé API personnelle**. Des frais peuvent s’appliquer. Si un modèle est indisponible sur ton compte, choisis **Autre modèle…** et saisis un identifiant autorisé. Un abonnement à une application de chat ne garantit pas de crédits API.

Saisis ta clé uniquement sur une copie de confiance. La requête et le contexte coché sont envoyés directement au fournisseur choisi. Le Studio garde la clé dans le champ de l’onglet et l’efface si tu changes de fournisseur, quittes la page ou cliques sur **Effacer la clé**. La clé est exclue des fichiers de projet, du jeu exporté et des échanges avec l’invité. Ne publie jamais de clé dans le dépôt GitHub ou le code du jeu.

Quand une réponse contient un script complet, **Ouvrir le script dans Code C** permet de le relire, de le compiler et de le tester dans la scène.

## Programmer en C

Dans **Code C**, clique sur **Exemple** pour charger un script de départ. Le Studio compile le C en WebAssembly avec Clang. Une connexion Internet est nécessaire pour charger le compilateur.

Définis `game_start(void)` pour initialiser le jeu, puis `game_update(float dt)` pour mettre à jour sa logique. `dt` représente le temps écoulé en secondes. Les déclarations de l’API sont fournies par le moteur et consultables dans le panneau **Code C**.

```c
void game_start(void) {
    hud("Bienvenue !");
}

void game_update(float dt) {
    if (object_exists(3)) {
        rotate_y(3, dt);
    }
}
```

L’identifiant **3** correspond à un cube du modèle **Classic Template**. Après un changement de code, clique sur **Compiler**, puis sur **Tester**.

## Importer des ressources

- **PNG et JPEG** — sélectionne un objet et utilise **Importer PNG / JPEG** dans **Matériau**. Chaque image peut peser jusqu’à 24 Mo. Le Studio réduit les images dont le grand côté dépasse 2 048 px en conservant leurs proportions. Le filtrage pixelisé reste disponible.
- **GLB, glTF, OBJ, FBX, PLY et STL** — utilise **Scène → Importer modèle** avec les fichiers associés.
- **BLEND** — utilise le convertisseur local disponible sous **Scène → Formats compatibles**. Il nécessite Python 3 et Blender et convertit le fichier en GLB sur ta machine. Utilise uniquement des fichiers de confiance.

Pour un fichier HTML ouvert directement depuis ton ordinateur, démarre le convertisseur avec la commande suivante.

```sh
python convertisseur-blender.py
```

Depuis GitHub Pages, précise l’origine de ton site. Remplace `compte` par ton nom d’utilisateur. Si l’adresse de ton site se termine par `/nom-du-depot/`, transmets seulement `https://compte.github.io` au convertisseur.

```sh
python convertisseur-blender.py https://compte.github.io
```

Laisse le convertisseur tourner, sélectionne le fichier `.blend` dans le Studio, puis clique sur **Convertir le .blend**. Autorise l’ouverture de la fenêtre locale si le navigateur la bloque. Pour indiquer manuellement où Blender est installé, ajoute `--blender` suivi du chemin de son exécutable à la commande.

## Collaborer à deux

1. Les deux personnes utilisent la version 4.5 et ouvrent **Collaboration en direct** dans le panneau droit.
2. L’hôte ouvre le projet à partager, choisit **Modification** ou **Lecture seule**, puis clique sur **Créer une invitation** et transmet le code.
3. L’invité colle le code, clique sur **Accepter l’invitation** et transmet le code de réponse à l’hôte.
4. L’hôte colle la réponse et clique sur **Valider la réponse**. Il peut changer le droit de l’invité pendant la session.

Les codes des versions 3.x ne permettent pas de rejoindre la 4.5. Crée une invitation pour chaque nouvelle session. Évite également de modifier en même temps les composants d’un même objet ou les réglages du monde. Les deux personnes reçoivent le personnage, les réglages UV, la bibliothèque de décors et le relief avec le projet. Évitez de régler les UV du même objet en même temps. Un trait est envoyé après le relâchement du bouton. Peignez et sculptez à tour de rôle. Deux traits de peinture simultanés peuvent se remplacer, comme deux modifications du relief. La première transmission des gros modèles peut prendre plusieurs minutes. Les deux navigateurs utilisent WebRTC et conservent les ressources déjà transmises pour éviter de les renvoyer à chaque ajustement. Certains réseaux nécessitent un relais TURN. Les paramètres du relais se trouvent sous **Connexion TURN** et doivent être renseignés avant de créer ou d’accepter une invitation. Enregistre le projet en JSON avant de quitter la session pour conserver les modifications.

## Publier sur GitHub Pages

1. Décompresse le ZIP. Utilise le fichier `index.html` de la version 4.5 pour remplacer l’ancien.
2. Ajoute `index.html` et ce `README.md` à la racine de ton dépôt. Le convertisseur Python est téléchargeable depuis l’éditeur. Tu peux aussi ajouter `convertisseur-blender.py` au dépôt si tu veux le distribuer séparément.
3. Dans les réglages du dépôt, ouvre **Settings → Pages**. Dans **Build and deployment**, sélectionne **Deploy from a branch**, puis ta branche principale et **/ (root)**. Clique sur **Save**.
4. Une fois la publication terminée, ouvre l’adresse affichée sous **Pages**. Pour un dépôt de projet, elle suit généralement la forme `https://compte.github.io/nom-du-depot/`.

GitHub Pages ouvre directement le fichier HTML. Les démos Luciole et Course sont intégrées dans le HTML. Les dossiers d’exemples et le guide sont facultatifs. Le logo transparent `SIO-Wengine-logo.png` est fourni séparément pour tes créations. Il est également intégré à `index.html` pour le menu, le bouton d’accueil et l’icône de l’onglet. Les projets locaux ne sont pas publiés automatiquement.

## Crédits

SIO-Wengine par Tommiche. Rendu 3D avec Three.js et compilation C dans le navigateur avec wasm-clang.

- [Three.js](https://threejs.org/)
- [wasm-clang](https://github.com/binji/wasm-clang)
