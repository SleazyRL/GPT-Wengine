# Salon SIO-Wengine 4.3

Ce serveur Node.js est facultatif. Le mode à deux par codes WebRTC fonctionne indépendamment du salon. Le salon envoie les modifications, le chat et les positions au serveur. Il ne chiffre pas le contenu de bout en bout. Utilise uniquement un relais et des participants de confiance.

## Essai sur la même machine

Avec Node.js 20 ou plus récent, lance les commandes suivantes dans le dossier du relais.

```sh
npm install
npm start
```

Dans un autre terminal, place-toi dans le dossier contenant le fichier index.html du studio et lance `python3 -m http.server 3000 --bind 127.0.0.1`. Ouvre deux fois http://127.0.0.1:3000/. Choisis une scène et ouvre **F2 → Équipe**.

1. L’hôte utilise `ws://127.0.0.1:8787`, choisit le droit des invités puis clique sur **Créer un salon**.
2. L’hôte copie le lien et le transmet en privé. Le code à 32 caractères donne accès au salon. Il expire au départ de l’hôte.
3. Chaque invité ouvre le lien, choisit Essential, puis **F2 → Équipe → Rejoindre**. Il vérifie l’adresse du serveur avant de confirmer. L’opération remplace son projet ouvert.
4. Cliquez sur **Enregistrer** avant de quitter. Les changements sur un même réglage peuvent se remplacer. Éditez le terrain, les réglages de l’Atelier ou le code C à tour de rôle.

Le créateur d’un salon garde son onglet ouvert. Les invitations sont limitées à 16 connexions simultanées par salon, hôte compris. Le serveur traite des messages de 64 Mio maximum, y compris les ressources encodées. Pour les gros projets, privilégie les fichiers locaux. Le jeu en test affiche les positions des autres joueurs connectés en test. La progression, les règles et la physique s’exécutent localement.

## Entre deux ordinateurs

GitHub Pages héberge le Studio HTML. Fais tourner le relais sur un serveur Node distinct avec un reverse proxy HTTPS qui transmet les connexions WebSocket à **127.0.0.1:8787**. Utilise une adresse publique **wss://** munie d’un certificat valide. localhost pointe vers l’ordinateur de chaque participant et ne permet pas de joindre un ami à distance.

- La variable **SIO_ORIGINS** contient la liste exacte des origines autorisées séparées par une virgule. Exemple pour un dépôt GitHub Pages, `https://ton-pseudo.github.io` sans chemin ou barre finale.
- **SIO_HOST** vaut 127.0.0.1 et **PORT** vaut 8787 par défaut. Laisse le serveur derrière le proxy. Configure les limites de connexions et le stockage sur l’hébergeur.
- Configure les comptes avant d’ouvrir l’accès sur Internet. Sans comptes, tout visiteur de l’origine autorisée peut créer un salon. Les sauvegardes et le catalogue sont alors désactivés.

## Comptes privés sur ton serveur

L’administrateur crée un compte par personne. Exemple sous Linux avec un dossier privé hors du dépôt.

```sh
umask 077
mkdir -p "$HOME/sio-prive"
export SIO_USERS="$HOME/sio-prive/comptes.json"
export SIO_DATA="$HOME/sio-prive/donnees"
node compte.cjs alice
node compte.cjs bob
export SIO_ORIGINS=https://ton-pseudo.github.io
npm start
```

Transmets chaque clé à son titulaire en privé. Le serveur conserve une empreinte de la clé aléatoire. Ne dépose ni les clés, ni le fichier de comptes, ni les sauvegardes sur GitHub. Redémarre le relais après modification du fichier de comptes. Un redémarrage déconnecte les salons actifs.

Dans **Équipe**, indique le compte et sa clé avant de créer ou rejoindre un salon. **Sauvegarder en ligne** écrit une copie privée sur le disque du serveur. **Partager un modèle** rend la scène active accessible à tous les comptes du même relais. Un nom identique écrase la copie précédente. Clique sur un nom pour télécharger sa copie puis quitte le salon et ouvre le fichier reçu. Utilise un volume persistant avec sauvegardes. Les fichiers sont lisibles par l’administrateur.

Ce relais vise un petit groupe. Il ne gère ni inscription publique, ni récupération de clé, ni historique distant, ni modération. Pour révoquer un accès, retire le compte du fichier et redémarre le serveur.
