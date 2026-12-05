import React from 'react';
import { Info } from 'lucide-react';

interface DisclaimerBadgeProps {
  text: string;
  variant?: 'subtle' | 'amber';
  className?: string;
}

export const DisclaimerBadge: React.FC<DisclaimerBadgeProps> = ({
  text,
  variant = 'subtle',
  className = '',
}) => {
  const styles =
    variant === 'amber'
      ? 'border-sun-300/70 bg-sun-50 text-forest-900'
      : 'border-forest-200 bg-forest-50/80 text-forest-800';

  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm leading-relaxed ${styles} ${className}`}
      role="note"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-sun-600" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
};
