import React from 'react';
import { formatPrice } from '../utils/sareeUtils';

interface HeroPriceProps {
  amount: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Formats large display / product prices with a smaller, cap-height-aligned INR
 * currency unit and strict lining tabular numerals powered by formatPrice().
 */
export const HeroPrice: React.FC<HeroPriceProps> = ({
  amount,
  className = '',
  style,
}) => {
  const formatted = formatPrice(amount);
  const hasRupee = formatted.startsWith('₹');
  const digits = hasRupee ? formatted.slice(1).trim() : formatted;

  return (
    <span
      style={style}
      className={`font-sans tabular-nums lining-nums inline-flex items-start leading-none whitespace-nowrap ${className}`}
    >
      {hasRupee && (
        <span
          aria-hidden="true"
          className="text-[0.6em] font-medium leading-[1.3] mr-1 select-none"
        >
          ₹
        </span>
      )}
      <span>{digits}</span>
    </span>
  );
};
