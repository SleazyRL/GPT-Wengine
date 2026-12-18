# Relais de course de SIO-Wengine 4.5

Ce serveur permet à 20 navigateurs de participer à la même course. Le mode solo et les temps locaux fonctionnent sans serveur. Le relais de collaboration de l’éditeur se trouve dans un dossier distinct.

## Essayer sur un ordinateur

1. Installe Node.js 20 ou plus récent. La bibliothèque WebSocket `ws` est fournie avec sa licence dans le ZIP.
2. Dans un terminal ouvert dans ce dossier, lance `node server.cjs`. Si tu as supprimé `node_modules`, lance d’abord `npm install --omit=dev`.
3. Ouvre deux fenêtres avec le même fichier **Course.html**, puis clique sur **Jouer**. Attribue deux pseudos différents et ouvre **Jouer en ligne**.
4. Dans les deux fenêtres, indique `ws://127.0.0.1:3033`. Autorise le réseau local si le navigateur te le demande pour cet essai.
5. Le premier joueur choisit **Créer un salon** et donne le code à six caractères aux autres. Ils choisissent **Rejoindre**. L’hôte vérifie les noms et clique sur **Lancer la course**.
6. Pendant la partie, maintiens **Tab** pour consulter les temps. Pour une nouvelle manche, appuie sur **B** et crée un nouveau salon.

## Jouer à distance

GitHub Pages héberge les fichiers statiques. Déploie séparément ce dossier chez un hébergeur Node.js compatible avec les connexions WebSocket durables. Configure `HOST` sur `0.0.0.0` dans cet environnement et laisse le service fournir `PORT`. La commande de démarrage est `node server.cjs`. Utilise le certificat HTTPS de l’hébergeur et l’adresse publique **wss://** de son service. N’inscris aucune clé privée dans le projet.

Renseigne l’adresse dans **F2 → Course → Grille et règles → Adresse du relais** puis exporte le jeu. Les joueurs peuvent également la saisir avant de rejoindre le salon. Ils doivent avoir la même version exportée du circuit. La grille se remplit automatiquement, même si le départ au contact est activé pour le solo.

## Limites

Les salons sont privés par code et temporaires. Le relais conserve les pseudos et les résultats en mémoire pendant la manche. Il diffuse les positions et calcule les temps à partir du départ du serveur et de la réception des arrivées. Le réseau peut donc influencer les temps. La présence d’un joueur à l’arrivée est déclarée par son navigateur. Cette version est conçue pour jouer entre amis et ne fournit pas de protection anti-triche.

Chaque navigateur simule ses obstacles localement. Les autres coureurs apparaissent sous forme de capsules colorées avec leur pseudo. Ils peuvent se traverser. Les résultats personnels du navigateur restent disponibles en solo. Lorsque le dernier joueur quitte le salon, le serveur le supprime.
