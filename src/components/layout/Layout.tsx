import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { getWhatsAppUrl } from '../../data/siteConfig';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col bg-ivory-100 text-forest-950">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />

      {/* Quick configurable WhatsApp action */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter AgroMarket Sénégal sur WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-leaf-600 px-4 py-3 text-sm font-semibold text-white shadow-elevated transition-all duration-200 hover:-translate-y-0.5 hover:bg-leaf-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
};
