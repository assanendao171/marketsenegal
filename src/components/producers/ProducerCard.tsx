import React from 'react';
import { MapPin, Sprout } from 'lucide-react';
import { ProducerProfile } from '../../data/producers';
import { SmartImage } from '../common/SmartImage';

interface ProducerCardProps {
  producer: ProducerProfile;
}

export const ProducerCard: React.FC<ProducerCardProps> = ({ producer }) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-forest-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-forest-200 hover:shadow-elevated">
      <div className="relative aspect-[4/3] overflow-hidden bg-forest-50">
        <SmartImage
          src={producer.image}
          fallbackSrc={producer.fallbackImage}
          alt={producer.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
          <span className="rounded-full bg-forest-950/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {producer.regionTag}
          </span>
          <span className="rounded-full bg-sun-500/95 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            Exemple fictif
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-forest-600">
          {producer.role}
        </p>
        <h3 className="mt-1 font-display text-xl font-semibold text-forest-950">
          {producer.name}
        </h3>

        <div className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-forest-800">
          <MapPin className="h-4 w-4 shrink-0 text-sun-600" aria-hidden="true" />
          <span>{producer.zone}</span>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-forest-800/80">
          {producer.description}
        </p>

        <div className="mt-4 rounded-2xl bg-forest-50/80 p-3.5 text-xs leading-relaxed text-forest-800">
          <span className="inline-flex items-center gap-1.5 font-semibold text-forest-950">
            <Sprout className="h-3.5 w-3.5 text-leaf-600" aria-hidden="true" />
            Pratiques mises en avant :
          </span>{' '}
          {producer.practices}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {producer.specialties.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-forest-200 bg-white px-2.5 py-1 text-xs font-medium text-forest-800"
            >
              {spec}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};
