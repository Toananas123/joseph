export const SITE_INFO = {
  brandName: 'Joseph paysagiste JD',
  shortBrand: 'Joseph JD',
  legalName: 'Joseph paysagiste JD',
  tradeLabel: 'Paysagiste à Marcoussis',
  slogan: 'Jardins créés et entretenus avec précision à Marcoussis et dans l’Essonne (91).',
  googleMapsUrl:
    'https://www.google.com/maps/place/?q=place_id:ChIJD4VOkFWO9GQRNnzBSCuDeFE',
  googleReviewUrl:
    'https://search.google.com/local/writereview?placeid=ChIJD4VOkFWO9GQRNnzBSCuDeFE',
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=10%20All.%20Aymar%20de%20la%20Baume%20Pluvinel%2C%2091460%20Marcoussis&query_place_id=ChIJD4VOkFWO9GQRNnzBSCuDeFE',
  googleRating: '5,0',
  googleRatingValue: 5.0,
  googleReviewCount: 12,
  phoneLabel: 'Voir le numéro sur Google',
  phoneNote:
    'Le numéro direct est accessible sur la fiche Google Maps de Joseph paysagiste JD.',
  streetAddress: '10 All. Aymar de la Baume Pluvinel',
  postalCode: '91460',
  city: 'Marcoussis',
  department: 'Essonne (91)',
  region: 'Essonne (91) · Marcoussis et communes voisines',
  latitude: 48.6399246,
  longitude: 2.2227547,
  hoursShort: 'Lun–Sam 9h–18h · Dim fermé',
  hoursDetail: 'Lundi – Samedi : 09h00 – 18h00 · Dimanche : Fermé',
  hoursTable: [
    { day: 'Lundi', hours: '09h00 – 18h00' },
    { day: 'Mardi', hours: '09h00 – 18h00' },
    { day: 'Mercredi', hours: '09h00 – 18h00' },
    { day: 'Jeudi', hours: '09h00 – 18h00' },
    { day: 'Vendredi', hours: '09h00 – 18h00' },
    { day: 'Samedi', hours: '09h00 – 18h00' },
    { day: 'Dimanche', hours: 'Fermé' },
  ],
  addressNote:
    '10 All. Aymar de la Baume Pluvinel, 91460 Marcoussis · Déplacements dans tout le secteur de l’Essonne (91).',
  sourceUrl:
    'https://viziplace.com/paysagistes/paysagiste-marcoussis-joseph-paysagiste-jd',
};

export const IMAGES = {
  // Photo reprise directement depuis le site actuel de Joseph paysagiste JD sur ViziPlace
  heroGarden: '/assets/joseph/hero-viziplace.webp',
  entretien: '/src/assets/images/entretien_jardin_tondeuse_1798014188643.jpg',
  tailleHaies: '/src/assets/images/taille_haie_arbustes_1798014188288.jpg',
  plantations: '/src/assets/images/creation_massif_plantations_1798014188747.jpg',
  engazonnement: '/src/assets/images/engazonnement_pelouse_1798014189684.jpg',
  dechetsVerts: '/src/assets/images/evacuation_dechets_verts_1798014189470.jpg',
  conseilJardin: '/src/assets/images/devis_conseil_jardin_1798014190368.jpg',
};

export interface ServiceItem {
  id: string;
  index: string;
  category: 'entretien' | 'creation';
  title: string;
  shortTitle: string;
  priceLabel: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  idealFor: string;
  estimatedDelay: string;
}

