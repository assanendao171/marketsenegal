import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Settings2,
} from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../../data/siteConfig';

export const ContactInfoCard: React.FC = () => {
  return (
    <div className="flex h-full flex-col justify-between rounded-3xl bg-forest-950 p-6 text-white shadow-elevated sm:p-8 lg:p-10">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sun-300">
          Coordonnées
        </span>
        <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
          Restons en contact direct
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-forest-200/85">
          Échangez avec AgroMarket Sénégal par téléphone, e-mail ou WhatsApp
          pour toute présentation de produits, demande de partenariat ou projet
          d’approvisionnement.
        </p>

        <div className="mt-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sun-300">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-forest-300">
                Localisation générale
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                {siteConfig.contact.generalLocation}
              </p>
              <p className="mt-0.5 text-xs text-forest-200/75">
                {siteConfig.contact.regionCoverage}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sun-300">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-forest-300">
                Téléphone
              </p>
              <a
                href={`tel:${siteConfig.contact.phoneHref}`}
                className="mt-1 inline-block text-sm font-medium text-white transition hover:text-sun-300"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sun-300">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-forest-300">
                Adresse e-mail
              </p>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="mt-1 inline-block break-all text-sm font-medium text-white transition hover:text-sun-300"
              >
                {siteConfig.contact.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sun-300">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-forest-300">
                Horaires d’ouverture
              </p>
              <div className="mt-1 space-y-1 text-sm text-forest-100">
                {siteConfig.contact.openingHours.map((item) => (
                  <p key={item.day}>
                    <span className="font-medium text-white">{item.day} :</span>{' '}
                    {item.hours}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-leaf-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-leaf-500"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Échanger directement sur WhatsApp
          </a>
        </div>
      </div>

      <div className="mt-8 flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs leading-relaxed text-forest-200/80">
        <Settings2 className="mt-0.5 h-4 w-4 shrink-0 text-sun-300" aria-hidden="true" />
        <span>{siteConfig.contact.configNote}</span>
      </div>
    </div>
  );
};
