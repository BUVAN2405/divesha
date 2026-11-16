import React, { useState } from 'react';
import { X, Video, Calendar, Clock, CheckCircle2, Sparkles } from 'lucide-react';

interface StoreVisitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StoreVisitModal: React.FC<StoreVisitModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedFocus, setSelectedFocus] = useState('corset-sizing');
  const [selectedDate, setSelectedDate] = useState('2026-11-15');
  const [selectedSlot, setSelectedSlot] = useState('11:00 AM');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  if (!isOpen) return null;

  const consultationTypes = [
    {
      id: 'corset-sizing',
      name: 'Corset Sizing & Fit',
      desc: 'Precision body measurements & boning guidance',
    },
    {
      id: 'indo-western',
      name: 'Indo-Western Styling',
      desc: 'Pairing corsets with skirts, blazers & jeans',
    },
    {
      id: 'saree-drape',
      name: 'Corset & Saree Drape',
      desc: 'Curated pallu drapes over sculpted bustiers',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
    setTimeout(() => {
      setIsBooked(false);
      onClose();
    }, 3000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book Virtual Styling & Custom Corset Consultation"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md transition-all animate-in fade-in duration-300"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#d6e2e0] overflow-hidden p-6 sm:p-8"
      >
        <button
          onClick={onClose}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center absolute top-4 right-4 p-2 rounded-full text-[#6c8284] hover:text-[#0f2022] hover:bg-[#ebf2f1] transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {isBooked ? (
          <div className="py-8 text-center space-y-4 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.01em] text-[#0f2022]">
                Virtual Consultation Scheduled
              </h3>
              <p className="text-base text-[#3c5254] mt-2 max-w-sm mx-auto leading-[1.65]">
                Thank you, <span className="font-semibold text-[#0f2022]">{guestName}</span>. As a purely online atelier, our senior stylist will connect with you via 1-on-1 WhatsApp video call on{' '}
                <span className="num font-semibold text-[#0f2022] whitespace-nowrap">{selectedDate}</span> at{' '}
                <span className="num font-semibold text-[#0f2022] whitespace-nowrap">{selectedSlot}</span>.
              </p>
            </div>
            <div className="bg-[#f4f7f7] p-4 rounded-2xl border border-[#d6e2e0] max-w-sm mx-auto text-xs text-[#3c5254] space-y-2 text-left">
              <div className="flex justify-between gap-2">
                <span>Atelier Type:</span>
                <span className="font-semibold text-[#0f2022]">Purely Online Store</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Consultation Focus:</span>
                <span className="font-medium text-[#0f2022]">
                  {consultationTypes.find((b) => b.id === selectedFocus)?.name}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="pb-4 border-b border-[#e3eceb]">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-semibold text-[#9b7832] mb-1 pr-8">
                <Video className="w-3.5 h-3.5 shrink-0" />
                <span>Purely Online Boutique · 1-on-1 Consultation</span>
              </div>
              <h3 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.015em] leading-[1.2] text-[#0f2022]">
                Virtual Styling & Size Session
              </h3>
              <p className="font-sans text-base text-[#546d6f] font-normal mt-2 leading-[1.65]">
                Divesha Seelai operates exclusively as a purely online designer store. Connect directly with our atelier stylists for personalized corset sizing, Indo-Western outfit pairings, and saree drape consultations.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Consultation Focus Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#354c4e] mb-2">
                  Select Consultation Focus
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {consultationTypes.map((type) => (
                    <button
                      type="button"
                      key={type.id}
                      onClick={() => setSelectedFocus(type.id)}
                      className={`min-h-[44px] p-3 rounded-xl text-left border text-xs transition-all cursor-pointer ${
                        selectedFocus === type.id
                          ? 'bg-[#0f3a3d] text-white border-[#0f3a3d] shadow-md'
                          : 'bg-[#f4f7f7] text-[#354c4e] border-[#d6e2e0] hover:border-[#0f3a3d]'
                      }`}
                    >
                      <span className="font-bold block truncate">{type.name}</span>
                      <span className="text-xs opacity-80 block mt-1 leading-snug">{type.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Date & Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#354c4e] mb-1 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Preferred Date</span>
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="num w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#c7d8d6] text-xs sm:text-sm text-[#0f2022] focus:outline-none focus:border-[#0f3a3d]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#354c4e] mb-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Time Slot</span>
                  </label>
                  <select
                    value={selectedSlot}
                    onChange={(e) => setSelectedSlot(e.target.value)}
                    className="num w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#c7d8d6] text-xs sm:text-sm text-[#0f2022] focus:outline-none focus:border-[#0f3a3d] bg-white"
                  >
                    <option value="11:00 AM">11:00 AM (Morning Session)</option>
                    <option value="02:30 PM">02:30 PM (Afternoon Styling)</option>
                    <option value="05:30 PM">05:30 PM (Evening Fit Check)</option>
                    <option value="07:30 PM">07:30 PM (Late VIP Consultation)</option>
                  </select>
                </div>
              </div>

              {/* Guest Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#354c4e] mb-1">
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Aditi Sharma"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#c7d8d6] text-xs sm:text-sm text-[#0f2022] focus:outline-none focus:border-[#0f3a3d]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#354c4e] mb-1">
                    WhatsApp Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+91 98401 23456"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="num w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#c7d8d6] text-xs sm:text-sm text-[#0f2022] focus:outline-none focus:border-[#0f3a3d]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full min-h-[48px] py-3 px-6 rounded-full bg-[#0f3a3d] hover:bg-[#165156] text-white font-semibold text-xs sm:text-sm tracking-[0.08em] uppercase shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#e5c07b]" />
                  <span>Confirm Free Virtual Consultation</span>
                </button>
                <span className="text-xs text-[#6c8284] text-center mt-2 block">
                  Purely online store · Free pan-India delivery & worldwide shipping
                </span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