export const ENTRETIEN_SERVICES: ServiceItem[] = [
  {
    id: 'entretien-de-jardin',
    index: '01',
    category: 'entretien',
    title: 'Entretien de jardin',
    shortTitle: 'Entretien de jardin',
    priceLabel: 'Sur devis',
    tagline:
      'Gazon tondu, contours repris, massifs désherbés et feuilles retirées : choisissez un passage unique ou une organisation suivie.',
    description:
      'Pour un jardin de ville, une grande parcelle ou une résidence à Marcoussis et dans l’Essonne, Joseph paysagiste JD assure la tonte, la reprise des contours, le désherbage des massifs et le ramassage des feuilles selon vos besoins : intervention ponctuelle ou passage régulier.',
    image: IMAGES.entretien,
    imageAlt: 'Entretien de jardin et tonte de pelouse à Marcoussis en Essonne',
    deliverables: [
      'Tonte soignée du gazon et finitions de bordures',
      'Reprise des contours de pelouse, allées et terrasses',
      'Désherbage des massifs et retrait des feuilles mortes',
      'Passage unique ou contrat d’entretien saisonnier',
    ],
    idealFor: 'Jardins de ville, grandes parcelles, résidences et remises en état.',
    estimatedDelay: 'Intervention unique ou suivi régulier',
  },
  {
    id: 'taille-haies-arbustes',
    index: '02',
    category: 'entretien',
    title: 'Taille de haies et arbustes',
    shortTitle: 'Taille de haies',
    priceLabel: 'Sur devis',
    tagline:
      'Les haies sont entretenues et les arbustes remis en forme en fonction de chaque végétal et du moment de l’année.',
    description:
      'Chaque essence végétale demande une coupe adaptée et réalisée à la bonne saison. Nous taillons vos haies de laurier, troène, buis ou thuya avec précision, tout en respectant le cycle des plantes et la période de nidification des oiseaux.',
    image: IMAGES.tailleHaies,
    imageAlt: 'Taille de haie de laurier réalisée avec précision en Essonne',
    deliverables: [
      'Taille d’entretien des haies de clôture et d’ornement',
      'Remise en forme des arbustes à fleurs et persistants',
      'Respect du calendrier végétal et de la nidification',
      'Protection du sol et ramassage intégral des coupes',
    ],
    idealFor: 'Haies trop denses, arbustes dégarnis ou entretien bisannuel.',
    estimatedDelay: 'Sur devis selon linéaire et hauteur',
  },
  {
    id: 'evacuation-dechets-verts',
    index: '03',
    category: 'entretien',
    title: 'Évacuation des déchets verts',
    shortTitle: 'Déchets verts',
    priceLabel: 'Sur devis',
    tagline:
      'Après les tontes, les tailles et les coupes de branches, les résidus sont rassemblés, chargés puis emportés, afin de rendre un terrain net.',
    description:
      'À l’issue de chaque passage, les pelouses, les accès et les terrasses sont nettoyés. Tous les résidus végétaux sont rassemblés et évacués — ou laissés sur place à votre demande pour votre compost ou votre paillage.',
    image: IMAGES.dechetsVerts,
    imageAlt: 'Jardin nettoyé avec déchets verts rassemblés en sacs après taille',
    deliverables: [
      'Ratissage et rassemblement des résidus de tonte et de taille',
      'Nettoyage des allées, bordures et terrasses après travaux',
      'Chargement et évacuation complète des déchets verts',
      'Possibilité de conserver le broyat pour compost ou paillage',
    ],
    idealFor: 'Fin de chantier de taille, tonte, élagage ou nettoyage de printemps.',
    estimatedDelay: 'Inclus ou sur demande à chaque chantier',
  },
];

