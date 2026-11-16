import React from 'react';
import { Heart, ArrowUpRight, MessageCircle } from 'lucide-react';

interface FooterProps {
  onNavigateToAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateToAdmin }) => {
  return (
    <footer className="w-full bg-[#091f21] text-[#eef5f4] pt-12 sm:pt-16 pb-16 sm:pb-12 px-4 md:px-6 lg:px-8 border-t border-[#163b3f] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Body: Responsive multi-column layout for all devices */}
        <div className="py-6 sm:py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Col: 5 cols on lg, full on mobile */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-4">
            <div>
              <span className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.12em] text-white">
                Divesha Seelai
              </span>
              <span className="block text-xs font-sans tracking-[0.12em] uppercase text-[#d4af37] mt-2 font-semibold">
                Online Couture Atelier
              </span>
            </div>

            <p className="font-sans text-base text-[#a6c0be] font-normal leading-[1.65] max-w-[55ch]">
              A contemporary direct-to-consumer fashion house specializing in modern Indo-Western & Western corsets, hand-boned zari bustiers, and curated heritage silk saree drapes.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/919840123456"
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium bg-[#113135] text-[#dfecea] border border-[#1f4d52] hover:bg-[#174146] hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Atelier Support</span>
              </a>

              <span className="num text-xs text-[#7fa19e] font-sans tracking-[0.02em] whitespace-nowrap">
                Mon – Sat: 10:00 AM – 8:00 PM IST
              </span>
            </div>
          </div>

          {/* Col 2: Collections */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#d4af37]">
              Collections
            </h5>
            <ul className="space-y-2 text-sm text-[#c7dcda] font-sans">
              <li>
                <a href="#the-rack" className="hover:text-white transition-colors">
                  Couture Corsets
                </a>
              </li>
              <li>
                <a href="#attire-showcase" className="hover:text-white transition-colors">
                  Indo-Western Fusion
                </a>
              </li>
              <li>
                <a href="#the-rack" className="hover:text-white transition-colors">
                  Handcrafted Sarees
                </a>
              </li>
              <li>
                <a href="#archive" className="hover:text-white transition-colors">
                  Six Color Moods
                </a>
              </li>
              <li>
                <a href="#try-the-look" className="hover:text-white transition-colors">
                  Signature Lookbooks
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Online Atelier Services */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#d4af37]">
              Atelier Services
            </h5>
            <ul className="space-y-3 text-sm text-[#c7dcda] font-sans">
              <li>
                <span className="text-[#7fa19e] block text-xs">Online Sizing:</span>
                <span className="text-white">Custom Bust & Waist Boning Fit</span>
              </li>
              <li>
                <span className="text-[#7fa19e] block text-xs">Consultations:</span>
                <span className="text-white">1-on-1 Virtual Video Drape</span>
              </li>
              <li>
                <span className="text-[#7fa19e] block text-xs">Shipping:</span>
                <span className="text-white">Pan-India Express & Global Courier</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links & Admin */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#d4af37]">
              Atelier Portal
            </h5>
            <ul className="space-y-3 text-sm text-[#c7dcda] font-sans">
              <li>
                <a
                  href="/admin"
                  onClick={(e) => {
                    if (onNavigateToAdmin) {
                      e.preventDefault();
                      onNavigateToAdmin();
                    }
                  }}
                  className="inline-flex items-center gap-2 text-[#d4af37] hover:text-[#f8d794] font-semibold border-b border-[#d4af37]/40 pb-1 transition-colors cursor-pointer"
                >
                  <span>Admin Atelier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <span className="text-xs text-[#7fa19e]">
                  Purely Online Operations
                </span>
              </li>
              <li>
                <span className="text-xs text-[#7fa19e]">
                  Chennai & Kanchipuram Looms
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* 3. Bottom Legal & Copyright Bar */}
        <div className="num pt-6 sm:pt-8 border-t border-[#153538] flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-[#7fa19e] font-sans">
          <span className="tracking-[0.02em]">© {new Date().getFullYear()} Divesha Seelai Online Atelier. All rights reserved.</span>

          <span className="flex items-center justify-center gap-2">
            <span>Crafted for modern corsetry & heirloom drapes</span>
            <Heart className="w-3.5 h-3.5 text-[#2f9b9f] fill-current" />
          </span>
        </div>
      </div>
    </footer>
  );
};
