// « J'écris » : tâches d'écriture (l'élève écrit dans son cahier, puis compare avec la réponse type et se note de 1 à 3 étoiles).
// Consignes reprises des parties « Dans ton cahier » des BEX de la classe et du mémo « Mes 5 savoir-faire ».
// Réponses types rédigées par Claude d'après les mémos et les documents : À VALIDER.
//
//   sf     : savoir-faire travaillé — 'situer' | 'decrire' | 'expliquer' | 'presenter' (cartes 1 à 4 de « Ma méthode »)
//   docs   : documents affichés ([] : pas de document, [a] : un document, [a, b] : deux documents)
//   q      : la consigne
//   aide   : « Des mots pour t'aider » (BEX, mémo)
//   paras  : la réponse type en 3 paragraphes : ① réponse minimum, ② réponse enrichie, ③ réponse experte

export const SF = {
  situer: { n: 1, titre: 'Je localise et je situe', rappel: 'J’utilise la légende et les points cardinaux. Je replace le lieu dans des espaces plus vastes : commune → région → pays → continent → monde.' },
  decrire: { n: 2, titre: 'Je décris', rappel: 'Je repère la nature et le sujet du document. J’observe l’ensemble, puis je classe les détails : premier plan, second plan, arrière-plan. Je décris sans encore expliquer.' },
  expliquer: { n: 3, titre: 'J’explique et je justifie', rappel: 'Besoins ou contraintes → aménagements → conséquences. J’utilise : parce que, donc, cela permet. Pour justifier, je choisis une preuve dans le document.' },
  presenter: { n: 4, titre: 'Je présente un document', rappel: 'J’indique sa nature, son sujet, sa date, son auteur ou sa source, l’espace concerné. Je précise ce qu’il permet de comprendre. Si une information manque, je ne l’invente pas.' },
};

