import React, { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, Share2, Sparkles, Check } from 'lucide-react';
import { Product } from '../types/supabase';
import { formatINR } from '../utils/sareeUtils';
import { buildWhatsAppSingleProductUrl } from '../utils/whatsappUtils';
import { ProductTheme, PRODUCT_THEMES } from '../types/theme';
import { INITIAL_PRODUCTS } from '../services/supabase';
import { HeroPrice } from './PriceDisplay';

// Subcomponents
import { ColourSwatches, ColourOption } from './product/ColourSwatches';
import { SizePicker, SizeOption } from './product/SizePicker';
import { MediaCarousel, MediaItem } from './product/MediaCarousel';
import { ProductInfo } from './product/ProductInfo';
import { QuantityStepper } from './product/QuantityStepper';
import { StickyCartBar } from './product/StickyCartBar';
import { MaterialAccordion } from './product/MaterialAccordion';
import { SizeGuideSheet } from './product/SizeGuideSheet';

// Asset Images for rich 8-colour swatches
import crimsonImg from '../assets/images/saree_bridal_crimson_1794303954929.jpg';
import peacockImg from '../assets/images/saree_peacock_blue_1794303956748.jpg';
import ivoryImg from '../assets/images/saree_ivory_gold_1794303957282.jpg';
import palluImg from '../assets/images/saree_handloom_pallu_1794303957990.jpg';
import heroImg from '../assets/images/hero_saree_showroom_1794303954185.jpg';

