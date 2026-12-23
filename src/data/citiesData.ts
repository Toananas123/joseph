import { IMAGES } from './siteData';

export interface CitySeoPage {
  slug: string;
  route: string;
  name: string;
  postalCode: string;
  department: string;
  distanceFromBase: string;
  driveTime: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  targetKeywords: string[];
  heroIntro: string;
  localContextTitle: string;
  localContextBody: string;
  housingTypes: string;
  neighborhoods: string[];
  priorityServices: {
    title: string;
    detail: string;
    targetRoute: string;
  }[];
  localProject: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  nearbySlugs: string[];
  mapPos: { x: number; y: number };
}

interface CitySeed {
  slug: string;
  name: string;
  postalCode: string;
  distanceFromBase: string;
  driveTime: string;
  angle: string;
  neighborhoods: string[];
  housingTypes: string;
  localNote: string;
  projectTitle: string;
  projectDesc: string;
  projectImg: string;
  nearbySlugs: string[];
  mapPos: { x: number; y: number };
  isBase?: boolean;
}

const CITY_SEEDS: CitySeed[] = [
  {
    slug: 'marcoussis',
    name: 'Marcoussis',
    postalCode: '91460',
    distanceFromBase: 'Sur place',
    driveTime: '0 min',
    angle: 'Siège de l’entreprise',
    neighborhoods: ['Centre-village', 'La Ronce', 'Guibeville', 'Le Mesnil', 'Les Célestins', 'Bellejame'],
    housingTypes: 'Maisons de bourg, pavillons familiaux avec jardins arborés, propriétés résidentielles et copropriétés.',
    localNote:
      'Installé au 10 All. Aymar de la Baume Pluvinel à Marcoussis, Joseph paysagiste JD connaît bien les sols et le climat de la vallée de l’Yvette et du plateau de Marcoussis. Les jardins entourés de haies et de bois demandent un entretien régulier des pelouses, des bordures et des arbustes.',
    projectTitle: 'Entretien complet et taille de buis à Marcoussis',
    projectDesc:
      'Tonte de pelouse, taille de précision des haies de buis et mise au propre des allées et massifs fleuris.',
    projectImg: IMAGES.heroGarden,
    nearbySlugs: ['nozay', 'linas', 'montlhery', 'villejust', 'la-ville-du-bois', 'fontenay-les-briis'],
    mapPos: { x: 265, y: 205 },
    isBase: true,
  },
  {
    slug: 'nozay',
    name: 'Nozay',
    postalCode: '91620',
    distanceFromBase: '3 km de Marcoussis',
    driveTime: '6 min',
    angle: 'Commune limitrophe',
    neighborhoods: ['Centre-bourg', 'La Roue', 'Le Bois de Nozay', 'Bel Air', 'Les Closeaux'],
    housingTypes: 'Pavillons de lotissement, maisons individuelles sur terrain clos et jardins de ville.',
    localNote:
      'Directement limitrophe à l’ouest de Marcoussis, Nozay regroupe de nombreuses maisons entourées de haies vives et de massifs fleuris. Nous intervenons rapidement pour la tonte, la taille des haies, l’engazonnement et la création de massifs adaptés à chaque exposition.',
    projectTitle: 'Création de massifs vivaces près de Nozay',
    projectDesc:
      'Plantation d’hortensias, lavandes et buis sur paillage avec bordure minérale soignée.',
    projectImg: IMAGES.plantations,
    nearbySlugs: ['marcoussis', 'la-ville-du-bois', 'villejust', 'fontenay-les-briis', 'montlhery'],
    mapPos: { x: 205, y: 155 },
  },
  {
    slug: 'villejust',
    name: 'Villejust',
    postalCode: '91140',
    distanceFromBase: '4 km de Marcoussis',
    driveTime: '7 min',
    angle: 'Commune limitrophe',
    neighborhoods: ['Le Village', 'Courtabœuf', 'Fretay', 'La Folie-Bessin', 'Le Bois d’Aulne'],
    housingTypes: 'Maisons de village, pavillons avec grandes pelouses et espaces verts d’entreprises.',
    localNote:
      'Au nord de Marcoussis, Villejust mêle habitat pavillonnaire, terrains boisés et zone d’activités de Courtabœuf. Les tontes suivies, la remise en forme des haies et l’évacuation des déchets verts permettent de conserver des extérieurs nets toute l’année.',
    projectTitle: 'Entretien de pelouse et allées gravillonnées',
    projectDesc:
      'Tonte régulière, reprise précise des contours et nettoyage des massifs le long des allées.',
    projectImg: IMAGES.entretien,
    nearbySlugs: ['marcoussis', 'nozay', 'villebon-sur-yvette', 'saulx-les-chartreux', 'la-ville-du-bois'],
    mapPos: { x: 235, y: 112 },
  },
  {
    slug: 'la-ville-du-bois',
    name: 'La Ville-du-Bois',
    postalCode: '91620',
    distanceFromBase: '4 km de Marcoussis',
    driveTime: '8 min',
    angle: 'Commune limitrophe',
    neighborhoods: ['Centre-ville', 'Beaulieu', 'La Plaine', 'Les Petites Coudraies', 'Parc du Château'],
    housingTypes: 'Pavillons familiaux, résidences récentes et jardins clos avec haies mitoyennes.',
    localNote:
      'À quelques minutes de Marcoussis, La Ville-du-Bois compte de nombreux jardins de taille moyenne où la taille de haies mitoyennes et la création de massifs fleuris font toute la différence sur l’intimité et l’esthétique du terrain.',
    projectTitle: 'Taille de haies et remise au propre des abords',
    projectDesc:
      'Coupe droite des haies de laurier, ramassage sur bâche et évacuation complète des déchets verts.',
    projectImg: IMAGES.tailleHaies,
    nearbySlugs: ['marcoussis', 'nozay', 'montlhery', 'ballainvilliers', 'saulx-les-chartreux'],
    mapPos: { x: 295, y: 145 },
  },
  {
    slug: 'montlhery',
    name: 'Montlhéry',
    postalCode: '91310',
    distanceFromBase: '4 km de Marcoussis',
    driveTime: '8 min',
    angle: 'Commune limitrophe',
    neighborhoods: ['Centre historique', 'La Tour', 'La Souche', 'Les Châtelliers', 'Le Parc'],
    housingTypes: 'Maisons anciennes en pierre, jardins en restanque sur coteau et pavillons résidentiels.',
    localNote:
      'Au pied de la tour de Montlhéry, les terrains en pente et les jardins murés demandent une approche soignée lors de l’engazonnement, du désherbage et de la taille d’arbustes. Joseph paysagiste JD intervient directement depuis Marcoussis.',
    projectTitle: 'Engazonnement et réfection de pelouse',
    projectDesc:
      'Travail et nivellement du sol avant installation de plaques de gazon naturel.',
    projectImg: IMAGES.engazonnement,
    nearbySlugs: ['marcoussis', 'linas', 'la-ville-du-bois', 'ballainvilliers', 'leuville-sur-orge'],
    mapPos: { x: 342, y: 192 },
  },
  {
    slug: 'linas',
    name: 'Linas',
    postalCode: '91310',
    distanceFromBase: '3 km de Marcoussis',
    driveTime: '6 min',
    angle: 'Commune limitrophe',
    neighborhoods: ['Centre-ville', 'Le Chêne Rond', 'L’Autodrome', 'La Petite Rivière', 'Les Coudray'],
    housingTypes: 'Pavillons de lotissement, maisons mitoyennes et terrains arborés.',
    localNote:
      'Voisine immédiate à l’est de Marcoussis, Linas offre de nombreux jardins privatifs exposés sud et ouest. Nous y assurons la taille saisonnière, la tonte, le désherbage des massifs et la mise en place de gazon neuf.',
    projectTitle: 'Nettoyage complet et évacuation des résidus verts',
    projectDesc:
      'Après tonte et taille, rassemblement des végétaux coupés et balayage complet de la terrasse.',
    projectImg: IMAGES.dechetsVerts,
    nearbySlugs: ['marcoussis', 'montlhery', 'leuville-sur-orge', 'ollainville', 'saint-germain-les-arpajon'],
    mapPos: { x: 325, y: 238 },
  },
  {
    slug: 'bruyeres-le-chatel',
    name: 'Bruyères-le-Châtel',
    postalCode: '91680',
    distanceFromBase: '5 km de Marcoussis',
    driveTime: '9 min',
    angle: 'Commune limitrophe',
    neighborhoods: ['Bourg', 'Le Châtel', 'Verrière', 'Le Parc de la Ronce', 'La Bruyère'],
    housingTypes: 'Grandes parcelles boisées, maisons de caractère et pavillons résidentiels.',
    localNote:
      'Au sud-ouest de Marcoussis, Bruyères-le-Châtel se distingue par ses terrains spacieux et verdoyants. L’entretien courant, le ramassage des feuilles d’automne et la création de massifs structurés valorisent ces grands extérieurs.',
    projectTitle: 'Conception et conseil sur place pour grand jardin',
    projectDesc:
      'Aménagement paysager équilibré avec pas japonais en pierre, pelouse et massifs fleuris.',
    projectImg: IMAGES.conseilJardin,
    nearbySlugs: ['marcoussis', 'fontenay-les-briis', 'ollainville', 'arpajon', 'briis-sous-forges'],
    mapPos: { x: 185, y: 268 },
  },
  {
    slug: 'fontenay-les-briis',
    name: 'Fontenay-lès-Briis',
    postalCode: '91640',
    distanceFromBase: '5 km de Marcoussis',
    driveTime: '9 min',
    angle: 'Commune limitrophe',
    neighborhoods: ['Le Village', 'Bel-Air', 'Quincampoix', 'La Forêt', 'Soucy'],
    housingTypes: 'Maisons rurales rénovées, jardins champêtres et parcelles familiales.',
    localNote:
      'À l’ouest de Marcoussis, Fontenay-lès-Briis offre un cadre rural où les haies champêtres, les vergers et les grandes pelouses demandent un suivi respectueux des saisons et du cycle des plantes.',
    projectTitle: 'Entretien de grande pelouse et allées',
    projectDesc:
      'Tonte suivie, finitions nettes le long des bordures et désherbage des massifs fleuris.',
    projectImg: IMAGES.entretien,
    nearbySlugs: ['marcoussis', 'nozay', 'briis-sous-forges', 'bruyeres-le-chatel'],
    mapPos: { x: 145, y: 208 },
  },
  {
    slug: 'leuville-sur-orge',
    name: 'Leuville-sur-Orge',
    postalCode: '91310',
    distanceFromBase: '5 km de Marcoussis',
    driveTime: '10 min',
    angle: 'Commune proche',
    neighborhoods: ['Centre-ville', 'Le Parc', 'Les Sablons', 'Quartier de l’Orge', 'La Plaine'],
    housingTypes: 'Maisons individuelles, pavillons avec terrasses et jardins familiaux.',
    localNote:
      'Dans le prolongement de Linas et Montlhéry, Leuville-sur-Orge bénéficie de la proximité directe de Marcoussis pour vos interventions d’entretien de jardin, taille de haies et réfection de pelouse.',
    projectTitle: 'Taille de haie de séparation et remise en forme',
    projectDesc:
      'Intervention soignée avec ramassage intégral et évacuation des branchages.',
    projectImg: IMAGES.tailleHaies,
    nearbySlugs: ['linas', 'montlhery', 'saint-germain-les-arpajon', 'sainte-genevieve-des-bois', 'marcoussis'],
    mapPos: { x: 378, y: 258 },
  },
  {
    slug: 'ollainville',
    name: 'Ollainville',
    postalCode: '91340',
    distanceFromBase: '6 km de Marcoussis',
    driveTime: '10 min',
    angle: 'Commune proche',
    neighborhoods: ['Bourg', 'La Roche', 'Le Rué', 'Les Petits Champs', 'Bellevue'],
    housingTypes: 'Pavillons résidentiels, maisons de ville avec jardin clos et propriétés en lisière.',
    localNote:
      'Au sud de Marcoussis, Ollainville regroupe des quartiers calmes entourés de verdure. Joseph paysagiste JD y intervient pour la tonte, la création de massifs vivaces et la remise en état avant ou après saison.',
    projectTitle: 'Création de massifs fleuris et paillage',
    projectDesc:
      'Mise en terre de vivaces et d’arbustes adaptés à l’exposition avec finition paillée.',
    projectImg: IMAGES.plantations,
    nearbySlugs: ['marcoussis', 'linas', 'arpajon', 'bruyeres-le-chatel', 'saint-germain-les-arpajon'],
    mapPos: { x: 258, y: 282 },
  },
  {
    slug: 'saint-germain-les-arpajon',
    name: 'Saint-Germain-lès-Arpajon',
    postalCode: '91180',
    distanceFromBase: '6 km de Marcoussis',
    driveTime: '11 min',
    angle: 'Commune proche',
    neighborhoods: ['Centre', 'Chanteloup', 'La Folie', 'Les Prés', 'Bords de l’Orge'],
    housingTypes: 'Maisons en bord d’Orge, pavillons familiaux et jardins ombragés.',
    localNote:
      'Près de la vallée de l’Orge, la croissance rapide des pelouses et des haies au printemps demande des passages réguliers et une taille adaptée. Nous nous déplaçons sur rendez-vous depuis Marcoussis.',
    projectTitle: 'Pose de gazon naturel sur terrain préparé',
    projectDesc:
      'Nivellement du sol et mise en place de rouleaux de gazon pour un résultat immédiat.',
    projectImg: IMAGES.engazonnement,
    nearbySlugs: ['arpajon', 'ollainville', 'linas', 'leuville-sur-orge', 'marcoussis'],
    mapPos: { x: 328, y: 312 },
  },
  {
    slug: 'arpajon',
    name: 'Arpajon',
    postalCode: '91290',
    distanceFromBase: '7 km de Marcoussis',
    driveTime: '12 min',
    angle: 'Commune proche',
    neighborhoods: ['Centre-ville', 'La Gare', 'Le Parc', 'Les Bas-Champs', 'Bords de l’Orge'],
    housingTypes: 'Maisons de ville avec jardins clos, demeures anciennes et pavillons résidentiels.',
    localNote:
      'À seulement quelques kilomètres au sud de Marcoussis, Arpajon combine jardins de ville intimes et propriétés familiales. Un passage ponctuel ou un suivi annuel permet de garder des extérieurs soignés et agréables.',
    projectTitle: 'Jardin de ville entretenu et haies taillées',
    projectDesc:
      'Entretien soigné des pelouses, buis et bordures fleuries avec évacuation des résidus.',
    projectImg: IMAGES.heroGarden,
    nearbySlugs: ['ollainville', 'saint-germain-les-arpajon', 'bruyeres-le-chatel', 'marcoussis'],
    mapPos: { x: 245, y: 338 },
  },
  {
    slug: 'saulx-les-chartreux',
    name: 'Saulx-les-Chartreux',
    postalCode: '91160',
    distanceFromBase: '6 km de Marcoussis',
    driveTime: '10 min',
    angle: 'Commune proche',
    neighborhoods: ['Centre-village', 'La Rochette', 'Les Chartreux', 'Moisy', 'Le Rocher'],
    housingTypes: 'Maisons de village, pavillons avec terrasses et grands jardins paysagers.',
    localNote:
      'Au nord-est de Marcoussis, Saulx-les-Chartreux est entouré d’espaces verts et de coteaux. Nous y assurons la création de massifs, l’engazonnement, la taille saisonnière des arbustes et l’évacuation des déchets verts.',
    projectTitle: 'Aménagement et remise en état après taille',
    projectDesc:
      'Nettoyage complet des allées et évacuation des branches et feuilles coupées.',
    projectImg: IMAGES.dechetsVerts,
    nearbySlugs: ['villejust', 'la-ville-du-bois', 'ballainvilliers', 'longjumeau', 'villebon-sur-yvette'],
    mapPos: { x: 305, y: 92 },
  },
  {
    slug: 'ballainvilliers',
    name: 'Ballainvilliers',
    postalCode: '91160',
    distanceFromBase: '6 km de Marcoussis',
    driveTime: '11 min',
    angle: 'Commune proche',
    neighborhoods: ['Centre-ville', 'Le Parc', 'Les Prés', 'La Croix Rouge', 'L’Orme'],
    housingTypes: 'Pavillons résidentiels, résidences arborées et maisons avec jardins clos.',
    localNote:
      'Limitrophe de La Ville-du-Bois et Montlhéry, Ballainvilliers fait pleinement partie du secteur couvert par Joseph paysagiste JD pour vos travaux de jardinage, taille de haies et plantations.',
    projectTitle: 'Conseil sur place et création d’allée végétalisée',
    projectDesc:
      'Visite du jardin, définition du projet et réalisation des massifs et plantations.',
    projectImg: IMAGES.conseilJardin,
    nearbySlugs: ['la-ville-du-bois', 'montlhery', 'saulx-les-chartreux', 'longjumeau', 'marcoussis'],
    mapPos: { x: 368, y: 122 },
  },
  {
    slug: 'longjumeau',
    name: 'Longjumeau',
    postalCode: '91160',
    distanceFromBase: '8 km de Marcoussis',
    driveTime: '13 min',
    angle: 'Commune proche',
    neighborhoods: ['Centre-ville', 'Balizy', 'Gravigny', 'La Rocade', 'Les Côteaux'],
    housingTypes: 'Maisons de ville, pavillons des quartiers résidentiels et copropriétés.',
    localNote:
      'Située le long de l’Yvette au nord-est de Marcoussis, Longjumeau compte de nombreux jardins privatifs et espaces collectifs nécessitant des interventions ponctuelles ou régulières tout au long de l’année.',
    projectTitle: 'Entretien de jardin et tonte régulière',
    projectDesc:
      'Passage soigné comprenant tonte, désherbage des massifs et reprise des bordures.',
    projectImg: IMAGES.entretien,
    nearbySlugs: ['saulx-les-chartreux', 'ballainvilliers', 'villebon-sur-yvette', 'la-ville-du-bois'],
    mapPos: { x: 382, y: 74 },
  },
  {
    slug: 'villebon-sur-yvette',
    name: 'Villebon-sur-Yvette',
    postalCode: '91140',
    distanceFromBase: '7 km de Marcoussis',
    driveTime: '12 min',
    angle: 'Commune proche',
    neighborhoods: ['Centre', 'Lozère', 'La Roche', 'Courtabœuf', 'Villiers'],
    housingTypes: 'Pavillons familiaux sur coteau, jardins arborés et terrains résidentiels.',
    localNote:
      'À proximité directe de Villejust et de Marcoussis, Villebon-sur-Yvette offre de beaux extérieurs arborés où la taille raisonnée des haies, l’engazonnement et l’évacuation des déchets verts sont particulièrement sollicités.',
    projectTitle: 'Taille d’arbustes et haies d’ornement',
    projectDesc:
      'Remise en forme saisonnière et respect du cycle végétal des haies et massifs.',
    projectImg: IMAGES.tailleHaies,
    nearbySlugs: ['villejust', 'saulx-les-chartreux', 'longjumeau', 'nozay', 'marcoussis'],
    mapPos: { x: 205, y: 68 },
  },
  {
    slug: 'briis-sous-forges',
    name: 'Briis-sous-Forges',
    postalCode: '91640',
    distanceFromBase: '7 km de Marcoussis',
    driveTime: '12 min',
    angle: 'Commune proche',
    neighborhoods: ['Centre-village', 'La Boissière', 'Invilliers', 'Frileuse', 'Le Château'],
    housingTypes: 'Maisons de campagne, jardins spacieux en lisière de forêt et pavillons.',
    localNote:
      'En bordure ouest de Fontenay-lès-Briis, Briis-sous-Forges bénéficie d’un environnement naturel verdoyant. Nous y réalisons l’entretien de grandes parcelles, la création de massifs et la plantation d’arbustes adaptés.',
    projectTitle: 'Plantation de massifs structurés en pierre',
    projectDesc:
      'Sélection d’arbustes et vivaces en accord avec la lumière et la terre du jardin.',
    projectImg: IMAGES.plantations,
    nearbySlugs: ['fontenay-les-briis', 'bruyeres-le-chatel', 'marcoussis', 'nozay'],
    mapPos: { x: 88, y: 245 },
  },
  {
    slug: 'sainte-genevieve-des-bois',
    name: 'Sainte-Geneviève-des-Bois',
    postalCode: '91700',
    distanceFromBase: '9 km de Marcoussis',
    driveTime: '15 min',
    angle: 'Commune proche',
    neighborhoods: ['Centre-ville', 'Le Donjon', 'Saint-Hubert', 'Les Aunettes', 'La Boële'],
    housingTypes: 'Pavillons individuels, lotissements familiaux et jardins de ville.',
    localNote:
      'À l’est de Leuville-sur-Orge et Montlhéry, Sainte-Geneviève-des-Bois complète le secteur d’intervention de Joseph paysagiste JD pour vos demandes d’entretien, taille de haies, engazonnement et évacuation des déchets verts.',
    projectTitle: 'Réfection de pelouse et pose de gazon',
    projectDesc:
      'Préparation complète du terrain et mise en place de plaques de gazon naturel.',
    projectImg: IMAGES.engazonnement,
    nearbySlugs: ['leuville-sur-orge', 'montlhery', 'linas', 'saint-germain-les-arpajon'],
    mapPos: { x: 455, y: 232 },
  },
];

