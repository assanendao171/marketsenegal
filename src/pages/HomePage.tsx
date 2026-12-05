import React from 'react';
import { HeroBanner } from '../components/home/HeroBanner';
import { KeyFigures } from '../components/home/KeyFigures';
import { CategoryPreview } from '../components/home/CategoryPreview';
import { ServicesPreview } from '../components/home/ServicesPreview';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { PartnerCTA } from '../components/home/PartnerCTA';

export const HomePage: React.FC = () => {
  return (
    <>
      <HeroBanner />
      <KeyFigures />
      <CategoryPreview />
      <ServicesPreview />
      <WhyChooseUs />
      <PartnerCTA />
    </>
  );
};
