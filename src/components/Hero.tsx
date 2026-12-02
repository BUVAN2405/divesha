import React from 'react';
import RunwayLookbook, { RunwayLook } from './ui/runway-lookbook';

interface HeroProps {
  onTryTheLookClick: () => void;
  onBrowseTheRackClick: () => void;
}

const DIVESHA_RUNWAY_LOOKS: RunwayLook[] = [
  {
    src: '/assets/images/runway_look_1.png',
    alt: 'Crimson Shimmer Tissue Silk Saree & Hammered Brass Waist Belt',
    products: [
      {
        name: 'Scalloped Tissue Silk Saree',
        price: '₹24,500',
        crop: { top: 0.16, bottom: 0.56 },
      },
      {
        name: 'Sculpted Brass Waist Belt',
        price: '₹4,800',
        crop: { top: 0.28, bottom: 0.50 },
      },
    ],
  },
  {
    src: '/assets/images/runway_look_2.png',
    alt: 'Copper Brocade Sweetheart Corset & Obsidian Satin Dhoti Skirt',
    products: [
      {
        name: 'Copper Brocade Sweetheart Corset',
        price: '₹6,499',
        crop: { top: 0.14, bottom: 0.44 },
      },
      {
        name: 'Obsidian Draped Tulip Skirt',
        price: '₹14,800',
        crop: { top: 0.37, bottom: 0.94 },
      },
    ],
  },
  {
    src: '/assets/images/runway_look_3.png',
    alt: 'Vermilion Tissue Silk Saree with Zari Scalloped Drape',
    products: [
      {
        name: 'Vermilion Off-Shoulder Saree',
        price: '₹26,000',
        crop: { top: 0.16, bottom: 0.62 },
      },
      {
        name: 'Twin-Disc Hammered Belt',
        price: '₹5,200',
        crop: { top: 0.30, bottom: 0.52 },
      },
    ],
  },
  {
    src: '/assets/images/runway_look_4.png',
    alt: 'Hammered Copper Zari Bustier & Midnight Silk Tulip Dhoti',
    products: [
      {
        name: 'Hammered Copper Zari Bustier',
        price: '₹7,200',
        crop: { top: 0.14, bottom: 0.43 },
      },
      {
        name: 'Midnight Silk Tulip Dhoti',
        price: '₹15,400',
        crop: { top: 0.37, bottom: 0.94 },
      },
    ],
  },
];

export const Hero: React.FC<HeroProps> = ({
  onTryTheLookClick,
  onBrowseTheRackClick: _onBrowseTheRackClick,
}) => {
  return (
    <section className="relative w-full bg-[#091f21]">
      <RunwayLookbook
        looks={DIVESHA_RUNWAY_LOOKS}
        height="100svh"
        brand="Divesha Seelai"
        showHeader={false}
        loop={false}
        snap={false}
        scrollPerLook={0.85}
        title="Spring Summer 2026 Runway"
        blurb="Bespoke hand-boned corsetry meets master-loomed pure silk drapes. Tailored in single-edition runs."
        firstNumber={1}
        ctaLabel="Explore This Look"
        onShopLook={() => onTryTheLookClick()}
      />
    </section>
  );
};