export const CREATION_SERVICES: ServiceItem[] = [
  {
    id: 'creation-et-plantations',
    index: '01',
    category: 'creation',
    title: 'Création et plantations',
    shortTitle: 'Création & plantations',
    priceLabel: 'Sur devis',
    tagline:
      'Arbustes et plantes vivaces trouvent leur place dans des massifs créés ou réorganisés en accord avec la lumière et les caractéristiques du terrain.',
    description:
      'De l’aménagement d’un espace végétalisé à la réorganisation de massifs existants, nous sélectionnons et mettons en terre arbustes, plantes vivaces et couvre-sols adaptés à l’exposition, au sol et à l’usage attendu de votre extérieur.',
    image: IMAGES.plantations,
    imageAlt: 'Création de massifs fleuris avec hortensias, lavande et buis',
    deliverables: [
      'Étude de l’exposition, de la lumière et de la nature du sol',
      'Création ou réorganisation de massifs de vivaces et arbustes',
      'Plantation soignée au bon moment de l’année',
      'Paillage pour limiter la pousse des mauvaises herbes',
    ],
    idealFor: 'Jardins neufs, massifs à structurer ou entrée de maison à valoriser.',
    estimatedDelay: 'Sur devis après visite sur place',
  },
  {
    id: 'engazonnement',
    index: '02',
    category: 'creation',
    title: 'Engazonnement',
    shortTitle: 'Engazonnement',
    priceLabel: 'Sur devis',
    tagline:
      'Le sol est préparé avant un semis ou l’installation de plaques de gazon, selon la méthode retenue.',
    description:
      'Une belle pelouse commence par une préparation rigoureuse du terrain. Nous nivelons et travaillons le sol avant de procéder soit à un semis adapté à votre usage, soit à la pose de plaques de gazon en rouleau pour un rendu immédiat.',
    image: IMAGES.engazonnement,
    imageAlt: 'Préparation du sol et pose de gazon en rouleau dans un jardin',
    deliverables: [
      'Désherbage, travail et nivellement précis du terrain',
      'Semis de gazon adapté au piétinement et à l’ombre',
      'Pose de plaques ou rouleaux de gazon naturel',
      'Conseils d’arrosage et de première tonte',
    ],
    idealFor: 'Création de pelouse neuve, réfection de gazon abîmé ou fin de chantier.',
    estimatedDelay: 'Printemps et automne recommandés',
  },
  {
    id: 'devis-conseil-sur-place',
    index: '03',
    category: 'creation',
    title: 'Devis et conseil sur place',
    shortTitle: 'Devis & conseil',
    priceLabel: 'Gratuit',
    tagline:
      'L’entreprise se déplace dans votre jardin, échange avec vous sur vos attentes et vous remet ensuite un devis détaillé avant le début des travaux.',
    description:
      'Chaque jardin a ses contraintes de lumière, d’accès et de relief. Joseph paysagiste JD se déplace gratuitement à Marcoussis et dans les communes voisines de l’Essonne pour examiner les lieux et établir une proposition chiffrée, claire et sans surprise.',
    image: IMAGES.conseilJardin,
    imageAlt: 'Jardin résidentiel aménagé en Essonne avec allée en pierre et massifs',
    deliverables: [
      'Visite sur place à Marcoussis et communes voisines (91)',
      'Écoute de vos attentes et relevé des dimensions utiles',
      'Conseils adaptés au rythme et au cycle des plantes',
      'Remise d’un devis détaillé gratuit avant travaux',
    ],
    idealFor: 'Tout projet de création, remise en état ou entretien annuel.',
    estimatedDelay: 'Gratuit et sans engagement',
  },
];

export const ALL_SERVICES: ServiceItem[] = [...ENTRETIEN_SERVICES, ...CREATION_SERVICES];

