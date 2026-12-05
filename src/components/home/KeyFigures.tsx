import React from 'react';
import { companyData } from '../../data/company';
import { RevealOnScroll } from '../common/RevealOnScroll';
import { DisclaimerBadge } from '../common/DisclaimerBadge';

export const KeyFigures: React.FC = () => {
  return (
    <section className="relative z-20 -mt-10 pb-10 sm:-mt-12">
      <div className="container-site">
        <RevealOnScroll>
          <div className="rounded-3xl border border-forest-100 bg-white p-6 shadow-elevated sm:p-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {companyData.keyFigures.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col border-l-2 border-sun-400/80 pl-4"
                >
                  <span className="font-display text-3xl font-bold text-forest-900 sm:text-4xl">
                    {item.value}
                  </span>
                  <span className="mt-1 text-sm font-semibold text-forest-950">
                    {item.label}
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-forest-700/80">
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>

            <DisclaimerBadge
              text={companyData.figuresDisclaimer}
              variant="subtle"
              className="mt-6"
            />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
