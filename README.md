# GPT-Wengine Studio 3.5

Éditeur de jeux 3D dans le navigateur. Construis un niveau, règle le personnage et les caméras, puis écris la logique de ton jeu en C. La version 3.5 permet d’importer son personnage, de sculpter le terrain et de placer neuf décors. Claude et Gemini rejoignent les assistants disponibles.

## Démarrer

Décompresse le ZIP et ouvre **`index.html`** dans un navigateur de bureau avec WebGL 2. Le fichier HTML contient tout le Studio. Si tu as téléchargé uniquement le HTML, tu peux l’ouvrir directement.

**Essaie le niveau fourni dans le ZIP.** Clique sur **Ouvrir un projet**, choisis `Exemples/Clairiere.wengine.json`, puis clique sur **Tester**. Avance avec **Z**, **W** ou **↑**. Ramasse les cinq billes dorées et entre dans l’anneau en haut de la colline. Appuie sur **R** pour revenir à l’éditeur.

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
| **V** et **T** | Changer de caméra et réapparaître pendant le test. |
| **Ctrl+D** | Dupliquer l’objet sélectionné. |
| **Ctrl+Z** ou **Ctrl+Maj+Z** | Annuler ou rétablir une modification en solo. |
| **Échap** | Terminer le placement ou la sculpture, ou libérer la souris en test. |
| **M** | Revenir au menu des modèles. |

**Enregistrer** télécharge un projet modifiable `*.wengine.json`, avec sa scène, ses ressources importées et son code. **Ouvrir** recharge ce projet. **Exporter** génère un jeu HTML autonome jouable hors ligne.

## Importer ton personnage

1. Clique sur **Personnage** dans la barre de gauche, puis sur **Importer mon personnage**. Tu peux aussi ouvrir **Jeu → Apparence du personnage**.
2. Choisis un modèle de **15 Mo** et **600 000 sommets** au maximum. Essaie `Exemples/Silex.glb`, le robot animé fourni dans le ZIP. Le fichier est intégré au projet lors de la sauvegarde.
3. Ajuste la **hauteur visuelle**, le **décalage vertical** et l’**orientation**. Clique sur **Cadrer** pour le voir de près. Utilise **Tourner de 180°** s’il se déplace à reculons.
4. Si le modèle contient des animations, choisis **Automatique**, un clip précis ou **Aucune**. Le mode automatique reconnaît notamment les noms Idle, Walk, Run et Jump. Utilise de préférence des animations sur place. Vérifie le résultat avec **Tester**.
5. Pour retrouver le modèle d’origine, clique sur **Revenir à la capsule**. La collision du joueur reste une capsule de 1,60 m de hauteur et 0,35 m de rayon, quelle que soit l’apparence.

Privilégie un **GLB** autonome avec textures et animations intégrées. Dans Blender, exporte en glTF 2.0 au format **glTF Binary (.glb)**, sans compression Draco. Les fichiers FBX peuvent aussi contenir des animations. Le Studio ne charge pas les fichiers de textures externes. Le format OBJ et le passage par le convertisseur .blend donnent un maillage statique. Tu peux appliquer une image au personnage depuis **Scène → Matériau**.

## Choisir la taille de la carte

Ouvre **Jeu → Dimensions de la carte**. Choisis un format ou saisis une largeur sur l’axe X et une profondeur sur l’axe Z entre 8 et 200 m. Clique sur **Redimensionner**. Le sol, la grille et leurs limites physiques se mettent à jour. Les objets gardent leurs coordonnées. **Cadrer la carte** affiche la vue d’ensemble et les dimensions sont enregistrées dans le projet et le jeu exporté.

Avec **Carte sur mesure**, choisis les dimensions avant de commencer. Le personnage peut rester caché dans l’éditeur. Il apparaît en mode test. Si tu réduis la taille d’une carte sculptée, la partie du relief située au-delà des nouvelles limites est supprimée après confirmation.

## Dessiner le paysage

