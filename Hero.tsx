/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Calendar, Phone, Sparkles, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';
import heroImg from '@/src/assets/images/hero_salon_beauty_1790166962890.jpg';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-b from-[#FFF9F5] via-[#FFF9F5] to-[#F7E9ED]/40"
    >
      {/* Decorative Gold & Blush ambient glow */}
      <div
        className="absolute top-12 right-1/4 w-96 h-96 rounded-full bg-[#C98FA5]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-[#C9A45C]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-[1px] bg-[#C9A45C]" aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.22em] font-semibold text-[#5A2348]">
                {BUSINESS_INFO.eyebrow}
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#C9A45C]" aria-hidden="true" />
            </div>

            {/* Main Heading with balanced wrap & gold accent underline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#292329] leading-[1.15] text-balance mb-6">
              Where Beauty{' '}
              <span className="relative inline-block text-[#5A2348]">
                Meets Confidence
                <svg
                  className="absolute -bottom-2 left-0 w-full h-2 text-[#C9A45C]/60"
                  viewBox="0 0 100 20"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0,15 Q50,5 100,15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                </svg>
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#756B72] max-w-xl leading-relaxed mb-8">
              {BUSINESS_INFO.heroDescription}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 mb-8">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#5A2348] hover:bg-[#4a1c3b] active:scale-[0.98] rounded-md transition-all shadow-sm hover:shadow-md cursor-pointer border border-[#C9A45C]/30 group"
              >
                <Calendar className="w-4 h-4 text-[#C9A45C] group-hover:scale-110 transition-transform" />
                <span>Book an Appointment</span>
              </button>

              <a
                href={BUSINESS_INFO.phoneTel}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#5A2348] bg-white hover:bg-[#F7E9ED] active:scale-[0.98] rounded-md transition-all border border-[#5A2348]/20 shadow-xs hover:border-[#5A2348]/50"
              >
                <Phone className="w-4 h-4 text-[#5A2348]" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 active:scale-[0.98] rounded-md transition-all border border-emerald-600/25 shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-emerald-700" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Micro Social Proof Text Note */}
            <div className="flex items-center gap-2 text-xs text-[#756B72]">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>2nd Floor, Trishul Complex, Bamroli Rd, Godhra — Salon & Academy</span>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Decorative Gold Border Frame Offset */}
            <div
              className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-full h-full max-w-md rounded-2xl border-2 border-[#C9A45C]/40 pointer-events-none"
              aria-hidden="true"
            />

            {/* Image Container with Fallback */}
            <div className="relative w-full max-w-md aspect-4/3 sm:aspect-4/3 rounded-2xl overflow-hidden shadow-xl border border-[#C98FA5]/30 bg-[#F7E9ED] group">
              <img
                src={heroImg}
                alt="Refined beauty and styling editorial at RB Salon & Academy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#292329]/60 via-transparent to-transparent opacity-80" />

              {/* Discreet photo note */}
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-white/90 drop-shadow-sm font-medium">
                <span>{BUSINESS_INFO.name}</span>
                <span className="text-white/70 italic text-[10px]">Salon & Academy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
