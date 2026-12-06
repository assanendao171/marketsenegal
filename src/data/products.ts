import catFruitsImg from '../assets/images/cat-fruits.jpg';
import catLegumesImg from '../assets/images/cat-legumes.jpg';
import catElevageImg from '../assets/images/cat-elevage.jpg';
import catTransformesImg from '../assets/images/cat-transformes.jpg';
import heroFarmImg from '../assets/images/hero-farm.jpg';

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
  fallbackImage: string;
  highlights: string[];
}

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  terroir: string;
  image: string;
  fallbackImage: string;
}

export const productCategories: ProductCategoryInfo[] = [
  {
    id: 'fruits',
    name: 'Fruits',
    shortDesc: 'Mangues, bananes, oranges et pastèques gorgées de soleil.',
    image: catFruitsImg,
    fallbackImage: catFruitsImg,
    highlights: ['Mangues', 'Bananes', 'Oranges', 'Pastèques'],
  },
  {
    id: 'legumes',
    name: 'Légumes',
    shortDesc: 'Oignons, tomates, carottes et pommes de terre des zones maraîchères.',
    image: catLegumesImg,
    fallbackImage: catLegumesImg,
    highlights: ['Oignons', 'Tomates', 'Carottes', 'Pommes de terre'],
  },
  {
    id: 'cereales',
    name: 'Céréales',
    shortDesc: 'Riz local, mil et maïs issus des grandes vallées céréalières.',
    image:
      'https://images.unsplash.com/photo-1794689849789-bee7701734a8?auto=format&fit=crop&w=1000&q=80',
    fallbackImage: heroFarmImg,
    highlights: ['Riz', 'Mil', 'Maïs'],
  },
  {
    id: 'elevage',
    name: "Produits d'élevage",
    shortDesc: 'Œufs frais et poulets issus d’élevages partenaires suivis.',
    image: catElevageImg,
    fallbackImage: catElevageImg,
    highlights: ['Œufs', 'Poulets'],
  },
  {
    id: 'transformes',
    name: 'Produits transformés',
    shortDesc: 'Jus naturels, huiles végétales et farines de terroir.',
    image: catTransformesImg,
    fallbackImage: catTransformesImg,
    highlights: ['Jus', 'Huiles', 'Farines'],
  },
];

