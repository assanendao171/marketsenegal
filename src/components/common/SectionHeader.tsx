import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}) => {
  const isCenter = align === 'center';

  return (
    <div className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
          light
            ? 'bg-white/10 text-sun-300 ring-1 ring-white/15'
            : 'bg-forest-100 text-forest-800 ring-1 ring-forest-200/80'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            light ? 'bg-sun-400' : 'bg-sun-500'
          }`}
        />
        {eyebrow}
      </span>

      <h2
        className={`mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.65rem] ${
          light ? 'text-white' : 'text-forest-950'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? 'text-forest-100/90' : 'text-forest-800/80'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
