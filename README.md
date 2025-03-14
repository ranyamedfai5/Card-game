# Alice in Memoryland

## Description
**Alice in Memoryland** est un jeu de mémoire où les joueurs doivent faire correspondre des paires de cartes en retournant deux cartes à la fois. Le jeu propose plusieurs niveaux de difficulté, avec un chronomètre et un score qui augmente à chaque paire correspondante trouvée.

## Fonctionnalités
- Choisissez un pseudo et un temps de jeu.
- Faites correspondre les paires de cartes pour passer au niveau suivant.
- Une fois que le joueur a retourné toutes les cartes d'un niveau, un nouveau niveau plus compliqué est généré. 
- Si vous trouvez toutes les paires dans le temps imparti, vous gagnez !

## Développement
- `GameContext.js` gère l'état global du jeu, il est  utilisé dans 
                   les autres composants pour accéder à l'état global du jeu (par exemple, le pseudo, le niveau, le score, etc.) et déclencher des actions via un reducer .

- `GameCards.js` gère l'affichage et la logique d'un jeu de mémoire, 
                 incluant la génération des cartes, la gestion des clics, le suivi du temps et du score, ainsi que la progression entre les niveaux. Il utilise le contexte du jeu pour maintenir l'état global et réagir aux actions du joueur.

- `Card.js` Ce composant représente une carte individuelle du jeu. 
            Il affiche une image de carte retournée ou la face de la carte en fonction de l'état.

- `App.js`: C'est le menu là où l'on gère l'état du jeu à l'aide d'un 
            useReducer avec un contexte partagé (GameContext) pour permettre une gestion centralisée de l'état du jeu. L'application permet à l'utilisateur de saisir un pseudo et de définir un temps pour la partie avant de commencer. Elle initialise le jeu, gère la progression entre les niveaux et affiche le composant GameCards une fois que le jeu est lancé. 
-`fichier.css`: Les fichiers CSS sont utilisés pour styler  
                l'interface utilisateur du jeu, en veillant à ce que les éléments visuels (comme les cartes, les boutons, le pseudo, etc.) soient correctement alignés et esthétiques. 

## Auteur
Nom: MEDFAI  
Prénom: Ranya