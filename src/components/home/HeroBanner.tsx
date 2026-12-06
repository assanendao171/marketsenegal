import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall, MapPin } from 'lucide-react';
import { SmartImage } from '../common/SmartImage';
import { siteMedia } from '../../data/media';
import { companyData } from '../../data/company';
import { siteConfig } from '../../data/siteConfig';

export const HeroBanner: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-forest-950 text-white">
      {/* Background photograph */}
      <div className="absolute inset-0">
        <SmartImage
          src={siteMedia.homeHero.src}
          fallbackSrc={siteMedia.homeHero.fallback}
          alt={siteMedia.homeHero.alt}
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-950/75 to-forest-950/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-forest-950/20"
          aria-hidden="true"
        />
      </div>

      <div className="container-site relative z-10 py-20 sm:py-28 lg:py-36">
        <div className="max-w-2xl">
          <div className="animate-hero-in inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sun-300 backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-sun-400" aria-hidden="true" />
            {companyData.hero.badge}
          </div>

          <h1 className="animate-hero-delay-1 mt-6 font-display text-4xl font-semibold leading-[1.12] text-white sm:text-5xl lg:text-6xl">
            {companyData.hero.title}
          </h1>

          <p className="animate-hero-delay-2 mt-6 max-w-xl text-base leading-relaxed text-forest-100/90 sm:text-lg">
            {companyData.hero.subtitle}
          </p>

          <p className="animate-hero-delay-2 mt-3 text-sm font-medium italic text-sun-300">
            « {siteConfig.slogan} »
          </p>

          <div className="animate-hero-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/produits"
              className="inline-flex items-center gap-2 rounded-full bg-sun-500 px-7 py-3.5 text-sm font-semibold text-white shadow-elevated transition-all duration-200 hover:-translate-y-0.5 hover:bg-sun-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-sun-300"
            >
              Découvrir nos produits
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <PhoneCall className="h-4 w-4 text-sun-300" aria-hidden="true" />
              Nous contacter
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
