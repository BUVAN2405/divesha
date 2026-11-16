import React from 'react';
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
  orientation = 'vertical',
  theme,
}) => {
  const isDark = Boolean(theme?.isDark);
  const isWestern = theme?.id === 'western';
  const selectedColour = colours.find((c) => c.id === selectedColourId) || colours[0];

  return (
    <div className="w-full">
      {/* Selected Label Display */}
      {orientation === 'vertical' ? (
        <div className="mb-3 flex flex-col items-center text-center w-full px-1">
          <span
            className={`text-xs font-sans uppercase tracking-[0.12em] font-semibold ${
              isWestern ? 'text-[#956892]' : isDark ? 'text-[#dcc18e]' : 'text-[#8b6528]'
            }`}
          >
            Colour
          </span>
          <span
            className={`text-xs font-semibold font-sans truncate max-w-full ${
              isWestern ? 'text-[#352331]' : isDark ? 'text-[#f6f4ef]' : 'text-[#29171f]'
            }`}
            title={selectedColour.name}
          >
            {selectedColour.name}
          </span>
        </div>
      ) : (
        <div className="mb-3 flex items-center justify-between">
          <span
            className={`text-xs font-sans uppercase tracking-[0.12em] font-semibold ${
              isWestern ? 'text-[#956892]' : isDark ? 'text-[#dcc18e]' : 'text-[#8b6528]'
            }`}
          >
            Colour:
          </span>
          <span
            className={`text-xs font-semibold font-sans ${
              isWestern ? 'text-[#352331]' : isDark ? 'text-[#f6f4ef]' : 'text-[#29171f]'
            }`}
          >
            {selectedColour.name}
          </span>
        </div>
      )}

      {/* Swatches Container: Vertical on desktop (orientation === 'vertical'), Horizontal row with scroll-snap on mobile & tablet */}
      <div
        className={
          orientation === 'vertical'
            ? 'flex flex-col gap-3 py-2 px-2 items-center w-full'
            : 'flex items-center gap-3 overflow-x-auto py-2 px-2 scrollbar-none snap-x snap-mandatory touch-pan-x'
        }
        role="group"
        aria-label="Available Colour Swatches"
      >
        {colours.map((colour) => {
          const isSelected = colour.id === selectedColour.id;

          return (
            <button
              key={colour.id}
              type="button"
              aria-pressed={isSelected}
              aria-label={`Select colour ${colour.name}`}
              title={colour.name}
              onClick={() => onSelectColour(colour)}
              className={`relative transition-all duration-200 cursor-pointer shrink-0 snap-center focus:outline-none focus-visible:ring-2 ${
                isWestern
                  ? 'focus-visible:ring-[#a9647d]'
                  : isDark
                  ? 'focus-visible:ring-[#dcc18e]'
                  : 'focus-visible:ring-[#781028]'
              } ${
                orientation === 'vertical'
                  ? 'w-14 h-14 rounded-2xl'
                  : 'w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl'
              } ${
                isSelected
                  ? isWestern
                    ? 'ring-2 ring-offset-2 ring-offset-[#faf5f8] ring-[#a9647d] scale-105 shadow-md'
                    : isDark
                    ? 'ring-2 ring-offset-2 ring-offset-[#19191f] ring-[#dcc18e] scale-105 shadow-md'
                    : 'ring-2 ring-offset-2 ring-[#781028] scale-105 shadow-md'
                  : isDark
                  ? 'ring-1 ring-white/20 hover:scale-102 opacity-85 hover:opacity-100'
                  : 'ring-1 ring-black/10 hover:scale-102 opacity-85 hover:opacity-100'
              }`}
              style={{
                backgroundColor: colour.hex,
                border: colour.borderHex ? `1px solid ${colour.borderHex}` : '1px solid rgba(0,0,0,0.12)',
              }}
            >
              {/* Selected Checkmark Indicator */}
              {isSelected && (
                <span className="absolute inset-0 flex items-center justify-center text-white drop-shadow-sm animate-in zoom-in-75 duration-150">
                  <Check
                    className={
                      orientation === 'vertical'
                        ? 'w-5 h-5 stroke-[2.8]'
                        : 'w-4 h-4 stroke-[2.5]'
                    }
                    style={{
                      color:
                        colour.hex === '#eadecc' || colour.hex === '#ffffff'
                          ? '#5a0a1a'
                          : '#ffffff',
                    }}
                  />
                </span>
              )}

              {/* Subline Micro Dot for Ivory / light tones */}
              {colour.hex === '#eadecc' && (
                <span className="absolute inset-0 border border-black/15 rounded-inherit pointer-events-none" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
