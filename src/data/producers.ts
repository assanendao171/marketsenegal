import producerNiayesImg from '../assets/images/producer-niayes.jpg';
import aboutHarvestImg from '../assets/images/about-harvest.jpg';
import heroFarmImg from '../assets/images/hero-farm.jpg';
import catTransformesImg from '../assets/images/cat-transformes.jpg';

export interface ProducerProfile {
  id: string;
  name: string;
  role: string;
  zone: string;
  regionTag: string;
  specialties: string[];
  description: string;
  practices: string;
  image: string;
  fallbackImage: string;
  isExample: true;
}

export const producersDisclaimer =
  'Les profils ci-dessous sont des exemples fictifs créés pour illustrer la présentation du réseau de producteurs partenaires d’AgroMarket Sénégal.';

export const producersData: ProducerProfile[] = [
  {
    id: 'coop-niayes',
    name: 'Ferme Maraîchère de Notto (Exemple)',
    role: 'Groupement maraîcher partenaire',
    zone: 'Zone des Niayes — Région de Thiès',
    regionTag: 'Niayes',
    specialties: ['Oignons', 'Tomates', 'Carottes', 'Pommes de terre'],
    description:
      'Exploitation familiale structurée autour de cultures maraîchères de plein champ, privilégiant la rotation des parcelles et une récolte matinale pour préserver la fraîcheur des légumes.',
    practices: 'Irrigation raisonnée, tri manuel à la récolte et mise en cagettes aérées.',
    image: producerNiayesImg,
    fallbackImage: producerNiayesImg,
    isExample: true,
  },
  {
    id: 'vergers-casamance',
    name: 'Coopérative Fruitière du Sud (Exemple)',
    role: 'Collectif d’arboriculteurs',
    zone: 'Basse et Moyenne Casamance',
    regionTag: 'Casamance',
    specialties: ['Mangues', 'Oranges', 'Bananes', 'Jus naturels'],
    description:
      'Réseau de producteurs et de transformatrices valorisant les vergers traditionnels du Sud du Sénégal, avec une attention particulière portée à la maturité des fruits avant cueillette.',
    practices: 'Cueillette sélective, calibrage par lots et valorisation des écarts en jus.',
    image:
      'https://images.unsplash.com/photo-1761839258671-6495fdc188b3?auto=format&fit=crop&w=1000&q=80',
    fallbackImage: aboutHarvestImg,
    isExample: true,
  },
  {
    id: 'vallee-fleuve',
    name: 'Union Céréalière du Delta (Exemple)',
    role: 'Producteurs de céréales locales',
    zone: 'Vallée du Fleuve Sénégal — Saint-Louis / Podor',
    regionTag: 'Vallée du Fleuve',
    specialties: ['Riz local', 'Mil', 'Maïs', 'Farines locales'],
    description:
      'Regroupement d’exploitants engagés dans la promotion des céréales locales de qualité, du séchage soigné des grains jusqu’au conditionnement en lots homogènes.',
    practices: 'Maîtrise du taux d’humidité, nettoyage mécanique et traçabilité par parcelle.',
    image:
      'https://images.unsplash.com/photo-1746106400271-9e268cfc7cf4?auto=format&fit=crop&w=1000&q=80',
    fallbackImage: heroFarmImg,
    isExample: true,
  },
  {
    id: 'atelier-femmes',
    name: 'Atelier Terroir & Transformation (Exemple)',
    role: 'Groupement d’élevage et transformation',
    zone: 'Périurbain Dakar — Rufisque & Bambilor',
    regionTag: 'Dakar & Périurbain',
    specialties: ['Œufs frais', 'Poulets de ferme', 'Huiles végétales', 'Farines'],
    description:
      'Initiative dédiée à la production avicole suivie et à la transformation artisanale de matières premières sénégalaises dans le respect des règles d’hygiène.',
    practices: 'Contrôle qualité régulier, conditionnement propre et circuits courts.',
    image:
      'https://images.unsplash.com/photo-1781785202024-bbc831bb46dc?auto=format&fit=crop&w=1000&q=80',
    fallbackImage: catTransformesImg,
    isExample: true,
  },
];
