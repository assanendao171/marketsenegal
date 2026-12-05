import React, { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, MessageCircle, ArrowUpRight } from 'lucide-react';
import { Logo } from '../common/Logo';
import { getWhatsAppUrl } from '../../data/siteConfig';

const navLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/produits', label: 'Nos Produits' },
  { to: '/services', label: 'Nos Services' },
  { to: '/producteurs', label: 'Nos Producteurs' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav border-b border-forest-100 shadow-soft'
          : 'bg-white/95 border-b border-forest-100/70'
      }`}
    >
      <div className="container-site">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            to="/"
            className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-600 rounded-xl"
            aria-label="AgroMarket Sénégal - Accueil"
            onClick={() => setMobileOpen(false)}
          >
            <Logo variant="dark" />
          </Link>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Navigation principale"
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-forest-900 text-white shadow-sm'
                      : 'text-forest-900/80 hover:bg-forest-50 hover:text-forest-950'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-forest-50 px-4 py-2 text-sm font-semibold text-forest-900 transition-all duration-200 hover:border-forest-300 hover:bg-forest-100"
            >
              <MessageCircle className="h-4 w-4 text-leaf-600" aria-hidden="true" />
              WhatsApp
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-sun-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-sun-600 hover:shadow-md"
            >
              Devenir partenaire
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-forest-200 bg-white text-forest-900 transition hover:bg-forest-50 lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-forest-100 bg-white lg:hidden">
          <nav
            className="container-site flex flex-col gap-1 py-4"
            aria-label="Navigation mobile"
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-medium transition ${
                    isActive
                      ? 'bg-forest-900 text-white'
                      : 'text-forest-900 hover:bg-forest-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-forest-100 pt-4 sm:grid-cols-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-forest-200 bg-forest-50 px-4 py-3 text-sm font-semibold text-forest-900"
              >
                <MessageCircle className="h-4 w-4 text-leaf-600" aria-hidden="true" />
                Contacter sur WhatsApp
              </a>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-sun-500 px-4 py-3 text-sm font-semibold text-white"
              >
                Devenir partenaire
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
