import React from 'react';
import RunwayLookbook, { RunwayLook, RunwayProduct } from './ui/runway-lookbook';
import { formatPrice } from '../utils/sareeUtils';

interface HeroProps {
  onTryTheLookClick: () => void;
  onBrowseTheRackClick: () => void;
  onAddProductToBag?: (item: {
    id: string;
    code?: string;
    name: string;
    price: number;
    image: string;
    category?: string;
  }) => void;
  onToggleWishlist?: (item: {
    id: string;
    name: string;
    price: number;
    image: string;
  }) => void;
  isWishlisted?: (id: string) => boolean;
}

const DIVESHA_RUNWAY_LOOKS: RunwayLook[] = [
  {
    src: '/assets/images/runway_look_1.png',
    alt: 'Crimson Shimmer Tissue Silk Saree & Hammered Brass Waist Belt',
    products: [
      {
        name: 'Scalloped Tissue Silk Saree',
        price: formatPrice(24500),
        crop: { top: 0.16, bottom: 0.56 },
      },
      {
        name: 'Sculpted Brass Waist Belt',
        price: formatPrice(4800),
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
        price: formatPrice(6499),
        crop: { top: 0.14, bottom: 0.44 },
      },
      {
        name: 'Obsidian Draped Tulip Skirt',
        price: formatPrice(14800),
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
        price: formatPrice(26000),
        crop: { top: 0.16, bottom: 0.62 },
      },
      {
        name: 'Twin-Disc Hammered Belt',
        price: formatPrice(5200),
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
        price: formatPrice(7200),
        crop: { top: 0.14, bottom: 0.43 },
      },
      {
        name: 'Midnight Silk Tulip Dhoti',
        price: formatPrice(15400),
        crop: { top: 0.37, bottom: 0.94 },
      },
    ],
  },
];

const parsePriceINR = (priceStr: string): number => {
  const numeric = Number(priceStr.replace(/[^0-9.]/g, ''));
  return Number.isFinite(numeric) ? numeric : 0;
};

const getHeroProductId = (lookIndex: number, productIndex: number) =>
  `hero-look-${lookIndex + 1}-item-${productIndex + 1}`;

export const Hero: React.FC<HeroProps> = ({
  onTryTheLookClick,
  onBrowseTheRackClick: _onBrowseTheRackClick,
  onAddProductToBag,
  onToggleWishlist,
  isWishlisted,
}) => {
  const handleAddProduct = (
    product: RunwayProduct,
    lookIndex: number,
    productIndex: number,
    fallbackSrc: string
  ) => {
    onAddProductToBag?.({
      id: getHeroProductId(lookIndex, productIndex),
      code: `NL-00${lookIndex + 1}`,
      name: product.name,
      price: parsePriceINR(product.price),
      image: fallbackSrc,
      category: 'Runway Lookbook',
    });
  };

  const handleToggleProductWishlist = (
    product: RunwayProduct,
    lookIndex: number,
    productIndex: number,
    fallbackSrc: string
  ) => {
    onToggleWishlist?.({
      id: getHeroProductId(lookIndex, productIndex),
      name: product.name,
      price: parsePriceINR(product.price),
      image: fallbackSrc,
    });
  };

  return (
    <section className="relative w-full bg-[#f5efe6] pt-[100px] sm:pt-[108px] [--rwl-nav-offset:100px] sm:[--rwl-nav-offset:108px]">
      <RunwayLookbook
        looks={DIVESHA_RUNWAY_LOOKS}
        height="100svh"
        brand="Divesha Seelai"
        showHeader={false}
        loop={false}
        snap={false}
        scrollPerLook={0.85}
        firstNumber={1}
        ctaLabel="Explore This Look"
        onShopLook={() => onTryTheLookClick()}
        onAddProduct={handleAddProduct}
        onToggleWishlist={handleToggleProductWishlist}
        isProductWishlisted={(_product, lookIndex, productIndex) =>
          isWishlisted ? isWishlisted(getHeroProductId(lookIndex, productIndex)) : false
        }
      />
    </section>
  );
};
