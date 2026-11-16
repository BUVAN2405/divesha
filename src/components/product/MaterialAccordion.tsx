import React, { useState } from 'react';
import { ChevronDown, Feather, Sparkles, Droplets, Sun, Shirt, HeartHandshake } from 'lucide-react';
import { Product } from '../../types/supabase';
import { ProductTheme, DEFAULT_PRODUCT_THEME } from '../../types/theme';
import { CorsetStylingSection } from './CorsetStylingSection';

interface MaterialAccordionProps {
  product: Product;
  relatedProducts?: Product[];
  onSelectProduct?: (code: string) => void;
  theme?: ProductTheme;
}

type AccordionKey = 'fabric' | 'description' | 'care' | null;

export const MaterialAccordion: React.FC<MaterialAccordionProps> = ({
  product,
  theme = DEFAULT_PRODUCT_THEME,
}) => {
  // Mobile accordion state (one open at a time)
  const [openSection, setOpenSection] = useState<AccordionKey>('fabric');

  const toggleSection = (key: AccordionKey) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  return (
    <div
      style={{ borderColor: theme.cardBorder }}
      className="w-full mt-12 sm:mt-16 pt-8 sm:pt-12 border-t space-y-12"
    >
      {/* Five Interactive Cards: How to Style the Corset with Different Outfits */}
      <CorsetStylingSection theme={theme} />

      {/* 3 Sections: Accordions on Mobile (<1024px), Clean Readable Blocks on Desktop (>=1024px) */}
      <div
        style={{ borderColor: theme.cardBorder }}
        className="pt-8 sm:pt-12 border-t"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          {/* Section 1: Fabric and Material */}
          <div
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.cardBorder,
            }}
            className="rounded-2xl border p-6 shadow-2xs"
          >
            <button
              type="button"
              onClick={() => toggleSection('fabric')}
              className="w-full min-h-[44px] flex items-center justify-between text-left lg:pointer-events-none cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div
                  style={{
                    backgroundColor: theme.cardInnerBg,
                    color: theme.primaryBtnBg,
                  }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                >
                  <Feather className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    style={{ color: theme.textPrimary }}
                    className="font-display text-lg sm:text-xl font-semibold leading-[1.3] tracking-[-0.01em]"
                  >
                    Fabric & Material
                  </h3>
                  <span style={{ color: theme.textMuted }} className="text-xs block">
                    Mulberry silk, zari karats & tactile drape
                  </span>
                </div>
              </div>
              <ChevronDown
                style={{ color: theme.primaryBtnBg }}
                className={`w-5 h-5 transition-transform duration-200 lg:hidden ${
                  openSection === 'fabric' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Body */}
            <div
              style={{ borderColor: theme.cardBorder }}
              className={`mt-4 pt-3 border-t space-y-3 text-[13px] ${
                openSection === 'fabric' ? 'block' : 'hidden lg:block'
              }`}
            >
              <div style={{ borderColor: theme.cardBorder }} className="flex justify-between gap-2 py-1 border-b">
                <span style={{ color: theme.textMuted }}>Composition:</span>
                <span style={{ color: theme.textPrimary }} className="font-semibold text-right">
                  {product.fabric || '100% Pure Mulberry Silk'}
                </span>
              </div>
              <div style={{ borderColor: theme.cardBorder }} className="flex justify-between gap-2 py-1 border-b">
                <span style={{ color: theme.textMuted }}>Weight & Ply:</span>
                <span style={{ color: theme.textPrimary }} className="num font-semibold text-right">Heavy 3-Ply (Approx. 780g)</span>
              </div>
              <div style={{ borderColor: theme.cardBorder }} className="flex justify-between gap-2 py-1 border-b">
                <span style={{ color: theme.textMuted }}>Zari Filament:</span>
                <span style={{ color: theme.textPrimary }} className="num font-semibold text-right">24K Certified Silver-Gold Mudra</span>
              </div>
              <div style={{ borderColor: theme.cardBorder }} className="flex justify-between gap-2 py-1 border-b">
                <span style={{ color: theme.textMuted }}>Tactile Handfeel:</span>
                <span style={{ color: theme.textPrimary }} className="font-semibold text-right">Substantial drape, crisp pleats</span>
              </div>
            </div>
          </div>

          {/* Section 2: Description and Fit */}
          <div
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.cardBorder,
            }}
            className="rounded-2xl border p-6 shadow-2xs"
          >
            <button
              type="button"
              onClick={() => toggleSection('description')}
              className="w-full min-h-[44px] flex items-center justify-between text-left lg:pointer-events-none cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div
                  style={{
                    backgroundColor: theme.cardInnerBg,
                    color: theme.primaryBtnBg,
                  }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                >
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    style={{ color: theme.textPrimary }}
                    className="font-display text-lg sm:text-xl font-semibold leading-[1.3] tracking-[-0.01em]"
                  >
                    Description & Fit
                  </h3>
                  <span style={{ color: theme.textMuted }} className="text-xs block">
                    Artisan origin & silhouette details
                  </span>
                </div>
              </div>
              <ChevronDown
                style={{ color: theme.primaryBtnBg }}
                className={`w-5 h-5 transition-transform duration-200 lg:hidden ${
                  openSection === 'description' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Body */}
            <div
              style={{ borderColor: theme.cardBorder, color: theme.textSecondary }}
              className={`mt-4 pt-3 border-t space-y-3 text-[13px] ${
                openSection === 'description' ? 'block' : 'hidden lg:block'
              }`}
            >
              <p className="text-base leading-[1.65]">
                {product.description ||
                  'Woven by generational master weavers on traditional pit looms in Kanchipuram. Featuring unadulterated gold zari korvai borders that seamlessly bind contrasting warp and weft.'}
              </p>
              <div style={{ borderColor: theme.cardBorder }} className="flex justify-between gap-2 py-1 border-b">
                <span style={{ color: theme.textMuted }}>Standard Length:</span>
                <span style={{ color: theme.textPrimary }} className="num font-semibold text-right">6.2 Meters (incl. Blouse)</span>
              </div>
              <div style={{ borderColor: theme.cardBorder }} className="flex justify-between gap-2 py-1 border-b">
                <span style={{ color: theme.textMuted }}>Blouse Piece:</span>
                <span style={{ color: theme.textPrimary }} className="num font-semibold text-right">Included (0.8m Running Silk)</span>
              </div>
            </div>
          </div>

          {/* Section 3: Wash Care & Preservation */}
          <div
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.cardBorder,
            }}
            className="rounded-2xl border p-6 shadow-2xs"
          >
            <button
              type="button"
              onClick={() => toggleSection('care')}
              className="w-full min-h-[44px] flex items-center justify-between text-left lg:pointer-events-none cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div
                  style={{
                    backgroundColor: theme.cardInnerBg,
                    color: theme.primaryBtnBg,
                  }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                >
                  <Shirt className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    style={{ color: theme.textPrimary }}
                    className="font-display text-lg sm:text-xl font-semibold leading-[1.3] tracking-[-0.01em]"
                  >
                    Wash Care & Longevity
                  </h3>
                  <span style={{ color: theme.textMuted }} className="text-xs block">
                    Heirloom preservation protocols
                  </span>
                </div>
              </div>
              <ChevronDown
                style={{ color: theme.primaryBtnBg }}
                className={`w-5 h-5 transition-transform duration-200 lg:hidden ${
                  openSection === 'care' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Body */}
            <div
              style={{ borderColor: theme.cardBorder }}
              className={`mt-4 pt-3 border-t space-y-3 text-xs ${
                openSection === 'care' ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="grid grid-cols-3 gap-2 text-center py-2">
                <div style={{ backgroundColor: theme.cardInnerBg }} className="p-2 rounded-xl">
                  <Droplets style={{ color: theme.primaryBtnBg }} className="w-4 h-4 mx-auto" />
                  <span style={{ color: theme.textPrimary }} className="text-xs font-semibold block mt-1 leading-tight">Dry Clean Only</span>
                </div>
                <div style={{ backgroundColor: theme.cardInnerBg }} className="p-2 rounded-xl">
                  <Sun style={{ color: theme.primaryBtnBg }} className="w-4 h-4 mx-auto" />
                  <span style={{ color: theme.textPrimary }} className="text-xs font-semibold block mt-1 leading-tight">Shade Dry</span>
                </div>
                <div style={{ backgroundColor: theme.cardInnerBg }} className="p-2 rounded-xl">
                  <HeartHandshake style={{ color: theme.primaryBtnBg }} className="w-4 h-4 mx-auto" />
                  <span style={{ color: theme.textPrimary }} className="text-xs font-semibold block mt-1 leading-tight">Refold Yearly</span>
                </div>
              </div>

              <ul style={{ color: theme.textSecondary }} className="text-[13px] leading-[1.6] space-y-1 list-disc list-inside">
                <li>Always dry clean with a trusted silk specialist.</li>
                <li>Wrap inside pure unbleached cotton or muslin cloth; avoid plastic bags.</li>
                <li>Air out the folds twice a year to preserve gold wire flexibility.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
