import React from 'react';
import { Ruler } from 'lucide-react';
import { ProductTheme } from '../../types/theme';

export interface SizeOption {
  label: string;
  inStock: boolean;
  bustInch?: string;
  waistInch?: string;
}

interface SizePickerProps {
  sizes: SizeOption[];
  selectedSize: string;
  onSelectSize: (size: string) => void;
  onOpenSizeGuide: () => void;
  category?: string;
  theme?: ProductTheme;
}

export const SizePicker: React.FC<SizePickerProps> = ({
  sizes,
  selectedSize,
  onSelectSize,
  onOpenSizeGuide,
  category,
  theme,
}) => {
  const isBlouse = category?.toLowerCase().includes('blouse');
  const isCorset = category?.toLowerCase().includes('corset');
  const isDark = Boolean(theme?.isDark);

  return (
    <div className="w-full">
      {/* Header & Size Guide link */}
      <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
        <span
          className={`text-xs font-sans uppercase tracking-[0.08em] font-semibold ${
            isDark ? 'text-[#dcc18e]' : 'text-[#825f1d]'
          }`}
        >
          {isCorset ? 'Corset Size' : isBlouse ? 'Blouse Size' : 'Drape Size'}:
        </span>
        <button
          type="button"
          onClick={onOpenSizeGuide}
          className={`inline-flex items-center gap-1 min-h-[44px] px-2 text-xs font-semibold underline underline-offset-4 transition-colors cursor-pointer ${
            isDark
              ? 'text-[#f6f4ef] hover:text-[#dcc18e] decoration-[#dcc18e]/60'
              : 'text-[#2c1c12] hover:text-[#825f1d] decoration-[#825f1d]/60'
          }`}
        >
          <Ruler className={`w-3.5 h-3.5 ${isDark ? 'text-[#dcc18e]' : 'text-[#825f1d]'}`} />
          <span>Size Guide</span>
        </button>
      </div>

      {/* Wrapping Row of Size Buttons (min 44px wide and tall for mobile touch targets) */}
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Select product size"
      >
        {sizes.map((size) => {
          const isSelected = selectedSize === size.label;
          const isAvailable = size.inStock;

          return (
            <div
              key={size.label}
              className="relative group/size"
              title={!isAvailable ? 'Sold out' : undefined}
            >
              <button
                type="button"
                disabled={!isAvailable}
                aria-pressed={isSelected}
                aria-label={`Size ${size.label}${!isAvailable ? ' - Sold out' : ''}`}
                title={!isAvailable ? 'Sold out' : `Size ${size.label}`}
                onClick={() => isAvailable && onSelectSize(size.label)}
                className={`min-w-[44px] min-h-[44px] px-4 py-2 rounded-xl font-sans text-xs font-semibold tracking-[0.06em] transition-all duration-150 flex items-center justify-center select-none relative ${
                  !isAvailable
                    ? isDark
                      ? 'bg-[#1c1c23] text-[#a8a29e] border border-[#3a3a46] cursor-not-allowed line-through decoration-2'
                      : 'bg-[#f1ece2] text-[#575049] border border-[#d6ccbc] cursor-not-allowed line-through decoration-2'
                    : isSelected
                    ? isDark
                      ? 'bg-[#f6f4ef] text-[#111114] border border-[#f6f4ef] shadow-md shadow-black/40 scale-102 ring-2 ring-[#dcc18e]/45 cursor-pointer'
                      : 'bg-[#2c1c12] text-white border border-[#2c1c12] shadow-md shadow-[#2c1c12]/20 scale-102 ring-2 ring-[#825f1d]/40 cursor-pointer'
                    : isDark
                    ? 'bg-[#22222a] text-[#e8e3da] border border-[#383844] hover:border-[#dcc18e] hover:bg-[#2a2a34] cursor-pointer'
                    : 'bg-white text-[#1c1917] border border-[#dfd6c7] hover:border-[#2c1c12] hover:bg-[#f5efe6] cursor-pointer'
                }`}
              >
                <span>{size.label}</span>
                {!isAvailable && (
                  <span className="sr-only"> (Sold out)</span>
                )}
              </button>

              {!isAvailable && (
                <span
                  role="tooltip"
                  className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#1c1917] px-2 py-1 text-xs font-medium text-white shadow-md opacity-0 group-hover/size:opacity-100 transition-opacity z-30"
                >
                  Sold out
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