export interface ProjectItem {
  id: string;
  title: string;
  city: string;
  citySlug: string;
  category: 'entretien' | 'taille' | 'plantations' | 'engazonnement';
  categoryLabel: string;
  summary: string;
  beforeAfterNote: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jardin-buis-marcoussis',
    title: 'Entretien & taille de buis',
    city: 'Marcoussis (91)',
    citySlug: 'marcoussis',
    category: 'taille',
    categoryLabel: 'Taille & entretien',
    summary:
      'Entretien régulier d’un jardin de maison avec tonte de pelouse, taille de précision des bordures de buis et mise en forme des massifs fleuris.',
    beforeAfterNote: 'Photo reprise du site actuel (ViziPlace)',
    details: ['Taille des buis', 'Tonte de pelouse', 'Déchets verts évacués'],
    image: IMAGES.heroGarden,
    imageAlt: 'Jardin entretenu avec buis taillés et pelouse à Marcoussis',
  },
  {
    id: 'creation-massif-nozay',
    title: 'Création de massif vivaces',
    city: 'Nozay (91)',
    citySlug: 'nozay',
    category: 'plantations',
    categoryLabel: 'Création & plantations',
    summary:
      'Aménagement d’un massif d’entrée associant hortensias, lavandes, buis et graminées sur lit de paillage avec bordure en pierre naturelle.',
    beforeAfterNote: 'Massif structuré et facile à entretenir',
    details: ['Arbustes & vivaces', 'Bordure pierre', 'Paillage durable'],
    image: IMAGES.plantations,
    imageAlt: 'Création de massif de plantations en bordure de maison en Essonne',
  },
  {
    id: 'engazonnement-montlhery',
    title: 'Pose de gazon en rouleau',
    city: 'Montlhéry (91)',
    citySlug: 'montlhery',
    category: 'engazonnement',
    categoryLabel: 'Engazonnement',
    summary:
      'Préparation et nivellement de la terre avant la pose soignée de plaques de gazon naturel sur une pelouse familiale.',
    beforeAfterNote: 'Terrain nivelé et pelouse verdoyante',
    details: ['Préparation du sol', 'Nivellement fin', 'Gazon en plaques'],
    image: IMAGES.engazonnement,
    imageAlt: 'Engazonnement et pose de rouleaux de gazon naturel en Essonne',
  },
  {
    id: 'taille-haie-linas',
    title: 'Taille de haie et évacuation',
    city: 'Linas (91)',
    citySlug: 'linas',
    category: 'entretien',
    categoryLabel: 'Taille & propreté',
    summary:
      'Remise à niveau d’une haie de laurier avec protection du gazon, rassemblement et évacuation complète des branches et feuilles coupées.',
    beforeAfterNote: 'Haie droite et terrain rendu net',
    details: ['Taille raisonnée', 'Bâchage de protection', 'Chantier propre'],
    image: IMAGES.tailleHaies,
    imageAlt: 'Taille de haie de laurier et entretien de jardin près de Marcoussis',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  label: string;
  category: 'entretien' | 'taille' | 'plantations' | 'engazonnement';
  categoryLabel: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-hero-viziplace',
    src: IMAGES.heroGarden,
    alt: 'Jardin taillé et pelouse entretenue — photo issue du site actuel Joseph paysagiste JD',
    label: 'Jardin & buis taillés (site actuel)',
    category: 'taille',
    categoryLabel: 'Photo ViziPlace',
  },
  {
    id: 'gal-entretien-tonte',
    src: IMAGES.entretien,
    alt: 'Tonte de pelouse et entretien d’allée gravillonnée en Essonne',
    label: 'Tonte & entretien d’allée',
    category: 'entretien',
    categoryLabel: 'Entretien de jardin',
  },
  {
    id: 'gal-taille-haies',
    src: IMAGES.tailleHaies,
    alt: 'Taille de haie de laurier et remise en forme d’arbustes',
    label: 'Taille de haies et arbustes',
    category: 'taille',
    categoryLabel: 'Taille saisonnière',
  },
  {
    id: 'gal-plantations',
    src: IMAGES.plantations,
    alt: 'Création de massif fleuri avec hortensias blancs, lavande et paillage',
    label: 'Massif vivaces & paillage',
    category: 'plantations',
    categoryLabel: 'Création & plantations',
  },
  {
    id: 'gal-engazonnement',
    src: IMAGES.engazonnement,
    alt: 'Préparation du sol et pose de gazon en rouleau',
    label: 'Engazonnement en rouleau',
    category: 'engazonnement',
    categoryLabel: 'Engazonnement',
  },
  {
    id: 'gal-dechets-verts',
    src: IMAGES.dechetsVerts,
    alt: 'Terrasse balayée et déchets verts rassemblés dans des sacs après entretien',
    label: 'Évacuation déchets verts',
    category: 'entretien',
    categoryLabel: 'Chantier propre',
  },
  {
    id: 'gal-conseil-jardin',
    src: IMAGES.conseilJardin,
    alt: 'Jardin paysager avec pas japonais en pierre, massifs et terrasse bois',
    label: 'Aménagement paysager',
    category: 'plantations',
    categoryLabel: 'Conseil & création',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Vous présentez votre projet',
    description:
      'Précisez en quelques mots les travaux envisagés, votre commune autour de Marcoussis et la période souhaitée.',
  },
  {
    number: '02',
    title: 'Le jardin est examiné',
    description:
      'Un rendez-vous sur place permet d’observer votre terrain, d’en relever les dimensions utiles et de vous orienter.',
  },
  {
    number: '03',
    title: 'Vous recevez le devis',
    description:
      'Une proposition chiffrée et lisible vous est adressée. Les travaux ne commencent qu’après votre validation.',
  },
  {
    number: '04',
    title: 'Les travaux sont réalisés',
    description:
      'L’organisation est définie avec vous, puis le travail est effectué avec soin avant le nettoyage des lieux et l’évacuation des déchets verts.',
  },
];

