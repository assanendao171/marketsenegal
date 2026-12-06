import React from 'react';
import { Link } from 'react-router-dom';
import {
  Store,
  Handshake,
  Truck,
  UtensilsCrossed,
  Sprout,
  Check,
  ArrowRight,
} from 'lucide-react';
import { servicesData, ServiceItem } from '../data/services';
import { siteMedia } from '../data/media';
import { SectionHeader } from '../components/common/SectionHeader';
import { RevealOnScroll } from '../components/common/RevealOnScroll';
import { PartnerCTA } from '../components/home/PartnerCTA';
import { SmartImage } from '../components/common/SmartImage';

const iconMap: Record<ServiceItem['iconName'], React.FC<{ className?: string }>> = {
  Store,
  Handshake,
  Truck,
  UtensilsCrossed,
  Sprout,
};

export const ServicesPage: React.FC = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-forest-950 py-16 text-white sm:py-24">
        <div className="absolute inset-0 opacity-30">
          <SmartImage
            src={siteMedia.servicesHero.src}
            fallbackSrc={siteMedia.servicesHero.fallback}
            alt={siteMedia.servicesHero.alt}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="container-site relative z-10">
          <SectionHeader
            eyebrow="Nos services"
            title="Des services pensés pour fluidifier toute la filière agricole"
            subtitle="De l’accompagnement des exploitations jusqu’à l’approvisionnement des restaurants, hôtels et commerces."
            light
          />
        </div>
      </section>

      {/* Services Showcase */}
      <section className="section-padding bg-ivory-100">
        <div className="container-site">
          <div className="space-y-8">
            {servicesData.map((service, idx) => {
              const Icon = iconMap[service.iconName];
              return (
                <RevealOnScroll key={service.id} delayMs={idx * 60}>
                  <article className="grid grid-cols-1 gap-6 rounded-3xl border border-forest-100 bg-white p-7 shadow-soft transition hover:border-forest-200 sm:p-9 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7">
                      <div className="inline-flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-900 text-sun-300">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-800">
                          {service.audience}
                        </span>
                      </div>

                      <h2 className="mt-5 font-display text-2xl font-semibold text-forest-950 sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-forest-800/85">
                        {service.description}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-forest-50/80 p-6 lg:col-span-5">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-forest-700">
                        Points clés du service
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {service.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-sm text-forest-900"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600"
                              aria-hidden="true"
                            />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>

          {/* Quality & approach banner */}
          <RevealOnScroll className="mt-14">
            <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-forest-100 bg-white p-6 shadow-soft sm:p-10 lg:grid-cols-12">
              <div className="overflow-hidden rounded-2xl lg:col-span-5">
                <SmartImage
                  src={siteMedia.servicesQuality.src}
                  fallbackSrc={siteMedia.servicesQuality.fallback}
                  alt={siteMedia.servicesQuality.alt}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="lg:col-span-7">
                <span className="text-xs font-semibold uppercase tracking-wider text-sun-600">
                  Exigence & proximité
                </span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-forest-950 sm:text-3xl">
                  Un accompagnement sur mesure selon votre profil
                </h2>
                <p className="mt-3 text-base leading-relaxed text-forest-800/85">
                  Que vous soyez un producteur souhaitant structurer ses
                  débouchés ou un établissement professionnel recherchant des
                  produits du terroir sénégalais, notre équipe étudie vos
                  attentes avec transparence.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-800"
                  >
                    Parler de votre projet
                    <ArrowRight className="h-4 w-4 text-sun-300" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/produits"
                    className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-white px-6 py-3 text-sm font-semibold text-forest-900 transition hover:bg-forest-50"
                  >
                    Consulter les filières
                  </Link>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <PartnerCTA />
    </>
  );
};
