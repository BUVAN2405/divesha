import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HERO_SHOWROOM_IMG } from '../data/sareeData';

interface HeroProps {
  onTryTheLookClick: () => void;
  onBrowseTheRackClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onTryTheLookClick,
  onBrowseTheRackClick,
}) => {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden">
      {/* Full-bleed background image with rich cinematic scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_SHOWROOM_IMG}
          alt="Divesha Seelai Grand Kanchipuram Silk Showroom with carved teak pillars and illuminated saree stacks"
          className="w-full h-full object-cover object-center scale-[1.02] transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Multi-layered luxury scrim: dark vignettes at bottom and top */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-12 sm:pb-16 max-w-5xl mx-auto">
        {/* Heritage Eyebrow - Clean unboxed text */}
        <p className="font-sans text-xs sm:text-[13px] tracking-[0.12em] uppercase text-[#e8c872] mb-3 sm:mb-4 font-semibold max-w-none">
          Purely Online Atelier · Indo-Western & Couture Corsets · Handcrafted Sarees
        </p>

        {/* Headline */}
        <h1 className="font-display text-[clamp(2.375rem,5.5vw,4.5rem)] font-medium tracking-[-0.02em] text-white max-w-4xl leading-[1.08] drop-shadow-md">
          Woven for the Divine.
        </h1>

        {/* Subline */}
        <p className="mt-4 sm:mt-6 text-base sm:text-lg text-[#f3ece4] font-normal max-w-[65ch] leading-[1.65] drop-shadow">
          Exclusively online. Specializing in contemporary Indo-Western & Western corsets, hand-boned silk bustiers, and curated heritage saree drapes.
        </p>

        {/* Two Call to Action Buttons */}
        <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center gap-3 sm:gap-6 w-full sm:w-auto">
          {/* Midnight Teal Primary Button */}
          <button
            onClick={onTryTheLookClick}
            className="w-full sm:w-auto min-h-[44px] flex items-center justify-center gap-2 px-6 sm:px-8 py-3 rounded-full bg-[#0f3a3d] hover:bg-[#165156] text-[#f4f7f7] font-sans font-semibold tracking-[0.08em] uppercase text-[13px] sm:text-sm shadow-xl shadow-[#091f21]/50 border border-[#246d73] transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span>Try the Look</span>
            <ArrowUpRight className="w-4 h-4 text-[#e8c872]" />
          </button>

          {/* Crisp Porcelain White Button */}
          <button
            onClick={onBrowseTheRackClick}
            className="w-full sm:w-auto min-h-[44px] flex items-center justify-center gap-2 px-6 sm:px-8 py-3 rounded-full bg-white hover:bg-[#ebf2f1] text-[#0f3a3d] font-sans font-semibold tracking-[0.08em] uppercase text-[13px] sm:text-sm shadow-xl shadow-black/20 border border-white transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span>Browse the Rack</span>
            <ArrowUpRight className="w-4 h-4 text-[#0f3a3d]" />
          </button>
        </div>
      </div>

      {/* Nocturnal Teal Ticker Strip Scrolling Champagne Gold Section Names */}
      <div className="relative z-10 w-full bg-[#091f21] border-t border-[#1b494e] py-3 overflow-hidden shadow-inner">
        <div className="num animate-marquee flex items-center whitespace-nowrap text-xs tracking-[0.12em] font-semibold text-[#e5c07b]">
          <span className="mx-6">TRY THE LOOK</span>
          <span className="text-[#2f7b82]">◆</span>
          <span className="mx-6">PURE ZARI</span>
          <span className="text-[#2f7b82]">◆</span>
          <span className="mx-6">BRIDAL ARCHIVE</span>
          <span className="text-[#2f7b82]">◆</span>
          <span className="mx-6">TEMPLE KORVAI</span>
          <span className="text-[#2f7b82]">◆</span>
          <span className="mx-6">MAYILKANN BORDER</span>
          <span className="text-[#2f7b82]">◆</span>
          <span className="mx-6">SHIKARGARH HEIRLOOMS</span>
          <span className="text-[#2f7b82]">◆</span>
          <span className="mx-6">24K GOLD MUDRA</span>
          <span className="text-[#2f7b82]">◆</span>
          {/* Duplicated for seamless marquee loop */}
          <span className="mx-6">TRY THE LOOK</span>
          <span className="text-[#2f7b82]">◆</span>
          <span className="mx-6">PURE ZARI</span>
          <span className="text-[#2f7b82]">◆</span>
          <span className="mx-6">BRIDAL ARCHIVE</span>
          <span className="text-[#2f7b82]">◆</span>
          <span className="mx-6">TEMPLE KORVAI</span>
          <span className="text-[#2f7b82]">◆</span>
          <span className="mx-6">MAYILKANN BORDER</span>
          <span className="text-[#2f7b82]">◆</span>
          <span className="mx-6">SHIKARGARH HEIRLOOMS</span>
          <span className="text-[#2f7b82]">◆</span>
          <span className="mx-6">24K GOLD MUDRA</span>
          <span className="text-[#2f7b82]">◆</span>
        </div>
      </div>
    </section>
  );
};
