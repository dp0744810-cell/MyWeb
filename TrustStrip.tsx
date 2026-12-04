/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, GraduationCap, MessageCircle, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

export const TrustStrip: React.FC = () => {
  return (
    <section className="border-y border-[#C98FA5]/25 bg-white/70 backdrop-blur-xs py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 items-center justify-between text-center divide-y md:divide-y-0 md:divide-x divide-[#C98FA5]/20">
          {/* Item 1: Salon Services */}
          <div className="flex flex-col items-center justify-center p-2">
            <div className="flex items-center gap-1.5 mb-1 text-[#5A2348]">
              <Sparkles className="w-4 h-4 text-[#C9A45C]" />
              <span className="font-serif text-base font-semibold text-[#5A2348]">Salon Studio</span>
            </div>
            <div className="text-sm font-semibold text-[#292329]">
              Hair, Skin & Bridal
            </div>
            <div className="text-xs text-[#756B72]">Tailored Beauty Care</div>
          </div>

          {/* Item 2: Beauty Academy */}
          <div className="flex flex-col items-center justify-center p-2 pt-4 md:pt-2">
            <div className="flex items-center gap-1.5 mb-1 text-[#5A2348]">
              <GraduationCap className="w-4 h-4 text-[#C9A45C]" />
              <span className="font-serif text-base font-semibold text-[#5A2348]">Beauty Academy</span>
            </div>
            <div className="text-sm font-semibold text-[#292329]">
              Professional Training
            </div>
            <div className="text-xs text-[#756B72]">Hands-On Mentorship</div>
          </div>

          {/* Item 3: Direct Call & WhatsApp */}
          <div className="flex flex-col items-center justify-center p-2 pt-4 md:pt-2">
            <div className="flex items-center gap-1.5 mb-1 text-[#5A2348]">
              <MessageCircle className="w-4 h-4 text-[#C9A45C]" />
              <span className="font-serif text-base font-semibold text-[#5A2348] tabular-nums">
                {BUSINESS_INFO.whatsappDisplay}
              </span>
            </div>
            <div className="text-sm font-semibold text-[#292329]">
              Call & WhatsApp
            </div>
            <div className="text-xs text-[#756B72]">Quick Appointments & Enquiries</div>
          </div>

          {/* Item 4: Bamroli Road Location */}
          <div className="flex flex-col items-center justify-center p-2 pt-4 md:pt-2">
            <div className="flex items-center gap-1.5 mb-1 text-[#5A2348]">
              <MapPin className="w-4 h-4 text-[#C9A45C]" />
              <span className="font-serif text-base font-semibold text-[#5A2348]">Trishul Complex</span>
            </div>
            <div className="text-sm font-semibold text-[#292329]">
              Bamroli Rd, Godhra
            </div>
            <div className="text-xs text-[#756B72]">Opp. Shakti Supar Market</div>
          </div>
        </div>
      </div>
    </section>
  );
};
