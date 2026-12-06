import React from 'react';
import { producersData, producersDisclaimer } from '../data/producers';
import { siteMedia } from '../data/media';
import { SectionHeader } from '../components/common/SectionHeader';
import { DisclaimerBadge } from '../components/common/DisclaimerBadge';
import { ProducerCard } from '../components/producers/ProducerCard';
import { RevealOnScroll } from '../components/common/RevealOnScroll';
import { PartnerCTA } from '../components/home/PartnerCTA';
import { SmartImage } from '../components/common/SmartImage';

export const ProducersPage: React.FC = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-forest-950 py-16 text-white sm:py-24">
        <div className="absolute inset-0 opacity-30">
          <SmartImage
            src={siteMedia.producersHero.src}
            fallbackSrc={siteMedia.producersHero.fallback}
            alt={siteMedia.producersHero.alt}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="container-site relative z-10">
          <SectionHeader
            eyebrow="Nos producteurs"
            title="Les forces vives de nos terroirs agricoles"
            subtitle="Découvrez des exemples représentatifs de producteurs, groupements et coopératives partenaires à travers les grandes régions agricoles du Sénégal."
            light
          />
        </div>
      </section>

      <section className="section-padding bg-ivory-100">
        <div className="container-site">
          <DisclaimerBadge text={producersDisclaimer} variant="amber" />

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {producersData.map((producer, idx) => (
              <RevealOnScroll key={producer.id} delayMs={idx * 80}>
                <ProducerCard producer={producer} />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <PartnerCTA />
    </>
  );
};
