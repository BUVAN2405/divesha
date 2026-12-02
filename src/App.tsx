/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SixMoods } from './components/SixMoods';
import { TryTheLook } from './components/TryTheLook';
import { PickASilk } from './components/PickASilk';
import { TheRack } from './components/TheRack';
import { RackDetailModal } from './components/RackDetailModal';
import { TheMuseFilm } from './components/TheMuseFilm';
import { TheMuseReels } from './components/TheMuseReels';
import { AttireShowcaseCards } from './components/AttireShowcaseCards';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { StoreVisitModal } from './components/StoreVisitModal';
import { Footer } from './components/Footer';
import { ProductPage } from './components/ProductPage';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminPanel } from './components/admin/AdminPanel';

import { LookBundle, MoodItem, BRIDAL_CRIMSON_IMG } from './data/sareeData';
import { CartItem, RackItem, productToRackItem } from './utils/sareeUtils';
import { Product, Order } from './types/supabase';
import { PRODUCT_THEMES } from './types/theme';
import { fetchProducts } from './services/productService';
import { fetchOrders } from './services/orderService';
import { getSupabase, INITIAL_PRODUCTS } from './services/supabase';

export default function App() {
  // Simple Path-Based SPA Routing
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return typeof window !== 'undefined' ? window.location.pathname : '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Dynamic robots noindex protection for /admin routes
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const isAdminRoute = currentPath === '/admin' || currentPath.startsWith('/admin/');
    let robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (isAdminRoute) {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.name = 'robots';
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.content = 'noindex, nofollow';
    } else if (robotsMeta) {
      robotsMeta.remove();
    }
  }, [currentPath]);

  // Database Products & Orders State
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingInitial, setLoadingInitial] = useState(true);

  // Admin Auth State (verified via sessionStorage/Supabase Auth, never unauthenticated demo localStorage)
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem('NOOLAM_ADMIN_LOGGED_IN') === 'true';
  });
  const [adminUserEmail, setAdminUserEmail] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return sessionStorage.getItem('NOOLAM_ADMIN_EMAIL') || '';
  });

  // Load products & orders from Supabase / Local storage on mount
  const loadData = async () => {
    try {
      const [prods, ords] = await Promise.all([fetchProducts(), fetchOrders()]);
      setProducts(prods);
      setOrders(ords);
    } catch (err) {
      console.warn('Error loading products/orders:', err);
    } finally {
      setLoadingInitial(false);
    }
  };

  useEffect(() => {
    loadData();

    // Check Supabase Auth session if available
    const supabase = getSupabase();
    if (supabase) {
      supabase.auth.getUser().then(({ data }) => {
        if (data?.user?.email) {
          setIsAdminLoggedIn(true);
          setAdminUserEmail(data.user.email);
        }
      });
    }
  }, []);

  // Compute storefront rack products dynamically from database products
  const rackProducts = useMemo(() => {
    if (!products || products.length === 0) return [];
    return products.map(productToRackItem);
  }, [products]);

  // Global Shopping Bag & Wishlist state
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'rack-1-38',
      code: 'NL-001',
      name: 'Rudraksha Korvai Kanchipuram (Size 38)',
      price: 78000,
      image: BRIDAL_CRIMSON_IMG,
      size: '38',
      category: 'Silk Sarees',
      quantity: 1,
    },
  ]);

  const [wishlist, setWishlist] = useState<
    { id: string; name: string; price: number; image: string }[]
  >([
    {
      id: 'bridal-1',
      name: 'Mangala Kalyani Royal Crimson',
      price: 135000,
      image: BRIDAL_CRIMSON_IMG,
    },
  ]);

  // Modals & Drawers state
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isStoreVisitOpen, setIsStoreVisitOpen] = useState(false);
  const [selectedRackProduct, setSelectedRackProduct] = useState<RackItem | null>(null);

  // Cart Handlers
  const handleAddToCart = (item: {
    id: string;
    code?: string;
    name: string;
    price: number;
    image: string;
    size?: string;
    category?: string;
  }) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleAddFullLookToBag = (look: LookBundle) => {
    look.items.forEach((lookItem, idx) => {
      handleAddToCart({
        id: `${look.id}-${lookItem.id}`,
        code: `NL-${String(idx + 1).padStart(3, '0')}`,
        name: lookItem.name,
        price: lookItem.price,
        image: lookItem.image,
        category: lookItem.category,
      });
    });
    setIsBagOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist Handlers
  const handleToggleWishlist = (item: {
    id: string;
    name: string;
    price: number;
    image: string;
  }) => {
    setWishlist((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) {
        return prev.filter((i) => i.id !== item.id);
      }
      return [...prev, item];
    });
  };

  const handleMoveWishlistToBag = (item: {
    id: string;
    name: string;
    price: number;
    image: string;
  }) => {
    handleAddToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });
    setWishlist((prev) => prev.filter((i) => i.id !== item.id));
    setIsBagOpen(true);
  };

  const handleRemoveFromWishlist = (id: string) => {
    setWishlist((prev) => prev.filter((i) => i.id !== id));
  };

  const isWishlisted = (id: string) => wishlist.some((i) => i.id === id);

  // Smooth scroll helpers for Storefront
  const scrollToTryTheLook = () => {
    document.getElementById('try-the-look')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToRack = () => {
    document.getElementById('the-rack')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAttireShowcase = () => {
    document.getElementById('attire-showcase')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectMood = (_mood: MoodItem) => {
    scrollToRack();
  };

  // Admin Logout
  const handleAdminLogout = async () => {
    sessionStorage.removeItem('NOOLAM_ADMIN_LOGGED_IN');
    sessionStorage.removeItem('NOOLAM_ADMIN_EMAIL');
    localStorage.removeItem('NOOLAM_ADMIN_LOGGED_IN');
    localStorage.removeItem('NOOLAM_ADMIN_EMAIL');
    const supabase = getSupabase();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setIsAdminLoggedIn(false);
    setAdminUserEmail('');
  };

  // 1. ROUTE: /admin
  if (currentPath === '/admin' || currentPath.startsWith('/admin/')) {
    if (!isAdminLoggedIn) {
      return (
        <AdminLogin
          onLoginSuccess={(email) => {
            setIsAdminLoggedIn(true);
            setAdminUserEmail(email);
          }}
          onBackToStore={() => navigateTo('/')}
        />
      );
    }

    return (
      <AdminPanel
        userEmail={adminUserEmail}
        products={products}
        orders={orders}
        onLogout={handleAdminLogout}
        onBackToStore={() => navigateTo('/')}
        onRefreshProducts={async () => {
          const prods = await fetchProducts();
          setProducts(prods);
        }}
        onRefreshOrders={async () => {
          const ords = await fetchOrders();
          setOrders(ords);
        }}
        onSelectProductPreview={(code) => navigateTo(`/product/${code}`)}
      />
    );
  }

  // 2. ROUTE: /product/:code
  if (currentPath.startsWith('/product/')) {
    const code = currentPath.replace('/product/', '').split('/')[0].split('?')[0];
    const cleanCode = code.trim().toUpperCase();
    const routeProduct =
      products.find((p) => p.code.toUpperCase() === cleanCode || p.id === code) ||
      INITIAL_PRODUCTS.find((p) => p.code.toUpperCase() === cleanCode || p.id === code);
    const isCorsetRoute = Boolean(
      routeProduct &&
        ['corset', 'western', 'bustier', 'fusion'].some(
          (kw) =>
            (routeProduct.category || '').toLowerCase().includes(kw) ||
            (routeProduct.name || '').toLowerCase().includes(kw) ||
            (routeProduct.weave || '').toLowerCase().includes(kw)
        )
    );

    const pageTheme = isCorsetRoute ? PRODUCT_THEMES.western : PRODUCT_THEMES.sandstone;

    return (
      <div
        style={{ backgroundColor: pageTheme.bg, color: pageTheme.textPrimary }}
        className="min-h-screen selection:bg-[#2c1c12] selection:text-[#faf8f5] transition-colors duration-300"
      >
        <Navbar
          wishlistCount={wishlist.length}
          bagCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          onOpenBag={() => setIsBagOpen(true)}
          onOpenStoreVisit={() => setIsStoreVisitOpen(true)}
          onNavigateToAdmin={() => navigateTo('/admin')}
          onNavigateToHome={() => navigateTo('/')}
        />

        <ProductPage
          productCode={code}
          products={products}
          onBackToStore={() => navigateTo('/')}
          onAddToCart={(item) => {
            handleAddToCart(item);
            setIsBagOpen(true);
          }}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={isWishlisted}
          onNavigateToProduct={(newCode) => navigateTo(`/product/${newCode}`)}
        />

        <Footer
          onNavigateToHome={() => navigateTo('/')}
          theme={pageTheme}
        />

        <CartDrawer
          isOpen={isBagOpen}
          onClose={() => setIsBagOpen(false)}
          items={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveFromCart}
          onClearCart={handleClearCart}
          onNavigateToProduct={(c) => navigateTo(`/product/${c}`)}
        />

        <WishlistDrawer
          isOpen={isWishlistOpen}
          onClose={() => setIsWishlistOpen(false)}
          items={wishlist}
          onMoveToBag={handleMoveWishlistToBag}
          onRemoveItem={handleRemoveFromWishlist}
        />
      </div>
    );
  }

  // 3. DEFAULT ROUTE: Main Storefront
  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1c1917] selection:bg-[#2c1c12] selection:text-[#faf8f5]">
      {/* 1. Glass Pill Navbar with Bag & Wishlist & Admin Access */}
      <Navbar
        wishlistCount={wishlist.length}
        bagCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenBag={() => setIsBagOpen(true)}
        onOpenStoreVisit={() => setIsStoreVisitOpen(true)}
        onNavigateToAdmin={() => navigateTo('/admin')}
        onNavigateToHome={() => navigateTo('/')}
      />

      {/* 1. Hero Section */}
      <Hero
        onTryTheLookClick={scrollToTryTheLook}
        onBrowseTheRackClick={scrollToRack}
        onAddProductToBag={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={isWishlisted}
      />

      {/* 2. Six Moods (The NOOLAM Archive) */}
      <SixMoods onSelectMood={(_mood, code) => navigateTo(`/product/${code}`)} />

      {/* 3. Try the Look Carousel with 8 Styled Models */}
      <TryTheLook
        onAddItemToBag={(item) => {
          handleAddToCart({ ...item, code: 'NL-001' });
        }}
        onAddFullLookToBag={handleAddFullLookToBag}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={isWishlisted}
      />

      {/* 4. Pick a Silk (Hidden for now as requested)
      <PickASilk
        onSelectSilk={(code) => navigateTo(`/product/${code}`)}
        onAddToCart={(item) => {
          handleAddToCart({ ...item, code: 'NL-002' });
          setIsBagOpen(true);
        }}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={isWishlisted}
      />
      */}

      {/* 5. The Rack: Every silk on the rail (Direct navigation to /product/[code]) */}
      <TheRack
        products={rackProducts}
        onOpenDetail={(product) => navigateTo(`/product/${product.code || 'NL-001'}`)}
      />

      {/* 5b. Silhouette Showcase: Traditional Arch Cutout & Indo-Western Cards */}
      <AttireShowcaseCards
        onAddToCart={(item) => {
          handleAddToCart(item);
          setIsBagOpen(true);
        }}
        onSelectProduct={(code) => navigateTo(`/product/${code}`)}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={isWishlisted}
      />

      {/* 6. Rack Detail Modal (Retained for legacy state if opened via custom actions) */}
      <RackDetailModal
        product={selectedRackProduct}
        allProducts={rackProducts}
        onClose={() => setSelectedRackProduct(null)}
        onSelectProduct={(p) => setSelectedRackProduct(p)}
        onAddToCart={(item) => {
          handleAddToCart(item);
          setSelectedRackProduct(null);
          setIsBagOpen(true);
        }}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={isWishlisted}
      />

      {/* 7. The Muse Film with 16:9 gold frame and ambient audio */}
      <TheMuseFilm onPurchaseCollection={scrollToAttireShowcase} />

      {/* 8. The Muse Reels with 3D curved arc & full-screen view */}
      <TheMuseReels
        onQuickShop={(item) => {
          handleAddToCart({
            id: item.id,
            code: 'NL-004',
            name: item.name,
            price: item.price,
            image: item.image,
            category: 'Silk Sarees',
          });
          setIsBagOpen(true);
        }}
      />

      {/* Footnote & Brand Footer */}
      <Footer onNavigateToHome={() => navigateTo('/')} />

      {/* Drawers & Modals */}
      <CartDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onNavigateToProduct={(code) => navigateTo(`/product/${code}`)}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        items={wishlist}
        onMoveToBag={handleMoveWishlistToBag}
        onRemoveItem={handleRemoveFromWishlist}
      />

      <StoreVisitModal
        isOpen={isStoreVisitOpen}
        onClose={() => setIsStoreVisitOpen(false)}
      />
    </div>
  );
}
