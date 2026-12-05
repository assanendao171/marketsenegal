import catFruitsImg from '../assets/images/cat-fruits.jpg';
import catLegumesImg from '../assets/images/cat-legumes.svg';
import catCerealesImg from '../assets/images/cat-cereales.svg';
import catElevageImg from '../assets/images/cat-elevage.jpg';
import catTransformesImg from '../assets/images/cat-transformes.jpg';

export type ProductCategory =
  | 'Fruits'
  | 'Légumes'
  | 'Céréales'
  | "Produits d'élevage"
  | 'Produits transformés';

export interface ProductCategoryInfo {
  id: string;
  name: ProductCategory;
  shortDesc: string;
  image: string;
  highlights: string[];
}

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  terroir: string;
  image: string;
}

export const productCategories: ProductCategoryInfo[] = [
  {
    id: 'fruits',
    name: 'Fruits',
    shortDesc: 'Mangues, bananes, oranges et pastèques gorgées de soleil.',
    image: catFruitsImg,
    highlights: ['Mangues', 'Bananes', 'Oranges', 'Pastèques'],
  },
  {
    id: 'legumes',
    name: 'Légumes',
    shortDesc: 'Oignons, tomates, carottes et pommes de terre des zones maraîchères.',
    image: catLegumesImg,
    highlights: ['Oignons', 'Tomates', 'Carottes', 'Pommes de terre'],
  },
  {
    id: 'cereales',
    name: 'Céréales',
    shortDesc: 'Riz local, mil et maïs issus des grandes vallées céréalières.',
    image: catCerealesImg,
    highlights: ['Riz', 'Mil', 'Maïs'],
  },
  {
    id: 'elevage',
    name: "Produits d'élevage",
    shortDesc: 'Œufs frais et poulets issus d’élevages partenaires suivis.',
    image: catElevageImg,
    highlights: ['Œufs', 'Poulets'],
  },
  {
    id: 'transformes',
    name: 'Produits transformés',
    shortDesc: 'Jus naturels, huiles végétales et farines de terroir.',
    image: catTransformesImg,
    highlights: ['Jus', 'Huiles', 'Farines'],
  },
];

export const productsData: ProductItem[] = [
  // Fruits
  {
    id: 'mangues',
    name: 'Mangues',
    category: 'Fruits',
    description:
      'Mangues parfumées récoltées à maturité dans les vergers sénégalais, appréciées pour leur chair sucrée et leur tenue en distribution.',
    terroir: 'Casamance & Niayes',
    image: catFruitsImg,
  },
  {
    id: 'bananes',
    name: 'Bananes',
    category: 'Fruits',
    description:
      'Bananes douces cultivées en zones irriguées, sélectionnées pour les ménages, commerces de proximité et établissements hôteliers.',
    terroir: 'Vallée du Fleuve & Sud',
    image: catFruitsImg,
  },
  {
    id: 'oranges',
    name: 'Oranges',
    category: 'Fruits',
    description:
      'Agrumes juteux et équilibrés en acidité, adaptés aussi bien à la consommation fraîche qu’à la préparation de jus naturels.',
    terroir: 'Vergers du Sud',
    image: catFruitsImg,
  },
  {
    id: 'pasteques',
    name: 'Pastèques',
    category: 'Fruits',
    description:
      'Pastèques généreuses et désaltérantes, triées pour leur fermeté et leur fraîcheur dès la sortie des parcelles.',
    terroir: 'Bassin Arachidier & Niayes',
    image: catFruitsImg,
  },

  // Légumes
  {
    id: 'oignons',
    name: 'Oignons',
    category: 'Légumes',
    description:
      'Oignons locaux reconnus pour leur arôme prononcé et leur bonne conservation, incontournables de la cuisine sénégalaise et professionnelle.',
    terroir: 'Niayes & Podor',
    image: catLegumesImg,
  },
  {
    id: 'tomates',
    name: 'Tomates',
    category: 'Légumes',
    description:
      'Tomates charnues récoltées avec soin pour préserver leur fraîcheur, idéales pour la restauration, les marchés et la transformation.',
    terroir: 'Zone des Niayes',
    image: catLegumesImg,
  },
  {
    id: 'carottes',
    name: 'Carottes',
    category: 'Légumes',
    description:
      'Carottes croquantes et régulières issues de sols sablonneux propices au maraîchage de qualité.',
    terroir: 'Littoral des Niayes',
    image: catLegumesImg,
  },
  {
    id: 'pommes-de-terre',
    name: 'Pommes de terre',
    category: 'Légumes',
    description:
      'Tubercules sélectionnés et calibrés pour répondre aux besoins des foyers, restaurants et collectivités.',
    terroir: 'Zone des Niayes',
    image: catLegumesImg,
  },

  // Céréales
  {
    id: 'riz',
    name: 'Riz local',
    category: 'Céréales',
    description:
      'Riz cultivé au Sénégal, valorisé auprès des consommateurs soucieux de soutenir la production céréalière nationale.',
    terroir: 'Vallée du Fleuve Sénégal',
    image: catCerealesImg,
  },
  {
    id: 'mil',
    name: 'Mil',
    category: 'Céréales',
    description:
      'Céréale traditionnelle emblématique, riche sur le plan nutritionnel et adaptée aux préparations culinaires comme à la mouture.',
    terroir: 'Bassin Arachidier',
    image: catCerealesImg,
  },
  {
    id: 'mais',
    name: 'Maïs',
    category: 'Céréales',
    description:
      'Grains de maïs secs et propres, destinés à l’alimentation humaine, à la transformation en farine et aux usages agroalimentaires.',
    terroir: 'Sénégal Oriental & Sud',
    image: catCerealesImg,
  },

  // Produits d'élevage
  {
    id: 'oeufs',
    name: 'Œufs frais',
    category: "Produits d'élevage",
    description:
      'Œufs collectés auprès d’élevages avicoles partenaires attachés à l’hygiène, à la fraîcheur et au suivi sanitaire.',
    terroir: 'Périurbain Dakar & Thiès',
    image: catElevageImg,
  },
  {
    id: 'poulets',
    name: 'Poulets de ferme',
    category: "Produits d'élevage",
    description:
      'Volailles issues de filières locales rigoureusement accompagnées pour satisfaire les cuisines familiales et professionnelles.',
    terroir: 'Thiès & Dakar',
    image: catElevageImg,
  },

  // Produits transformés
  {
    id: 'jus',
    name: 'Jus naturels',
    category: 'Produits transformés',
    description:
      'Jus artisanaux élaborés à partir de fruits et plantes locales (mangue, bissap, bouye), sans artifice inutile pour préserver le goût authentique.',
    terroir: 'Unités locales de transformation',
    image: catTransformesImg,
  },
  {
    id: 'huiles',
    name: 'Huiles végétales',
    category: 'Produits transformés',
    description:
      'Huiles pressées et conditionnées localement pour valoriser les oléagineux sénégalais avec traçabilité.',
    terroir: 'Bassin Arachidier & Dakar',
    image: catTransformesImg,
  },
  {
    id: 'farines',
    name: 'Farines locales',
    category: 'Produits transformés',
    description:
      'Farines fines de mil, de maïs et de céréales locales prêtes à l’emploi pour les boulangeries, pâtisseries et foyers.',
    terroir: 'Coopératives de transformation',
    image: catTransformesImg,
  },
];
