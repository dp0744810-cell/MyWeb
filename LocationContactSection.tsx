/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Phone, Calendar, Navigation, Clock, ShieldCheck, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface LocationContactProps {
  onOpenBooking: () => void;
}

export const LocationContactSection: React.FC<LocationContactProps> = ({ onOpenBooking }) => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-[#F7E9ED]/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="w-5 h-[1.5px] bg-[#C9A45C]" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5A2348]">
              LOCATION & CONTACT
            </span>
            <span className="w-5 h-[1.5px] bg-[#C9A45C]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#292329] mb-4">
            Visit {BUSINESS_INFO.name}
          </h2>
          <p className="text-base text-[#756B72]">
            We look forward to welcoming you for salon appointments and beauty academy enquiries. Call or message us on WhatsApp anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Details Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            {/* Address Card */}
            <div className="bg-white rounded-xl p-6 sm:p-7 border border-[#C98FA5]/25 shadow-xs">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#F7E9ED] flex items-center justify-center shrink-0 border border-[#C98FA5]/30">
                  <MapPin className="w-5 h-5 text-[#5A2348]" />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-[#C9A45C] mb-1">
                    Salon & Academy Address
                  </h3>
                  <p className="font-serif text-base sm:text-lg font-bold text-[#292329] leading-snug mb-1">
                    {BUSINESS_INFO.address}
                  </p>
                  <p className="text-xs text-[#756B72]">
                    {BUSINESS_INFO.landmark} • Easy access on Bamroli Road
                  </p>
                </div>
              </div>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="bg-white rounded-xl p-6 sm:p-7 border border-[#C98FA5]/25 shadow-xs">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#F7E9ED] flex items-center justify-center shrink-0 border border-[#C98FA5]/30">
                  <Phone className="w-5 h-5 text-[#5A2348]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-[#C9A45C] mb-1">
                    Call & WhatsApp
                  </h3>
                  <div className="space-y-1.5">
                    <a
                      href={BUSINESS_INFO.phoneTel}
                      className="font-serif text-xl sm:text-2xl font-bold text-[#5A2348] hover:text-[#C9A45C] transition-colors block"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    <a
                      href={BUSINESS_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp: {BUSINESS_INFO.whatsappDisplay}</span>
                    </a>
                  </div>
                  <p className="text-xs text-[#756B72] mt-1.5">
                    Call or message for salon bookings & academy admissions
                  </p>
                </div>
              </div>
            </div>

            {/* Visit Guidelines */}
            <div className="bg-white rounded-xl p-6 sm:p-7 border border-[#C98FA5]/25 shadow-xs">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#F7E9ED] flex items-center justify-center shrink-0 border border-[#C98FA5]/30">
                  <Clock className="w-5 h-5 text-[#5A2348]" />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-[#C9A45C] mb-1">
                    Appointments & Admissions
                  </h3>
                  <p className="text-sm font-semibold text-[#292329] mb-1">
                    Prior booking & course counselling available
                  </p>
                  <p className="text-xs text-[#756B72]">
                    Reserve your salon slot or schedule an academy walkthrough
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              <a
                href={BUSINESS_INFO.phoneTel}
                className="inline-flex items-center justify-center gap-1.5 py-3 px-3 text-xs font-semibold text-white bg-[#5A2348] hover:bg-[#4a1c3b] rounded-md transition-all shadow-xs text-center"
              >
                <Phone className="w-3.5 h-3.5 text-[#C9A45C]" />
                <span>Call Now</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-3 px-3 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-600/25 rounded-md transition-all text-center"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
                <span>WhatsApp</span>
              </a>

              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-3 px-3 text-xs font-semibold text-[#5A2348] bg-white hover:bg-[#F7E9ED] border border-[#5A2348]/25 rounded-md transition-all text-center"
              >
                <Navigation className="w-3.5 h-3.5 text-[#C9A45C]" />
                <span>Directions</span>
              </a>

              <button
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-1.5 py-3 px-3 text-xs font-semibold text-[#5A2348] bg-[#F7E9ED] hover:bg-[#C98FA5]/30 border border-[#C98FA5]/40 rounded-md transition-all cursor-pointer text-center"
              >
                <Calendar className="w-3.5 h-3.5 text-[#5A2348]" />
                <span>Book</span>
              </button>
            </div>
          </div>

          {/* Right Column: Visual Map Card */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-white rounded-xl border border-[#C98FA5]/30 overflow-hidden shadow-sm flex-1 flex flex-col justify-between relative min-h-[380px]">
              {/* Map Illustration Header / Stylized Canvas */}
              <div className="relative flex-1 bg-gradient-to-br from-[#FFF9F5] via-[#F7E9ED] to-[#FFF9F5] p-8 flex flex-col items-center justify-center text-center overflow-hidden">
                <div
                  className="absolute inset-0 opacity-20 bg-[radial-gradient(#5A2348_1px,transparent_1px)] [background-size:16px_16px]"
                  aria-hidden="true"
                />

                {/* Central Location Pin Marker */}
                <div className="relative z-10 flex flex-col items-center animate-bounce duration-1000">
                  <div className="w-14 h-14 rounded-full bg-[#5A2348] text-white flex items-center justify-center shadow-lg border-2 border-[#C9A45C]">
                    <MapPin className="w-7 h-7 text-[#C9A45C]" />
                  </div>
                  <div className="w-6 h-2 bg-[#292329]/20 rounded-full blur-xs mt-1" />
                </div>

                {/* Marker details */}
                <div className="relative z-10 mt-4 max-w-md bg-white/95 backdrop-blur-md p-5 rounded-xl shadow-md border border-[#C98FA5]/30">
                  <h4 className="font-serif text-lg font-bold text-[#5A2348]">
                    {BUSINESS_INFO.name}
                  </h4>
                  <p className="text-xs text-[#292329] mt-1.5 font-medium leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                  <div className="flex items-center justify-center gap-1.5 mt-2.5 text-[11px] text-[#5A2348] font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C9A45C]" />
                    <span>Salon & Beauty Academy • Bamroli Road, Godhra</span>
                  </div>
                </div>
              </div>

              {/* Direct Google Maps Action Bar */}
              <div className="p-6 bg-white border-t border-[#F7E9ED] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <div className="text-xs font-semibold text-[#292329]">
                    Navigate with Google Maps
                  </div>
                  <div className="text-xs text-[#756B72]">
                    2nd floor, Trishul Complex, opp. Shakti Supar Market
                  </div>
                </div>

                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-semibold text-white bg-[#5A2348] hover:bg-[#4a1c3b] rounded-md transition-all shadow-xs"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C9A45C]" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