export const VERIFIED_COMMITMENTS = [
  {
    title: 'Un devis détaillé avant les travaux',
    detail:
      'Après avoir vu les lieux et écouté votre demande, l’entreprise détaille chaque poste dans son devis. L’intervention est engagée uniquement avec votre accord.',
  },
  {
    title: 'Des interventions au rythme des végétaux',
    detail:
      'Le calendrier des plantes guide les travaux : la taille, la plantation et le semis sont réalisés à la période qui leur convient le mieux.',
  },
  {
    title: 'La place est rendue nette',
    detail:
      'À l’issue du passage, les pelouses, les accès et les terrasses sont nettoyés. Les résidus végétaux sont ensuite emportés.',
  },
  {
    title: 'Un contact direct à Marcoussis',
    detail:
      'Joseph paysagiste JD est installé au 10 All. Aymar de la Baume Pluvinel, 91460 Marcoussis, avec une note de 5,0/5 sur Google (12 avis).',
  },
];

export const SEASONAL_CALENDAR = [
  {
    season: 'Hiver',
    period: 'Décembre – Février',
    summary:
      'En hiver, les arbres caducs et les fruitiers peuvent être taillés, tandis que l’élagage et le débroussaillage trouvent leur place. La préparation du sol et des projets printaniers peut aussi être engagée.',
    tasks: ['Taille des arbres caducs et fruitiers', 'Élagage & débroussaillage', 'Préparation des sols et projets'],
  },
  {
    season: 'Printemps',
    period: 'Mars – Mai',
    summary:
      'Au printemps, les tontes reprennent ; les pelouses peuvent être scarifiées ou regarnies. C’est également une période adaptée à la plantation des vivaces et des arbustes ainsi qu’au paillage des massifs.',
    tasks: ['Reprise des tontes et scarification', 'Plantation de vivaces et arbustes', 'Paillage des massifs'],
  },
  {
    season: 'Été',
    period: 'Juin – Août',
    summary:
      'En été, prévoyez des tontes régulières et un arrosage maîtrisé. Le désherbage des allées et des massifs reste utile, tout comme une taille légère des haies après la nidification.',
    tasks: ['Tontes régulières', 'Désherbage allées et massifs', 'Taille légère après nidification'],
  },
  {
    season: 'Automne',
    period: 'Septembre – Novembre',
    summary:
      'L’automne convient à la mise en terre des arbres, des haies et des fruitiers, mais aussi au semis ou à la réparation d’un gazon. Les haies peuvent être taillées et les feuilles ramassées.',
    tasks: ['Plantation d’arbres et de haies', 'Semis et réparation de gazon', 'Taille de haies et ramassage'],
  },
];

