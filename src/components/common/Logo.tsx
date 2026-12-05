import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  showSlogan?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  showSlogan = false,
  className = '',
}) => {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? 'bg-white/10 ring-1 ring-white/20'
            : 'bg-forest-900 ring-1 ring-forest-800/20'
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
          aria-hidden="true"
        >
          {/* Warm Senegalese sun */}
          <circle cx="27" cy="12" r="5" fill="#F5B027" />
          {/* Primary leaf */}
          <path
            d="M9 28C9 17.5 16.5 11 28 11C28 22.5 21.5 29 11 29L9 28Z"
            fill={isLight ? '#9AD48B' : '#459B34'}
          />
          {/* Leaf vein */}
          <path
            d="M10 29C14.5 23.5 19.5 18.5 25.5 14"
            stroke={isLight ? '#112E21' : '#FFFFFF'}
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Ground horizon arc */}
          <path
            d="M7 32.5C13 30.5 26 30.5 33 32.5"
            stroke="#F5B027"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-bold tracking-tight sm:text-xl ${
            isLight ? 'text-white' : 'text-forest-950'
          }`}
        >
          AgroMarket{' '}
          <span className={isLight ? 'text-sun-300' : 'text-forest-600'}>
            Sénégal
          </span>
        </span>
        {showSlogan && (
          <span
            className={`mt-1 text-[11px] font-medium tracking-wide ${
              isLight ? 'text-forest-200' : 'text-forest-700/80'
            }`}
          >
            Du producteur au consommateur, sans frontières.
          </span>
        )}
      </div>
    </div>
  );
};