export const CITIES: CitySeoPage[] = CITY_SEEDS.map((seed) => ({
  slug: seed.slug,
  route: `/paysagiste-${seed.slug}`,
  name: seed.name,
  postalCode: seed.postalCode,
  department: 'Essonne (91)',
  distanceFromBase: seed.distanceFromBase,
  driveTime: seed.driveTime,
  seoTitle: `Paysagiste à ${seed.name} (${seed.postalCode}) | Joseph paysagiste JD`,
  metaDescription: `Joseph paysagiste JD à ${seed.name} (${seed.postalCode}) : entretien de jardin, taille de haies, création de massifs, engazonnement et évacuation des déchets verts. Devis gratuit.`,
  h1: seed.isBase
    ? `Votre paysagiste à ${seed.name} (${seed.postalCode})`
    : `Paysagiste à ${seed.name} (${seed.postalCode})`,
  targetKeywords: [
    `Paysagiste ${seed.name}`,
    `entretien de jardin ${seed.name}`,
    `taille de haies ${seed.postalCode}`,
    `engazonnement ${seed.name}`,
  ],
  heroIntro: seed.isBase
    ? `Basé au 10 All. Aymar de la Baume Pluvinel à ${seed.name} (${seed.postalCode}), Joseph paysagiste JD crée et entretient votre jardin avec précision : tonte, taille de haies, massifs, engazonnement et évacuation des déchets verts.`
    : `À ${seed.distanceFromBase.toLowerCase()} (${seed.driveTime}), Joseph paysagiste JD se déplace à ${seed.name} (${seed.postalCode}) pour l’entretien de jardin, la taille de haies, la création de massifs, l’engazonnement et l’évacuation des déchets verts.`,
  localContextTitle: seed.isBase
    ? `Un paysagiste local installé à ${seed.name}`
    : `Entretien et création de jardins à ${seed.name}`,
  localContextBody: seed.localNote,
  housingTypes: seed.housingTypes,
  neighborhoods: seed.neighborhoods,
  priorityServices: [
    {
      title: 'Entretien de jardin',
      detail: `Tonte du gazon, contours repris, massifs désherbés et feuilles retirées à ${seed.name} en passage unique ou régulier.`,
      targetRoute: '/entretien-jardin',
    },
    {
      title: 'Taille de haies et arbustes',
      detail: 'Entretien des haies et remise en forme des arbustes selon chaque végétal et la saison.',
      targetRoute: '/entretien-jardin',
    },
    {
      title: 'Création et plantations',
      detail: `Création ou réorganisation de massifs de vivaces et d’arbustes adaptés au terrain à ${seed.name}.`,
      targetRoute: '/creation-amenagement',
    },
    {
      title: 'Engazonnement & déchets verts',
      detail: 'Préparation du sol avant semis ou rouleaux de gazon, et évacuation complète des déchets verts.',
      targetRoute: '/creation-amenagement',
    },
  ],
  localProject: {
    title: seed.projectTitle,
    description: seed.projectDesc,
    image: seed.projectImg,
    imageAlt: `${seed.projectTitle} — Joseph paysagiste JD (${seed.postalCode})`,
  },
  faqs: [
    {
      question: `Le devis est-il gratuit à ${seed.name} ?`,
      answer: `Oui, Joseph paysagiste JD se déplace gratuitement à ${seed.name} (${seed.postalCode}) pour examiner votre jardin et vous remettre un devis détaillé avant tout engagement.`,
    },
    {
      question: `Proposez-vous un entretien régulier ou ponctuel à ${seed.name} ?`,
      answer: `Les deux sont possibles : vous pouvez demander un passage unique pour une remise en état ou planifier un entretien hebdomadaire, mensuel ou saisonnier.`,
    },
    {
      question: `Que deviennent les déchets verts après l’intervention à ${seed.name} ?`,
      answer:
        'Les résidus de tonte, tailles et branchages sont rassemblés, chargés puis emportés afin de rendre un terrain net. Vous pouvez aussi demander à les conserver pour le compost ou le paillage.',
    },
  ],
  nearbySlugs: seed.nearbySlugs,
  mapPos: seed.mapPos,
}));

export function getCityByRoute(route: string): CitySeoPage | undefined {
  return CITIES.find((c) => c.route === route);
}

export function getCityBySlug(slug: string): CitySeoPage | undefined {
  return CITIES.find((c) => c.slug === slug);
}
