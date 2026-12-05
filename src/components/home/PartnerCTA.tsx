import React from 'react';
import { Link } from 'react-router-dom';
import { Handshake, MessageCircle, ArrowRight } from 'lucide-react';
import { getWhatsAppUrl } from '../../data/siteConfig';
import { RevealOnScroll } from '../common/RevealOnScroll';

export const PartnerCTA: React.FC = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-[2rem] bg-forest-900 px-6 py-12 text-white shadow-elevated sm:px-12 sm:py-16 lg:px-16">
            {/* Subtle decorative glow */}
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sun-500/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-leaf-500/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sun-300 ring-1 ring-white/15">
                  <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
                  Partenariats & Réseau agricole
                </span>

                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                  Producteur, coopérative, hôtel ou commerce : construisons un
                  partenariat durable.
                </h2>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-forest-100/90">
                  Vous souhaitez valoriser vos récoltes au sein de notre réseau
                  ou échanger sur vos besoins d’approvisionnement au Sénégal ?
                  Prenons contact simplement.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-sun-500 px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-sun-400"
                >
                  Devenir partenaire
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={getWhatsAppUrl(
                    'Bonjour AgroMarket Sénégal, je souhaite devenir partenaire.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-leaf-300" aria-hidden="true" />
                  Discuter sur WhatsApp
                </a>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
