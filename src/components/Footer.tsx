import React from 'react';
import { Heart, ArrowUpRight, MessageCircle } from 'lucide-react';

interface FooterProps {
  onNavigateToAdmin?: () => void;
  variant?: 'dark' | 'beige' | 'western' | 'sandstone';
}

const FOOTER_STYLES: Record<
  'dark' | 'beige' | 'western' | 'sandstone',
  {
    root: string;
    brand: string;
    accent: string;
    body: string;
    muted: string;
    meta: string;
    link: string;
    btn: string;
    portal: string;
    divider: string;
    heart: string;
    logoBorder: string;
  }
> = {
  dark: {
    root: 'bg-[#091f21] text-[#eef5f4] border-[#163b3f]',
    brand: 'text-white',
    accent: 'text-[#d4af37]',
    body: 'text-[#a6c0be]',
    muted: 'text-[#7fa19e]',
    meta: 'text-white',
    link: 'text-[#c7dcda] hover:text-white',
    btn: 'bg-[#113135] text-[#dfecea] border-[#1f4d52] hover:bg-[#174146] hover:text-white',
    portal: 'text-[#d4af37] hover:text-[#f8d794] border-[#d4af37]/40',
    divider: 'border-[#153538] text-[#7fa19e]',
    heart: 'text-[#2f9b9f]',
    logoBorder: 'border-[#d4af37]/40',
  },
  beige: {
    root: 'bg-[#f5efe6] text-[#1c1917] border-[#e0d7c8]',
    brand: 'text-[#0f3a3d]',
    accent: 'text-[#9b7832]',
    body: 'text-[#4a433b]',
    muted: 'text-[#6b6156]',
    meta: 'text-[#1c1917] font-medium',
    link: 'text-[#4a433b] hover:text-[#0f3a3d]',
    btn: 'bg-[#ebe3d5] text-[#0f3a3d] border-[#d6cbb8] hover:bg-[#e1d6c4]',
    portal: 'text-[#0f3a3d] hover:text-[#9b7832] border-[#9b7832]/40',
    divider: 'border-[#dfd6c7] text-[#6b6156]',
    heart: 'text-[#0f3a3d]',
    logoBorder: 'border-[#dfd6c7]/80',
  },
  western: {
    root: 'bg-[#f4eaf1] text-[#352331] border-[#eadbe5]',
    brand: 'text-[#352331]',
    accent: 'text-[#a9647d]',
    body: 'text-[#654d5f]',
    muted: 'text-[#8f7989]',
    meta: 'text-[#352331] font-medium',
    link: 'text-[#654d5f] hover:text-[#a9647d]',
    btn: 'bg-white text-[#854a63] border-[#e5cad9] hover:bg-[#f5e4ed]',
    portal: 'text-[#854a63] hover:text-[#352331] border-[#a9647d]/40',
    divider: 'border-[#e5cad9] text-[#8f7989]',
    heart: 'text-[#a9647d]',
    logoBorder: 'border-[#e5cad9]',
  },
  sandstone: {
    root: 'bg-[#efe6d6] text-[#2c1c12] border-[#d9ccbd]',
    brand: 'text-[#2c1c12]',
    accent: 'text-[#8c6423]',
    body: 'text-[#5a4638]',
    muted: 'text-[#857060]',
    meta: 'text-[#2c1c12] font-medium',
    link: 'text-[#5a4638] hover:text-[#5c3e21]',
    btn: 'bg-[#faf5ec] text-[#5c3e21] border-[#d5c4af] hover:bg-[#eae1d2]',
    portal: 'text-[#5c3e21] hover:text-[#c59747] border-[#c59747]/50',
    divider: 'border-[#d9ccbd] text-[#857060]',
    heart: 'text-[#5c3e21]',
    logoBorder: 'border-[#d5c4af]',
  },
};

