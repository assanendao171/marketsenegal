import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import {
  productsData,
  productCategories,
  ProductCategory,
} from '../data/products';
import { siteMedia } from '../data/media';
import { SectionHeader } from '../components/common/SectionHeader';
import { DisclaimerBadge } from '../components/common/DisclaimerBadge';
import { ProductCard } from '../components/products/ProductCard';
import { RevealOnScroll } from '../components/common/RevealOnScroll';
import { SmartImage } from '../components/common/SmartImage';

type FilterOption = 'Toutes' | ProductCategory;

const validCategories: FilterOption[] = [
  'Toutes',
  ...productCategories.map((c) => c.name),
];

export const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('categorie') as FilterOption) || 'Toutes';

  const [selectedCategory, setSelectedCategory] = useState<FilterOption>(
    validCategories.includes(initialCategory) ? initialCategory : 'Toutes'
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('categorie') as FilterOption | null;
    if (paramCat && validCategories.includes(paramCat)) {
      setSelectedCategory(paramCat);
    } else if (!paramCat) {
      setSelectedCategory('Toutes');
    }
  }, [searchParams]);

  const handleSelectCategory = (cat: FilterOption) => {
    setSelectedCategory(cat);
    if (cat === 'Toutes') {
      setSearchParams({});
    } else {
      setSearchParams({ categorie: cat });
    }
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return productsData.filter((item) => {
      const matchesCat =
        selectedCategory === 'Toutes' || item.category === selectedCategory;
      const matchesQuery =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.terroir.toLowerCase().includes(normalizedQuery);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest-950 py-16 text-white sm:py-24">
        <div className="absolute inset-0 opacity-30">
          <SmartImage
            src={siteMedia.productsHero.src}
            fallbackSrc={siteMedia.productsHero.fallback}
            alt={siteMedia.productsHero.alt}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="container-site relative z-10">
          <SectionHeader
            eyebrow="Nos produits"
            title="La richesse des filières agricoles du Sénégal"
            subtitle="Fruits frais, légumes des Niayes, céréales locales, élevage et produits transformés : parcourez nos gammes représentatives."
            light
          />
        </div>
      </section>

      <section className="section-padding bg-ivory-100">
        <div className="container-site">
          <DisclaimerBadge
            text="Présentation à titre illustratif : AgroMarket Sénégal est un site vitrine. Aucun tarif ni niveau de stock n’est affiché afin de ne pas présenter d’informations fictives comme réelles. Contactez-nous pour toute demande précise."
            variant="amber"
          />

          {/* Filters & Search */}
          <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filtrer par catégorie de produits"
            >
              {validCategories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectCategory(cat)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                      active
                        ? 'bg-forest-900 text-white shadow-sm'
                        : 'border border-forest-200 bg-white text-forest-900 hover:border-forest-300 hover:bg-forest-50'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un produit ou terroir…"
                aria-label="Rechercher un produit"
                className="w-full rounded-full border border-forest-200 bg-white py-2.5 pl-10 pr-4 text-sm text-forest-950 placeholder:text-forest-400 focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-100"
              />
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product, idx) => (
                <RevealOnScroll key={product.id} delayMs={(idx % 6) * 50}>
                  <ProductCard product={product} />
                </RevealOnScroll>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-3xl border border-forest-100 bg-white p-10 text-center">
              <p className="font-display text-xl font-semibold text-forest-950">
                Aucun produit ne correspond à votre recherche.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleSelectCategory('Toutes');
                }}
                className="mt-4 rounded-full bg-forest-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-forest-800"
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}

          {/* Inquiry callout */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-forest-200 bg-white p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-semibold text-forest-950">
                Vous représentez un hôtel, un restaurant ou un commerce ?
              </h3>
              <p className="mt-1.5 text-sm text-forest-800/80">
                Échangeons sur vos besoins saisonniers et les filières agricoles
                adaptées à votre activité.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-sun-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sun-600"
            >
              Prendre contact
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
