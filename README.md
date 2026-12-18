# SIO-Wengine Studio 4.5

Crée des jeux 3D dans ton navigateur, sculpte tes cartes, importe tes modèles et programme en C ou avec des événements visuels.  
Travaille seul ou en équipe, teste tes quêtes, puis exporte ton jeu en HTML.

## Tester la version 4.5

Ouvre **index.html** puis **Démos → Démo Course** pour modifier *Le sprint des nuages*. **Démo Luciole** ouvre *Le passage des lucioles*. Les quatre modèles de départ restent disponibles.

- **Assets → Imports** ajoute un modèle à ta collection. Renomme sa miniature et glisse-la sur le sol ou une plateforme. **Modèles préfaits** donne accès aux décors intégrés.
- **Éditeur UV → Animation de texture / Diaporama** fait défiler des images par face ou par matériau. Ouvre **Exemples/Panneau-anime.wengine.json** pour voir un écran qui alterne deux images toutes les trois secondes.
- **F2 → Course → Caméras** affiche le trajet et le cadrage. Déplace le curseur pour vérifier un mouvement ou clique sur **Aperçu**.
- Pour jouer directement, ouvre **Exemples/Course.html**. En multijoueur, les joueurs attendent dans le salon jusqu’au clic de l’hôte sur **Lancer la course**. Maintiens **Tab** pendant la course pour afficher les résultats.

- **Actions → Événements de course** regroupe la grille de 20 places, les blocs de départ et d’arrivée, les plans de caméra et les records.
- **Scène → Collision du maillage** permet de désactiver la collision des nouveaux modèles. Les anciens objets conservent leurs réglages.
- **Monde → Ciel panoramique et HDRI** propose deux ciels intégrés et accepte HDR, JPEG, PNG et WebP.
- Le mode solo est autonome. Pour courir à plusieurs, utilise le [relais de course](course-server/README.md) fourni avec le ZIP. GitHub Pages peut héberger les pages HTML. Le serveur de course tourne séparément.

## Découvrir l’Atelier

Ouvre `index.html`, choisis un modèle et utilise **F2** ou le bouton **Atelier**. Pour essayer les quêtes, ouvre `Exemples/Lagon.wengine.json`, lance **Tester → Jouer**, appuie sur **E** puis sur **I** et fabrique une potion. Le dossier contient aussi le jeu autonome `Lagon.html`.

Le [guide](GUIDE.md) explique les commandes. Le [bilan des 100 fonctions](FONCTIONS-4.3.md) précise les limites de chaque outil. Pour GitHub Pages, dépose le fichier **index.html** à la racine du dossier publié. Les exemples et la documentation sont facultatifs.

## Collaborer dans l’éditeur par lien

Cette option nécessite le [relais Node.js fourni](relais43/README.md) hébergé séparément. Le mode à deux par codes est décrit plus bas.

1. L’hôte ouvre **F2 → Équipe**, renseigne l’URL **wss://** de son relais et choisit le droit des invités. Il clique sur **Créer un salon → Copier le lien** et le partage en privé.
2. Chaque invité ouvre le lien, choisit **Essential**, puis **F2 → Équipe**. Il vérifie l’adresse du serveur, renseigne son compte si nécessaire et clique sur **Rejoindre**. La scène de l’hôte remplace le projet ouvert.
3. Enregistrez avant de quitter. Le salon se ferme au départ de l’hôte. Les pseudos, messages et données du projet transitent par le relais.

## Ajouter des sons et de la musique

Dans **Audio**, choisis **+ Musique** pour créer une liste de lecture et **+ Bruitage** pour importer des effets. Associe-les au saut, à la collecte ou à la victoire dans **Bruitages du jeu**. Pour essayer les quatre MP3 fournis, ouvre un modèle de départ et clique sur **Audio → Essayer un morceau et 3 bruitages**, puis sur **Tester**. La touche **N** coupe ou réactive le son.

## Importer un décor

Utilise **Assets → Imports** pour conserver le décor ou **Scène → Importer modèle** pour le placer directement. Sélectionne le modèle et ses fichiers associés. Pour un OBJ, ajoute le MTL et les images. Pour un FBX ou un glTF, ajoute les images externes et le fichier BIN éventuel. Le GLB peut embarquer les textures. Le format .blend exige Blender et le convertisseur Python fourni. Empaquette les ressources ou joins les images au modèle. Convertis les matières procédurales en images dans Blender avant l’export. Le mode **Auto** vise 250 000 triangles. Choisis **Originale** pour garder toutes les faces. Le [guide](GUIDE.md) détaille les réglages, les formats et la personnalisation des matériaux.

## Comment se rejoindre à deux

Ouvrez tous les deux **SIO-Wengine 4.5**. L’hôte ouvre le projet à partager. L’invité peut choisir le modèle **Essential** pour entrer dans l’éditeur. En mode édition, ouvrez **Collaboration en direct** en bas du panneau de droite.

### 1. L’hôte envoie l’invitation

1. Dans **Droit invité**, choisis **Modification** pour travailler à deux ou **Lecture seule** pour montrer le projet.
2. Clique sur **Créer une invitation**, puis sur **Copier le code**.
3. Envoie ce code à ton ami par message privé et garde l’onglet ouvert.

### 2. L’invité renvoie sa réponse

1. Enregistre ton travail si nécessaire. Le projet de l’hôte remplacera celui qui est ouvert dans ton éditeur.
2. Colle le code reçu dans **Invitation ou réponse reçue**, clique sur **Accepter l’invitation** et confirme.
3. Clique sur **Copier le code** sous **Code à transmettre**. Renvoie ce **nouveau code** à l’hôte.

### 3. L’hôte valide la réponse

Colle le code de réponse dans **Invitation ou réponse reçue**, puis clique sur **Valider la réponse**. Attendez que le projet apparaisse chez l’invité. En mode modification, le panneau affiche **Connecté · Modification à deux**.

> **Pour garder votre travail**, cliquez sur **Enregistrer** avant de quitter la session. Peignez et sculptez le terrain à tour de rôle pour éviter qu’un tracé en remplace un autre.

### Si la connexion reste bloquée

Vérifiez que vous utilisez tous les deux la version 4.5, quittez la session et créez une nouvelle invitation. Les codes 3.x sont incompatibles. Si le réseau bloque la connexion directe, ouvrez **Connexion TURN (facultatif)** et renseignez l’URL, l’identifiant et le mot de passe fournis par votre service TURN **avant** de créer ou d’accepter l’invitation.

---

Créé par **Tommiche** avec [Three.js](https://threejs.org/), [meshoptimizer](https://github.com/zeux/meshoptimizer), [Draco](https://github.com/google/draco) et [wasm-clang](https://github.com/binji/wasm-clang).
