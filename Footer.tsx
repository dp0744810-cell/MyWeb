/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, MapPin, MessageCircle, GraduationCap } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

export const Footer: React.FC = () => {
  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#292329] text-white pt-16 pb-20 md:pb-12 border-t border-[#5A2348]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-serif text-2xl font-bold tracking-tight text-white block">
              {BUSINESS_INFO.name}
            </span>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C9A45C] font-medium">
              <span>Salon</span>
              <span aria-hidden="true">•</span>
              <span>Beauty</span>
              <span aria-hidden="true">•</span>
              <span>Academy</span>
            </div>
            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              Full-service beauty salon and professional training academy on Bamroli Road, Godhra—delivering refined hair, skin, bridal artistry, and certified beauty education.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#C9A45C] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-white/80 hover:text-[#C98FA5] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="md:col-span-4 space-y-3.5 text-sm">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#C9A45C] mb-4">
              Visit & Contact
            </h4>
            <div className="flex items-start gap-3 text-white/80">
              <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" />
              <span>{BUSINESS_INFO.address}</span>
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <Phone className="w-4 h-4 text-[#C9A45C] shrink-0" />
              <a
                href={BUSINESS_INFO.phoneTel}
                className="hover:text-[#C98FA5] transition-colors"
              >
                Call: {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-300 transition-colors"
              >
                WhatsApp: {BUSINESS_INFO.whatsappDisplay}
              </a>
            </div>
            <div className="pt-2 text-xs text-white/60 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-[#C9A45C]" />
              <span>Salon Services & Beauty Academy Admissions</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-4">
          <p>© 2026 {BUSINESS_INFO.name}. All rights reserved.</p>
          <p className="text-white/40">Bamroli Road Area, Godhra, Gujarat</p>
        </div>
      </div>
    </footer>
  );
};
