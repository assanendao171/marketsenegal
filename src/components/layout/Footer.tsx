import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Clock, MessageCircle, ArrowRight } from 'lucide-react';
import { Logo } from '../common/Logo';
import { siteConfig, getWhatsAppUrl } from '../../data/siteConfig';
import { productCategories } from '../../data/products';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-950 text-forest-100">
      <div className="container-site py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo variant="light" showSlogan />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-forest-200/85">
              Entreprise dédiée à la valorisation et à la commercialisation des
              productions agricoles du Sénégal. Une vitrine engagée entre nos
              producteurs locaux et les marchés de consommation.
            </p>
            <div className="mt-6">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-leaf-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-leaf-500"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Échanger sur WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-semibold text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Accueil', to: '/' },
                { label: 'À propos', to: '/a-propos' },
                { label: 'Nos Produits', to: '/produits' },
                { label: 'Nos Services', to: '/services' },
                { label: 'Nos Producteurs', to: '/producteurs' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-forest-200/85 transition hover:text-sun-300"
                  >
                    <ArrowRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-white">
              Filières agricoles
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {productCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/produits?categorie=${encodeURIComponent(cat.name)}`}
                    className="text-forest-200/85 transition hover:text-sun-300"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coordinates */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-white">
              Coordonnées
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-forest-200/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun-400" aria-hidden="true" />
                <span>{siteConfig.contact.generalLocation}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sun-400" aria-hidden="true" />
                <a
                  href={`tel:${siteConfig.contact.phoneHref}`}
                  className="transition hover:text-white"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-sun-400" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="break-all transition hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sun-400" aria-hidden="true" />
                <div className="space-y-0.5">
                  {siteConfig.contact.openingHours.map((item) => (
                    <p key={item.day}>
                      <span className="text-white/90">{item.day} :</span>{' '}
                      {item.hours}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-forest-300/80 sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.companyName}. Site vitrine de présentation
            institutionnelle et agricole.
          </p>
          <p>
            {siteConfig.slogan}
          </p>
        </div>
      </div>
    </footer>
  );
};
