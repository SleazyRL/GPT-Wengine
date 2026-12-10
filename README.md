# GPT-Wengine Studio 3.3

Éditeur de jeux 3D dans le navigateur. Construis un niveau, règle le personnage et les caméras, puis écris la logique de ton jeu en C. La version 3.3 ajoute l’import de modèles FBX et Blender ainsi qu’un mode de collaboration à deux.

## Démarrer

Ouvre `GPT-Wengine-Studio.html` dans un navigateur avec WebGL 2, puis choisis un modèle de départ.

| Modèle | Scène de départ |
| --- | --- |
| **Essential** | Un sol plat et le personnage au centre. |
| **Classic Template** | Le personnage, un mur et trois cubes rouges avec physique. |
| **Platform Template** | Un petit parcours de saut en cubes rouges et gris. |

Le panneau **Scène** contient les objets, les caméras et leurs propriétés. Sélectionne un objet, puis utilise les outils de gauche pour le déplacer, le redimensionner, le tourner ou le dupliquer. **+ Caméra** crée une caméra fixe à partir de la vue actuelle. Le menu **Vue en jeu** permet de choisir cette caméra ou une vue du personnage, y compris pendant le test.

| Commande | Action |
| --- | --- |
| **R** | Basculer entre l’éditeur et le mode test. |
| **ZQSD**, **WASD** ou **flèches** | Déplacer le personnage en mode test. |
| **Maj** et **Espace** | Courir et sauter. |
| **V** et **T** | Changer de caméra et réapparaître pendant le test. |
| **Ctrl+D** | Dupliquer l’objet sélectionné. |

**Enregistrer** télécharge un projet modifiable `*.wengine.json`, avec sa scène, ses ressources importées et son code. **Ouvrir** recharge ce projet. **Exporter** génère un jeu HTML autonome jouable hors ligne.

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

1. Les deux personnes ouvrent **Collaboration en direct** dans le panneau droit.
2. L’hôte ouvre le projet à partager, choisit **Modification** ou **Lecture seule**, puis clique sur **Créer une invitation** et transmet le code.
3. L’invité colle le code, clique sur **Accepter l’invitation** et transmet le code de réponse à l’hôte.
4. L’hôte colle la réponse et clique sur **Valider la réponse**. Il peut changer le droit de l’invité pendant la session.

Les modifications transitent directement entre les deux navigateurs via WebRTC. Certains réseaux nécessitent un relais TURN. Les paramètres du relais se trouvent sous **Connexion TURN** et doivent être renseignés avant de créer ou d’accepter une invitation. Enregistre le projet en JSON avant de quitter la session pour conserver les modifications.

## Publier sur GitHub Pages

1. Renomme `GPT-Wengine-Studio.html` en `index.html`.
2. Ajoute `index.html` et ce `README.md` à la racine de ton dépôt. Le convertisseur Python est téléchargeable depuis l’éditeur. Tu peux aussi ajouter `convertisseur-blender.py` au dépôt si tu veux le distribuer séparément.
3. Dans les réglages du dépôt, ouvre **Settings → Pages**. Dans **Build and deployment**, sélectionne **Deploy from a branch**, puis ta branche principale et **/ (root)**. Clique sur **Save**.
4. Une fois la publication terminée, ouvre l’adresse affichée sous **Pages**. Pour un dépôt de projet, elle suit généralement la forme `https://compte.github.io/nom-du-depot/`.

GitHub Pages publie directement le fichier HTML.

## Crédits

GPT-Wengine par Tommiche. Rendu 3D avec Three.js et compilation C dans le navigateur avec wasm-clang.

- [Three.js](https://threejs.org/)
- [wasm-clang](https://github.com/binji/wasm-clang)