export const productsData: ProductItem[] = [
  // Fruits (4 photos uniques)
  {
    id: 'mangues',
    name: 'Mangues',
    category: 'Fruits',
    description:
      'Mangues parfumées récoltées à maturité dans les vergers sénégalais, appréciées pour leur chair sucrée et leur tenue en distribution.',
    terroir: 'Casamance & Niayes',
    image:
      'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80',
    fallbackImage: catFruitsImg,
  },
  {
    id: 'bananes',
    name: 'Bananes',
    category: 'Fruits',
    description:
      'Bananes douces cultivées en zones irriguées, sélectionnées pour les ménages, commerces de proximité et établissements hôteliers.',
    terroir: 'Vallée du Fleuve & Sud',
    image:
      'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=80',
    fallbackImage: catFruitsImg,
  },
  {
    id: 'oranges',
    name: 'Oranges',
    category: 'Fruits',
    description:
      'Agrumes juteux et équilibrés en acidité, adaptés aussi bien à la consommation fraîche qu’à la préparation de jus naturels.',
    terroir: 'Vergers du Sud',
    image:
      'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=900&q=80',
    fallbackImage: catFruitsImg,
  },
  {
    id: 'pasteques',
    name: 'Pastèques',
    category: 'Fruits',
    description:
      'Pastèques généreuses et désaltérantes, triées pour leur fermeté et leur fraîcheur dès la sortie des parcelles.',
    terroir: 'Bassin Arachidier & Niayes',
    image:
      'https://images.unsplash.com/photo-1587049352847-4a222e784d38?auto=format&fit=crop&w=900&q=80',
    fallbackImage: catFruitsImg,
  },

  // Légumes (4 photos uniques)
  {
    id: 'oignons',
    name: 'Oignons',
    category: 'Légumes',
    description:
      'Oignons locaux reconnus pour leur arôme prononcé et leur bonne conservation, incontournables de la cuisine sénégalaise et professionnelle.',
    terroir: 'Niayes & Podor',
    image:
      'https://images.unsplash.com/photo-1720847009696-4f8795c36e4d?auto=format&fit=crop&w=900&q=80',
    fallbackImage: catLegumesImg,
  },
  {
    id: 'tomates',
    name: 'Tomates',
    category: 'Légumes',
    description:
      'Tomates charnues récoltées avec soin pour préserver leur fraîcheur, idéales pour la restauration, les marchés et la transformation.',
    terroir: 'Zone des Niayes',
    image:
      'https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?auto=format&fit=crop&w=900&q=80',
    fallbackImage: catLegumesImg,
  },
  {
    id: 'carottes',
    name: 'Carottes',
    category: 'Légumes',
    description:
      'Carottes croquantes et régulières issues de sols sablonneux propices au maraîchage de qualité.',
    terroir: 'Littoral des Niayes',
    image:
      'https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=900&q=80',
    fallbackImage: catLegumesImg,
  },
  {
    id: 'pommes-de-terre',
    name: 'Pommes de terre',
    category: 'Légumes',
    description:
      'Tubercules sélectionnés et calibrés pour répondre aux besoins des foyers, restaurants et collectivités.',
    terroir: 'Zone des Niayes',
    image:
      'https://images.unsplash.com/photo-1508313880080-c4bef0730395?auto=format&fit=crop&w=900&q=80',
    fallbackImage: catLegumesImg,
  },

  // Céréales (3 photos uniques)
  {
    id: 'riz',
    name: 'Riz local',
    category: 'Céréales',
    description:
      'Riz cultivé au Sénégal, valorisé auprès des consommateurs soucieux de soutenir la production céréalière nationale.',
    terroir: 'Vallée du Fleuve Sénégal',
    image:
      'https://images.unsplash.com/photo-1574860910594-296fb2a2d9e1?auto=format&fit=crop&w=900&q=80',
    fallbackImage: heroFarmImg,
  },
  {
    id: 'mil',
    name: 'Mil',
    category: 'Céréales',
    description:
      'Céréale traditionnelle emblématique, riche sur le plan nutritionnel et adaptée aux préparations culinaires comme à la mouture.',
    terroir: 'Bassin Arachidier',
    image:
      'https://images.unsplash.com/photo-1483871788521-4f224a86e166?auto=format&fit=crop&w=900&q=80',
    fallbackImage: heroFarmImg,
  },
  {
    id: 'mais',
    name: 'Maïs',
    category: 'Céréales',
    description:
      'Grains de maïs secs et propres, destinés à l’alimentation humaine, à la transformation en farine et aux usages agroalimentaires.',
    terroir: 'Sénégal Oriental & Sud',
    image:
      'https://images.unsplash.com/photo-1773649967971-aee9fc102b59?auto=format&fit=crop&w=900&q=80',
    fallbackImage: heroFarmImg,
  },

  // Produits d'élevage (2 photos uniques)
  {
    id: 'oeufs',
    name: 'Œufs frais',
    category: "Produits d'élevage",
    description:
      'Œufs collectés auprès d’élevages avicoles partenaires attachés à l’hygiène, à la fraîcheur et au suivi sanitaire.',
    terroir: 'Périurbain Dakar & Thiès',
    image:
      'https://images.unsplash.com/photo-1569127959161-2b1297b2d9a6?auto=format&fit=crop&w=900&q=80',
    fallbackImage: catElevageImg,
  },
  {
    id: 'poulets',
    name: 'Poulets de ferme',
    category: "Produits d'élevage",
    description:
      'Volailles issues de filières locales rigoureusement accompagnées pour satisfaire les cuisines familiales et professionnelles.',
    terroir: 'Thiès & Dakar',
    image:
      'https://images.unsplash.com/photo-1538451825199-8605af521e85?auto=format&fit=crop&w=900&q=80',
    fallbackImage: catElevageImg,
  },

  // Produits transformés (3 photos uniques)
  {
    id: 'jus',
    name: 'Jus naturels',
    category: 'Produits transformés',
    description:
      'Jus artisanaux élaborés à partir de fruits et plantes locales (mangue, bissap, bouye), sans artifice inutile pour préserver le goût authentique.',
    terroir: 'Unités locales de transformation',
    image:
      'https://images.unsplash.com/photo-1623227773277-a4e4a5f40284?auto=format&fit=crop&w=900&q=80',
    fallbackImage: catTransformesImg,
  },
  {
    id: 'huiles',
    name: 'Huiles végétales',
    category: 'Produits transformés',
    description:
      'Huiles pressées et conditionnées localement pour valoriser les oléagineux sénégalais avec traçabilité.',
    terroir: 'Bassin Arachidier & Dakar',
    image:
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=80',
    fallbackImage: catTransformesImg,
  },
  {
    id: 'farines',
    name: 'Farines locales',
    category: 'Produits transformés',
    description:
      'Farines fines de mil, de maïs et de céréales locales prêtes à l’emploi pour les boulangeries, pâtisseries et foyers.',
    terroir: 'Coopératives de transformation',
    image:
      'https://images.unsplash.com/photo-1714842981153-ffeaf74e7a1a?auto=format&fit=crop&w=900&q=80',
    fallbackImage: catTransformesImg,
  },
];
