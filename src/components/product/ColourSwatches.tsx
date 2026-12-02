import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { ProductTheme } from '../../types/theme';

export interface ColourOption {
  id: string;
  name: string;
  hex: string;
  borderHex?: string;
  media: {
    closeup: string;
    worn: string;
    front: string;
    back: string;
    video?: string;
  };
}

interface ColourSwatchesProps {
  colours: ColourOption[];
  selectedColourId: string;
  onSelectColour: (colour: ColourOption) => void;
  orientation?: 'vertical' | 'horizontal';
  theme?: ProductTheme;
}

export const ColourSwatches: React.FC<ColourSwatchesProps> = ({
  colours,
  selectedColourId,
  onSelectColour,
  theme,
}) => {
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const isDark = Boolean(theme?.isDark);
  const selectedColour = colours.find((c) => c.id === selectedColourId) || colours[0];
  const displayName = hoveredName || selectedColour.name;

  return (
    <div className="w-full pt-2">
      {/* Visible Selected / Hovered Colour Label */}
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span
          className={`text-xs font-sans uppercase tracking-[0.06em] font-semibold ${
            isDark ? 'text-[#dcc18e]' : 'text-[#825f1d]'
          }`}
        >
          Colour:
        </span>
        <span
          className={`text-sm font-semibold font-sans transition-colors ${
            isDark ? 'text-[#f6f4ef]' : 'text-[#1c1917]'
          }`}
          aria-live="polite"
        >
          {displayName}
        </span>
      </div>

      {/* 32px Circular Colour Swatches with Selected Ring & Hover Tooltip */}
      <div
        className="flex flex-wrap items-center gap-3 py-1"
        role="group"
        aria-label="Available Colour Swatches"
      >
        {colours.map((colour) => {
          const isSelected = colour.id === selectedColour.id;

          return (
            <div key={colour.id} className="relative group/swatch flex items-center justify-center">
              <button
                type="button"
                aria-pressed={isSelected}
                aria-label={`Select colour ${colour.name}`}
                title={colour.name}
                onMouseEnter={() => setHoveredName(colour.name)}
                onMouseLeave={() => setHoveredName(null)}
                onFocus={() => setHoveredName(colour.name)}
                onBlur={() => setHoveredName(null)}
                onClick={() => onSelectColour(colour)}
                className={`relative w-8 h-8 rounded-full transition-all duration-150 cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 ${
                  isDark ? 'focus-visible:ring-[#dcc18e]' : 'focus-visible:ring-[#2c1c12]'
                } ${
                  isSelected
                    ? isDark
                      ? 'ring-2 ring-offset-2 ring-offset-[#19191f] ring-[#dcc18e] scale-105 shadow-md'
                      : 'ring-2 ring-offset-2 ring-offset-[#faf8f5] ring-[#2c1c12] scale-105 shadow-md'
                    : isDark
                    ? 'ring-1 ring-white/25 hover:scale-105'
                    : 'ring-1 ring-black/20 hover:scale-105'
                }`}
                style={{
                  backgroundColor: colour.hex,
                  border: colour.borderHex ? `1px solid ${colour.borderHex}` : '1px solid rgba(0,0,0,0.14)',
                }}
              >
                {isSelected && (
                  <span className="absolute inset-0 flex items-center justify-center animate-in zoom-in-75 duration-150">
                    <Check
                      className="w-4 h-4 stroke-[2.5]"
                      style={{
                        color:
                          colour.hex === '#eadecc' || colour.hex === '#ffffff'
                            ? '#2c1c12'
                            : '#ffffff',
                      }}
                    />
                  </span>
                )}
              </button>

              {/* Hover / Focus Floating Colour Name */}
              <span
                role="tooltip"
                className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#1c1917] px-2 py-1 text-xs font-medium text-white shadow-md opacity-0 group-hover/swatch:opacity-100 group-focus-within/swatch:opacity-100 transition-opacity z-30"
              >
                {colour.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
