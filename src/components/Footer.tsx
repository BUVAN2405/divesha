import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { ProductTheme } from '../types/theme';

interface FooterProps {
  onNavigateToAdmin?: () => void;
  onNavigateToHome?: () => void;
  theme?: ProductTheme;
  variant?: 'dark' | 'beige' | 'western' | 'sandstone';
}

export const Footer: React.FC<FooterProps> = ({ onNavigateToHome, theme }) => {
  const isDark = Boolean(theme?.isDark);
  const bg = theme ? theme.cardInnerBg : '#f5efe6';
  const border = theme ? theme.cardBorder : '#dfd6c7';
  const brand = theme ? theme.textPrimary : '#2c1c12';
  const accent = theme
    ? theme.id === 'western'
      ? theme.primaryBtnBg
      : theme.accentGold
    : '#825f1d';
  const body = theme ? theme.textSecondary : '#4a433b';
  const muted = theme ? theme.textMuted : '#575049';
  const meta = theme ? theme.textPrimary : '#1c1917';
  const btnBg = theme ? theme.cardBg : '#ebe3d5';
  const btnText = theme ? theme.primaryBtnBg : '#2c1c12';
  const btnBorder = theme ? theme.cardBorder : '#d6cbb8';

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (onNavigateToHome) {
      e.preventDefault();
      onNavigateToHome();
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  return (
    <footer
      id="footer"
      style={{
        backgroundColor: bg,
        borderColor: border,
        color: brand,
      }}
      className="w-full pt-12 sm:pt-16 pb-20 sm:pb-12 px-4 md:px-6 lg:px-8 border-t relative overflow-x-clip transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Body */}
        <div className="py-6 sm:py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Col */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/images/divesha_logo.png"
                alt="Divesha Seelai Brand Logo"
                style={{ borderColor: border }}
                className="h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-xl object-contain bg-[#f7e5cf] border shadow-xs shrink-0"
              />
              <div>
                <span
                  style={{ color: brand }}
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.06em] block leading-tight"
                >
                  Divesha Seelai
                </span>
                <span
                  style={{ color: accent }}
                  className="block text-xs font-sans tracking-[0.08em] uppercase mt-1.5 font-semibold"
                >
                  Online Couture Atelier
                </span>
              </div>
            </div>

            <p
              style={{ color: body }}
              className="font-sans text-base font-normal leading-[1.65] max-w-[55ch]"
            >
              A contemporary direct-to-consumer fashion house specializing in modern Indo-Western & Western corsets, hand-boned zari bustiers, and curated heritage silk saree drapes.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/919840123456"
                target="_blank"
                rel="noreferrer"
                style={{
                  backgroundColor: btnBg,
                  color: btnText,
                  borderColor: btnBorder,
                }}
                className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-opacity hover:opacity-85 ${
                  isDark ? 'shadow-xs' : ''
                }`}
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Atelier Support</span>
              </a>

              <span
                style={{ color: muted }}
                className="num text-xs font-sans tracking-[0.02em] whitespace-nowrap"
              >
                Mon – Sat: 10:00 AM – 8:00 PM IST
              </span>
            </div>
          </div>

          {/* Col 2: Collections */}
          <div className="lg:col-span-2 space-y-3">
            <h3
              style={{ color: accent }}
              className="font-sans text-xs font-semibold uppercase tracking-[0.08em]"
            >
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm font-sans">
              <li>
                <a
                  href="#the-rack"
                  onClick={(e) => handleAnchorClick(e, '#the-rack')}
                  style={{ color: body }}
                  className="inline-block py-0.5 text-sm hover:opacity-80 underline-offset-4 hover:underline transition-opacity"
                >
                  Couture Corsets
                </a>
              </li>
              <li>
                <a
                  href="#attire-showcase"
                  onClick={(e) => handleAnchorClick(e, '#attire-showcase')}
                  style={{ color: body }}
                  className="inline-block py-0.5 text-sm hover:opacity-80 underline-offset-4 hover:underline transition-opacity"
                >
                  Indo-Western Fusion
                </a>
              </li>
              <li>
                <a
                  href="#the-rack"
                  onClick={(e) => handleAnchorClick(e, '#the-rack')}
                  style={{ color: body }}
                  className="inline-block py-0.5 text-sm hover:opacity-80 underline-offset-4 hover:underline transition-opacity"
                >
                  Handcrafted Sarees
                </a>
              </li>
              <li>
                <a
                  href="#archive"
                  onClick={(e) => handleAnchorClick(e, '#archive')}
                  style={{ color: body }}
                  className="inline-block py-0.5 text-sm hover:opacity-80 underline-offset-4 hover:underline transition-opacity"
                >
                  Six Color Moods
                </a>
              </li>
              <li>
                <a
                  href="#try-the-look"
                  onClick={(e) => handleAnchorClick(e, '#try-the-look')}
                  style={{ color: body }}
                  className="inline-block py-0.5 text-sm hover:opacity-80 underline-offset-4 hover:underline transition-opacity"
                >
                  Signature Lookbooks
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Online Atelier Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3
              style={{ color: accent }}
              className="font-sans text-xs font-semibold uppercase tracking-[0.08em]"
            >
              Atelier Services
            </h3>
            <ul className="space-y-3 text-sm font-sans">
              <li>
                <span style={{ color: muted }} className="block text-xs">
                  Online Sizing:
                </span>
                <span style={{ color: meta }} className="font-medium">
                  Custom Bust & Waist Boning Fit
                </span>
              </li>
              <li>
                <span style={{ color: muted }} className="block text-xs">
                  Consultations:
                </span>
                <span style={{ color: meta }} className="font-medium">
                  1-on-1 Virtual Video Drape
                </span>
              </li>
              <li>
                <span style={{ color: muted }} className="block text-xs">
                  Shipping:
                </span>
                <span style={{ color: meta }} className="font-medium">
                  Pan-India Express & Global Courier
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Store Care & Atelier Craft */}
          <div className="lg:col-span-2 space-y-3">
            <h3
              style={{ color: accent }}
              className="font-sans text-xs font-semibold uppercase tracking-[0.08em]"
            >
              Atelier Craft
            </h3>
            <ul style={{ color: body }} className="space-y-3 text-sm font-sans">
              <li className="text-sm">Purely Online Operations</li>
              <li className="text-sm">Chennai & Kanchipuram Looms</li>
              <li className="text-sm">Silk Mark India Certified</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div
          style={{ borderColor: border, color: muted }}
          className="num pt-6 sm:pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs font-sans"
        >
          <span className="tracking-[0.02em]">
            © {new Date().getFullYear()} Divesha Seelai Online Atelier. All rights reserved.
          </span>

          <span style={{ color: body }} className="flex items-center justify-center gap-2">
            <span>Crafted for modern corsetry & heirloom drapes</span>
            <Heart
              style={{ color: accent }}
              className="w-3.5 h-3.5 fill-current"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </footer>
  );
};
