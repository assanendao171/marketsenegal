export interface OpeningHour {
  day: string;
  hours: string;
}

export interface SiteConfig {
  companyName: string;
  slogan: string;
  country: string;
  sector: string;
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    whatsappNumber: string;
    whatsappDefaultMessage: string;
    generalLocation: string;
    regionCoverage: string;
    configNote: string;
    openingHours: OpeningHour[];
  };
  /**
   * URL d'un service d'envoi réel (ex. endpoint Formspree ou API dédiée).
   * Laisser vide ('') tant qu'aucun backend ou service tiers n'est raccordé :
   * le formulaire expliquera alors cette limitation de manière transparente.
   */
  contactFormEndpoint: string;
}

export const siteConfig: SiteConfig = {
  companyName: 'AgroMarket Sénégal',
  slogan: 'Du producteur au consommateur, sans frontières.',
  country: 'Sénégal',
  sector: 'Agriculture et commercialisation de produits agricoles',
  contact: {
    phoneDisplay: '+221 33 000 00 00',
    phoneHref: '+221330000000',
    email: 'contact@agromarket-senegal.sn',
    whatsappNumber: '221770000000',
    whatsappDefaultMessage:
      'Bonjour AgroMarket Sénégal, je souhaite échanger au sujet de vos produits et services agricoles.',
    generalLocation: 'Dakar, Sénégal — Présence dans les zones agricoles nationales',
    regionCoverage: 'Niayes • Vallée du Fleuve • Bassin Arachidier • Casamance',
    configNote:
      'Coordonnées et horaires configurables directement dans src/data/siteConfig.ts.',
    openingHours: [
      { day: 'Lundi – Vendredi', hours: '08h00 – 18h00' },
      { day: 'Samedi', hours: '08h30 – 13h30' },
      { day: 'Dimanche', hours: 'Fermé' },
    ],
  },
  contactFormEndpoint: '',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const cleanNumber = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  const text = encodeURIComponent(
    customMessage ?? siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${cleanNumber}?text=${text}`;
}