interface ProductPageProps {
  productCode: string;
  products: Product[];
  onBackToStore: () => void;
  onAddToCart: (item: {
    id: string;
    code: string;
    name: string;
    price: number;
    image: string;
    size?: string;
    category?: string;
  }) => void;
  onToggleWishlist: (item: {
    id: string;
    name: string;
    price: number;
    image: string;
  }) => void;
  isWishlisted: (id: string) => boolean;
  onNavigateToProduct: (code: string) => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({
  productCode,
  products,
  onBackToStore,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onNavigateToProduct,
}) => {
  const cleanCode = productCode.trim().toUpperCase();
  const product =
    products.find((p) => p.code.toUpperCase() === cleanCode || p.id === productCode) ||
    INITIAL_PRODUCTS.find((p) => p.code.toUpperCase() === cleanCode || p.id === productCode);

  // Color Theme: Light Pastel Blush & Lavender theme for corsets/Western, Sandstone untouched for traditional sarees
  const isCorsetOrWestern = useMemo(() => {
    if (!product) return false;
    const cat = (product.category || '').toLowerCase();
    const name = (product.name || '').toLowerCase();
    const weave = (product.weave || '').toLowerCase();
    return (
      cat.includes('corset') ||
      cat.includes('western') ||
      cat.includes('bustier') ||
      cat.includes('fusion') ||
      name.includes('corset') ||
      name.includes('bustier') ||
      weave.includes('corset') ||
      weave.includes('bustier')
    );
  }, [product]);

  const activeTheme: ProductTheme = isCorsetOrWestern
    ? PRODUCT_THEMES.western
    : PRODUCT_THEMES.sandstone;

  // 8 Curated Heritage Colour Swatches with 4 images + 1 video per colour
  const colourPalette: ColourOption[] = useMemo(() => {
    const mainImg = product?.thumbnail_url || crimsonImg;

    return [
      {
        id: 'crimson',
        name: 'Temple Crimson',
        hex: '#781028',
        borderHex: '#4a0b18',
        media: {
          closeup: mainImg,
          worn: crimsonImg,
          front: palluImg,
          back: heroImg,
          video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        },
      },
      {
        id: 'peacock',
        name: 'Nilambari Peacock',
        hex: '#0a4b62',
        borderHex: '#052b38',
        media: {
          closeup: peacockImg,
          worn: peacockImg,
          front: palluImg,
          back: ivoryImg,
          video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        },
      },
      {
        id: 'ivory',
        name: 'Aanai Ivory & Gold',
        hex: '#eadecc',
        borderHex: '#c7b399',
        media: {
          closeup: ivoryImg,
          worn: ivoryImg,
          front: palluImg,
          back: crimsonImg,
          video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        },
      },
      {
        id: 'emerald',
        name: 'Pachai Emerald',
        hex: '#145c43',
        borderHex: '#0b3829',
        media: {
          closeup: peacockImg,
          worn: peacockImg,
          front: palluImg,
          back: heroImg,
          video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        },
      },
      {
        id: 'mustard',
        name: 'Kurinji Mustard',
        hex: '#d49b28',
        borderHex: '#996f1b',
        media: {
          closeup: ivoryImg,
          worn: ivoryImg,
          front: heroImg,
          back: palluImg,
          video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        },
      },
      {
        id: 'magenta',
        name: 'Rani Magenta',
        hex: '#9e1b4f',
        borderHex: '#691034',
        media: {
          closeup: crimsonImg,
          worn: crimsonImg,
          front: palluImg,
          back: ivoryImg,
          video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        },
      },
      {
        id: 'copper',
        name: 'Vengalam Copper Zari',
        hex: '#b35d36',
        borderHex: '#73371d',
        media: {
          closeup: palluImg,
          worn: palluImg,
          front: heroImg,
          back: crimsonImg,
          video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        },
      },
      {
        id: 'obsidian',
        name: 'Obsidian Brocade',
        hex: '#292325',
        borderHex: '#141112',
        media: {
          closeup: heroImg,
          worn: heroImg,
          front: palluImg,
          back: ivoryImg,
          video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        },
      },
    ];
  }, [product]);

  // Standard Sizing Options with Out-of-Stock handling
  const sizeOptions: SizeOption[] = useMemo(() => {
    return [
      { label: 'XS', inStock: true, bustInch: '32-34"', waistInch: '26-28"' },
      { label: 'S', inStock: true, bustInch: '34-36"', waistInch: '28-30"' },
      { label: 'M', inStock: true, bustInch: '36-38"', waistInch: '30-32"' },
      { label: 'L', inStock: true, bustInch: '38-40"', waistInch: '32-34"' },
      { label: 'XL', inStock: true, bustInch: '40-42"', waistInch: '34-36"' },
      { label: 'XXL', inStock: false, bustInch: '42-44"', waistInch: '36-38"' },
    ];
  }, []);

  // Selected State
  const [selectedColour, setSelectedColour] = useState<ColourOption>(colourPalette[0]);
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [quantity, setQuantity] = useState<number>(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Media items formatted strictly as: close-up, worn shot, front view, back view, video
  const mediaItems: MediaItem[] = useMemo(() => {
    const m = selectedColour.media;
    return [
      { id: 'm-close', type: 'image', url: m.closeup, label: 'Close-up', alt: `${product?.name || 'Attire'} close-up zari weave` },
      { id: 'm-worn', type: 'image', url: m.worn, label: 'Worn Shot', alt: `${product?.name || 'Attire'} full model drape` },
      { id: 'm-front', type: 'image', url: m.front, label: 'Front View', alt: `${product?.name || 'Attire'} front silhouette view` },
      { id: 'm-back', type: 'image', url: m.back, label: 'Back View', alt: `${product?.name || 'Attire'} back detailing view` },
      { id: 'm-video', type: 'video', url: m.video || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', label: 'Artisanal Video', alt: `${product?.name || 'Attire'} artisanal atelier video` },
    ];
  }, [selectedColour, product]);

  // Set Open Graph tags & Product JSON-LD structured data
  useEffect(() => {
    if (!product) return;

    const originalTitle = document.title;
    document.title = `${product.name} in ${selectedColour.name} (${product.code}) — Divesha Seelai`;

    const setMetaTag = (property: string, content: string) => {
      let meta = document.querySelector(`meta[property="${property}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('property', property);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    const imageUrl = selectedColour.media.closeup;
    const fullImageUrl = imageUrl.startsWith('http')
      ? imageUrl
      : `${window.location.origin}${imageUrl}`;

    setMetaTag('og:title', `${product.name} in ${selectedColour.name} · ${product.code} | Divesha Seelai`);
    setMetaTag(
      'og:description',
      `${product.fabric}. Price: ${formatINR(product.price)}. ${product.description.slice(0, 150)}`
    );
    setMetaTag('og:image', fullImageUrl);
    setMetaTag('og:type', 'product');
    setMetaTag('og:url', `${window.location.origin}/product/${product.code}`);

    // Product JSON-LD Structured Data
    const jsonLd = {
      '@context': 'https://schema.org/',
      '@type': 'Product',
      name: `${product.name} in ${selectedColour.name}`,
      image: [fullImageUrl],
      description: product.description || 'Handcrafted couture corset and pure silk attire from Divesha Seelai.',
      sku: product.code,
      brand: {
        '@type': 'Brand',
        name: 'Divesha Seelai',
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: product.price,
        availability: product.in_stock
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
        url: `${window.location.origin}/product/${product.code}`,
      },
    };

    let scriptTag = document.getElementById('product-jsonld') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'product-jsonld';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(jsonLd);

    return () => {
      document.title = originalTitle;
      const el = document.getElementById('product-jsonld');
      if (el) el.remove();
    };
  }, [product, selectedColour]);

  if (!product) {
    return (
      <div
        style={{ backgroundColor: activeTheme.bg, color: activeTheme.textPrimary }}
        className="min-h-[75vh] flex flex-col items-center justify-center p-6 text-center transition-colors duration-300"
      >
        <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-semibold tracking-[-0.015em] leading-[1.2] mb-2 text-balance">
          Piece Not Found
        </h2>
        <p style={{ color: activeTheme.textSecondary }} className="text-base leading-[1.65] max-w-md mb-6">
          We could not locate product code <span style={{ color: activeTheme.primaryBtnBg }} className="font-mono font-bold tracking-[0.02em]">{productCode}</span>.
        </p>
        <button
          onClick={onBackToStore}
          style={{
            backgroundColor: activeTheme.primaryBtnBg,
            color: activeTheme.primaryBtnText,
          }}
          className="min-h-[44px] px-6 py-3 rounded-full font-semibold text-xs tracking-[0.12em] uppercase transition-colors cursor-pointer"
        >
          Return to Showroom
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    onAddToCart({
      id: `${product.id}-${selectedColour.id}-${selectedSize}`,
      code: product.code,
      name: `${product.name} in ${selectedColour.name} (Size ${selectedSize})`,
      price: product.price,
      image: selectedColour.media.closeup,
      size: selectedSize,
      category: product.category,
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2200);
  };

  const handleWhatsAppOrder = () => {
    const url = buildWhatsAppSingleProductUrl({
      ...product,
      name: `${product.name} in ${selectedColour.name} (Size ${selectedSize})`,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleShare = () => {
    const url = `${window.location.origin}/product/${product.code}`;
    if (navigator.share) {
      navigator.share({
        title: `${product.name} (${product.code})`,
        text: `Handcrafted ${product.fabric} from Divesha Seelai:`,
        url,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const relatedProducts = products.filter(
    (p) => p.id !== product.id && p.category === product.category
  );

  return (
    <div
      style={{
        backgroundColor: activeTheme.bg,
        color: activeTheme.textPrimary,
      }}
      className="min-h-screen transition-colors duration-300 pb-24 lg:pb-16 pt-24 lg:pt-32 px-4 sm:px-6 lg:px-8 xl:px-12"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Top Breadcrumbs & Action Bar with prominent Home navigation */}
        <nav
          aria-label="Breadcrumbs"
          style={{ borderColor: activeTheme.navBorder }}
          className="flex items-center justify-between gap-3 py-3 sm:py-4 border-b mb-6 sm:mb-8"
        >
          {/* Prominent Home Navigation Button */}
          <button
            onClick={onBackToStore}
            style={{
              backgroundColor: activeTheme.cardBg,
              borderColor: activeTheme.cardBorder,
            }}
            className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border shadow-2xs text-xs font-semibold tracking-[0.12em] uppercase transition-all group cursor-pointer ${
              activeTheme.isDark
                ? 'hover:bg-[#25252e]'
                : isCorsetOrWestern
                ? 'hover:bg-[#f4eaf1]'
                : 'hover:bg-[#eae1d2]'
            }`}
            title="Return to Divesha Seelai Storefront Home"
          >
            <ArrowLeft
              className={`w-4 h-4 transition-transform group-hover:-translate-x-1 ${
                activeTheme.isDark
                  ? 'text-[#f6f4ef]'
                  : isCorsetOrWestern
                  ? 'text-[#854a63]'
                  : 'text-[#5c3e21]'
              }`}
            />
            <span
              className={`font-bold ${
                activeTheme.isDark
                  ? 'text-[#f6f4ef]'
                  : isCorsetOrWestern
                  ? 'text-[#854a63]'
                  : 'text-[#5c3e21]'
              }`}
            >
              Home
            </span>
          </button>

          {/* Right Controls: Share */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Share Button */}
            <button
              onClick={handleShare}
              title="Share or copy product link"
              aria-label="Share or copy product link"
              style={{
                backgroundColor: activeTheme.cardBg,
                borderColor: activeTheme.cardBorder,
                color: activeTheme.textSecondary,
              }}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-full border transition-colors cursor-pointer hover:opacity-80"
            >
              <Share2 className="w-4 h-4" />
            </button>
            {copiedLink && (
              <span
                className={`text-xs font-semibold px-2 py-1 rounded ${
                  activeTheme.isDark
                    ? 'text-emerald-300 bg-emerald-950/80 border border-emerald-700/50'
                    : 'text-emerald-800 bg-emerald-100'
                }`}
              >
                Copied!
              </span>
            )}
          </div>
        </nav>

        {/* 1. DESKTOP THREE-COLUMN LAYOUT (1024px and up):
             Col 1: Dedicated Vertical Colour Palette Rail (84px-96px)
             Col 2: Media Carousel (Center Stage, minmax(0, 1fr))
             Col 3: Product Details, Size Selector & Cart (Right, 360px-400px) */}
        <div className="hidden lg:grid grid-cols-[84px_minmax(0,1fr)_360px] xl:grid-cols-[96px_minmax(0,1fr)_400px] gap-6 xl:gap-8 items-start">
          {/* Column 1: Vertical Colour Swatches */}
          <div className="w-[84px] xl:w-[96px] flex flex-col items-center shrink-0">
            <ColourSwatches
              colours={colourPalette}
              selectedColourId={selectedColour.id}
              onSelectColour={(col) => setSelectedColour(col)}
              orientation="vertical"
              theme={activeTheme}
            />
          </div>

          {/* Column 2: Media Carousel */}
          <div className="w-full min-w-0">
            <MediaCarousel
              media={mediaItems}
              productName={`${product.name} in ${selectedColour.name}`}
              theme={activeTheme}
            />
          </div>

          {/* Column 3: Product Info with integrated SizePicker */}
          <div className="w-[360px] xl:w-[400px] shrink-0">
            <ProductInfo
              product={product}
              selectedColourName={selectedColour.name}
              selectedSize={selectedSize}
              quantity={quantity}
              onQuantityChange={setQuantity}
              isWishlisted={isWishlisted(product.id)}
              onToggleWishlist={() =>
                onToggleWishlist({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: selectedColour.media.closeup,
                })
              }
              onAddToCart={handleAddToCart}
              onWhatsAppOrder={handleWhatsAppOrder}
              isAdded={isAdded}
              theme={activeTheme}
              sizePickerNode={
                <SizePicker
                  sizes={sizeOptions}
                  selectedSize={selectedSize}
                  onSelectSize={(sz) => setSelectedSize(sz)}
                  onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
                  category={product.category}
                  theme={activeTheme}
                />
              }
            />
          </div>
        </div>

        {/* 2. TABLET LAYOUT (640px to 1023px):
             Left: Carousel + Colour Swatches underneath
             Right: Product Details + Size Selector + Cart */}
        <div className="hidden sm:grid lg:hidden grid-cols-2 gap-6 md:gap-8 items-start">
          {/* Left: Carousel + Colour Swatches underneath */}
          <div className="space-y-4">
            <MediaCarousel
              media={mediaItems}
              productName={`${product.name} in ${selectedColour.name}`}
              theme={activeTheme}
            />

            <div
              style={{
                backgroundColor: activeTheme.cardBg,
                borderColor: activeTheme.cardBorder,
              }}
              className="p-4 rounded-2xl border shadow-2xs"
            >
              <ColourSwatches
                colours={colourPalette}
                selectedColourId={selectedColour.id}
                onSelectColour={(col) => setSelectedColour(col)}
                orientation="horizontal"
                theme={activeTheme}
              />
            </div>
          </div>

          {/* Right: Details & Purchase Info with integrated SizePicker */}
          <div>
            <ProductInfo
              product={product}
              selectedColourName={selectedColour.name}
              selectedSize={selectedSize}
              quantity={quantity}
              onQuantityChange={setQuantity}
              isWishlisted={isWishlisted(product.id)}
              onToggleWishlist={() =>
                onToggleWishlist({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: selectedColour.media.closeup,
                })
              }
              onAddToCart={handleAddToCart}
              onWhatsAppOrder={handleWhatsAppOrder}
              isAdded={isAdded}
              theme={activeTheme}
              sizePickerNode={
                <SizePicker
                  sizes={sizeOptions}
                  selectedSize={selectedSize}
                  onSelectSize={(sz) => setSelectedSize(sz)}
                  onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
                  category={product.category}
                  theme={activeTheme}
                />
              }
            />
          </div>
        </div>

        {/* 3. MOBILE LAYOUT (below 640px):
             Stacked in order: Carousel -> Title/Price -> Swatches -> Sizes -> Details */}
        <div className="sm:hidden space-y-6">
          {/* 1. Media Carousel */}
          <div className="-mx-4 px-4">
            <MediaCarousel
              media={mediaItems}
              productName={`${product.name} in ${selectedColour.name}`}
              theme={activeTheme}
            />
          </div>

          {/* 2. Product name, price and rating */}
          <div className="pt-1">
            <div className="flex items-center justify-between mb-2">
              <span
                style={{
                  backgroundColor: activeTheme.badgeBg,
                  color: activeTheme.badgeText,
                  borderColor: activeTheme.badgeBorder,
                }}
                className="font-mono text-xs font-bold px-2 py-1 rounded border tracking-[0.02em] whitespace-nowrap"
              >
                {product.code}
              </span>
              <span style={{ color: activeTheme.accentGold }} className="num text-xs font-semibold whitespace-nowrap">
                ★ 4.9 (128 reviews)
              </span>
            </div>

            <h1 style={{ color: activeTheme.textPrimary }} className="font-display text-[clamp(1.75rem,7vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.02em] text-balance">
              {product.name}{' '}
              <span
                style={{ color: activeTheme.isDark ? activeTheme.accentGold : activeTheme.primaryBtnBg }}
                className="text-[1.25rem] font-editorial italic font-normal"
              >
                in {selectedColour.name}
              </span>
            </h1>

            <div className="mt-3 flex items-baseline gap-3 flex-wrap">
              <HeroPrice
                amount={product.price}
                style={{ color: activeTheme.isDark ? activeTheme.accentGold : activeTheme.primaryBtnBg }}
                className="text-2xl font-bold"
              />
              <span style={{ color: activeTheme.textMuted }} className="num text-xs line-through whitespace-nowrap">
                {formatINR(Math.round(product.price * 1.15))}
              </span>
              <span
                className={`num text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap ${
                  activeTheme.isDark
                    ? 'text-emerald-300 bg-emerald-950/80 border border-emerald-700/50'
                    : 'text-emerald-800 bg-emerald-100'
                }`}
              >
                15% OFF
              </span>
            </div>
          </div>

          {/* 3. Colour swatches horizontal snap row */}
          <div style={{ borderColor: activeTheme.cardBorder }} className="pt-2 border-t">
            <ColourSwatches
              colours={colourPalette}
              selectedColourId={selectedColour.id}
              onSelectColour={(col) => setSelectedColour(col)}
              orientation="horizontal"
              theme={activeTheme}
            />
          </div>

          {/* 4. Size buttons wrapping row */}
          <div style={{ borderColor: activeTheme.cardBorder }} className="pt-2 border-t">
            <SizePicker
              sizes={sizeOptions}
              selectedSize={selectedSize}
              onSelectSize={(sz) => setSelectedSize(sz)}
              onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
              category={product.category}
              theme={activeTheme}
            />
          </div>

          {/* 5. Quantity Stepper & Selected Drape Summary */}
          <div style={{ borderColor: activeTheme.cardBorder }} className="pt-2 border-t space-y-3">
            <div className="flex items-center justify-between">
              <span style={{ color: activeTheme.textSecondary }} className="text-xs font-semibold uppercase tracking-[0.12em]">
                Quantity
              </span>
              <QuantityStepper quantity={quantity} onChange={setQuantity} theme={activeTheme} />
            </div>

            <div
              style={{
                backgroundColor: activeTheme.cardInnerBg,
                borderColor: activeTheme.cardBorder,
                color: activeTheme.textSecondary,
              }}
              className="p-3 rounded-xl border text-xs space-y-1"
            >
              <div className="flex justify-between gap-2">
                <span>Selected Drape:</span>
                <span style={{ color: activeTheme.primaryBtnBg }} className="font-semibold text-right">{selectedColour.name} · Size {selectedSize}</span>
              </div>
              <span style={{ color: activeTheme.accentGold }} className="num text-xs font-medium block">
                • Only 3 left in this colour on the current loom cycle
              </span>
            </div>
          </div>
        </div>

        {/* 2. BELOW THE FOLD: Fabric, Description, Wash Care + Related Items */}
        <MaterialAccordion
          product={product}
          relatedProducts={relatedProducts}
          onSelectProduct={(code) => onNavigateToProduct(code)}
          theme={activeTheme}
        />
      </div>

      {/* 3. STICKY BOTTOM BAR (Mobile below 1024px) */}
      <StickyCartBar
        price={product.price * quantity}
        selectedColourName={selectedColour.name}
        selectedSize={selectedSize}
        isAdded={isAdded}
        onAddToCart={handleAddToCart}
        onWhatsAppOrder={handleWhatsAppOrder}
        theme={activeTheme}
      />

      {/* Size Guide Bottom Sheet Modal */}
      <SizeGuideSheet
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        category={product.category}
        theme={activeTheme}
      />
    </div>
  );
};
