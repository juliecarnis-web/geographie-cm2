// Connaissances de chaque notion, d'après les mémos de la classe (Géographie CM2) et les études documentaires des BEX.
// Remplace la frise de l'appli d'histoire : en géographie, on LOCALISE et on SITUE.
//   carte   : la carte de repérage de la leçon (document de l'appli) et son titre
//   lieux   : [lieu, type d'espace, où il se trouve]  → questions « Où ? » et « Quel lieu ? »
//             (les descriptions « où » se distinguent toutes entre elles : jamais deux réponses défendables)
//   emboites: espaces emboîtés, rangés du plus petit au plus vaste (exercices de remise en ordre)
//   vocab   : [mot, définition] (mémo, parties 3 et 6) ; ico : pictogramme du mémo pour les 6 premiers mots
//   sens    : [besoin ou contrainte, solution ou conséquence] (mémo, partie 5 « Pourquoi et avec quelles conséquences ? »)
//   ici     : [territoire, exemple, ce qu'on y observe] (mémo, partie 4) → tableau « Ici / ailleurs »
//   justif  : [niveau, question, bonne réponse, [3 pièges], explication]
//   savais  : « Le savais-tu ? » du mémo (corrigé si besoin, voir README), avec son illustration
// Contenus repris des mémos ; ce qui est ajouté par Claude est signalé « à valider » dans le README.

export const TYPES = ['une ville', 'un pays', 'un continent', 'un océan', 'une mer', 'une région', 'un département', 'une rivière', 'un détroit', 'un massif montagneux', 'un quartier', 'un parc d’activités'];

