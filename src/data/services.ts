export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  audience: string;
  iconName: 'Store' | 'Handshake' | 'Truck' | 'UtensilsCrossed' | 'Sprout';
}

export const servicesData: ServiceItem[] = [
  {
    id: 'commercialisation',
    title: 'Commercialisation de produits agricoles',
    shortDescription:
      'Mise en valeur et promotion commerciale des productions issues des terroirs sénégalais.',
    description:
      'Nous accompagnons la présentation et la mise en marché des récoltes agricoles — fruits, légumes, céréales, élevage et produits transformés — afin d’offrir une visibilité professionnelle aux filières locales.',
    highlights: [
      'Valorisation des gammes de saison et des spécialités régionales',
      'Présentation structurée auprès d’une clientèle diversifiée',
      'Promotion des produits bruts et transformés du Sénégal',
    ],
    audience: 'Producteurs, coopératives & acheteurs',
    iconName: 'Store',
  },
  {
    id: 'mise-en-relation',
    title: 'Mise en relation entre producteurs et acheteurs',
    shortDescription:
      'Un pont direct et transparent entre les bassins de production et la demande.',
    description:
      'AgroMarket Sénégal facilite le dialogue entre les exploitations agricoles, les groupements ruraux et les acheteurs à la recherche de partenaires fiables, en raccourcissant les circuits traditionnels.',
    highlights: [
      'Identification des besoins spécifiques des acheteurs',
      'Connexion ciblée selon les régions et les filières',
      'Relations commerciales basées sur la confiance et la clarté',
    ],
    audience: 'Acteurs agricoles & partenaires commerciaux',
    iconName: 'Handshake',
  },
  {
    id: 'distribution',
    title: 'Distribution de produits agricoles',
    shortDescription:
      'Coordination de l’acheminement depuis les zones de récolte vers les points de consommation.',
    description:
      'Nous œuvrons à fluidifier la circulation des produits agricoles entre les zones rurales et les centres urbains, avec une attention constante portée au soin des marchandises et au respect des délais.',
    highlights: [
      'Organisation des flux depuis les bassins agricoles',
      'Manutention soignée pour préserver la qualité des denrées',
      'Couverture progressive des principaux axes du pays',
    ],
    audience: 'Commerces, réseaux de distribution & collectivités',
    iconName: 'Truck',
  },
  {
    id: 'approvisionnement-horeca',
    title: 'Approvisionnement des restaurants, hôtels et commerces',
    shortDescription:
      'Des solutions pensées pour les professionnels exigeants de la restauration et du détail.',
    description:
      'Chefs cuisiniers, responsables d’achats hôteliers et commerçants bénéficient d’un interlocuteur dédié pour planifier leurs besoins en produits frais, céréales locales et denrées transformées.',
    highlights: [
      'Interlocuteur unique à l’écoute des impératifs professionnels',
      'Régularité et homogénéité des lots sélectionnés',
      'Diversité de références issues de l’agriculture sénégalaise',
    ],
    audience: 'Restaurants, hôtels, traiteurs & épiceries',
    iconName: 'UtensilsCrossed',
  },
  {
    id: 'accompagnement-producteurs',
    title: 'Accompagnement des producteurs partenaires',
    shortDescription:
      'Appui conseil sur le tri, la présentation des récoltes et la structuration des débouchés.',
    description:
      'Parce que la qualité finale commence au champ, nous collaborons avec les producteurs pour renforcer la présentation de leurs récoltes, encourager de bonnes pratiques post-récolte et pérenniser leur activité.',
    highlights: [
      'Sensibilisation aux standards de tri et de calibrage',
      'Conseils pour limiter les pertes après récolte',
      'Valorisation durable du revenu et du savoir-faire paysan',
    ],
    audience: 'Exploitants agricoles & groupements ruraux',
    iconName: 'Sprout',
  },
];
