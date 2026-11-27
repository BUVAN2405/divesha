import React from 'react';
import RunwayLookbook, { RunwayLook } from './ui/runway-lookbook';

interface HeroProps {
  onTryTheLookClick: () => void;
  onBrowseTheRackClick: () => void;
}

const DIVESHA_RUNWAY_LOOKS: RunwayLook[] = [
  {
    src: '/assets/images/runway_look_1.png',
    alt: 'Heritage Zari Brocade Corset & Silk Drape Ensemble',
    products: [
      {
        name: 'Heritage Brocade Corset',
        price: '₹6,499',
        crop: { top: 0.12, bottom: 0.52 },
      },
      {
        name: 'Mulberry Silk Drape',
        price: '₹18,500',
        crop: { top: 0.48, bottom: 0.95 },
      },
    ],
  },
  {
    src: '/assets/images/runway_look_2.png',
    alt: 'Royal Brocade Sweetheart Corset & Handloom Lehenga',
    products: [
      {
        name: 'Sweetheart Boned Bustier',
        price: '₹7,800',
        crop: { top: 0.10, bottom: 0.50 },
      },
      {
        name: 'Zari Bordered Silk Skirt',
        price: '₹24,000',
        crop: { top: 0.48, bottom: 0.96 },
      },
    ],
  },
  {
    src: '/assets/images/runway_look_3.png',
    alt: 'Sculpted Raw Silk Bridal Bustier & Dhoti Cape',
    products: [
      {
        name: '24K Thread Zardozi Bustier',
        price: '₹11,500',
        crop: { top: 0.12, bottom: 0.52 },
      },
      {
        name: 'Pleated Raw Silk Cape',
        price: '₹14,200',
        crop: { top: 0.48, bottom: 0.95 },
      },
    ],
  },
  {
    src: '/assets/images/runway_look_4.png',
    alt: 'Modern Runway Sculpted Corset & Tailored Silk Trousers',
    products: [
      {
        name: 'Tailored Wide-Leg Trousers',
        price: '₹16,800',
        crop: { top: 0.46, bottom: 0.96 },
      },
      {
        name: 'Architectural Minimalist Corset',
        price: '₹8,400',
        crop: { top: 0.12, bottom: 0.50 },
      },
    ],
  },
];

export const Hero: React.FC<HeroProps> = ({
  onTryTheLookClick,
  onBrowseTheRackClick,
}) => {
  return (
    <section className="relative w-full bg-[#091f21] overflow-hidden">
      <RunwayLookbook
        looks={DIVESHA_RUNWAY_LOOKS}
        height="92svh"
        brand="Divesha Seelai"
        loop={false}
        snap={false}
        scrollPerLook={0.35}
        tabs={['Runway', 'Atelier', 'The Rack', 'Six Moods']}
        activeTab={0}
        nav={[
          'All Collections',
          'Couture Corsets',
          'Handcrafted Sarees',
          'Bridal Bustiers',
          'Indo-Western',
        ]}
        activeNav={0}
        title="Spring Summer 2026 Runway"
        blurb="Bespoke hand-boned corsetry meets master-loomed pure silk drapes. Tailored in single-edition runs."
        firstNumber={1}
        ctaLabel="Explore This Look"
        onShopLook={() => onTryTheLookClick()}
        onNavigate={(target) => {
          if (target.kind === 'tab' || target.kind === 'nav') {
            const lbl = target.label || '';
            if (lbl.includes('Rack')) {
              onBrowseTheRackClick();
            } else if (lbl.includes('Look') || lbl.includes('Corset')) {
              onTryTheLookClick();
            } else {
              const el = document.getElementById('attire-showcase');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }}
      />
    </section>
  );
};
