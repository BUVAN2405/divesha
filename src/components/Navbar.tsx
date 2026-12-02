import React, { useState, useEffect, useRef } from 'react';
import { Heart, ShoppingBag, MapPin, Menu, X, SlidersHorizontal, Sparkles } from 'lucide-react';

interface NavbarProps {
  wishlistCount: number;
  bagCount: number;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onOpenStoreVisit?: () => void;
  onNavigateToAdmin?: () => void;
  onNavigateToHome?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  wishlistCount,
  bagCount,
  onOpenWishlist,
  onOpenBag,
  onOpenStoreVisit: _onOpenStoreVisit,
  onNavigateToAdmin,
  onNavigateToHome,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Essential shopping and styling section links only
  const navLinks = [
    { label: 'Corsets', href: '#attire-showcase' },
    { label: 'Sarees', href: '#the-rack' },
    { label: 'Lookbook', href: '#try-the-look' },
    { label: 'Archive', href: '#archive' },
  ];

  // Close menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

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
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);

    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (onNavigateToHome) {
      onNavigateToHome();
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    }
  };

  return (
    <>
      {/* Backdrop overlay when menu is open on any screen size */}
      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/15 backdrop-blur-[2px] transition-opacity animate-in fade-in duration-200"
          aria-hidden="true"
        />
      )}

      <header className="fixed top-0 left-0 right-0 z-50 h-16 sm:h-[72px] w-full bg-[#faf8f5]/95 backdrop-blur-md border-b border-[#dfd6c7] shadow-[0_2px_14px_rgba(28,25,23,0.05)]">
        <nav
          aria-label="Main Navigation"
          className="max-w-7xl mx-auto h-full flex items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 lg:px-8 rounded-none w-full transition-all"
        >
          {/* Brand Zone: Navigates to home page on click with logo & luxury typography */}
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
            <span className="font-display font-medium sm:font-semibold text-[20px] sm:text-2xl lg:text-[26px] tracking-[0.12em] text-[#0f3a3d] group-hover:text-[#17595e] transition-colors leading-none select-none">
              Divesha Seelai
            </span>
          </a>

          {/* Action Controls - Visible in ALL Views */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              aria-label={`Wishlist, ${wishlistCount} items`}
              className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-[#ebf2f1] text-[#354c4e] hover:text-[#0f3a3d] transition-colors shrink-0 cursor-pointer"
            >
              <Heart className="w-5 h-5 stroke-[1.8]" />
              {wishlistCount > 0 && (
                <span className="num absolute top-0 right-0 flex items-center justify-center min-w-[20px] h-[20px] text-xs font-semibold leading-none text-white bg-[#0f3a3d] rounded-full px-1 shadow-xs">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Bag Button */}
            <button
              onClick={onOpenBag}
              aria-label={`Shopping Bag, ${bagCount} items`}
              className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-[#ebf2f1] text-[#354c4e] hover:text-[#0f3a3d] transition-colors shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.8]" />
              {bagCount > 0 && (
                <span className="num absolute top-0 right-0 flex items-center justify-center min-w-[20px] h-[20px] text-xs font-semibold leading-none text-white bg-[#0f3a3d] rounded-full px-1 shadow-xs">
                  {bagCount}
                </span>
              )}
            </button>

            {/* Hamburger Menu Toggle (Visible in ALL views: Mobile, Tablet & Desktop) */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-all shrink-0 cursor-pointer ${isMenuOpen
                ? 'bg-[#0f3a3d] text-white shadow-xs'
                : 'hover:bg-[#ebf2f1] text-[#354c4e] hover:text-[#0f3a3d]'
                }`}
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Navigation Dropdown Menu Card Only: Overlaid cleanly on top-right below navbar */}
      {isMenuOpen && (
        <div className="fixed top-16 sm:top-[72px] left-0 right-0 z-50 pointer-events-none">
          <div className="max-w-7xl mx-auto flex justify-end px-4 sm:px-6 lg:px-8">
            <div
              ref={menuRef}
              className="pointer-events-auto mt-2 w-[264px] sm:w-[288px] bg-white/98 backdrop-blur-md rounded-xl border border-[#dfd6c7] shadow-2xl p-4 flex flex-col gap-2 text-xs tracking-[0.08em] uppercase font-medium text-[#2c4345] animate-in fade-in slide-in-from-top-2 duration-200"
            >
              {/* Header Title inside Dropdown */}
              <div className="flex items-center justify-between pb-2 border-b border-[#e3eceb]">
                <span className="text-xs font-sans normal-case tracking-normal text-[#6c8284]">
                  Corsets & Sarees
                </span>
              </div>

              {/* Home shortcut button */}
              {onNavigateToHome && (
                <a
                  href="/"
                  onClick={(e) => {
                    setIsMenuOpen(false);
                    e.preventDefault();
                    onNavigateToHome();
                  }}
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-[#ebf2f1] text-[#0f3a3d] font-semibold hover:bg-[#dce8e6] transition-colors flex items-center justify-between group cursor-pointer text-xs tracking-[0.08em]"
                >
                  <span className="flex items-center gap-2">
                    <span>← Home</span>
                  </span>
                  <span className="text-xs text-[#9b7832] font-medium tracking-[0.1em] uppercase">
                    Store
                  </span>
                </a>
              )}

              {/* Navigation Links Grid (Single column across all devices) */}
              <div className="grid grid-cols-1 gap-1 py-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="min-h-[44px] px-3 py-2 rounded-xl hover:bg-[#eff5f4] hover:text-[#0f3a3d] transition-colors flex items-center justify-between group cursor-pointer text-[13px]"
                  >
                    <span className="group-hover:translate-x-0.5 transition-transform tracking-[0.08em] font-medium">
                      {link.label}
                    </span>
                    <span className="text-xs text-[#b8903e] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
                      →
                    </span>
                  </a>
                ))}
              </div>

              {/* Quick Actions Footer */}
              {onNavigateToAdmin && (
                <div className="border-t border-[#e3eceb] pt-2">
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      onNavigateToAdmin();
                    }}
                    className="w-full min-h-[44px] flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold tracking-[0.08em] uppercase text-[#0f3a3d] bg-[#ebf2f1] hover:bg-[#dce8e6] transition-colors cursor-pointer shadow-2xs"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    <span>Admin Access</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
