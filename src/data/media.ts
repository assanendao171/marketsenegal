import heroFarmImg from '../assets/images/hero-farm.jpg';
import aboutHarvestImg from '../assets/images/about-harvest.jpg';
import catFruitsImg from '../assets/images/cat-fruits.jpg';
import catLegumesImg from '../assets/images/cat-legumes.jpg';
import catElevageImg from '../assets/images/cat-elevage.jpg';

export const siteMedia = {
  homeHero: {
    src: heroFarmImg,
    fallback: heroFarmImg,
    alt: 'Terres agricoles fertiles au Sénégal au lever du soleil',
  },
  whyChooseUs: {
    src: 'https://images.unsplash.com/photo-1757627550652-30788bfce978?auto=format&fit=crop&w=1200&q=80',
    fallback: catLegumesImg,
    alt: 'Légumes frais triés et présentés en cagettes pour la distribution',
  },
  aboutHero: {
    src: 'https://images.unsplash.com/photo-1786913508060-40849d04df94?auto=format&fit=crop&w=1600&q=80',
    fallback: heroFarmImg,
    alt: 'Vue panoramique de parcelles agricoles cultivées',
  },
  aboutStory: {
    src: aboutHarvestImg,
    fallback: aboutHarvestImg,
    alt: 'Coopérative agricole au Sénégal lors du tri des récoltes',
  },
  productsHero: {
    src: 'https://images.unsplash.com/photo-1640150015443-4ffe66da8dad?auto=format&fit=crop&w=1600&q=80',
    fallback: catFruitsImg,
    alt: 'Étalage coloré de fruits et légumes frais du marché agricole',
  },
  servicesHero: {
    src: 'https://images.unsplash.com/photo-1774215915401-8be31842f24a?auto=format&fit=crop&w=1600&q=80',
    fallback: catLegumesImg,
    alt: 'Cagettes de produits agricoles frais prêtes pour la distribution',
  },
  servicesQuality: {
    src: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=1200&q=80',
    fallback: catElevageImg,
    alt: 'Préparation de produits agricoles frais pour les professionnels de la restauration',
  },
  producersHero: {
    src: 'https://images.unsplash.com/photo-1727513936418-932fc32c32f0?auto=format&fit=crop&w=1600&q=80',
    fallback: aboutHarvestImg,
    alt: 'Producteurs agricoles en plein travail de récolte dans les champs',
  },
  contactHero: {
    src: 'https://images.unsplash.com/photo-1719254416667-b9afcd05f6b1?auto=format&fit=crop&w=1600&q=80',
    fallback: heroFarmImg,
    alt: 'Sillons agricoles cultivés vus du ciel',
  },
};
