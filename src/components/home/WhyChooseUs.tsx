import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { siteMedia } from '../../data/media';
import { companyData } from '../../data/company';
import { SectionHeader } from '../common/SectionHeader';
import { RevealOnScroll } from '../common/RevealOnScroll';
import { SmartImage } from '../common/SmartImage';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="section-padding bg-forest-50/70">
      <div className="container-site">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <RevealOnScroll className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl shadow-elevated">
              <SmartImage
                src={siteMedia.whyChooseUs.src}
                fallbackSrc={siteMedia.whyChooseUs.fallback}
                alt={siteMedia.whyChooseUs.alt}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-forest-950/85 p-4 text-white backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6">
                <p className="font-display text-base font-medium text-sun-300">
                  Qualité • Proximité • Transparence • Engagement
                </p>
                <p className="mt-1 text-xs leading-relaxed text-forest-100/90">
                  Une approche humaine et rigoureuse au service des producteurs
                  locaux et des consommateurs exigeants.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100} className="lg:col-span-6">
            <SectionHeader
              eyebrow="Pourquoi nous choisir ?"
              title="Un partenaire de confiance pour valoriser l’agriculture sénégalaise"
              subtitle="Nous plaçons la qualité des récoltes et la clarté des échanges au cœur de notre modèle."
            />

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {companyData.whyChooseUs.map((reason) => (
                <div
                  key={reason.id}
                  className="rounded-2xl border border-forest-100 bg-white p-5 shadow-sm"
                >
                  <CheckCircle2
                    className="h-5 w-5 text-leaf-600"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-display text-base font-semibold text-forest-950">
                    {reason.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-forest-800/80">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/a-propos"
                className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-800"
              >
                Découvrir notre histoire
                <ArrowRight className="h-4 w-4 text-sun-300" aria-hidden="true" />
              </Link>
              <Link
                to="/producteurs"
                className="inline-flex items-center gap-2 rounded-full border border-forest-300 bg-white px-6 py-3 text-sm font-semibold text-forest-900 transition hover:bg-forest-100"
              >
                Voir nos producteurs
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};