export interface GoogleReview {
  id: string;
  author: string;
  initial: string;
  dateLabel: string;
  rating: number;
  text: string;
  url: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-richard',
    author: 'richard ngau',
    initial: 'R',
    dateLabel: 'Avis Google',
    rating: 5,
    text: 'Très pro ! Je vous le recommande !',
    url: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2pGaFJXVnJVSG8wVmpGR1JrdE5kVzVyVjFOSlRYYxAB!2m1!1s0x0:0x5178832b48c17c36!3m1!1s2@1:CAIQACodChtycF9oOjFhRWVrUHo0VjFGRktNdW5rV1NJTXc%7C%7C?hl=fr',
  },
  {
    id: 'rev-mehdy',
    author: 'Mehdy Benghanem',
    initial: 'M',
    dateLabel: 'Avis Google',
    rating: 5,
    text: 'Propre, efficace, excellente communication !!',
    url: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xSVWIwNDFOWEJ6YVRWcmFsTndWbkJMYW1sb09WRRAB!2m1!1s0x0:0x5178832b48c17c36!3m1!1s2@1:CAIQACodChtycF9oOlRUb041NXBzaTVralNwVnBLamloOVE%7C%7C?hl=fr',
  },
  {
    id: 'rev-rayms',
    author: 'Rayms Felix',
    initial: 'R',
    dateLabel: 'Avis Google',
    rating: 5,
    text: 'A l ecoute et franchement tres bon boulot je recommande cette personne',
    url: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2tsNk5WY3pRbFZ4V1Zwak4yUndYMHQzU214SFJXYxAB!2m1!1s0x0:0x5178832b48c17c36!3m1!1s2@1:CAIQACodChtycF9oOkl6NVczQlVxWVpjN2RwX0t3SmxHRWc%7C%7C?hl=fr',
  },
  {
    id: 'rev-tiptom',
    author: 'TIPTOM_OFF',
    initial: 'T',
    dateLabel: 'Avis Google',
    rating: 5,
    text: 'Incroyable résultat! Je recommande',
    url: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2twMFlWUnJkWE5tTUd0NmFVMDVRbHB6WlMxT05rRRAB!2m1!1s0x0:0x5178832b48c17c36!3m1!1s2@1:CAIQACodChtycF9oOkp0YVRrdXNmMGt6aU05QlpzZS1ONkE%7C%7C?hl=fr',
  },
  {
    id: 'rev-hugo',
    author: 'Hugo Ben',
    initial: 'H',
    dateLabel: 'Avis Google',
    rating: 5,
    text: 'Très beau travail, très ponctuelle à conseiller à côté personne que je connais, personne très correct et sympa Merci encore pour ce travail',
    url: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2tSbE9WQkZiMFU0Y2xjdFJFWkdOMlI2VDJOU1RHYxAB!2m1!1s0x0:0x5178832b48c17c36!3m1!1s2@1:CAIQACodChtycF9oOkRlOVBFb0U4clctREZGN2R6T2NSTGc%7C%7C?hl=fr',
  },
];

export const HOME_FAQS = [
  {
    question: 'Le devis est-il gratuit ?',
    answer:
      'Oui, aucun frais n’est demandé pour le devis et vous restez libre de l’accepter ou non. Il est préparé après l’examen du terrain sur place, afin d’évaluer le travail à prévoir avec justesse.',
  },
  {
    question: 'Dans quelles communes intervenez-vous ?',
    answer:
      'Les interventions ont lieu à Marcoussis (91460) et dans les communes voisines de l’Essonne (91) : Nozay, Villejust, Montlhéry, Linas, La Ville-du-Bois, Bruyères-le-Châtel, Fontenay-lès-Briis, Leuville-sur-Orge, Ollainville, Saint-Germain-lès-Arpajon, Arpajon, Saulx-les-Chartreux, Ballainvilliers, Longjumeau, Villebon-sur-Yvette, Briis-sous-Forges et Sainte-Geneviève-des-Bois.',
  },
  {
    question: 'Proposez-vous un entretien régulier ?',
    answer:
      'Oui, une intervention unique comme un suivi régulier peut être prévu. Ensemble, vous déterminez un passage hebdomadaire, mensuel ou saisonnier en fonction de votre jardin et de votre budget.',
  },
  {
    question: 'Quand prévoir la taille d’une haie ?',
    answer:
      'Deux interventions sont généralement suffisantes : l’une vers la fin de l’hiver, l’autre à la fin de l’été. Pour préserver les oiseaux présents dans les haies, les tailles importantes sont à éviter de la mi-mars à la fin juillet.',
  },
  {
    question: 'Que deviennent les déchets verts ?',
    answer:
      'Les résidus de tonte, de taille et les branches sont retirés à la fin du chantier. Vous pouvez toutefois demander à les garder pour alimenter votre compost ou réaliser un paillage.',
  },
  {
    question: 'Quels délais prévoir ?',
    answer:
      'Le délai dépend de la période, avec une demande généralement plus forte au printemps et à l’automne. Lorsque votre projet prend forme, contactez l’entreprise afin de prévoir un créneau.',
  },
  {
    question: 'Quand peut-on vous joindre ?',
    answer:
      'Lundi – samedi : 9h – 18h · Dimanche : fermé. En dehors de ces créneaux, utilisez le formulaire de devis ou consultez la fiche Google Maps pour joindre Joseph paysagiste JD.',
  },
];
