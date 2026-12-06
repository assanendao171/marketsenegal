import React from 'react';
import { siteMedia } from '../data/media';
import { SectionHeader } from '../components/common/SectionHeader';
import { ContactForm } from '../components/contact/ContactForm';
import { ContactInfoCard } from '../components/contact/ContactInfoCard';
import { RevealOnScroll } from '../components/common/RevealOnScroll';
import { SmartImage } from '../components/common/SmartImage';

export const ContactPage: React.FC = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-forest-950 py-16 text-white sm:py-24">
        <div className="absolute inset-0 opacity-30">
          <SmartImage
            src={siteMedia.contactHero.src}
            fallbackSrc={siteMedia.contactHero.fallback}
            alt={siteMedia.contactHero.alt}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="container-site relative z-10">
          <SectionHeader
            eyebrow="Contact"
            title="Parlons de vos besoins et de vos projets agricoles"
            subtitle="Producteur agricole, restaurant, hôtel, commerce ou partenaire : notre équipe est à votre écoute."
            light
          />
        </div>
      </section>

      <section className="section-padding bg-ivory-100">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <RevealOnScroll className="lg:col-span-7">
              <ContactForm />
            </RevealOnScroll>

            <RevealOnScroll delayMs={100} className="lg:col-span-5">
              <ContactInfoCard />
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </>
  );
};
