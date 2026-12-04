/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, Navigation, Sparkles, Calendar, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface AppointmentCTAProps {
  onOpenBooking: () => void;
}

export const AppointmentCTA: React.FC<AppointmentCTAProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative py-20 md:py-24 bg-[#5A2348] text-white overflow-hidden">
      {/* Decorative Gold & Rose Radial Background Glows */}
      <div
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#C9A45C]/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#C98FA5]/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Decorative Gold Border Line Accent */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C9A45C]/60 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C9A45C]/60 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Subtle Eyebrow */}
        <div className="inline-flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-[#C9A45C]" />
          <span className="text-xs uppercase tracking-[0.22em] font-semibold text-[#C9A45C]">
            EXPERIENCE RB SALON & ACADEMY
          </span>
          <Sparkles className="w-4 h-4 text-[#C9A45C]" />
        </div>

        {/* Main Heading */}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
          Ready for Your Beauty Moment?
        </h2>

        {/* Supporting text */}
        <p className="text-base sm:text-lg text-[#F7E9ED]/90 max-w-xl mx-auto mb-10 leading-relaxed font-light">
          Book your salon appointment or enquire about professional beauty courses at {BUSINESS_INFO.name} today.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5">
          {/* Primary Phone Button */}
          <a
            href={BUSINESS_INFO.phoneTel}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold text-[#5A2348] bg-white hover:bg-[#FFF9F5] active:scale-[0.98] rounded-md transition-all shadow-lg hover:shadow-xl border border-white"
          >
            <Phone className="w-4 h-4 text-[#5A2348]" />
            <span>Call {BUSINESS_INFO.phoneDisplay}</span>
          </a>

          {/* WhatsApp Button */}
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-600 active:scale-[0.98] rounded-md transition-all shadow-lg border border-emerald-500/40"
          >
            <MessageCircle className="w-4 h-4 text-white" />
            <span>WhatsApp {BUSINESS_INFO.whatsappDisplay}</span>
          </a>

          {/* Secondary Directions Button */}
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm font-medium text-white bg-transparent hover:bg-white/10 active:scale-[0.98] rounded-md transition-all border border-[#C9A45C]/60 hover:border-[#C9A45C]"
          >
            <Navigation className="w-4 h-4 text-[#C9A45C]" />
            <span>Get Directions</span>
          </a>

          {/* Direct Booking trigger */}
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 text-sm font-medium text-[#C98FA5] hover:text-white transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#C9A45C]" />
            <span>Online Enquiry</span>
          </button>
        </div>

        {/* Location note */}
        <div className="mt-8 text-xs text-white/75">
          {BUSINESS_INFO.address}
        </div>
      </div>
    </section>
  );
};
