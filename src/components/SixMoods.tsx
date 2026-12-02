import React, { useState } from 'react';
import { SIX_MOODS, MoodItem } from '../data/sareeData';

export const MOOD_CODE_MAP: Record<string, string> = {
  'mood-wedding': 'NL-001',
  'mood-icons': 'NL-002',
  'mood-banarasi': 'NL-003',
  'mood-temple': 'NL-004',
  'mood-korvai': 'NL-005',
  'mood-zari': 'NL-009',
};

export const MOOD_STYLE_MAP: Record<
  string,
  { glow: string; border: string; label: string }
> = {
  'mood-wedding': {
    glow: 'rgba(212, 175, 55, 0.55)', // Metallic 24K Gold glow
    border: 'rgba(212, 175, 55, 0.45)',
    label: 'GOLD BROCADE',
  },
  'mood-icons': {
    glow: 'rgba(120, 16, 40, 0.5)', // Wine / Deep Crimson velvet glow
    border: 'rgba(120, 16, 40, 0.45)',
    label: 'WINE VELVET',
  },
  'mood-banarasi': {
    glow: 'rgba(19, 78, 57, 0.5)', // Emerald green glow
    border: 'rgba(19, 78, 57, 0.45)',
    label: 'EMERALD GREEN',
  },
  'mood-temple': {
    glow: 'rgba(214, 186, 142, 0.5)', // Pearl ivory / champagne glow
    border: 'rgba(214, 186, 142, 0.45)',
    label: 'IVORY SILK',
  },
  'mood-korvai': {
    glow: 'rgba(40, 40, 45, 0.5)', // Obsidian noir / denim glow
    border: 'rgba(60, 60, 65, 0.45)',
    label: 'OBSIDIAN SATIN',
  },
  'mood-zari': {
    glow: 'rgba(21, 58, 122, 0.55)', // Sapphire blue gold glow
    border: 'rgba(21, 58, 122, 0.45)',
    label: 'SAPPHIRE GOLD',
  },
};

interface SixMoodsProps {
  onSelectMood?: (mood: MoodItem, code: string) => void;
}

export const SixMoods: React.FC<SixMoodsProps> = ({ onSelectMood }) => {
  const [activeMood, setActiveMood] = useState<string | null>(null);

  return (
    <section
      id="archive"
      className="scroll-mt-24 w-full bg-[#faf8f5] py-12 md:py-16 lg:py-24 px-4 md:px-6 lg:px-8 relative overflow-hidden border-b border-[#e5dfd5]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Compact Responsive Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 sm:pb-6 border-b border-[#dfd6c7] mb-12">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.08em] font-semibold text-[#825f1d] block mb-3">
              The Divesha Seelai Corset Archive
            </span>
            <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-[-0.015em] leading-[1.18] text-[#1c1917]">
              Six Color Moods.{' '}
              <span className="text-gradient-maroon-gold">Couture Silhouettes</span>
            </h2>
          </div>

          <div className="sm:text-right">
            <span className="font-sans text-xs tracking-[0.08em] uppercase text-[#575049] block font-medium">
              Pure Online Store
            </span>
          </div>
        </div>

        {/* 6 Cards Grid Layout: 3 cols on mobile, 6 cols on tablet and desktop */}
        <div className="relative w-full">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-6 justify-items-center max-w-lg sm:max-w-4xl md:max-w-5xl mx-auto py-2 px-1">
            {SIX_MOODS.map((mood) => {
              const style = MOOD_STYLE_MAP[mood.id] || {
                glow: 'rgba(212, 175, 55, 0.45)',
                border: 'rgba(212, 175, 55, 0.4)',
                label: mood.title,
              };
              const isHovered = activeMood === mood.id;

              return (
                <button
                  key={mood.id}
                  type="button"
                  onMouseEnter={() => setActiveMood(mood.id)}
                  onMouseLeave={() => setActiveMood(null)}
                  onFocus={() => setActiveMood(mood.id)}
                  onBlur={() => setActiveMood(null)}
                  onClick={() =>
                    onSelectMood?.(mood, MOOD_CODE_MAP[mood.id] || 'NL-001')
                  }
                  aria-label={`Explore ${style.label} collection mood`}
                  className="group cursor-pointer flex flex-col items-center w-full max-w-[96px] sm:max-w-[108px] md:max-w-[116px] p-1 rounded-2xl transition-transform duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2c1c12]"
                >
                  {/* Glowing Squircle Card Frame matching reference screenshot */}
                  <div
                    className={`relative w-[64px] h-[64px] sm:w-[72px] sm:h-[72px] md:w-[80px] md:h-[80px] rounded-[16px] sm:rounded-[20px] bg-white p-1 transition-all duration-300 ease-out flex items-center justify-center ${
                      isHovered ? '-translate-y-1 scale-105' : ''
                    }`}
                    style={{
                      boxShadow: isHovered
                        ? `0 0 16px 3px ${style.glow}`
                        : `0 0 10px 2px ${style.glow}`,
                      border: `1.5px solid ${style.border}`,
                    }}
                  >
                    {/* Inner Model Image Container */}
                    <div className="w-full h-full rounded-[12px] sm:rounded-[16px] overflow-hidden bg-[#faf8f5] relative flex items-center justify-center">
                      <img
                        src={mood.image}
                        alt={mood.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-108"
                        referrerPolicy="no-referrer"
                      />

                      {/* Subtle Vignette for crisp silhouette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />
                    </div>
                  </div>

                  {/* Clean Uppercase Category Title directly underneath */}
                  <span className="font-sans text-xs font-semibold text-[#1c1917] tracking-[0.04em] uppercase mt-2 text-center w-full truncate leading-snug group-hover:text-[#2c1c12] transition-colors">
                    {style.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