export const G = {
  // ───────────────────────── 00 · Se déplacer au quotidien
  '00': {
    savais: ['00-sav.jpg', 'Prendre le vélo plutôt que la voiture pour un trajet de 5 km permet d’éviter environ 1 kg de CO₂ ! Chaque petit geste compte pour notre planète.'],
    carte: { doc: 'd00-echelles', titre: 'Carte de repérage : de Limoges au continent européen' },
    lieux: [
      ['Limoges', 'une ville', 'une commune de la Haute-Vienne, dans le centre-ouest de la France'],
      ['la Haute-Vienne', 'un département', 'un département de la région Nouvelle-Aquitaine'],
      ['la Nouvelle-Aquitaine', 'une région', 'une région du sud-ouest de la France, au bord de l’océan Atlantique'],
      ['la France', 'un pays', 'un pays de l’ouest de l’Europe'],
      ['l’Europe', 'un continent', 'un continent de l’hémisphère Nord, à l’est de l’océan Atlantique'],
      ['la Vienne', 'une rivière', 'une rivière qui traverse Limoges, au sud de la gare'],
    ],
    emboites: [
      ['Limoges', 'la Haute-Vienne', 'la Nouvelle-Aquitaine', 'la France', 'l’Europe', 'le monde'],
    ],
    ico: ['00-v1.png', '00-v2.png', '00-v3.png', '00-v4.png', '00-v5.png', '00-v6.png'],
    vocab: [
      ['déplacement', 'action de se rendre d’un lieu à un autre'],
      ['transport', 'moyen utilisé pour se déplacer'],
      ['réseau', 'ensemble de lignes et de voies qui relient des lieux'],
      ['infrastructure', 'équipement nécessaire au transport (route, voie ferrée, piste cyclable…)'],
      ['durable', 'qui respecte l’environnement et les ressources'],
      ['accessibilité', 'facilité d’accès pour tous à un service, un lieu ou un transport'],
      ['mobilité', 'capacité à se déplacer d’un endroit à un autre'],
      ['transport en commun', 'moyen de transport utilisé par plusieurs personnes en même temps'],
      ['mobilités douces', 'modes de déplacement non polluants et bons pour la santé, comme la marche ou le vélo'],
      ['covoiturage', 'partage d’un trajet en voiture avec d’autres personnes'],
    ],
    sens: [
      ['Les personnes vivent dans des lieux différents les uns des autres.', 'On utilise des moyens de transport pour relier ces lieux.'],
      ['Les habitants ont des besoins : école, travail, loisirs, santé…', 'Ils se déplacent régulièrement pour y répondre.'],
      ['Les territoires ont des contraintes : relief, climat, distances…', 'On adapte les infrastructures (routes, rails) et les moyens de transport.'],
      ['La pollution et la consommation d’énergie ont des impacts sur l’environnement.', 'On développe des solutions plus durables : transports propres, mobilités douces, covoiturage.'],
    ],
    ici: [
      ['En ville', '', 'Les distances sont courtes mais il y a beaucoup de monde. On utilise les transports en commun, le vélo ou la marche.', '00-t1.jpg'],
      ['À la campagne', '', 'Les distances sont plus longues. On utilise surtout la voiture pour se déplacer.', '00-t2.jpg'],
      ['Sur les grands axes', '', 'Les routes, les autoroutes et les lignes de train relient les villes entre elles et les régions.', '00-t3.jpg'],
      ['Dans les espaces montagneux ou littoraux', '', 'Le relief et le climat influencent les moyens de transport utilisés.', '00-t4.jpg'],
    ],
    justif: [
      [1, 'Pourquoi les personnes se déplacent-elles chaque jour ?', 'pour répondre à leurs besoins : école, travail, courses, loisirs', ['pour changer de commune chaque jour', 'uniquement pour partir en vacances', 'pour construire de nouvelles routes'], 'Le mémo : chaque jour, on se déplace pour aller à l’école, au travail, faire ses courses ou se divertir.'],
      [2, 'Pourquoi utilise-t-on surtout la voiture à la campagne ?', 'parce que les distances à parcourir sont plus longues', ['parce que la marche y est interdite', 'parce que les trains ne circulent qu’à la campagne', 'parce qu’il y a beaucoup de monde dans les rues'], 'Le mémo : à la campagne, les distances sont plus longues ; on utilise surtout la voiture.'],
      [2, 'Pourquoi le vélo et la marche sont-ils des mobilités douces ?', 'parce qu’ils ne polluent pas et sont bons pour la santé', ['parce qu’ils vont plus vite que la voiture', 'parce qu’ils transportent beaucoup de personnes à la fois', 'parce qu’ils ont besoin d’essence'], 'Mobilités douces : modes de déplacement non polluants et bons pour la santé.'],
      [3, 'Pourquoi aménage-t-on des parkings relais à l’entrée d’une ville ?', 'pour laisser sa voiture et finir son trajet en transport en commun', ['pour garer les bus la nuit', 'pour interdire aux habitants d’entrer en ville', 'pour remplacer les pistes cyclables'], 'Le parking relais est aux portes de la ville : on y gare sa voiture, puis on prend le bus.'],
      [3, 'Pourquoi dit-on qu’un même trajet peut être fait de façon plus durable ?', 'parce qu’on peut choisir un transport qui pollue moins : marche, vélo, bus, covoiturage', ['parce que tous les transports polluent autant', 'parce que la voiture utilisée seule pollue le moins', 'parce qu’un trajet durable est forcément plus long'], 'Le mémo : se déplacer de manière plus écologique protège la planète.'],
    ],
  },

  // ───────────────────────── 01 · Se déplacer dans le monde et développement durable
  '01': {
    savais: ['01-sav.jpg', 'Le train émet beaucoup moins de CO₂ que l’avion ou la voiture pour un même trajet. Par exemple, un trajet Paris-Marseille en TGV émet plus de 20 fois moins de CO₂ que le même trajet en avion !'],
    carte: { doc: 'd01-trajet', titre: 'Carte de repérage : le monde, de Paris à New York' },
    lieux: [
      ['Paris', 'une ville', 'la capitale de la France, en Europe'],
      ['New York', 'une ville', 'une grande ville des États-Unis, sur la côte est de l’Amérique du Nord'],
      ['l’océan Atlantique', 'un océan', 'l’océan qui sépare l’Europe et l’Afrique des Amériques'],
      ['Tokyo', 'une ville', 'la capitale du Japon, sur l’île de Honshū'],
      ['le Japon', 'un pays', 'un pays formé d’îles, à l’est de l’Asie, bordé par l’océan Pacifique'],
      ['l’Asie', 'un continent', 'le continent où se trouvent le Japon, la Chine et l’Inde'],
      ['la Manche', 'une mer', 'le bras de mer qui sépare la France du Royaume-Uni'],
      ['le détroit de Malacca', 'un détroit', 'un passage maritime d’Asie du Sud-Est, entre l’océan Indien et l’océan Pacifique'],
      ['le Massif central', 'un massif montagneux', 'des montagnes au centre de la France'],
    ],
    emboites: [
      ['Tokyo', 'le Japon', 'l’Asie', 'le monde'],
      ['Paris', 'la France', 'l’Europe', 'le monde'],
      ['New York', 'les États-Unis', 'l’Amérique du Nord', 'le monde'],
    ],
    ico: ['01-v1.png', '01-v2.png', '01-v3.png', '01-v4.png', '01-v5.png', '01-v6.png'],
    vocab: [
      ['mobilité', 'fait de se déplacer d’un lieu à un autre'],
      ['réseau de transport', 'ensemble des voies et des lignes qui relient différents lieux'],
      ['flux', 'déplacement d’un grand nombre de personnes (ou de marchandises) entre plusieurs lieux'],
      ['pôle d’échanges', 'lieu où se rencontrent plusieurs moyens de transport : gare, aéroport, port…'],
      ['développement durable', 'manière de répondre à nos besoins en protégeant la planète et les populations futures'],
      ['transport durable', 'moyen de transport qui limite la pollution et la consommation d’énergie (train, bus, vélo, marche…)'],
      ['liaison internationale', 'trajet qui relie des villes ou des territoires de pays différents'],
      ['tunnel', 'passage creusé sous la terre ou sous la mer pour franchir un obstacle'],
    ],
    sens: [
      ['Les habitants ont besoin de se déplacer pour travailler, étudier, se soigner, voir leur famille, se divertir.', 'On développe des moyens de transport divers (collectifs, individuels).'],
      ['Les distances sont très grandes entre les pays et les continents.', 'On utilise des moyens rapides : avion, bateau, train à grande vitesse.'],
      ['Certaines régions sont isolées : relief, climat, îles, espaces peu peuplés.', 'On aménage des infrastructures adaptées : routes, ponts, ports, aéroports.'],
      ['Les transports consomment de l’énergie et émettent des polluants.', 'On cherche des transports plus durables : train, bus, vélo, voitures électriques.'],
      ['Les territoires n’ont pas tous les mêmes moyens financiers et techniques.', 'On vise plus d’équité pour que chacun puisse se déplacer dans de bonnes conditions.'],
    ],
    ici: [
      ['Métropole mondiale', 'Tokyo (Japon)', 'Des millions d’habitants se déplacent chaque jour avec des transports diversifiés et organisés.', '01-t1.jpg'],
      ['Pays émergent', 'Mumbai (Inde)', 'La croissance des villes et de l’économie crée de forts besoins en déplacements.', '01-t2.jpg'],
      ['Liaisons internationales', 'le détroit de Malacca', 'Les routes maritimes transportent marchandises et voyageurs entre les continents.', '01-t3.jpg'],
      ['Territoire rural', 'le Massif central (France)', 'Peu de transports collectifs : la voiture est souvent le moyen principal de se déplacer.', '01-t4.jpg'],
    ],
    justif: [
      [1, 'Pourquoi utilise-t-on l’avion, le bateau ou le train à grande vitesse pour aller loin ?', 'parce que les distances entre les pays et les continents sont très grandes', ['parce que ces transports ne polluent pas', 'parce qu’on ne peut pas marcher en ville', 'parce que les routes n’existent qu’en Europe'], 'Le mémo : les distances sont très grandes, on utilise des moyens rapides.'],
      [2, 'Pourquoi a-t-on construit le tunnel sous la Manche ?', 'pour relier la France et le Royaume-Uni, séparés par la mer', ['pour relier Paris et New York', 'pour remplacer l’océan Atlantique', 'pour empêcher les camions de passer'], 'La Manche sépare les deux pays : le tunnel ferroviaire passe sous le fond marin.'],
      [2, 'Pourquoi les grandes métropoles ont-elles d’importants réseaux de transport ?', 'parce que beaucoup de personnes et de marchandises doivent y circuler', ['parce qu’elles sont isolées des autres territoires', 'parce que leurs habitants ne se déplacent jamais', 'parce qu’on y interdit la voiture'], 'Le mémo : à Tokyo, des millions d’habitants se déplacent chaque jour.'],
      [3, 'Pourquoi le train est-il un transport plus durable que l’avion ?', 'parce qu’il émet beaucoup moins de gaz à effet de serre pour un même trajet', ['parce qu’il va toujours plus vite que l’avion', 'parce qu’il peut traverser les océans', 'parce qu’il ne transporte personne'], 'Le graphique de l’ADEME : 5,8 kg de CO₂e en TGV contre 518 kg en avion pour le même voyage.'],
      [3, 'Pourquoi tous les habitants du monde ne peuvent-ils pas se déplacer aussi facilement ?', 'parce que les équipements, les distances et les moyens financiers diffèrent selon les territoires', ['parce que les mêmes transports existent partout', 'parce que tous les habitants vivent près d’un aéroport', 'parce que personne ne voyage entre les pays'], 'Le mémo : les possibilités de se déplacer sont très différentes d’un territoire à l’autre.'],
    ],
  },

  // ───────────────────────── 02 · Un monde connecté
  '02': {
    savais: ['02-sav.jpg', 'Chaque jour, des millions de messages, de photos et de vidéos traversent les océans grâce aux câbles sous-marins, à une vitesse proche de celle de la lumière !'],
    carte: { doc: 'd02-poles', titre: 'Carte de repérage : les grands pôles connectés du monde' },
    lieux: [
      ['New York', 'une ville', 'une grande ville des États-Unis, à l’est de l’Amérique du Nord'],
      ['Londres', 'une ville', 'la capitale du Royaume-Uni, à l’ouest de l’Europe'],
      ['Shanghai', 'une ville', 'une très grande ville de Chine, à l’est de l’Asie'],
      ['Tokyo', 'une ville', 'la capitale du Japon, à l’est de l’Asie, au bord de l’océan Pacifique'],
      ['Marseille', 'une ville', 'une ville du sud-est de la France, au bord de la mer Méditerranée'],
      ['la Méditerranée', 'une mer', 'la mer qui borde le sud de la France'],
      ['l’océan Atlantique', 'un océan', 'l’océan qui sépare New York de Londres'],
      ['l’océan Pacifique', 'un océan', 'le plus grand océan, entre l’Asie et les Amériques'],
    ],
    emboites: [
      ['Marseille', 'Provence-Alpes-Côte d’Azur', 'la France', 'l’Europe', 'le monde'],
      ['Shanghai', 'la Chine', 'l’Asie', 'le monde'],
      ['Londres', 'le Royaume-Uni', 'l’Europe', 'le monde'],
    ],
    ico: ['02-v1.png', '02-v2.png', '02-v3.png', '02-v4.png', '02-v5.png', '02-v6.png'],
    vocab: [
      ['réseau', 'ensemble de lieux et d’équipements reliés entre eux'],
      ['Internet', 'réseau mondial qui permet aux appareils d’échanger des informations'],
      ['donnée numérique', 'information enregistrée ou transmise par un appareil'],
      ['câble sous-marin', 'câble posé au fond des océans qui transporte des données entre les continents'],
      ['centre de données', 'bâtiment contenant des ordinateurs qui stockent et transmettent des données'],
      ['fracture numérique', 'inégalité entre les personnes ou les territoires dans l’accès au numérique'],
      ['pôle connecté', 'grande ville où les réseaux numériques sont très denses et très rapides'],
      ['station d’atterrissement', 'lieu de la côte où un câble sous-marin sort de la mer pour rejoindre le réseau terrestre'],
    ],
    sens: [
      ['Les habitants ont besoin de communiquer, de travailler, d’apprendre et de se divertir.', 'Les réseaux numériques facilitent la vie quotidienne de milliards de personnes.'],
      ['Les distances sont très grandes entre les lieux à relier.', 'Des câbles sous-marins relient les continents et les îles entre eux.'],
      ['Les progrès techniques permettent de transporter de plus en plus de données.', 'Les centres de données stockent et diffusent d’énormes quantités d’informations.'],
      ['Les investissements sont très importants dans les régions riches et les grandes villes.', 'Les zones bien connectées attirent les activités économiques et les entreprises.'],
      ['Dans certaines régions, le coût, l’instabilité politique ou le relief limitent les équipements.', 'La fracture numérique crée des inégalités d’accès à l’information et aux services.'],
    ],
    ici: [
      ['Grands pôles connectés', 'New York, Londres, Tokyo, Shanghai', 'Ici, les réseaux sont très denses et très rapides.', '02-t1.jpg'],
      ['Câbles sous-marins', 'les océans', 'Des câbles relient les continents entre eux. Plus de 500 câbles couvrent les océans.', '02-t2.jpg'],
      ['Centres de données', 'partout dans le monde', 'Ces bâtiments stockent des milliards d’informations et permettent leur accès partout dans le monde.', '02-t3.jpg'],
      ['Zones moins connectées', 'certaines régions d’Afrique et d’Asie', 'Le manque d’équipements et le coût limitent l’accès au numérique.', '02-t4.jpg'],
    ],
    justif: [
      [1, 'Pourquoi installe-t-on des câbles sous-marins ?', 'pour relier les continents et faire circuler les données sous les océans', ['pour transporter des voitures', 'pour produire de l’électricité', 'pour mesurer la profondeur des océans'], 'Le mémo : des câbles sous-marins relient les continents et les îles entre eux.'],
      [2, 'Pourquoi un centre de données consomme-t-il beaucoup d’électricité ?', 'pour faire fonctionner et refroidir ses ordinateurs', ['pour faire avancer des trains', 'pour éclairer les océans', 'pour fabriquer des câbles'], 'Le mémo : le fonctionnement des réseaux nécessite de l’énergie et des ressources.'],
      [2, 'Pourquoi certaines régions du monde sont-elles moins connectées ?', 'parce que les équipements manquent ou coûtent trop cher', ['parce que leurs habitants ne communiquent jamais', 'parce que les données n’y existent pas', 'parce qu’Internet y est interdit partout'], 'Le mémo : le manque d’équipements et le coût limitent l’accès au numérique.'],
      [3, 'Pourquoi les grandes villes riches sont-elles très bien connectées ?', 'parce qu’elles concentrent des habitants, des activités et de gros investissements', ['parce qu’Internet ne fonctionne que dans les capitales', 'parce qu’elles n’ont besoin d’aucun équipement', 'parce que les câbles n’existent qu’en ville'], 'Le mémo : les investissements sont très importants dans les régions riches et les grandes villes.'],
      [3, 'Pourquoi parle-t-on de « fracture numérique » ?', 'parce que tous les habitants du monde n’ont pas le même accès au numérique', ['parce que les écrans des ordinateurs se cassent', 'parce que les océans coupent les continents en deux', 'parce que tous les pays ont exactement le même réseau'], 'Fracture numérique : inégalité entre les personnes ou les territoires dans l’accès au numérique.'],
    ],
  },
  // ───────────────────────── 03 · Mieux habiter
  '03': {
    savais: ['03-sav.jpg', 'Un toit végétalisé peut réduire la température d’un bâtiment de 2 à 5 °C en été, retenir l’eau de pluie et offrir un habitat aux insectes et aux oiseaux !'],
    carte: { doc: 'd03-plan', titre: 'Carte de repérage : le quartier des Portes-Ferrées à Limoges' },
    lieux: [
      ['les Portes-Ferrées', 'un quartier', 'un quartier de Limoges, au sud du centre-ville et de la Vienne'],
      ['le centre-ville de Limoges', 'un quartier', 'le cœur de Limoges, au nord de la Vienne'],
      ['la Vienne', 'une rivière', 'la rivière qui coule entre le centre-ville et les Portes-Ferrées'],
      ['Sud Romanet', 'un parc d’activités', 'un parc d’activités juste au sud des Portes-Ferrées'],
      ['Limoges', 'une ville', 'la commune chef-lieu de la Haute-Vienne'],
      ['la Haute-Vienne', 'un département', 'le département de Limoges, en Nouvelle-Aquitaine'],
      ['la Nouvelle-Aquitaine', 'une région', 'la région du sud-ouest de la France où se trouve la Haute-Vienne'],
    ],
    emboites: [
      ['les Portes-Ferrées', 'Limoges', 'la Haute-Vienne', 'la Nouvelle-Aquitaine', 'la France', 'l’Europe', 'le monde'],
    ],
    ico: ['03-v1.png', '03-v2.png', '03-v3.png', '03-v4.png', '03-v5.png', '03-v6.png'],
    vocab: [
      ['habiter', 'vivre dans un lieu, s’y déplacer et y pratiquer différentes activités'],
      ['aménagement', 'transformation d’un territoire pour répondre aux besoins des habitants'],
      ['écoquartier', 'quartier conçu pour limiter les effets sur l’environnement et améliorer la vie des habitants'],
      ['mobilités douces', 'déplacements à pied, à vélo ou en trottinette'],
      ['développement durable', 'manière de répondre à nos besoins tout en protégeant les habitants, les ressources et l’environnement'],
      ['recyclage', 'transformation des déchets pour fabriquer de nouveaux objets'],
      ['cadre de vie', 'environnement quotidien des habitants'],
      ['réemploi', 'fait de donner une seconde vie à un objet réutilisable'],
    ],
    sens: [
      ['Les habitants ont besoin de logements et de services à proximité.', 'On construit des logements diversifiés et des services de proximité.'],
      ['Les déplacements quotidiens sont nombreux.', 'On développe les transports collectifs, le vélo et la marche.'],
      ['La construction et les transports consomment de l’énergie et polluent.', 'On utilise des énergies renouvelables, on conçoit des bâtiments économes et on limite les pollutions.'],
      ['Les ressources (eau, énergie, matières premières) sont limitées.', 'On réduit, on trie, on réutilise et on recycle pour préserver les ressources.'],
    ],
    ici: [
      ['Écoquartier urbain', '', 'Logements économes, espaces verts, services et mobilités douces.', '03-t1.jpg'],
      ['Transports collectifs', '', 'Métros, bus, tramways : des solutions pour déplacer beaucoup de personnes et limiter la pollution.', '03-t2.jpg'],
      ['Espaces verts', '', 'Parcs, jardins et toits végétalisés : ils rendent la ville plus agréable et plus fraîche.', '03-t3.jpg'],
      ['Gestion des déchets', '', 'Trier et recycler permet de réduire les déchets et de préserver les ressources naturelles.', '03-t4.jpg'],
    ],
    justif: [
      [1, 'Pourquoi aménage-t-on des espaces verts en ville ?', 'parce qu’ils rafraîchissent la ville, accueillent des êtres vivants et améliorent le cadre de vie', ['parce qu’ils remplacent les logements', 'parce qu’ils empêchent les habitants de sortir', 'parce qu’ils augmentent la pollution'], 'Le mémo : les espaces verts rafraîchissent la ville, accueillent des êtres vivants et améliorent le cadre de vie.'],
      [2, 'Pourquoi trie-t-on les déchets ?', 'pour permettre le recyclage de certains matériaux', ['pour mélanger tous les matériaux', 'pour produire plus de déchets', 'pour les jeter dans la nature'], 'Trier permet de traiter et de recycler certains matériaux.'],
      [2, 'Pourquoi ralentit-on les voitures dans une rue partagée ?', 'pour mieux protéger les piétons et les cyclistes', ['pour faire plus de bruit', 'pour supprimer les trottoirs', 'pour que les voitures aillent plus vite'], 'Rue des Portes-Ferrées : 20 km/h pour mieux protéger les usagers.'],
      [3, 'Pourquoi dit-on qu’un écoquartier permet de mieux habiter ?', 'parce qu’il réunit logements, services, espaces verts et mobilités douces en limitant les effets sur l’environnement', ['parce qu’il n’a que des parkings', 'parce qu’il est loin de tous les services', 'parce qu’il interdit les logements'], 'Le mémo : les écoquartiers regroupent logements, services, espaces verts et déplacements moins polluants.'],
      [3, 'Pourquoi réduire et réutiliser les objets avant de les jeter ?', 'pour limiter les déchets et préserver les ressources', ['pour consommer davantage de matières premières', 'pour empêcher le recyclage', 'pour remplir les déchèteries'], 'Les ressources sont limitées : on réduit, on trie, on réutilise et on recycle.'],
    ],
  },
};
