/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Scissors, Sparkles, Wand2, Flower2, GraduationCap, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_DATA, ServiceCategory } from '../data/salonData';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  // Icon selector based on category type
  const renderIcon = (type: ServiceCategory['iconType']) => {
    switch (type) {
      case 'hair':
        return <Scissors className="w-6 h-6 text-[#5A2348] group-hover:text-[#C9A45C] transition-colors" />;
      case 'skin':
        return <Sparkles className="w-6 h-6 text-[#5A2348] group-hover:text-[#C9A45C] transition-colors" />;
      case 'makeup':
        return <Wand2 className="w-6 h-6 text-[#5A2348] group-hover:text-[#C9A45C] transition-colors" />;
      case 'personal':
        return <Flower2 className="w-6 h-6 text-[#5A2348] group-hover:text-[#C9A45C] transition-colors" />;
      case 'academy':
        return <GraduationCap className="w-6 h-6 text-[#5A2348] group-hover:text-[#C9A45C] transition-colors" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#5A2348]" />;
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#F7E9ED]/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="w-5 h-[1.5px] bg-[#C9A45C]" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5A2348]">
              SERVICES & CARE
            </span>
            <span className="w-5 h-[1.5px] bg-[#C9A45C]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#292329] mb-4">
            Beauty Services Designed Around You
          </h2>
          <p className="text-base text-[#756B72]">
            Explore our core beauty categories. We invite you to enquire about customized appointments tailored to your requirements.
          </p>
        </div>

        {/* Services Grid (Clean 4-card layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="group relative bg-white rounded-xl p-7 border border-[#C98FA5]/25 hover:border-[#C9A45C]/70 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              {/* Top Accent Strip */}
              <div
                className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C9A45C]/40 to-transparent group-hover:via-[#C9A45C] transition-all rounded-t-xl"
                aria-hidden="true"
              />

              <div>
                {/* Line Icon Container */}
                <div className="w-13 h-13 rounded-lg bg-[#F7E9ED] group-hover:bg-[#5A2348]/5 flex items-center justify-center mb-5 transition-colors border border-[#C98FA5]/20 group-hover:border-[#C9A45C]/50">
                  {renderIcon(service.iconType)}
                </div>

                {/* Service Title */}
                <h3 className="font-serif text-xl font-bold text-[#292329] mb-2.5 group-hover:text-[#5A2348] transition-colors">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-sm text-[#756B72] leading-relaxed mb-5">
                  {service.shortDesc}
                </p>

                {/* Key Bullet Highlights */}
                <ul className="space-y-2 mb-6">
                  {service.details.map((item, index) => (
                    <li key={index} className="flex items-center text-xs text-[#292329]/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C9A45C] mr-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Enquire Now Action */}
              <div className="pt-4 border-t border-[#F7E9ED]">
                <button
                  onClick={() => onSelectService(service.id)}
                  className="w-full inline-flex items-center justify-between text-xs font-semibold text-[#5A2348] group-hover:text-[#C9A45C] hover:underline cursor-pointer py-1"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Note on Personal Customization */}
        <div className="mt-12 text-center">
          <p className="text-xs text-[#756B72] italic">
            * Consultations, bridal packages, and academy admissions available upon enquiry. Call {BUSINESS_INFO.phoneDisplay} or WhatsApp {BUSINESS_INFO.whatsappDisplay}.
          </p>
        </div>
      </div>
    </section>
  );
};
