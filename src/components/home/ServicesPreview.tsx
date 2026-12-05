import React from 'react';
import { Link } from 'react-router-dom';
import {
  Store,
  Handshake,
  Truck,
  UtensilsCrossed,
  Sprout,
  ArrowRight,
} from 'lucide-react';
import { servicesData, ServiceItem } from '../../data/services';
import { SectionHeader } from '../common/SectionHeader';
import { RevealOnScroll } from '../common/RevealOnScroll';

const iconMap: Record<ServiceItem['iconName'], React.FC<{ className?: string }>> = {
  Store,
  Handshake,
  Truck,
  UtensilsCrossed,
  Sprout,
};

export const ServicesPreview: React.FC = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Nos services"
            title="Une chaîne de valeur structurée, du champ au client final"
            subtitle="Nous accompagnons les producteurs dans la commercialisation et offrons aux acheteurs professionnels un approvisionnement clair et maîtrisé."
          />
          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-forest-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-forest-800 md:self-auto"
          >
            Découvrir tous nos services
            <ArrowRight className="h-4 w-4 text-sun-300" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, idx) => {
            const Icon = iconMap[service.iconName];
            return (
              <RevealOnScroll key={service.id} delayMs={idx * 60}>
                <div className="flex h-full flex-col rounded-3xl border border-forest-100 bg-ivory-100 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-forest-200 hover:bg-white hover:shadow-soft">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-900 text-sun-300 shadow-sm">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-forest-950">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-forest-800/80">
                    {service.shortDescription}
                  </p>
                  <div className="mt-5 border-t border-forest-100 pt-4 text-xs font-semibold uppercase tracking-wider text-forest-600">
                    {service.audience}
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
};
