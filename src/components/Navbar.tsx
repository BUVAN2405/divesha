import React, { useState, useEffect, useRef } from 'react';
import { Heart, ShoppingBag, Menu, X, User, SlidersHorizontal } from 'lucide-react';

interface NavbarProps {
  wishlistCount: number;
  bagCount: number;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onOpenStoreVisit?: () => void;
  onNavigateToAdmin?: () => void;
  onNavigateToHome?: () => void;
}

const NAV_LINKS: Array<{ label: string; href: string }> = [
  { label: 'Collections', href: '#archive' },
  { label: 'Sarees', href: '#the-rack' },
  { label: 'Corsets', href: '#attire-showcase' },
  { label: 'Look Book', href: '#try-the-look' },
  { label: 'Contact', href: '#footer' },
];

const OFFER_MARQUEE_ITEMS = [
  'Complimentary Insured Express Shipping Across India',
  '15% Off Signature Silk Sarees & Couture Corsets',
  'Hand-Boned 12-Point Corsetry & Kanchipuram Zari',
  'Bespoke Tailoring · Made to Measure in Our Atelier',
];

export const Navbar: React.FC<NavbarProps> = ({
  wishlistCount,
  bagCount,
  onOpenWishlist,
  onOpenBag,
  onNavigateToAdmin,
  onNavigateToHome,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('#archive');
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeDrawerButtonRef = useRef<HTMLButtonElement>(null);
  const accountMenuRef = useRef<HTMLDivElement>(null);

  // Track visible section so desktop & mobile links reflect current scroll position
  useEffect(() => {
    const sectionSelectors = NAV_LINKS.map((link) => link.href);
    const elements = sectionSelectors
      .map((href) => {
        const id = href.replace('#', '');
        const el: Element | null =
          document.getElementById(id) ||
          (id === 'footer' ? document.querySelector('footer') : null);
        return el ? { href, el } : null;
      })
      .filter((item): item is { href: string; el: Element } => item !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const matched = elements.find((item) => item.el === visible[0].target);
          if (matched) setActiveNav(matched.href);
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((item) => observer.observe(item.el));
    return () => observer.disconnect();
  }, []);

  // Manage mobile drawer Escape key, focus trap, and focus restoration
  useEffect(() => {
    if (!isMenuOpen) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      closeDrawerButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsMenuOpen(false);
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      if (menuButtonRef.current && document.contains(menuButtonRef.current)) {
        menuButtonRef.current.focus();
      } else {
        previousFocus?.focus?.();
      }
    };
  }, [isMenuOpen]);

  // Close Account popover on Escape or outside click
  useEffect(() => {
    if (!isAccountOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target as Node)) {
        setIsAccountOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsAccountOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isAccountOpen]);

  const handleBrandClick = (e: React.MouseEvent) => {
    if (onNavigateToHome) {
      e.preventDefault();
      onNavigateToHome();
    }
  };

  // Smooth scroll handler for both on-page and cross-page section redirects
  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    setActiveNav(href);
    const targetId = href.replace('#', '');
    const element =
      document.getElementById(targetId) ||
      (targetId === 'footer' ? document.querySelector('footer') : null);

    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (onNavigateToHome) {
      onNavigateToHome();
      window.setTimeout(() => {
        const el =
          document.getElementById(targetId) ||
          (targetId === 'footer' ? document.querySelector('footer') : null);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full rounded-none bg-[#faf8f5]/95 backdrop-blur-md border-b border-[#dfd6c7] shadow-[0_2px_14px_rgba(28,25,23,0.05)]">
        {/* Top Offer Marquee Bar */}
        <div
          aria-label="Current Atelier Offers"
          className="w-full h-9 bg-[#2c1c12] text-[#f5efe6] border-b border-[#825f1d]/35 overflow-hidden flex items-center"
        >
          <div className="animate-marquee flex items-center whitespace-nowrap">
            {[...OFFER_MARQUEE_ITEMS, ...OFFER_MARQUEE_ITEMS].map((offer, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-4 px-5 text-xs font-sans font-medium tracking-[0.06em] uppercase"
              >
                <span>{offer}</span>
                <span aria-hidden="true" className="text-[#f0d48a]">
                  ✦
                </span>
              </span>
            ))}
          </div>
        </div>

        <nav
          aria-label="Main Navigation"
          className="max-w-7xl mx-auto h-16 sm:h-[72px] flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8 rounded-none w-full"
        >
          {/* Left: Brand Logo */}
          <a
            href="/"
            onClick={handleBrandClick}
            className="flex items-center gap-2.5 sm:gap-3 group whitespace-nowrap shrink-0 py-1 cursor-pointer min-h-[44px]"
            aria-label="Divesha Seelai Home"
            title="Divesha Seelai — Return to Storefront Home"
          >
            <img
              src="/assets/images/divesha_logo.png"
              alt="Divesha Seelai Emblem"
              className="h-11 w-11 sm:h-12 sm:w-12 rounded-md object-contain bg-[#f7e5cf] border border-[#dfd6c7]/80 shrink-0 shadow-2xs"
            />
            <span className="font-display font-medium sm:font-semibold text-[20px] sm:text-2xl lg:text-[26px] tracking-[0.06em] text-[#2c1c12] group-hover:text-[#442c16] transition-colors leading-none select-none">
              Divesha Seelai
            </span>
          </a>

          {/* Center: Desktop Links (>= 1024px) */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative inline-flex items-center min-h-[44px] px-1 text-sm font-medium tracking-[0.04em] transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#2c1c12]'
                        : 'text-[#575049] hover:text-[#2c1c12]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-1.5 h-[2px] bg-[var(--brand-accent)] transition-transform duration-200 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Utility Icon Buttons (44x44px touch targets) + Mobile Hamburger (< 1024px) */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Wishlist, ${wishlistCount} items`}
              className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-[#f5efe6] text-[#4a433b] hover:text-[#2c1c12] transition-colors shrink-0 cursor-pointer"
            >
              <Heart className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
              {wishlistCount > 0 && (
                <span className="num absolute top-0.5 right-0.5 flex items-center justify-center min-w-[18px] h-[18px] text-xs font-semibold leading-none text-white bg-[#2c1c12] rounded-full px-1 shadow-xs">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Shopping Cart, ${bagCount} items`}
              className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-[#f5efe6] text-[#4a433b] hover:text-[#2c1c12] transition-colors shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
              {bagCount > 0 && (
                <span className="num absolute top-0.5 right-0.5 flex items-center justify-center min-w-[18px] h-[18px] text-xs font-semibold leading-none text-white bg-[#2c1c12] rounded-full px-1 shadow-xs">
                  {bagCount}
                </span>
              )}
            </button>

            {/* Account Button + Quick Concierge Popover */}
            <div ref={accountMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setIsAccountOpen((prev) => !prev)}
                aria-label="Account and saved atelier preferences"
                aria-expanded={isAccountOpen}
                aria-haspopup="menu"
                className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors shrink-0 cursor-pointer ${
                  isAccountOpen
                    ? 'bg-[#f5efe6] text-[#2c1c12]'
                    : 'hover:bg-[#f5efe6] text-[#4a433b] hover:text-[#2c1c12]'
                }`}
              >
                <User className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
              </button>

              {isAccountOpen && (
                <div
                  role="menu"
                  aria-label="Account menu"
                  className="absolute right-0 mt-2 w-60 rounded-xl bg-white border border-[#dfd6c7] shadow-xl p-3 flex flex-col gap-1.5 z-50 text-sm text-[#1c1917]"
                >
                  <div className="px-2.5 py-1.5 border-b border-[#dfd6c7]/70">
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#825f1d]">
                      Atelier Client
                    </p>
                    <p className="text-sm text-[#575049]">Saved wardrobe & concierge</p>
                  </div>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsAccountOpen(false);
                      onOpenWishlist();
                    }}
                    className="min-h-[44px] px-2.5 rounded-lg text-left hover:bg-[#f5efe6] text-[#1c1917] flex items-center justify-between cursor-pointer"
                  >
                    <span>Saved Wishlist</span>
                    <span className="num text-xs font-semibold text-[#2c1c12]">{wishlistCount}</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsAccountOpen(false);
                      onOpenBag();
                    }}
                    className="min-h-[44px] px-2.5 rounded-lg text-left hover:bg-[#f5efe6] text-[#1c1917] flex items-center justify-between cursor-pointer"
                  >
                    <span>Shopping Bag</span>
                    <span className="num text-xs font-semibold text-[#2c1c12]">{bagCount}</span>
                  </button>
                  {onNavigateToAdmin && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setIsAccountOpen(false);
                        onNavigateToAdmin();
                      }}
                      className="min-h-[44px] px-2.5 rounded-lg text-left hover:bg-[#f5efe6] text-[#2c1c12] font-medium flex items-center gap-2 cursor-pointer"
                    >
                      <SlidersHorizontal className="w-4 h-4 text-[#825f1d]" aria-hidden="true" />
                      <span>Admin Access</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Hamburger Toggle (< 1024px) */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
              className={`lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors shrink-0 cursor-pointer ${
                isMenuOpen
                  ? 'bg-[#2c1c12] text-white shadow-xs'
                  : 'hover:bg-[#f5efe6] text-[#4a433b] hover:text-[#2c1c12]'
              }`}
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Height Accessible Drawer (< 1024px) */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 bg-black/35 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Drawer"
            className="fixed inset-y-0 right-0 w-full max-w-xs sm:max-w-sm h-dvh bg-[#faf8f5] border-l border-[#dfd6c7] shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#dfd6c7]">
                <span className="font-display text-xl font-semibold text-[#2c1c12]">
                  Divesha Seelai
                </span>
                <button
                  ref={closeDrawerButtonRef}
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close navigation drawer"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#f5efe6] text-[#1c1917] hover:bg-[#2c1c12] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {onNavigateToHome && (
                <a
                  href="/"
                  onClick={(e) => {
                    setIsMenuOpen(false);
                    e.preventDefault();
                    onNavigateToHome();
                  }}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#f5efe6] text-[#2c1c12] text-sm font-semibold hover:bg-[#f5efe6] transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Storefront Home</span>
                  <span className="text-xs uppercase tracking-[0.06em] text-[#825f1d]">
                    Atelier
                  </span>
                </a>
              )}

              <nav aria-label="Mobile sections" className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => {
                  const isActive = activeNav === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`min-h-[44px] px-4 py-3 rounded-xl flex items-center justify-between text-base font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#f5efe6] text-[#2c1c12] border-l-4 border-[var(--brand-accent)]'
                          : 'text-[#1c1917] hover:bg-[#f5efe6] hover:text-[#2c1c12]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true" className="text-sm text-[#825f1d]">
                        →
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#dfd6c7] flex flex-col gap-2">
              {onNavigateToAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onNavigateToAdmin();
                  }}
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-[#f5efe6] border border-[#dfd6c7] text-[#2c1c12] text-sm font-semibold hover:bg-[#efe6d6] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#825f1d]" aria-hidden="true" />
                  <span>Admin Access</span>
                </button>
              )}
              <p className="text-xs text-[#575049]">
                Couture corsets & heritage handloom sarees
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
