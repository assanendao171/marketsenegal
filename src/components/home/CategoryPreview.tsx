import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { productCategories } from '../../data/products';
import { SectionHeader } from '../common/SectionHeader';
import { RevealOnScroll } from '../common/RevealOnScroll';
import { SmartImage } from '../common/SmartImage';

export const CategoryPreview: React.FC = () => {
  return (
    <section className="section-padding bg-ivory-100">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Nos filières"
            title="Des produits agricoles sénégalais dans toute leur diversité"
            subtitle="Cinq grandes catégories représentatives de la richesse de nos terroirs, présentées à titre illustratif pour découvrir notre offre."
          />
          <Link
            to="/produits"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-forest-200 bg-white px-5 py-2.5 text-sm font-semibold text-forest-900 transition hover:border-forest-300 hover:bg-forest-50 md:self-auto"
          >
            Explorer le catalogue
            <ArrowRight className="h-4 w-4 text-sun-600" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {productCategories.map((category, idx) => (
            <RevealOnScroll key={category.id} delayMs={idx * 70}>
              <Link
                to={`/produits?categorie=${encodeURIComponent(category.name)}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-forest-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-forest-200 hover:shadow-elevated"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-forest-50">
                  <SmartImage
                    src={category.image}
                    fallbackSrc={category.fallbackImage}
                    alt={category.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-forest-950/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {category.name}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold text-forest-950 group-hover:text-forest-700">
                    {category.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-forest-800/80">
                    {category.shortDesc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {category.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-forest-50 px-2.5 py-1 text-xs font-medium text-forest-800"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 group-hover:text-sun-600">
                    Voir la catégorie
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
