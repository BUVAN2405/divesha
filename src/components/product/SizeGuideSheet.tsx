import React from 'react';
import { X, Ruler, Sparkles, CheckCircle2 } from 'lucide-react';
import { ProductTheme } from '../../types/theme';

interface SizeGuideSheetProps {
  isOpen: boolean;
  onClose: () => void;
  category?: string;
  theme?: ProductTheme;
}

export const SizeGuideSheet: React.FC<SizeGuideSheetProps> = ({
  isOpen,
  onClose,
  category,
  theme,
}) => {
  if (!isOpen) return null;

  const isBlouse = category?.toLowerCase().includes('blouse');
  const isCorset = category?.toLowerCase().includes('corset');
  const isDark = Boolean(theme?.isDark);
  const isWestern = theme?.id === 'western';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-xs transition-opacity animate-in fade-in duration-200 p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-xl rounded-t-3xl sm:rounded-3xl shadow-2xl border p-6 max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-300 ${
          isWestern
            ? 'bg-[#fffbfd] border-[#eadbe5] text-[#352331]'
            : isDark
            ? 'bg-[#19191f] border-[#2c2c36] text-[#f6f4ef]'
            : 'bg-white border-[#e5dcd0]'
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between pb-4 border-b ${
            isWestern ? 'border-[#eadbe5]' : isDark ? 'border-[#2c2c36]' : 'border-[#eee5d8]'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                isWestern
                  ? 'bg-[#f5e4ed] text-[#854a63]'
                  : isDark
                  ? 'bg-[#dcc18e]/15 text-[#dcc18e]'
                  : 'bg-[#781028]/10 text-[#781028]'
              }`}
            >
              <Ruler className="w-4 h-4" />
            </div>
            <div>
              <h3
                id="size-guide-title"
                className={`font-display text-lg sm:text-xl font-semibold leading-[1.3] tracking-[-0.01em] ${
                  isWestern ? 'text-[#352331]' : isDark ? 'text-[#f6f4ef]' : 'text-[#2b171f]'
                }`}
              >
                Atelier Sizing Guide
              </h3>
              <span className={`text-xs block ${isWestern ? 'text-[#8f7989]' : isDark ? 'text-[#928d86]' : 'text-[#826f63]'}`}>
                {isCorset
                  ? 'Sculpted Boned Corset Measurements'
                  : isBlouse
                  ? 'Tailored Blouse Measurements'
                  : 'Kanchipuram Silk Drape & Blouse Standards'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className={`min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-full transition-colors cursor-pointer ${
              isWestern
                ? 'hover:bg-[#f4eaf1] text-[#654d5f]'
                : isDark
                ? 'hover:bg-[#25252e] text-[#ccc6be]'
                : 'hover:bg-[#f6efe6] text-[#544136]'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Specifications */}
        <div
          className={`my-4 p-4 rounded-2xl border space-y-2 text-xs ${
            isWestern
              ? 'bg-[#faf2f7] border-[#eadbe5] text-[#654d5f]'
              : isDark
              ? 'bg-[#22222a] border-[#2c2c36] text-[#ccc6be]'
              : 'bg-[#faf7f2] border-[#e8ded0] text-[#523f33]'
          }`}
        >
          <div
            className={`flex items-center gap-2 font-semibold ${
              isWestern ? 'text-[#854a63]' : isDark ? 'text-[#dcc18e]' : 'text-[#781028]'
            }`}
          >
            <Sparkles className={`w-3.5 h-3.5 ${isWestern ? 'text-[#a9647d]' : isDark ? 'text-[#dcc18e]' : 'text-[#d4af37]'}`} />
            <span className="num">
              {isCorset
                ? 'Precision Steel-Boned Corsetry Fit'
                : 'Pure Handloom Saree Length: 6.2 Metres'}
            </span>
          </div>
          <p className={`text-[13px] leading-[1.6] ${isWestern ? 'text-[#7d6577]' : isDark ? 'text-[#928d86]' : 'text-[#705e52]'}`}>
            {isCorset
              ? 'Structured spiral steel boning with back lace-up adjustment provides 2 inches of flexible torso contouring.'
              : 'Includes 5.4m standard body and heavy pallu drape, plus an attached 0.8m matching unstitched blouse piece with dedicated korvai sleeve borders.'}
          </p>
        </div>

        {/* Measurement Table */}
        <div className="overflow-x-auto">
          <table
            className={`num w-full text-left text-xs border-collapse ${
              isWestern ? 'text-[#352331]' : isDark ? 'text-[#e8e3da]' : 'text-[#2b171f]'
            }`}
          >
            <thead>
              <tr
                className={`border-b text-xs uppercase tracking-[0.08em] ${
                  isWestern
                    ? 'bg-[#f4eaf1] border-[#eadbe5] text-[#654d5f]'
                    : isDark
                    ? 'bg-[#22222a] border-[#2c2c36] text-[#ccc6be]'
                    : 'bg-[#f7f2ea] border-[#e5dcce] text-[#6e5a4e]'
                }`}
              >
                <th className="py-3 px-3">Size</th>
                <th className="py-3 px-3">Bust (Inches)</th>
                <th className="py-3 px-3">Waist (Inches)</th>
                <th className="py-3 px-3">{isCorset ? 'Torso Length' : 'Blouse Length'}</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isWestern ? 'divide-[#efe2ec]' : isDark ? 'divide-[#2c2c36]' : 'divide-[#f2ebe0]'}`}>
              <tr>
                <td className={`py-3 px-3 font-bold ${isWestern ? 'text-[#854a63]' : isDark ? 'text-[#dcc18e]' : 'text-[#781028]'}`}>XS (34)</td>
                <td className="py-3 px-3 whitespace-nowrap">32 – 34"</td>
                <td className="py-3 px-3 whitespace-nowrap">26 – 28"</td>
                <td className="py-3 px-3 whitespace-nowrap">14.0"</td>
              </tr>
              <tr>
                <td className={`py-3 px-3 font-bold ${isWestern ? 'text-[#854a63]' : isDark ? 'text-[#dcc18e]' : 'text-[#781028]'}`}>S (36)</td>
                <td className="py-3 px-3 whitespace-nowrap">34 – 36"</td>
                <td className="py-3 px-3 whitespace-nowrap">28 – 30"</td>
                <td className="py-3 px-3 whitespace-nowrap">14.5"</td>
              </tr>
              <tr className={isWestern ? 'bg-[#faf2f7]' : isDark ? 'bg-[#22222a]/70' : 'bg-[#faf6ee]'}>
                <td className={`py-3 px-3 font-bold ${isWestern ? 'text-[#854a63]' : isDark ? 'text-[#dcc18e]' : 'text-[#781028]'}`}>
                  M (38) · Most Popular
                </td>
                <td className="py-3 px-3 whitespace-nowrap">36 – 38"</td>
                <td className="py-3 px-3 whitespace-nowrap">30 – 32"</td>
                <td className="py-3 px-3 whitespace-nowrap">15.0"</td>
              </tr>
              <tr>
                <td className={`py-3 px-3 font-bold ${isWestern ? 'text-[#854a63]' : isDark ? 'text-[#dcc18e]' : 'text-[#781028]'}`}>L (40)</td>
                <td className="py-3 px-3 whitespace-nowrap">38 – 40"</td>
                <td className="py-3 px-3 whitespace-nowrap">32 – 34"</td>
                <td className="py-3 px-3 whitespace-nowrap">15.5"</td>
              </tr>
              <tr>
                <td className={`py-3 px-3 font-bold ${isWestern ? 'text-[#854a63]' : isDark ? 'text-[#dcc18e]' : 'text-[#781028]'}`}>XL (42)</td>
                <td className="py-3 px-3 whitespace-nowrap">40 – 42"</td>
                <td className="py-3 px-3 whitespace-nowrap">34 – 36"</td>
                <td className="py-3 px-3 whitespace-nowrap">16.0"</td>
              </tr>
              <tr>
                <td className={`py-3 px-3 font-bold ${isWestern ? 'text-[#854a63]' : isDark ? 'text-[#dcc18e]' : 'text-[#781028]'}`}>XXL (44)</td>
                <td className="py-3 px-3 whitespace-nowrap">42 – 44"</td>
                <td className="py-3 px-3 whitespace-nowrap">36 – 38"</td>
                <td className="py-3 px-3 whitespace-nowrap">16.5"</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Measuring Tip */}
        <div
          className={`mt-4 pt-3 border-t text-xs space-y-1 ${
            isWestern ? 'border-[#eadbe5] text-[#8f7989]' : isDark ? 'border-[#2c2c36] text-[#928d86]' : 'border-[#eee5d8] text-[#736053]'
          }`}
        >
          <p
            className={`flex items-center gap-2 font-medium text-[13px] ${
              isWestern ? 'text-[#352331]' : isDark ? 'text-[#f6f4ef]' : 'text-[#291815]'
            }`}
          >
            <CheckCircle2 className={`w-3.5 h-3.5 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`} />
            <span>Bespoke Stitching Note:</span>
          </p>
          <p className="text-[13px] leading-[1.6]">
            All Divesha Seelai pieces include 2-inch internal seam allowances for effortless bespoke tailoring.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className={`mt-6 w-full min-h-[44px] py-3 rounded-full font-semibold text-xs tracking-[0.12em] uppercase transition-colors cursor-pointer ${
            isWestern
              ? 'bg-[#a9647d] text-white hover:bg-[#94536b]'
              : isDark
              ? 'bg-[#f6f4ef] text-[#111114] hover:bg-[#e5dfd5]'
              : 'bg-[#781028] text-white hover:bg-[#8f1632]'
          }`}
        >
          Got It, Continue Shopping
        </button>
      </div>
    </div>
  );
};