- **Relief** dans la barre de gauche ouvre les pinceaux **Colline**, **Montagne**, **Creuser**, **Lisser** et **Aplanir**. Règle le rayon et la force, puis clique ou fais glisser sur le sol. Repasse sur un sommet pour le rehausser. Aplanir utilise la hauteur du premier clic. L’altitude est limitée à −12 m et +50 m par rapport au sol initial.
- **Vue du dessus** aide à tracer une crête. En vue orbitale, maintiens le bouton droit pour tourner la vue ou le bouton du milieu pour déplacer la caméra. Zoome avec la molette. Les couleurs de sol remplacent la texture du sol.
- **Décors** propose un chêne, un sapin, un rocher, un buisson, des fleurs, des champignons, une clôture, un banc et un panneau. Règle la taille et la rotation ou active la variation aléatoire. Clique pour poser chaque exemplaire, puis sur **Terminer** pour modifier le dernier objet dans **Scène**.
- Le personnage et les décors posés au sol suivent les déformations du terrain. Les objets solides utilisent des boîtes de collision. Tu peux désactiver la collision dans **Scène**. Le projet JSON et le jeu HTML exporté conservent le relief et les décors.

## Utiliser l’assistant IA

Ouvre **Assistant IA**, choisis le moteur, le modèle et le type d’aide, puis décris ce que tu veux faire. L’assistant peut proposer un script C, éclaircir une erreur ou suggérer un parcours. Tu peux inclure la scène actuelle et, sur demande, le code C et les diagnostics.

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

- **PNG et JPEG** — sélectionne un objet et utilise **Importer PNG / JPEG** dans **Matériau**. Tu peux régler la répétition de la texture et activer le filtrage pixelisé.
- **OBJ et FBX** — utilise **Scène → Importer modèle**. L’import est limité au maillage statique et aux coordonnées UV. Applique tes textures depuis l’inspecteur.
- **BLEND** — utilise le convertisseur local disponible sous **Scène → Formats compatibles**. Il nécessite Python 3 et Blender et convertit le maillage en OBJ sur ta machine.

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

1. Les deux personnes utilisent la version 3.5 et ouvrent **Collaboration en direct** dans le panneau droit.
2. L’hôte ouvre le projet à partager, choisit **Modification** ou **Lecture seule**, puis clique sur **Créer une invitation** et transmet le code.
3. L’invité colle le code, clique sur **Accepter l’invitation** et transmet le code de réponse à l’hôte.
4. L’hôte colle la réponse et clique sur **Valider la réponse**. Il peut changer le droit de l’invité pendant la session.

Les deux personnes reçoivent le personnage, les décors et le relief avec le projet. Un trait est envoyé après le relâchement du bouton. Sculptez à tour de rôle, car deux modifications simultanées du relief peuvent se remplacer. Les modifications transitent directement entre les deux navigateurs via WebRTC. Certains réseaux nécessitent un relais TURN. Les paramètres du relais se trouvent sous **Connexion TURN** et doivent être renseignés avant de créer ou d’accepter une invitation. Enregistre le projet en JSON avant de quitter la session pour conserver les modifications.

## Publier sur GitHub Pages

1. Décompresse le ZIP. Utilise le fichier `index.html` de la version 3.5 pour remplacer l’ancien.
2. Ajoute `index.html` et ce `README.md` à la racine de ton dépôt. Le convertisseur Python est téléchargeable depuis l’éditeur. Tu peux aussi ajouter `convertisseur-blender.py` au dépôt si tu veux le distribuer séparément.
3. Dans les réglages du dépôt, ouvre **Settings → Pages**. Dans **Build and deployment**, sélectionne **Deploy from a branch**, puis ta branche principale et **/ (root)**. Clique sur **Save**.
4. Une fois la publication terminée, ouvre l’adresse affichée sous **Pages**. Pour un dépôt de projet, elle suit généralement la forme `https://compte.github.io/nom-du-depot/`.

GitHub Pages ouvre directement le fichier HTML. Le dossier `Exemples` est facultatif. Les projets locaux ne sont pas publiés automatiquement.

## Crédits

GPT-Wengine par Tommiche. Rendu 3D avec Three.js et compilation C dans le navigateur avec wasm-clang.

- [Three.js](https://threejs.org/)
- [wasm-clang](https://github.com/binji/wasm-clang)
