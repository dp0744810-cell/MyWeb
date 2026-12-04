/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { UserCheck, Sparkles, MapPin, GraduationCap, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, WHY_CHOOSE_US_DATA } from '../data/salonData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'personalized':
        return <UserCheck className="w-6 h-6 text-[#5A2348] group-hover:text-[#C9A45C] transition-colors" />;
      case 'academy':
        return <GraduationCap className="w-6 h-6 text-[#5A2348] group-hover:text-[#C9A45C] transition-colors" />;
      case 'location':
        return <MapPin className="w-6 h-6 text-[#5A2348] group-hover:text-[#C9A45C] transition-colors" />;
      case 'connect':
        return <MessageCircle className="w-6 h-6 text-[#5A2348] group-hover:text-[#C9A45C] transition-colors" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#5A2348]" />;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#FFF9F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="w-5 h-[1.5px] bg-[#C9A45C]" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5A2348]">
              THE RB DIFFERENCE
            </span>
            <span className="w-5 h-[1.5px] bg-[#C9A45C]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#292329] mb-4">
            Why Choose {BUSINESS_INFO.name}?
          </h2>
          <p className="text-base text-[#756B72]">
            Discover why clients and beauty students across Godhra choose our Bamroli Road studio for salon care and academy training.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {WHY_CHOOSE_US_DATA.map((item, idx) => (
            <div
              key={item.id}
              className="group bg-white rounded-xl p-7 border border-[#C98FA5]/20 hover:border-[#C9A45C]/60 shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Number and Icon lockup */}
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-lg bg-[#F7E9ED] group-hover:bg-[#5A2348]/5 flex items-center justify-center border border-[#C98FA5]/20 group-hover:border-[#C9A45C]/40 transition-colors">
                  {getIcon(item.id)}
                </div>
                <span className="font-serif text-xl font-bold text-[#C98FA5]/40 group-hover:text-[#C9A45C] transition-colors tabular-nums">
                  0{idx + 1}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-serif text-lg font-bold text-[#292329] mb-2.5 group-hover:text-[#5A2348] transition-colors">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#756B72] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