export const Footer: React.FC<FooterProps> = ({
  onNavigateToAdmin,
  variant = 'dark',
}) => {
  const theme = FOOTER_STYLES[variant];

  return (
    <footer
      className={`w-full pt-12 sm:pt-16 pb-16 sm:pb-12 px-4 md:px-6 lg:px-8 border-t relative overflow-hidden ${theme.root}`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Body: Responsive multi-column layout for all devices */}
        <div className="py-6 sm:py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Col: 5 cols on lg, full on mobile */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/images/divesha_logo.png"
                alt="Divesha Seelai Brand Logo"
                className={`h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-xl object-contain bg-[#f7e5cf] border shadow-xs shrink-0 ${theme.logoBorder}`}
              />
              <div>
                <span
                  className={`font-display text-2xl sm:text-3xl font-semibold tracking-[0.12em] block leading-tight ${theme.brand}`}
                >
                  Divesha Seelai
                </span>
                <span
                  className={`block text-xs font-sans tracking-[0.12em] uppercase mt-1.5 font-semibold ${theme.accent}`}
                >
                  Online Couture Atelier
                </span>
              </div>
            </div>

            <p
              className={`font-sans text-base font-normal leading-[1.65] max-w-[55ch] ${theme.body}`}
            >
              A contemporary direct-to-consumer fashion house specializing in modern Indo-Western & Western corsets, hand-boned zari bustiers, and curated heritage silk saree drapes.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/919840123456"
                target="_blank"
                rel="noreferrer"
                className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium border transition-colors ${theme.btn}`}
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Atelier Support</span>
              </a>

              <span
                className={`num text-xs font-sans tracking-[0.02em] whitespace-nowrap ${theme.muted}`}
              >
                Mon – Sat: 10:00 AM – 8:00 PM IST
              </span>
            </div>
          </div>

          {/* Col 2: Collections */}
          <div className="lg:col-span-2 space-y-3">
            <h5
              className={`font-sans text-xs font-semibold uppercase tracking-[0.12em] ${theme.accent}`}
            >
              Collections
            </h5>
            <ul className="space-y-2 text-sm font-sans">
              <li>
                <a href="#the-rack" className={`transition-colors ${theme.link}`}>
                  Couture Corsets
                </a>
              </li>
              <li>
                <a href="#attire-showcase" className={`transition-colors ${theme.link}`}>
                  Indo-Western Fusion
                </a>
              </li>
              <li>
                <a href="#the-rack" className={`transition-colors ${theme.link}`}>
                  Handcrafted Sarees
                </a>
              </li>
              <li>
                <a href="#archive" className={`transition-colors ${theme.link}`}>
                  Six Color Moods
                </a>
              </li>
              <li>
                <a href="#try-the-look" className={`transition-colors ${theme.link}`}>
                  Signature Lookbooks
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Online Atelier Services */}
          <div className="lg:col-span-3 space-y-3">
            <h5
              className={`font-sans text-xs font-semibold uppercase tracking-[0.12em] ${theme.accent}`}
            >
              Atelier Services
            </h5>
            <ul className="space-y-3 text-sm font-sans">
              <li>
                <span className={`block text-xs ${theme.muted}`}>
                  Online Sizing:
                </span>
                <span className={theme.meta}>
                  Custom Bust & Waist Boning Fit
                </span>
              </li>
              <li>
                <span className={`block text-xs ${theme.muted}`}>
                  Consultations:
                </span>
                <span className={theme.meta}>
                  1-on-1 Virtual Video Drape
                </span>
              </li>
              <li>
                <span className={`block text-xs ${theme.muted}`}>
                  Shipping:
                </span>
                <span className={theme.meta}>
                  Pan-India Express & Global Courier
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links & Admin */}
          <div className="lg:col-span-2 space-y-3">
            <h5
              className={`font-sans text-xs font-semibold uppercase tracking-[0.12em] ${theme.accent}`}
            >
              Atelier Portal
            </h5>
            <ul className="space-y-3 text-sm font-sans">
              <li>
                <a
                  href="/admin"
                  onClick={(e) => {
                    if (onNavigateToAdmin) {
                      e.preventDefault();
                      onNavigateToAdmin();
                    }
                  }}
                  className={`inline-flex items-center gap-2 font-semibold border-b pb-1 transition-colors cursor-pointer ${theme.portal}`}
                >
                  <span>Admin Atelier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <span className={`text-xs ${theme.muted}`}>
                  Purely Online Operations
                </span>
              </li>
              <li>
                <span className={`text-xs ${theme.muted}`}>
                  Chennai & Kanchipuram Looms
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* 3. Bottom Legal & Copyright Bar */}
        <div
          className={`num pt-6 sm:pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs font-sans ${theme.divider}`}
        >
          <span className="tracking-[0.02em]">© {new Date().getFullYear()} Divesha Seelai Online Atelier. All rights reserved.</span>

          <span className="flex items-center justify-center gap-2">
            <span>Crafted for modern corsetry & heirloom drapes</span>
            <Heart className={`w-3.5 h-3.5 fill-current ${theme.heart}`} />
          </span>
        </div>
      </div>
    </footer>
  );
};