export const ECRIT = [
  // ───────────────────────────── 00
  { id: '00-a', notion: '00', sf: 'situer', docs: ['d00-echelles'],
    q: 'Situe Limoges à différentes échelles : la commune, le département, la région, le pays et le continent.',
    aide: ['Limoges est une commune…', 'située dans le département de…', 'dans la région…', 'en… et sur le continent…'],
    paras: [
      'Limoges est une commune située dans le département de la Haute-Vienne, dans la région Nouvelle-Aquitaine, en France et sur le continent européen.',
      'La Nouvelle-Aquitaine est une région du sud-ouest de la France, au bord de l’océan Atlantique. Limoges se situe dans le centre-ouest du pays.',
      'Du plus petit au plus vaste, les espaces s’emboîtent : Limoges → la Haute-Vienne → la Nouvelle-Aquitaine → la France → l’Europe → le monde. Chaque carte du document agrandit un espace plus vaste que le précédent.',
    ] },
  { id: '00-b', notion: '00', sf: 'situer', docs: ['d00-plan'],
    q: 'Localise la gare de Limoges-Bénédictins sur le plan, puis situe deux monuments par rapport à elle avec les points cardinaux.',
    aide: ['La gare se trouve dans la case…', 'Le musée se situe à l’… de la gare.', 'La cathédrale se situe au… de la gare.'],
    paras: [
      'La gare de Limoges-Bénédictins se trouve dans la case E1 du plan.',
      'Le musée national Adrien-Dubouché se situe à l’ouest de la gare. La cathédrale Saint-Étienne se situe au sud de la gare.',
      'Tout près de la gare se trouve l’espace vert du Champ-de-Juillet. Une voie ferrée traverse l’est du plan du nord au sud, et la Vienne passe au sud-est du plan.',
    ] },
  { id: '00-c', notion: '00', sf: 'decrire', docs: ['d00-gare'],
    q: 'Décris la photographie en quatre ou cinq phrases. Utilise les expressions : au premier plan, au second plan, à l’arrière-plan.',
    aide: ['Cette photographie représente…', 'Au premier plan, on voit…', 'Au second plan…', 'À l’arrière-plan…'],
    paras: [
      'Cette photographie représente les abords de la gare de Limoges-Bénédictins. Au premier plan, un cycliste roule sur une piste cyclable rouge.',
      'Au second plan, un bus urbain est arrêté et une voiture circule sur la chaussée. Des piétons marchent sur le trottoir.',
      'À l’arrière-plan, on voit la gare ferroviaire, avec sa haute tour d’horloge et sa grande coupole verte. La photographie montre plusieurs moyens de se déplacer au même endroit : le vélo, le bus, la voiture, la marche et le train.',
    ] },
  { id: '00-d', notion: '00', sf: 'expliquer', docs: ['d00-parkings'],
    q: 'Explique comment un parking relais facilite les déplacements des habitants. Utilise les mots : parce que, donc, cela permet de.',
    aide: ['L’habitant veut rejoindre…', 'parce que…', 'donc il gare sa voiture…', 'Cela permet de…'],
    paras: [
      'L’habitant veut rejoindre le centre-ville de Limoges. Il gare sa voiture dans un parking relais, puis il prend un bus TCL.',
      'Il ne fait pas tout son trajet en voiture parce que circuler et se garer dans le centre-ville est difficile. Les parkings relais sont donc placés aux portes de la ville-centre et le stationnement y est gratuit.',
      'Cela permet de diminuer le nombre de voitures dans le centre, donc le bruit et la pollution. Au Pôle Saint-Lazare, plusieurs lignes de bus permettent de continuer le trajet facilement.',
    ] },
  { id: '00-e', notion: '00', sf: 'expliquer', docs: ['d00-travail'],
    q: 'Justifie cette affirmation : « À Limoges, la voiture est le principal moyen de transport utilisé pour aller travailler. »',
    aide: ['J’affirme que…', 'Le graphique montre que…', 'En comparaison…', 'Cela prouve que…'],
    paras: [
      'J’affirme que la voiture est le principal moyen utilisé pour aller travailler à Limoges. Le graphique montre que 69,2 % des actifs y vont en voiture, camion ou fourgonnette.',
      'En comparaison, seulement 12,2 % des actifs prennent les transports en commun et 12,0 % marchent. Le vélo ne représente que 2,7 %.',
      'Cela prouve que la voiture est de loin le moyen de transport le plus utilisé : presque 6 fois plus que les transports en commun. Ces données de l’Insee datent de 2023.',
    ] },
  { id: '00-f', notion: '00', sf: 'presenter', docs: ['d00-plan'],
    q: 'Présente ce document en indiquant toutes les informations disponibles, puis explique ce qu’il permet de comprendre.',
    aide: ['Ce document est…', 'Son titre est…', 'Il représente…', 'Il permet de comprendre…'],
    paras: [
      'Ce document est un plan pédagogique simplifié intitulé « Se repérer dans le centre de Limoges ». Il représente le centre de la ville de Limoges.',
      'Il comporte un quadrillage (colonnes A à F, lignes 1 à 4), une légende (voie principale, voie ferrée, espace vert, la Vienne), une rose des vents et une échelle graphique. La date et l’auteur ne sont pas indiqués : je ne les invente pas.',
      'Ce plan permet de localiser les principaux lieux du centre de Limoges, comme la gare, le musée Adrien-Dubouché ou l’hôtel de ville, et de les situer les uns par rapport aux autres avec les points cardinaux.',
    ] },

  { id: '00-g', notion: '00', sf: 'presenter', docs: ['d00-tcl'],
    q: 'Présente ce document en indiquant toutes les informations disponibles, puis explique ce qu’il permet de comprendre.',
    aide: ['Ce document est…', 'Son titre est…', 'Il a été publié par… en…', 'Les couleurs et les numéros servent à…', 'Il permet de comprendre…'],
    paras: [
      'Ce document est un plan de réseau de transport intitulé « Réseau TCL de Limoges Métropole ». Il représente les lignes de bus de Limoges et de ses environs.',
      'Il a été publié par TCL – Limoges Métropole ; c’est l’édition de septembre 2026. Dans la clé de lecture, une couleur et un numéro représentent une ligne, et un nom près du tracé représente un arrêt desservi. Un zoom agrandit le pôle Winston-Churchill.',
      'Ce plan permet de comprendre comment les lignes de bus relient les quartiers de Limoges au centre-ville. À la place Winston-Churchill, 18 lignes se croisent : c’est un lieu où l’on peut changer de bus facilement.',
    ] },

  // ───────────────────────────── 01
  { id: '01-a', notion: '01', sf: 'situer', docs: ['d01-trajet'],
    q: 'Localise le déplacement : nomme la ville de départ, la ville d’arrivée, leur pays, leur continent et l’océan traversé.',
    aide: ['Le déplacement commence à…, en…', 'Il se termine à…, aux…', 'Les voyageurs traversent l’océan…'],
    paras: [
      'Le déplacement commence à Paris, en France. Il se termine à New York, aux États-Unis. Les voyageurs traversent l’océan Atlantique.',
      'Paris se trouve en Europe et New York en Amérique du Nord. New York se situe à l’ouest de Paris.',
      'Ce trajet est une liaison aérienne : l’avion permet de parcourir rapidement une très longue distance au-dessus de l’océan, entre deux continents.',
    ] },
  { id: '01-b', notion: '01', sf: 'situer', docs: ['d01-tokyo'],
    q: 'Situe Tokyo dans des espaces de plus en plus vastes, puis écris la suite des espaces emboîtés.',
    aide: ['Tokyo est une ville située au…', 'Ce pays se trouve à l’… de l’Asie', 'au bord de l’océan…', 'Tokyo → … → … → monde'],
    paras: [
      'Tokyo est une ville située au Japon. Ce pays se trouve à l’est de l’Asie, au bord de l’océan Pacifique.',
      'Tokyo se trouve sur l’île de Honshū, la plus grande île du Japon. À l’ouest du Japon, il y a la mer du Japon.',
      'Les espaces s’emboîtent ainsi : Tokyo → le Japon → l’Asie → le monde. Tokyo est une métropole mondiale où des millions d’habitants se déplacent chaque jour.',
    ] },
  { id: '01-c', notion: '01', sf: 'decrire', docs: ['d01-aerien'],
    q: 'Décris la carte des liaisons aériennes : où les lignes sont-elles nombreuses, où sont-elles rares ?',
    aide: ['Cette carte représente…', 'Les liaisons sont très nombreuses en…', 'Elles sont plus rares en…'],
    paras: [
      'Cette carte représente les liaisons aériennes dans le monde. Les lignes rouges sont les liaisons et les points rouges, les aéroports.',
      'Les liaisons sont très nombreuses en Europe, en Amérique du Nord et en Asie de l’Est. Beaucoup de lignes traversent l’océan Atlantique entre l’Europe et l’Amérique du Nord.',
      'Elles sont beaucoup plus rares en Afrique, en Amérique du Sud et en Océanie, et il n’y en a pas en Antarctique. Les données datent de juin 2014.',
    ] },
  { id: '01-d', notion: '01', sf: 'expliquer', docs: ['d01-tunnel'],
    q: 'Explique pourquoi le tunnel sous la Manche a été construit et comment il facilite les déplacements. Utilise : parce que, donc, cela permet de.',
    aide: ['La France et le Royaume-Uni sont séparés par…', 'parce que…', 'donc on a construit…', 'Cela permet de…'],
    paras: [
      'Le tunnel sous la Manche a été construit parce que la France et le Royaume-Uni sont séparés par la mer, la Manche.',
      'On a donc creusé un tunnel ferroviaire sous le fond marin. Il relie Coquelles, près de Calais, à Folkestone. Il mesure 50,45 km, dont 37,9 km sous la mer.',
      'Cela permet de faire circuler des voyageurs, des véhicules et des marchandises entre les deux pays : les Eurostar, les trains de marchandises et les navettes pour voitures et camions l’empruntent.',
    ] },
  { id: '01-e', notion: '01', sf: 'expliquer', docs: ['d01-co2'],
    q: 'Justifie cette affirmation avec des données précises : « Pour ce voyage, choisir le TGV permet de limiter davantage les émissions de gaz à effet de serre que prendre la voiture thermique ou l’avion. »',
    aide: ['J’affirme que…', 'Le graphique montre que…', 'En comparaison…', 'Cela prouve que…'],
    paras: [
      'J’affirme que, pour ce voyage, le TGV limite davantage les émissions de gaz à effet de serre. Le graphique montre que le TGV émet seulement 5,8 kg de CO₂e.',
      'En comparaison, la voiture thermique émet 218 kg de CO₂e et l’avion court-courrier 518 kg pour le même voyage aller-retour de 1 000 km à deux personnes.',
      'Cela prouve que le TGV est le transport le plus durable des trois pour ce voyage : il pollue beaucoup moins que la voiture et que l’avion. Ces données viennent de l’ADEME.',
    ] },
  { id: '01-f', notion: '01', sf: 'presenter', docs: ['d01-aerien'],
    q: 'Présente cette carte en indiquant toutes les informations disponibles, puis explique ce qu’elle permet de comprendre.',
    aide: ['Ce document est…', 'Son titre est…', 'Les données datent de…, la source est…', 'Elle permet de comprendre…'],
    paras: [
      'Ce document est une carte intitulée « Les liaisons aériennes dans le monde ». Elle représente le monde entier.',
      'Les données datent de juin 2014 et viennent d’OpenFlights. Les lignes rouges représentent les liaisons aériennes et les points rouges, les aéroports ; 66 771 routes sont représentées.',
      'Cette carte permet de comprendre que les liaisons aériennes sont inégalement réparties : très nombreuses en Europe, en Amérique du Nord et en Asie de l’Est, beaucoup plus rares en Afrique. Tous les habitants du monde n’ont donc pas les mêmes possibilités de déplacement.',
    ] },

  { id: '01-g', notion: '01', sf: 'decrire', docs: ['d01-gare-tokyo'],
    q: 'Décris le pôle d’échanges de Tokyo en quatre ou cinq phrases. Utilise : au centre, autour de la gare, de part et d’autre des voies, à proximité.',
    aide: ['Ce document est une vue aérienne de…', 'Au centre, on voit…', 'De part et d’autre des voies…', 'Autour de la gare…'],
    paras: [
      'Ce document est une vue aérienne oblique de la gare de Tokyo et de ses quartiers voisins. Au centre, on voit de nombreuses voies ferrées et des quais.',
      'De part et d’autre des voies se trouvent le quartier de Yaesu et le quartier de Marunouchi. Autour de la gare, il y a de très nombreux grands immeubles de bureaux, très serrés.',
      'À proximité des voies, on reconnaît le bâtiment de la gare. Cet espace est fortement aménagé pour les déplacements : c’est un grand pôle d’échanges au cœur d’une métropole mondiale.',
    ] },

  // ───────────────────────────── 02
  { id: '02-a', notion: '02', sf: 'situer', docs: ['d02-poles'],
    q: 'Choisis l’un des quatre grands pôles connectés et rédige une phrase pour le localiser précisément.',
    aide: ['… est une ville de…', 'située à l’… de…', 'au bord de l’océan…'],
    paras: [
      'Londres est une ville du Royaume-Uni, située en Europe.',
      'Londres se situe à l’ouest de l’Europe. L’océan Atlantique la sépare de New York, qui se trouve à l’est de l’Amérique du Nord.',
      'Londres est l’un des grands pôles connectés du monde, comme New York, Shanghai et Tokyo : les réseaux numériques y sont très denses et très rapides.',
    ] },
  { id: '02-b', notion: '02', sf: 'situer', docs: ['d02-marseille'],
    q: 'Situe Marseille dans des espaces de plus en plus vastes, puis écris la suite des espaces emboîtés.',
    aide: ['Marseille est une… située dans le… de la France', 'dans la région…', 'au bord de la mer…', 'Marseille → … → … → … → monde'],
    paras: [
      'Marseille est une ville située dans le sud-est de la France, dans la région Provence-Alpes-Côte d’Azur. Elle se trouve au bord de la mer Méditerranée.',
      'Les espaces s’emboîtent ainsi : Marseille → Provence-Alpes-Côte d’Azur → la France → l’Europe → le monde.',
      'Des câbles sous-marins arrivent à Marseille par la Méditerranée : la ville est reliée aux autres continents par le réseau Internet.',
    ] },
  { id: '02-c', notion: '02', sf: 'decrire', docs: ['d02-cables'],
    q: 'Décris la carte des câbles sous-marins : où passent les câbles, où arrivent-ils ?',
    aide: ['Cette carte représente…', 'Les câbles traversent…', 'Ils arrivent…'],
    paras: [
      'Cette carte représente les grands câbles sous-marins qui relient les continents, en 2026. Les lignes orange sont les câbles et les points rouges, les principales zones d’atterrissement.',
      'Plusieurs câbles traversent l’océan Atlantique entre l’Amérique du Nord et l’Europe. D’autres longent les côtes de l’Afrique, passent par la Méditerranée et l’océan Indien jusqu’à l’Asie et l’Océanie, ou traversent l’océan Pacifique.',
      'Les câbles arrivent sur les côtes, dans les zones d’atterrissement. Aucun câble n’arrive en Antarctique. La carte ne montre qu’une sélection de câbles, aux tracés simplifiés.',
    ] },
  { id: '02-d', notion: '02', sf: 'expliquer', docs: ['d02-message'],
    q: 'Explique comment un message envoyé depuis Limoges peut parvenir à New York. Utilise : parce que, puis, grâce à, cela permet de.',
    aide: ['Le message part de…', 'puis il passe par…', 'grâce à…', 'Cela permet de…'],
    paras: [
      'Le message part d’un appareil connecté à Limoges. Il passe par des fibres du réseau terrestre jusqu’à la station de Saint-Hilaire-de-Riez.',
      'Puis il traverse l’océan Atlantique grâce au câble sous-marin Dunant, posé sur le fond marin. Il arrive à Virginia Beach, une station d’atterrissement, puis rejoint New York par le réseau terrestre.',
      'Le message doit passer sous l’océan parce que l’Atlantique sépare la France des États-Unis. Les données circulent sous forme de signaux lumineux dans des fibres optiques : cela permet de communiquer très vite d’un continent à l’autre.',
    ] },
  { id: '02-e', notion: '02', sf: 'expliquer', docs: ['d02-internet'],
    q: 'Justifie cette affirmation : « Les habitants du monde n’ont pas tous les mêmes possibilités d’accéder à Internet. »',
    aide: ['J’affirme que…', 'Le graphique montre que…', 'En comparaison…', 'Ces données prouvent que…'],
    paras: [
      'J’affirme que les habitants du monde n’ont pas tous le même accès à Internet. Le graphique montre qu’en Corée du Sud, 97,9 % de la population a utilisé Internet en 2024.',
      'En comparaison, au Niger, seulement 15,6 % de la population l’a utilisé. Au Pakistan, c’est 57,3 %.',
      'Ces données prouvent qu’il existe une fracture numérique : l’accès à Internet est très inégal selon les pays, car le manque d’équipements et leur coût limitent l’accès dans certaines régions.',
    ] },
  { id: '02-f', notion: '02', sf: 'presenter', docs: ['d02-cables'],
    q: 'Présente cette carte et explique ce qu’elle permet de comprendre sur l’organisation du réseau Internet mondial.',
    aide: ['Ce document est…', 'Son titre est…', 'La source est…, la situation date de…', 'Elle permet de comprendre…'],
    paras: [
      'Ce document est une carte intitulée « Les câbles sous-marins qui connectent le monde ». Elle représente le monde entier en 2026.',
      'Sa source est TeleGeography (Submarine Cable Map 2026). Les lignes orange représentent les grandes liaisons sous-marines et les points rouges, les principales zones d’atterrissement. C’est une sélection : tous les câbles ne sont pas représentés.',
      'Cette carte permet de comprendre que le réseau Internet mondial repose sur des câbles posés au fond des océans, qui relient les continents. Certaines régions, comme l’Atlantique Nord, sont reliées par de nombreux câbles.',
    ] },
  { id: '02-g', notion: '02', sf: 'decrire', docs: ['d02-datacentre'],
    q: 'Décris l’intérieur de ce centre de données en quatre ou cinq phrases. Utilise : au premier plan, au centre, de chaque côté, à l’arrière-plan.',
    aide: ['Cette photographie montre…', 'De chaque côté…', 'Au centre…', 'À l’arrière-plan…'],
    paras: [
      'Cette photographie montre l’intérieur d’un centre de données. De chaque côté, on voit de grandes armoires remplies d’appareils.',
      'Au premier plan, les armoires sont couvertes de petites lumières bleues et jaunes et de câbles. Au centre, une personne travaille sur un ordinateur portable posé sur un chariot.',
      'À l’arrière-plan, l’allée continue entre les rangées d’armoires. Ces ordinateurs stockent et transmettent des données ; ils ont besoin de beaucoup d’énergie pour fonctionner et être refroidis.',
    ] },
  // ───────────────────────────── 03
  { id: '03-a', notion: '03', sf: 'situer', docs: ['d03-plan'],
    q: 'Localise le quartier des Portes-Ferrées à l’aide des repères du plan.',
    aide: ['Le quartier des Portes-Ferrées se situe à…', 'au… du centre-ville', 'Il se trouve à proximité de la rivière…', 'et du parc d’activités…'],
    paras: [
      'Le quartier des Portes-Ferrées se situe à Limoges, au sud du centre-ville.',
      'Il se trouve à proximité de la rivière la Vienne et du parc d’activités Sud Romanet, situé juste au sud du quartier.',
      'La Vienne coule entre le centre-ville, au nord, et le quartier, au sud. Le plan est orienté au nord et son échelle permet d’estimer les distances (500 m).',
    ] },
  { id: '03-b', notion: '03', sf: 'situer', docs: ['d03-emboites'],
    q: 'Situe le quartier des Portes-Ferrées dans des territoires de plus en plus vastes.',
    aide: ['Les Portes-Ferrées sont un… de la commune de…', 'Cette commune se situe dans le département de la…', 'dans la région…, en…'],
    paras: [
      'Les Portes-Ferrées sont un quartier de la commune de Limoges. Cette commune se situe dans le département de la Haute-Vienne, dans la région Nouvelle-Aquitaine, en France.',
      'Limoges est le chef-lieu de la Haute-Vienne. La Nouvelle-Aquitaine se trouve dans le sud-ouest de la France.',
      'Du plus petit au plus vaste, les territoires s’emboîtent ainsi : Portes-Ferrées → Limoges → Haute-Vienne → Nouvelle-Aquitaine → France.',
    ] },
  { id: '03-c', notion: '03', sf: 'decrire', docs: ['d03-parc'],
    q: 'Décris les aménagements du nouveau parc des Portes-Ferrées en quatre ou cinq phrases. Utilise : au premier plan, au centre, autour du parc, à l’arrière-plan.',
    aide: ['Ce document est… Il représente…', 'Au premier plan…', 'Au centre…', 'À l’arrière-plan…'],
    paras: [
      'Ce document est une image de synthèse du projet de parc urbain des Portes-Ferrées, à Limoges (avril 2024). Au premier plan, des habitants jardinent parmi des arbres et des plantations.',
      'Au centre, un cheminement piéton traverse le parc et relie ses différents espaces. Plus loin, des personnes sont assises dans l’herbe, dans un espace de détente et de rencontre.',
      'À l’arrière-plan, autour du parc, on aperçoit les bâtiments du quartier. Ce parc offre de la nature et des lieux pour marcher, jardiner et se retrouver.',
    ] },
  { id: '03-d', notion: '03', sf: 'expliquer', docs: ['d03-rue'],
    q: 'Explique comment la nouvelle organisation de la rue des Portes-Ferrées facilite les déplacements et améliore le cadre de vie. Utilise : parce que, grâce à, donc, cela permet de.',
    aide: ['La rue a été réaménagée parce que…', 'Grâce à…', 'donc…', 'Cela permet de…'],
    paras: [
      'La rue des Portes-Ferrées a été réaménagée pour mieux protéger les piétons et les cyclistes : la voie partagée est limitée à 20 km/h.',
      'Grâce aux passes-pieds de 1,8 m et de 2 m, on marche plus facilement, et seize arceaux à vélo sont prévus : les déplacements à vélo sont donc encouragés.',
      'Des arbres et une bande plantée bordent la rue parce qu’ils apportent de l’ombre et de la biodiversité. Cela permet aussi à l’eau de pluie de s’infiltrer dans le sol.',
    ] },
  { id: '03-e', notion: '03', sf: 'expliquer', docs: ['d03-preuves'],
    q: 'Justifie cette affirmation avec des informations précises : « Le projet des Portes-Ferrées permet de mieux habiter le quartier tout en respectant davantage l’environnement. »',
    aide: ['J’affirme que…', 'Le document indique que…', 'De plus…', 'Cela prouve que…'],
    paras: [
      'J’affirme que le projet des Portes-Ferrées permet de mieux habiter le quartier. Le document indique qu’un parc urbain de 2 hectares sera créé, avec des promenades, des jeux, du sport et de la détente.',
      'De plus, plus de 400 arbres sont prévus, la voie partagée sera limitée à 20 km/h et 16 arceaux vélo seront installés.',
      'Cela prouve que le projet donne une place importante à la nature, protège les piétons et les cyclistes et encourage les mobilités douces : il améliore la vie des habitants tout en respectant l’environnement.',
    ] },
  { id: '03-f', notion: '03', sf: 'presenter', docs: ['d03-dechets'],
    q: 'Présente ce document et explique son message et ce qu’il permet de comprendre.',
    aide: ['Ce document est…', 'Son titre est…', 'Il a été publié par… en… pour…', 'Il propose…', 'Il permet de comprendre…'],
    paras: [
      'Ce document est un mémo d’information intitulé « Réduire – Trier – Composter ». Il a été publié par Limoges Métropole en 2026, pour le territoire de Limoges Métropole.',
      'Son sujet est la réduction des déchets. Il propose trois solutions avant de jeter : le réemploi (donner une seconde vie aux objets), le broyage des branches et les 11 déchèteries pour le bois, les meubles, les gravats et les appareils électriques.',
      'Il permet de comprendre que mieux habiter son territoire, c’est aussi réduire, trier, réutiliser et recycler ses déchets pour préserver les ressources.',
    ] },
];
