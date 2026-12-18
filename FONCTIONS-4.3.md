# SIO-Wengine 4.3 · Les 100 fonctions

Ce bilan couvre les fonctions nouvelles et celles reprises des versions précédentes. Les nombres décrivent le périmètre de la version. Ils ne représentent pas un nombre de tests réussis.

**Disponible** indique une fonction utilisable dans le périmètre décrit. **Partiel** indique ce qui reste à faire. **Expérimental** demande une vérification avec tes fichiers ou ton matériel. **Sous condition** dépend d’un modèle IA compatible ou du relais décrit dans [le guide du serveur](relais43/README.md).

**Disponible** 38 · **Expérimental** 11 · **Partiel** 40 · **Sous condition** 11

## Décors et terrain

| N° | Fonction | État | Où la trouver et limites |
|---:|---|---|---|
| 1 | Génération par graine | Disponible | Terrains contient le biome, le nombre de décors et la graine. |
| 2 | Biomes et forêts | Disponible | Prairie, alpages, archipel, dunes et toundra. Les massifs sont visuels. |
| 3 | Eau, rivières et cascades | Partiel | Plan d’eau animé, rubans de rivière et particules. La nage concerne le plan d’eau. |
| 4 | Routes courbes | Disponible | Clique plusieurs points dans Tracés, choisis la largeur et la surface. |
| 5 | Grottes et tunnels | Partiel | Tunnel modulaire. Le terrain à hauteur unique ne permet pas de creuser une grotte. |
| 6 | Jour, nuit et météo | Disponible | Rendu propose un cycle et de la pluie progressive. Le panneau Monde propose aussi la neige. |
| 7 | Constructions modulaires | Disponible | Cabane, arche, tunnel, escalier, pont et clôture composés de pièces éditables. |
| 8 | Herbe animée | Disponible | Active Herbe animée dans Terrains. |

## Image et lumière

| N° | Fonction | État | Où la trouver et limites |
|---:|---|---|---|
| 9 | Reflets | Partiel | Reflets temps réel sur le plan d’eau. Les autres surfaces utilisent notamment l’environnement HDR. |
| 10 | Brume volumétrique | Expérimental | Échantillonnage de la profondeur en 16 pas. Peut coûter cher sur mobile. |
| 11 | Ombres réglables | Disponible | Qualité par profil et réglages par objet. |
| 12 | Occlusion ambiante | Disponible | SSAO avec rayon réglable dans Rendu. |
| 13 | Matériaux PBR et relief | Partiel | Cartes et déplacement selon la texture. La finesse dépend du maillage. |
| 14 | Éditeur de shaders | Partiel | Chaîne réordonnable d’opérations prédéfinies dans Matériaux. |
| 15 | Profondeur de champ et flou | Partiel | Mise au point réglable. La traînée temporelle simule le flou de mouvement. |
| 16 | Environnement HDRI | Disponible | Import .hdr Radiance dans Rendu. |
| 17 | Particules | Disponible | Émetteurs du panneau Monde et bouton dans Rendu. |
| 18 | Profils graphiques | Disponible | Low, Medium, High et Ultra. Essaie Low sur un ordinateur peu puissant. |

## Personnage

| N° | Fonction | État | Où la trouver et limites |
|---:|---|---|---|
| 19 | Clips externes | Expérimental | GLB ou FBX. Les noms et les orientations des os doivent correspondre. |
| 20 | Animation du squelette | Expérimental | Rotation par os et clés temporelles, puis création d’un clip. |
| 21 | Mélange des animations | Partiel | Transitions automatiques entre repos, marche, course et saut pour les clips reconnus. |
| 22 | Chute articulée | Expérimental | Active l’option puis appuie sur G. Contraintes simplifiées avec collision au sol sur squelette importé. |
| 23 | Escalade | Partiel | Espace près des boîtes statiques. Les prises ne sont pas animées individuellement. |
| 24 | Accroupi, glissade, double saut | Disponible | Active chaque capacité dans Personnage. C, Maj + C et deux sauts successifs. |
| 25 | Natation | Partiel | Flottabilité et remontée sur le plan d’eau général. |
| 26 | Tenues et accessoires | Partiel | Couleur, hauteur, chapeau, sac et auréole. Pour une tenue complète, importe le modèle habillé. |
| 27 | Pieds sur le relief | Expérimental | Correction des articulations de la jambe sur les squelettes avec os de pied reconnus. |

## Systèmes de jeu

