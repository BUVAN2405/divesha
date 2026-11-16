import React from 'react';

interface HeroPriceProps {
  amount: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Formats large display / product prices with a smaller (0.55em), weight-500,
 * cap-height-aligned INR currency unit and strict lining tabular numerals.
 */
export const HeroPrice: React.FC<HeroPriceProps> = ({
  amount,
  className = '',
  style,
}) => {
  const formattedDigits = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(amount);

  return (
    <span
      style={style}
      className={`font-sans tabular-nums lining-nums inline-flex items-start leading-none whitespace-nowrap ${className}`}
    >
      <span
        aria-hidden="true"
        className="text-[0.55em] font-medium leading-[1.3] mr-1 select-none"
      >
        ₹
      </span>
      <span>{formattedDigits}</span>
    </span>
  );
};
