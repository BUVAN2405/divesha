import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { ProductTheme } from '../../types/theme';

interface QuantityStepperProps {
  quantity: number;
  onChange: (qty: number) => void;
  min?: number;
  max?: number;
  theme?: ProductTheme;
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  quantity,
  onChange,
  min = 1,
  max = 10,
  theme,
}) => {
  const isDark = Boolean(theme?.isDark);
  const isWestern = theme?.id === 'western';

  const handleDecrement = () => {
    if (quantity > min) {
      onChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < max) {
      onChange(quantity + 1);
    }
  };

  return (
    <div
      className={`flex items-center gap-2 rounded-2xl p-1 shadow-2xs border ${
        isWestern
          ? 'bg-white border-[#e3d0dd]'
          : isDark
          ? 'bg-[#22222a] border-[#383844]'
          : 'bg-white border-[#d9ccba]'
      }`}
    >
      <button
        type="button"
        onClick={handleDecrement}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        className={`w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer ${
          isWestern
            ? 'text-[#654d5f] hover:bg-[#f4eaf1] hover:text-[#854a63]'
            : isDark
            ? 'text-[#d4cfc7] hover:bg-[#2c2c36] hover:text-[#dcc18e]'
            : 'text-[#4a3b32] hover:bg-[#f8f2eb] hover:text-[#781028]'
        }`}
      >
        <Minus className="w-4 h-4 stroke-[2.2]" />
      </button>

      <span
        className={`num min-w-[36px] text-center text-sm font-bold select-none ${
          isWestern ? 'text-[#352331]' : isDark ? 'text-[#f6f4ef]' : 'text-[#201518]'
        }`}
        aria-live="polite"
        aria-label={`Current quantity ${quantity}`}
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={handleIncrement}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        className={`w-10 h-10 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer ${
          isWestern
            ? 'text-[#654d5f] hover:bg-[#f4eaf1] hover:text-[#854a63]'
            : isDark
            ? 'text-[#d4cfc7] hover:bg-[#2c2c36] hover:text-[#dcc18e]'
            : 'text-[#4a3b32] hover:bg-[#f8f2eb] hover:text-[#781028]'
        }`}
      >
        <Plus className="w-4 h-4 stroke-[2.2]" />
      </button>
    </div>
  );
};