| N° | Fonction | État | Où la trouver et limites |
|---:|---|---|---|
| 28 | Quêtes principales et annexes | Disponible | Définis le nom, l’objet ou score, la cible et la récompense. |
| 29 | Inventaire | Disponible | I ouvre le sac. Glisse les objets pour les ranger. |
| 30 | Fabrication | Partiel | Une recette configurable par scène. |
| 31 | Dialogues à choix | Disponible | Deux réponses par interaction et une récompense configurable. |
| 32 | Économie et boutique | Disponible | Prix d’achat, vente et monnaie du joueur. |
| 33 | Vie, endurance et XP | Disponible | Jauges, sprint, dégâts, soins et récompenses. |
| 34 | Arbre de compétences | Partiel | Trois talents prédéfinis liés par des prérequis. |
| 35 | Véhicules | Partiel | E permet de monter ou descendre. Conduite simplifiée, sans suspension ni simulation des roues. |
| 36 | Mécanismes | Disponible | Interrupteur, porte, plateforme et ascenseur dans Objets. |
| 37 | Progression locale | Partiel | F6 et F7 gardent le sac, les quêtes, les talents, la vie, la monnaie et la position. La physique et les scripts ne sont pas enregistrés. |

## Programmation

| N° | Fonction | État | Où la trouver et limites |
|---:|---|---|---|
| 38 | Programmation visuelle | Partiel | Graphe vertical à embranchements événement → actions. Les nœuds ont des rôles prédéfinis. |
| 39 | JavaScript et Lua | Partiel | Interpréteur restreint aux commandes du jeu, expressions, variables locales et conditions. |
| 40 | Aide à la saisie | Partiel | Suggestions de fonctions et vérification de syntaxe. Pas de coloration complète. |
| 41 | Débogage | Partiel | Arrêt au premier appel du script, pause et pas de simulation. Pas de point d’arrêt par ligne. |
| 42 | Scripts par objet | Disponible | Sélectionne un objet, écris le script et clique sur Appliquer. |
| 43 | Bibliothèque de scripts | Disponible | Exemples pour mouvement, message, rebond et animation. |
| 44 | Extensions | Partiel | Paquets de comportements .sio.json. Les extensions natives ne sont pas prises en charge. |
| 45 | Modification en test | Partiel | F3 échange à chaud les scripts JS et Lua en test solo. Recompile le C en édition. |

## Éditeur

| N° | Fonction | État | Où la trouver et limites |
|---:|---|---|---|
| 46 | Panneaux mobiles | Partiel | Atelier déplaçable et redimensionnable, inspecteur repliable. Pas d’ancrage arbitraire. |
| 47 | Explorateur | Disponible | Dossiers, filtres et recherche dans Fichiers. |
| 48 | Aperçu de ressources | Partiel | Vignettes rendues en 3D pour les décors. Aperçu sonore pour les pistes. |
| 49 | Sélection rectangulaire | Disponible | Édition puis trace un rectangle dans la vue 3D. Sélection par centre projeté. |
| 50 | Vues de travail | Partiel | Dessus, face, côté et perspective. Les trois premières conservent une projection perspective. |
| 51 | Mesure | Disponible | Distance entre centres et différence XYZ. |
| 52 | Raccourcis | Partiel | Sept commandes supplémentaires peuvent recevoir une lettre ou un chiffre. |
| 53 | Historique | Disponible | Retour aux états récents en solo, jusqu’à 32 étapes. |
| 54 | Scènes multiples | Disponible | Scènes vides, copies et imports. Transition après victoire par nom de scène. |

## Interface du joueur

| N° | Fonction | État | Où la trouver et limites |
|---:|---|---|---|
| 55 | Placement visuel | Disponible | Glisse les éléments sur la maquette de l’onglet Interface. |
| 56 | Menu personnalisé | Disponible | Titre, consigne, illustration et bouton Jouer. |
| 57 | Jauges | Disponible | Vie et endurance, couleur et position. |
| 58 | Mini-carte | Disponible | Relief, eau, routes et positions des objets. |
| 59 | Écran de chargement | Partiel | Image et barre indéterminée pendant les transitions entre scènes. |
| 60 | Boutons animés | Partiel | Survol et interactions sur les commandes proposées par le moteur. |
| 61 | Manette | Expérimental | Gamepad API, déplacement, vue, saut et interaction. Dépend du navigateur et du périphérique. |
| 62 | Tactile | Expérimental | Boutons directionnels, saut, action et sac. Test sur appareil physique à prévoir. |

## Cinématique et audio

| N° | Fonction | État | Où la trouver et limites |
|---:|---|---|---|
| 63 | Cinématique | Disponible | Capture des plans de caméra et lecture au démarrage. |
| 64 | Chronologie | Partiel | Durée, son et texte par plan, interpolation et raccourci Échap. |
| 65 | Secousses | Disponible | Effet sur les réceptions et les dégâts. |
| 66 | Réverbération | Expérimental | Convolution Web Audio appliquée aux bruitages compatibles. |
| 67 | Bruits de pas | Partiel | Pistes distinctes pour le sol et les plateformes. |
| 68 | Musique adaptative | Partiel | Deux pistes déclenchées selon le déplacement du joueur. |
| 69 | Sous-titres | Disponible | Texte des plans et réponses des dialogues. |

