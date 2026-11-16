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
  const isWestern = theme?.id === 'western';

  return (
    <div className="w-full">
      {/* Header & Size Guide link */}
      <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
        <span
          className={`text-xs font-sans uppercase tracking-[0.12em] font-semibold ${
            isWestern ? 'text-[#956892]' : isDark ? 'text-[#dcc18e]' : 'text-[#8b6528]'
          }`}
        >
          {isCorset ? 'Corset Size' : isBlouse ? 'Blouse Size' : 'Drape Size'}:
        </span>
        <button
          type="button"
          onClick={onOpenSizeGuide}
          className={`inline-flex items-center gap-1 min-h-[32px] text-xs font-semibold underline underline-offset-4 transition-colors cursor-pointer ${
            isWestern
              ? 'text-[#854a63] hover:text-[#6e3a51] decoration-[#c4a6d0]'
              : isDark
              ? 'text-[#f6f4ef] hover:text-[#dcc18e] decoration-[#dcc18e]/60'
              : 'text-[#781028] hover:text-[#9e1a38] decoration-[#d4af37]/60'
          }`}
        >
          <Ruler className={`w-3.5 h-3.5 ${isWestern ? 'text-[#956892]' : isDark ? 'text-[#dcc18e]' : 'text-[#d4af37]'}`} />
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
            <button
              key={size.label}
              type="button"
              disabled={!isAvailable}
              aria-pressed={isSelected}
              aria-label={`Size ${size.label}${!isAvailable ? ' - Out of Stock' : ''}`}
              onClick={() => isAvailable && onSelectSize(size.label)}
              className={`min-w-[44px] min-h-[44px] px-4 py-2 rounded-xl font-sans text-xs font-semibold tracking-[0.08em] transition-all duration-150 flex items-center justify-center cursor-pointer select-none relative ${
                !isAvailable
                  ? isWestern
                    ? 'bg-[#f4eaf1] text-[#b59fb0] border border-[#eadbe5] cursor-not-allowed line-through opacity-65'
                    : isDark
                    ? 'bg-[#1c1c23] text-[#66625c] border border-[#2c2c36] cursor-not-allowed line-through opacity-60'
                    : 'bg-[#f4efe8] text-[#a89b91] border border-[#e5dcd1] cursor-not-allowed line-through opacity-60'
                  : isSelected
                  ? isWestern
                    ? 'bg-[#a9647d] text-white border border-[#a9647d] shadow-md shadow-[#a9647d]/25 scale-102 ring-2 ring-[#d8b4c8]'
                    : isDark
                    ? 'bg-[#f6f4ef] text-[#111114] border border-[#f6f4ef] shadow-md shadow-black/40 scale-102 ring-2 ring-[#dcc18e]/45'
                    : 'bg-[#781028] text-white border border-[#781028] shadow-md shadow-[#781028]/25 scale-102 ring-2 ring-[#781028]/30'
                  : isWestern
                  ? 'bg-white text-[#4b3345] border border-[#e3d0dd] hover:border-[#a9647d] hover:bg-[#faf2f6]'
                  : isDark
                  ? 'bg-[#22222a] text-[#e8e3da] border border-[#383844] hover:border-[#dcc18e] hover:bg-[#2a2a34]'
                  : 'bg-white text-[#38261e] border border-[#d9ccba] hover:border-[#781028] hover:bg-[#faf5ed]'
              }`}
            >
              <span>{size.label}</span>
              {!isAvailable && (
                <span className="sr-only"> (Out of Stock)</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
