# T4

- Nom du groupe : JavaScript Wizards (JSW)
- Membres du groupe : Mélissa Wanner, Florian Schmuck, Clément Chrétien, et Juliette Jean
- Liens vers les évaluations T4 :
  - [lien du formulaire d'évaluation de Fella Bennounas: ](./Evaluations/evaluation-Fella_Bennounas.md)
  - [lien du formulaire d'évaluation d'Yvann Dublanc--Soubigou: ](./Evaluations/evaluation-Yvann_Dublanc--Soubigou.md)
  - [lien du formulaire d'évaluation de Liam Guilleux--Riff : ](./Evaluations/evaluation-Liam_Guilleux--Riff.md)
  - [lien du formulaire d'évaluation de Maxime Malys : ](./Evaluations/evaluation-Maxime_Malys.md)
  - [lien du formulaire d'évaluation de Romert Payasli : ](./Evaluations/evaluation-Romert_Payasli.md)
  - [lien du formulaire d'évaluation de Guillaume Simon : ](./Evaluations/evaluation-Guillaume_Simon.md)
  - [lien du formulaire d'évaluation de Nils Wilhelm : ](./Evaluations/evaluation-Nils_Wilhelm.md)

## Présentation du projet

### Opération : Ice Station

*Opération : Ice Station* est un jeu de simulation de création de station de recherches en Antarctiques, avec différentes mission d’architecture visant à construire une série de stations autosuffisantes, capables de mener des recherches scientifiques à bien, tout en maintenant un équilibre entre le bien être des équipes scientifiques, leur sécurité dans un milieu hostile et la protection d’un écosystème fragile.

### Captures d'écran

![capture d'écran de la page d'accueil du jeu : ](./ecran_d_accueil.png)
![capture d'écran de la page de jeu ](./ecran_de_jeu.png)

### Procédures d'installation et d'exécution

**tl;dr;** Le jeu est hebergé ici: [https://ois.flo-x.fr](https://ois.flo-x.fr/)

Le jeu est hébergé sur un système distribué sur plusieurs serveurs avec plusieurs points de présence permettant la mise en cache en périphérie du contenu.

**(NON RECOMMANDÉ)**: Si vous souhaitez utiliser le projet localement:
1. Installez les dépendances (NodeJS et NPM) selon votre plateforme
2. Clonez ce repo: `git clone git@git.unistra.fr:t4-6jzs8jr5/t4.git && cd t4/ois-app`
3. Installez les modules npm: `npm i --include=dev`
4. Lancez le serveur "dev": `npm run dev`

## Cahier des charges

### Objectif pédagogique

**Comprendre les enjeux scientifiques, humains et environnementaux liés à l’implantation et à la gestion d’une station de recherche en Antarctique, un milieu extrême hostile.**

### Objectifs pédagogiques avancés 

**1. Comprendre l’environnement de l'Antarctique**

  Identifier les caractéristiques géographiques, climatiques et les contraintes de vie liées à ce milieu extrême et isolé.

**2. Relever les défis techniques et logistiques**

  Analyser les enjeux de conception, de construction et de gestion durable d'une station scientifique en Antarctique.

**3. Explorer les dimensions humaines**

  Comprendre les impacts psychologiques, culturels et sociaux de la vie en communauté dans un environnement isolé et multiculturel.

#### Références

[lien de la version numérique du livre de Giulia Foscari : Antarctic Resolution](https://antarctic-resolution.org/)\
[lien du flyer de présentation de la station Concordia](https://institut-polaire.fr/wp-content/uploads/2021/06/Flyer_Concordia.pdf)

### Description des fonctionnalités

#### Déroulement d'une partie

- Chaque tour représente une année.
- À chaque validation de vos actions, le jeu simule le passage d’une année pour évaluer l’impact de vos choix (construction, logistique, bien-être, écologie…).
- La difficulté augmente à chaque manche.
- Vous pouvez revenir sur les installations précédentes pour les améliorer selon de nouvelles contraintes (augmentation du personnel, baisse de budget…).
- Vous avez 4 indicateurs qui évolueront automatiquement tout au long de votre partie : 
  - Le bien-être des habitants,
  - La sécurité des habitants,
  - Le respect écologique,
  - L'efficacité des équipes scientifique et technique 

**Création des stations**

*1re station : Sentinelle*

- Vous intégrez plusieurs composants architecturaux disponibles selon votre budget, répartis entre les modules : hygiène, repos, loisirs, technique, métiers.
- Chaque action influence vos jauges : bien-être, sécurité, écologie, à vous de faire preuve d’ingéniosité pour atteindre vos objectifs !
- Une fois vos choix validés, une année passe et un bilan est affiché :
  - Soyez attentif lors du compte-rendu, car les critères de la station peuvent avoir évolué (ajouts de personnelles au sein de la station, modification des missions effectués, midofications du budget alloué, ...).
- Fin de la première manche : vous débloquez la deuxième station !

*2e station : Pinguini*

- Nouvelle station, nouveau cahier des charges : réalisez vos plans de la même manière que lors de la création de la première station.
- Votre première station *Sentinelle* reçoit un budget de maintenance : vérifiez si le cahier des charges a été modifié au cours de l’année, et ajustez vos plans si nécessaire.
- Lors de la validation de la partie, un compte-rendu annuel vous est fourni pour les deux stations : analysez-le avec attention pour apporter les bonnes améliorations !

*3e station : Aurorion*

- Cette ultime station validera l’ensemble des compétences que vous avez acquises au fil du jeu.
- Comme pour les deux premières stations, réalisez les plans de cette dernière en vous appuyant sur son cahier des charges.
- N’oubliez pas vos deux premières stations : elles ont, elles aussi, probablement besoin d’être rénovées !
- Lors de la validation de la partie, un compte-rendu vous est présenté. Vous pouvez alors choisir d’arrêter le jeu… ou de continuer !

*Poursuite du jeu :*

- Vous pouvez continuer le jeu en modifiant, au fil des années, les plans de vos stations.
- Chaque année, les besoins des stations, leurs missions et le nombre de personnes présentes évoluent. À vous de continuer à les maintenir aux normes !

#### Interface

**Bandeau supérieur :**

- Bouton “*Opération : Ice Station*” : Fin de la partie en cours et retour à l’accueil
- Boutons de navigation par station : une station débloquée par tour
- Bouton “*→ Prochaine année*” : permet de valider les actions et passer à l’année suivante 

**Bandeau récapitulatif (statique) :**

- Nom de la station
- Indicateurs clés en pourcentage : bien-être, sécurité, respect de l’écologie et l'éfficacité des équipes scientifique et technique
  - Calcul des indicateurs : 
    - Pour chaque manche, le joueur a 100 points dans la catégorie bien-etre et 100 points dans la catégorie sécurité. Chaque module ajoute ou retire des points au joueurs 

    - Une autre méthode de calcul est envisagable à condition que cette méthode renvoie un pourcentage.
- Cahier des charges :

  - Nombre de personnes à accueillir au sein de la station
  - Budget alloué à la création puis au fur et à mesure que la partie avance, à la maintenance des stations
  - Type de missions à mener au sein de la station

**Modules de construction :**

- Plusieurs éléments architecturaux sont mis a dispositions du joueur pour lui permettre de concevoir les différentes stations. Ils sont repartit en modules en référence aux différentes pièces de la station.
- Les modules et leur éléments : 
  - Hygiène : 
    - Toilettes : 15 000 euros
    - Toilette sèche : 1 000 euros
    - Douche commune: 30 000 euros
    - Douches individuelles : 31 000 euros
    - Seau : 100 euros
  - Repos :
    - Lit superposé : 5 000 euros
    - Lit double : 3 500 euros
    - Lit simple : 2 000 euros
    - Matelas gonflable : 500 euros
    - Salle de repos : 30 000 euros
  - Loisir :
    - Salle de sport : 50 000 euros
    - Studio de musique : 30 000 euros
    - Salle de jeux : 25 000 euros
    - Studio cinema : 30 000 euros
  - Technique et métier : 
    - Labo de recherche : 150 000 euros
    - Espace de stockage : 50 000 euros
    - Garage : 15 000 euros
    - Labo informatique : 15 000 euros
    - Salle de machines scientifiques : 100 000 euros
  - Utilitaires : 
    - Récupérateur d'eau : 10 0000 euros
    - Filtre d'air : 80 000 euros
    - Poubelle : 10 000 euros
    - Panneaux solaires : 50 000 euros
    - Générateur diesel : 20 000 euros

  Ces exemples restent une base qui peuvent être étoffé pour les besoins du jeu.
- Chaque élément d'un module peut être modifié ou supprimé :
  - La modification d'un élément peut permettre d'augmenter son nombre ou sa qualité
  - La suppression après validation des plans ne permet pas de récupérer l'intégralité de l'argent initialement alloués : seulement 60% du prix de l'élément


### Contraintes de développement

- Le développement doit impérativement être compatible avec les systèmes d'exploitation Windows et Linux. La compatibilité avec MacOS serait un avantage supplémentaire apprécié.

- Si le projet est une solution Web, celle-ci doit être compatible avec un hébergement de type "serverless", permettant une gestion flexible et évolutive des ressources. Le serveur doit être accessible via une connection SSL/TLS (https) avec un certificat valide.

- Les données des joueurs doivent être stockées sur une base de données distante. Chaque partie doit être associée à une clé unique pour permettre aux joueurs de reprendre leur jeu en cours sur un autre appareil.

  - Dans le cas où cette fonctionnalité n'est pas réalisable, le jeu doit fournir une option d'exportation des sauvegardes. Les joueurs devraient pouvoir importer ces sauvegardes sur un autre appareil pour continuer leur progression.


### Fonctionnalités et scénarios avancés

- Des visualisations des éléments de construction :  
  Apporter un élément visuel (photo, illustration, ...) aux différents éléments de construction pour garantir la compréhension face aux particularitéx du contexte de l'environnement austral.
- Visualisation évolutive du plan de la station  :  
  Permettre à l'aide d'une carte 2D ou 3D de visualiser la position des différents éléments, et permettre au joueur une meilleur comphéhension des caractéristiques géologiques et climatiques particulières.
- Ajout de choix architectureaux :  
  - Rajouter des modalités de jeu visant à mettre en avant l'importance du cycle circadien sur le corps humains avec par exemple : 
      - la possibilité de jouer sur la palette de couleur,
      - jouer sur l'intencité de la lumière et sa couleur au sein des différentes pièces des stations,
      - ...
  - Jouer sur la forme des bâtiments
  - Permettre le placement des élements au sein d'une pièce de la station dans le but de valoriser au mieux l'espace restreint