## Performances

| N° | Fonction | État | Où la trouver et limites |
|---:|---|---|---|
| 70 | Niveaux de détail | Expérimental | Simplification des géométries distantes en tâche de fond. |
| 71 | Chargement progressif | Partiel | Activation par lots et libération des instances GPU éloignées pour la végétation. Le projet est lu en entier. |
| 72 | Objets masqués | Expérimental | Test d’occultation derrière les boîtes et distance maximale. |
| 73 | Compression WebP | Disponible | Publication compresse la texture principale importée si le résultat est plus petit. |
| 74 | Instanciation | Disponible | Lots de végétation de 16 mètres. |
| 75 | Profilage | Partiel | FPS, soumission CPU, appels, triangles, ressources GPU et mémoire JS quand disponible. Le temps GPU réel manque. |
| 76 | Éclairage précalculé | Partiel | Ombres sur les sommets du sol depuis les boîtes statiques. Recalcule après déplacement. |
| 77 | Détection des maillages lourds | Disponible | Les huit plus lourds sont classés par nombre de triangles. |

## Assistants et personnages non joueurs

| N° | Fonction | État | Où la trouver et limites |
|---:|---|---|---|
| 78 | Création de niveau par consigne | Sous condition | IA du navigateur ou API configurée. Un générateur par mots-clés est disponible hors ligne. |
| 79 | Modifications validées | Sous condition | L’assistant affiche une proposition limitée et attend la validation avant application. |
| 80 | Correction C | Sous condition | Le modèle propose une source de remplacement. Relis et compile manuellement. |
| 81 | Textures générées | Sous condition | Motif pixel art de huit cases par côté, quatre couleurs. Une version procédurale locale existe. |
| 82 | PNJ assistés par IA | Partiel | Création de dialogues dans l’éditeur. Les réponses en jeu sont préécrites. |
| 83 | Comportements visuels | Partiel | Événements, règles et navigation. Pas d’arbre de comportement général. |
| 84 | Évitement | Partiel | Navigation sur grille autour des obstacles statiques. |

## Travail en équipe

| N° | Fonction | État | Où la trouver et limites |
|---:|---|---|---|
| 85 | Édition à plusieurs | Sous condition | WebRTC à deux ou salon WebSocket jusqu’à 16 connexions. Le test du salon a utilisé trois clients. |
| 86 | Lien d’invitation | Sous condition | Salon avec code aléatoire. Chaque invité doit confirmer la connexion. |
| 87 | Présence | Sous condition | Repères des pointeurs projetés sur le sol et capsules en test. |
| 88 | Discussion | Sous condition | Messages de salon en mémoire, jusqu’à 60 affichés. |
| 89 | Retour à une version | Disponible | Copies IndexedDB sur cet appareil dans Historique. Pas d’historique centralisé. |
| 90 | Jeu en ligne | Partiel | Présence et positions en test partagé seulement. Le jeu exporté est solo et les états de jeu ne sont pas synchronisés. |
| 91 | Comptes | Sous condition | Création par l’administrateur du relais et clé privée. Aucun service hébergé fourni. |
| 92 | Sauvegardes sur serveur | Sous condition | Copies manuelles sur le disque du relais configuré. Prévoir un stockage persistant. |

## Formats et distribution

| N° | Fonction | État | Où la trouver et limites |
|---:|---|---|---|
| 93 | Import ZIP | Disponible | Modèle et fichiers associés, sélection du modèle si plusieurs sont présents. |
| 94 | DAE, 3DS et USDZ | Expérimental | Import expérimental des géométries statiques. Les matériaux complexes peuvent nécessiter une conversion GLB. |
| 95 | Windows | Partiel | Génération d’un projet Electron à compiler. Aucun EXE construit ou signé ici. |
| 96 | Android | Partiel | Génération d’un projet Capacitor à compiler dans Android Studio. Aucun APK construit ici. |
| 97 | Export GLB | Partiel | Instantané des géométries visibles. Certaines textures de sol, effets, scripts et personnages ne sont pas transférés. |
| 98 | Catalogue partagé | Sous condition | Modèles accessibles aux comptes du même relais, sans place de marché publique. |
| 99 | Partage de modèles | Disponible | Fichier de scène réutilisable ou copie locale depuis Scènes. |
| 100 | Installation sur ordinateur | Partiel | Paquet web avec manifeste et cache hors ligne pour le jeu exporté. Installation selon le navigateur et HTTPS. |
