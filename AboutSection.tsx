/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';
import aboutImg from '@/src/assets/images/about_salon_interior_1790166977364.jpg';

interface AboutSectionProps {
  onVisitUsClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onVisitUsClick }) => {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#FFF9F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Decorative Framed Image */}
          <div className="lg:col-span-6 relative">
            {/* Background Accent Frame */}
            <div
              className="absolute -top-4 -left-4 w-72 h-72 rounded-2xl bg-[#F7E9ED] -z-0"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-4 -right-4 w-60 h-60 rounded-2xl border border-[#C9A45C]/50 -z-0"
              aria-hidden="true"
            />

            {/* Main Image Container */}
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-lg border border-[#C98FA5]/30 bg-white">
              <img
                src={aboutImg}
                alt="RB Salon & Academy interior ambience"
                referrerPolicy="no-referrer"
                className="w-full h-auto aspect-4/3 object-cover hover:scale-102 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#292329]/40 via-transparent to-transparent" />
              
              {/* Gold Corner Accent Badge */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs px-3.5 py-1.5 rounded-sm shadow-xs border border-[#C9A45C]/40 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A45C]" />
                <span className="text-xs font-semibold text-[#5A2348]">Bamroli Rd, Godhra</span>
              </div>
            </div>
          </div>

          {/* Right: Copy & Vision */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-[1.5px] bg-[#C9A45C]" aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5A2348]">
                ABOUT {BUSINESS_INFO.name.toUpperCase()}
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#292329] leading-tight mb-6">
              Your Beauty, Our Passion
            </h2>

            {/* Factual, Warm Body Text */}
            <div className="space-y-4 text-base text-[#756B72] leading-relaxed mb-8">
              <p>
                Situated on the 2nd floor of Trishul Complex on Bamroli Road, opposite Shakti Supar Market in Godhra, <strong className="font-medium text-[#292329]">{BUSINESS_INFO.name}</strong> brings together an inviting beauty salon and a dedicated training academy under one roof.
              </p>
              <p>
                Whether you are visiting us for hair styling, rejuvenating skincare, or bridal and celebration makeup, our team delivers attentive, personalized care in a comfortable studio setting.
              </p>
              <p>
                Through our <span className="text-[#5A2348] font-semibold">Beauty Academy</span>, we also mentor aspiring beauty professionals with practical, industry-ready skills in makeup artistry, hair care, and skin aesthetics.
              </p>
            </div>

            {/* Key Service Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" />
                <span className="text-sm text-[#292329]">Tailored hair, skin & bridal artistry</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" />
                <span className="text-sm text-[#292329]">Hands-on beauty academy courses</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" />
                <span className="text-sm text-[#292329]">Easy Call & WhatsApp booking</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" />
                <span className="text-sm text-[#292329]">Central Bamroli Road location</span>
              </div>
            </div>

            {/* CTA */}
            <div>
              <button
                onClick={onVisitUsClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#5A2348] hover:bg-[#4a1c3b] active:scale-[0.98] rounded-md transition-all shadow-sm hover:shadow-md cursor-pointer border border-[#C9A45C]/30"
              >
                <MapPin className="w-4 h-4 text-[#C9A45C]" />
                <span>Visit Us in Godhra</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
