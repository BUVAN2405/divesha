import React, { useState } from 'react';
import { Volume2, VolumeX, ArrowRight, Play, Pause } from 'lucide-react';
import { STUDIO_LOOK_1, STUDIO_LOOK_2, STUDIO_LOOK_3, STUDIO_LOOK_4, HANDLOOM_PALLU_IMG } from '../data/sareeData';
import { ambientAudio } from '../utils/audioSynthesizer';

interface TheMuseFilmProps {
  onPurchaseCollection: () => void;
}

export const TheMuseFilm: React.FC<TheMuseFilmProps> = ({ onPurchaseCollection }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isSoundOn, setIsSoundOn] = useState(false);

  const toggleSound = () => {
    const nextState = !isSoundOn;
    ambientAudio.toggleSound(nextState);
    setIsSoundOn(nextState);
  };

  const lifestylePhotos = [
    { id: 'p1', img: STUDIO_LOOK_1, caption: 'Crimson Tissue' },
    { id: 'p2', img: STUDIO_LOOK_2, caption: 'Copper Corset' },
    { id: 'p3', img: STUDIO_LOOK_3, caption: 'Zari Scallop' },
    { id: 'p4', img: STUDIO_LOOK_4, caption: 'Nocturne Drape' },
  ];

  return (
    <section
      id="muse-film"
      className="scroll-mt-24 w-full bg-[#faf8f5] py-12 md:py-16 lg:py-24 px-4 md:px-6 lg:px-8 relative overflow-hidden border-t border-[#e5dfd5]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-sans text-xs uppercase tracking-[0.08em] font-semibold text-[#825f1d] block mb-3">
            The Muse Film
          </span>
          <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold tracking-[-0.015em] leading-[1.18]">
            <span className="text-gradient-maroon-gold">Feel the drape</span>
          </h2>
          <p className="mt-4 font-quote text-base sm:text-lg text-[#575049] font-normal leading-[1.65] max-w-[65ch] mx-auto">
            "The rhythmic cadence of the rosewood shuttle, the whispering warp, and the celestial weight of molten gold."
          </p>
        </div>

        {/* 3-Column Visual Layout: Left scrolling column | Center 16:9 Brand Film | Right scrolling column */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[500px]">
          {/* Left Vertical Column: Scrolling Up */}
          <div className="hidden lg:block lg:col-span-2 h-[520px] relative overflow-hidden">
            {/* Top & Bottom Off-White Fade scrims */}
            <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-[#faf8f5] to-transparent z-20 pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#faf8f5] to-transparent z-20 pointer-events-none" />

            <div className="animate-scroll-up flex flex-col gap-4">
              {[...lifestylePhotos, ...lifestylePhotos].map((photo, idx) => (
                <div
                  key={`left-${photo.id}-${idx}`}
                  className="w-full h-44 rounded-2xl overflow-hidden shadow-md border border-[#dfd6c7] bg-[#1c140e] shrink-0 relative group"
                >
                  <img
                    src={photo.img}
                    alt={photo.caption}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-2 left-3 text-xs text-white/95 font-medium tracking-[0.08em] uppercase">
                    {photo.caption}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Center 16:9 Brand Film with thin gold frame and corner brackets */}
          <div className="lg:col-span-8 flex flex-col items-center">
            <div className="relative w-full aspect-video rounded-2xl p-1 bg-gradient-to-tr from-[#2c1c12] via-[#d4af37] to-[#5c3e21] shadow-[0_25px_60px_rgba(9,31,33,0.2)]">
              {/* Outer Golden Frame & Corner Brackets */}
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#1c140e]">
                {/* Traditional Brass / Gold Corner Brackets */}
                <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#f5de9c] z-30 pointer-events-none" />
                <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#f5de9c] z-30 pointer-events-none" />
                <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#f5de9c] z-30 pointer-events-none" />
                <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#f5de9c] z-30 pointer-events-none" />

                {/* Simulated Cinematic Video Playback with Ken Burns panning & gold particle sheen */}
                <div className="relative w-full h-full">
                  <img
                    src={HANDLOOM_PALLU_IMG}
                    alt="Master weaver interlacing 24K gold zari into pure silk"
                    className={`w-full h-full object-cover object-center transition-transform duration-10000 ease-linear ${
                      isPlaying ? 'scale-110 translate-x-1' : 'scale-100'
                    }`}
                    referrerPolicy="no-referrer"
                  />

                  {/* Cinematic Color Grade & Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/40" />

                  {/* Center Film Title Overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 sm:p-6 pointer-events-none">
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#eed086] drop-shadow mb-2">
                      DHIVESHA SEELAI CINEMA
                    </span>
                    <h3 className="font-display text-[clamp(1.5rem,3.4vw,2.75rem)] font-medium tracking-[-0.015em] text-white drop-shadow-md leading-[1.12]">
                      The Warp of Kanchi
                    </h3>
                    <p className="font-quote text-base text-[#f5ebd8] font-normal mt-2 max-w-[55ch] mx-auto drop-shadow">
                      "Where silver becomes thread and thread becomes prayer."
                    </p>
                  </div>

                  {/* Sound off / Sound on Pill on the video (Prompt specified) */}
                  <div className="absolute bottom-4 right-4 z-40">
                    <button
                      onClick={toggleSound}
                      aria-label={isSoundOn ? 'Sound on, click to mute' : 'Sound off, click to play audio'}
                      className={`min-h-[44px] flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold backdrop-blur-md border shadow-lg transition-all cursor-pointer ${
                        isSoundOn
                          ? 'bg-[#2c1c12]/90 border-[#e8c872] text-[#faf8f5]'
                          : 'bg-black/60 border-white/20 text-white hover:bg-black/80'
                      }`}
                    >
                      {isSoundOn ? (
                        <>
                          <Volume2 className="w-4 h-4 text-[#e8c872]" />
                          <span>Sound On</span>
                        </>
                      ) : (
                        <>
                          <VolumeX className="w-4 h-4 text-white/80" />
                          <span>Sound Off</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Play / Pause toggle */}
                  <div className="absolute bottom-4 left-4 z-40">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      aria-label={isPlaying ? 'Pause film' : 'Play film'}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 transition-all cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 fill-current" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Below film: "Purchase the Collection" Midnight Teal CTA button */}
            <div className="mt-8 text-center">
              <button
                onClick={onPurchaseCollection}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-[#2c1c12] hover:bg-[#165156] text-white font-semibold text-[13px] sm:text-sm tracking-[0.08em] uppercase shadow-xl shadow-[#2c1c12]/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>Purchase the Collection</span>
                <ArrowRight className="w-4 h-4 text-[#e8c872]" />
              </button>
            </div>
          </div>

          {/* Right Vertical Column: Scrolling Down */}
          <div className="hidden lg:block lg:col-span-2 h-[520px] relative overflow-hidden">
            {/* Top & Bottom Off-White Fade scrims */}
            <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-[#faf8f5] to-transparent z-20 pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#faf8f5] to-transparent z-20 pointer-events-none" />

            <div className="animate-scroll-down flex flex-col gap-4">
              {[...lifestylePhotos.reverse(), ...lifestylePhotos].map((photo, idx) => (
                <div
                  key={`right-${photo.id}-${idx}`}
                  className="w-full h-44 rounded-2xl overflow-hidden shadow-md border border-[#dfd6c7] bg-[#1c140e] shrink-0 relative group"
                >
                  <img
                    src={photo.img}
                    alt={photo.caption}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-2 left-3 text-xs text-white/95 font-medium tracking-[0.08em] uppercase">
                    {photo.caption}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
