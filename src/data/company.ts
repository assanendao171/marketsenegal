export interface KeyFigure {
  value: string;
  label: string;
  detail: string;
}

export interface CompanyValue {
  id: string;
  title: string;
  description: string;
  accent: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
}

export const companyData = {
  hero: {
    badge: 'Agriculture sénégalaise & Filières durables',
    title: 'Le meilleur de nos terres, directement chez vous.',
    subtitle:
      'AgroMarket Sénégal valorise le savoir-faire des producteurs locaux et facilite la commercialisation de produits agricoles frais, sains et traçables à travers tout le Sénégal et au-delà.',
  },
  figuresDisclaimer:
    'Chiffres indicatifs présentés à titre d’exemple pour illustrer le modèle de présentation d’AgroMarket Sénégal.',
  keyFigures: [
    {
      value: '5',
      label: 'Grandes filières (exemple)',
      detail: 'Fruits, légumes, céréales, élevage et produits transformés.',
    },
    {
      value: '4+',
      label: 'Bassins agricoles ciblés (exemple)',
      detail: 'Niayes, Casamance, Vallée du Fleuve et Bassin Arachidier.',
    },
    {
      value: '100 %',
      label: 'Orientation qualité (objectif)',
      detail: 'Tri rigoureux et accompagnement des producteurs partenaires.',
    },
    {
      value: 'B2B & B2C',
      label: 'Circuits de mise en relation',
      detail: 'Particuliers, hôtels, restaurants et distributeurs professionnels.',
    },
  ] as KeyFigure[],
  story: {
    title: 'Une passerelle moderne entre nos terroirs et les tables d’aujourd’hui',
    paragraphs: [
      'AgroMarket Sénégal est né d’un constat simple : nos régions agricoles regorgent de productions d’une richesse exceptionnelle, mais les producteurs manquent souvent de débouchés structurés tandis que les acheteurs recherchent une qualité constante et une origine claire.',
      'Conçue comme une structure de valorisation et d’intermédiation professionnelle, notre initiative rapproche les coopératives rurales, les maraîchers, les arboriculteurs et les professionnels de la restauration ou de la distribution.',
      'De la récolte à la mise en marché, nous défendons une agriculture sénégalaise fière, organisée et tournée vers l’avenir, sans intermédiaires superflus.',
    ],
  },
  mission: {
    title: 'Notre mission',
    text: 'Structurer la mise en marché des productions agricoles sénégalaises en offrant aux producteurs des débouchés fiables et aux consommateurs, commerces et professionnels de l’hôtellerie-restauration un accès facilité à des produits locaux de qualité.',
  },
  vision: {
    title: 'Notre vision',
    text: 'Faire rayonner l’excellence agricole du Sénégal à l’échelle nationale et internationale en bâtissant des chaînes de valeur transparentes, équitables et résilientes, du producteur au consommateur, sans frontières.',
  },
  values: [
    {
      id: 'qualite',
      title: 'Qualité',
      description:
        'Sélection rigoureuse des récoltes, respect des bonnes pratiques agricoles et attention portée à la fraîcheur à chaque étape.',
      accent: 'Exigence du terroir',
    },
    {
      id: 'proximite',
      title: 'Proximité',
      description:
        'Ancrage sur le terrain aux côtés des producteurs et écoute attentive des attentes des clients particuliers et professionnels.',
      accent: 'Lien direct',
    },
    {
      id: 'transparence',
      title: 'Transparence',
      description:
        'Communication claire sur l’origine des filières, les méthodes de travail et des relations commerciales fondées sur la confiance.',
      accent: 'Confiance durable',
    },
    {
      id: 'engagement',
      title: 'Engagement',
      description:
        'Soutien actif à la souveraineté alimentaire, à l’emploi rural et à la valorisation des transformations locales au Sénégal.',
      accent: 'Impact local',
    },
  ] as CompanyValue[],
  commitment: {
    title: 'Notre engagement pour le développement agricole sénégalais',
    points: [
      'Valorisation des filières locales et réduction des pertes après récolte grâce à une meilleure coordination des débouchés.',
      'Appui à l’organisation des groupements de producteurs, des femmes transformatrices et des jeunes entrepreneurs agricoles.',
      'Promotion des bonnes pratiques de tri, de conditionnement et de conservation adaptées aux réalités locales.',
      'Encouragement de la transformation agroalimentaire sénégalaise (jus naturels, huiles végétales et farines de céréales locales).',
    ],
  },
  whyChooseUs: [
    {
      id: 'terroir',
      title: 'Ancrage authentique dans les terroirs',
      description:
        'Une connaissance fine des bassins de production sénégalais et de leurs saisons agricoles.',
    },
    {
      id: 'qualite-suivie',
      title: 'Sélection rigoureuse & fraîcheur',
      description:
        'Des critères clairs de tri et de présentation pour répondre aux exigences des foyers et des chefs.',
    },
    {
      id: 'partenariat',
      title: 'Relation équitable avec les producteurs',
      description:
        'Un accompagnement humain qui valorise le travail agricole et favorise la pérennité des exploitations.',
    },
    {
      id: 'logistique',
      title: 'Solutions adaptées aux professionnels',
      description:
        'Une organisation pensée pour l’approvisionnement régulier des hôtels, restaurants et commerces.',
    },
  ] as WhyChooseItem[],
};
