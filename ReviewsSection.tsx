/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, MessageSquareQuote, CheckCircle, ExternalLink, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, REVIEWS_DATA } from '../data/salonData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-[#FFF9F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="w-5 h-[1.5px] bg-[#C9A45C]" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5A2348]">
              TESTIMONIALS & TRUST
            </span>
            <span className="w-5 h-[1.5px] bg-[#C9A45C]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#292329] mb-4">
            What Clients & Students Say
          </h2>
          <p className="text-base text-[#756B72]">
            Feedback from salon patrons and beauty academy learners who visit {BUSINESS_INFO.name} in Godhra.
          </p>
        </div>

        {/* Highlight Banner Box */}
        <div className="max-w-3xl mx-auto bg-gradient-to-br from-white via-[#FFF9F5] to-[#F7E9ED]/50 rounded-2xl p-8 border border-[#C98FA5]/30 shadow-md mb-14 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1 text-[#C9A45C] mb-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#C9A45C] text-[#C9A45C]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="font-serif text-xl sm:text-2xl font-bold text-[#5A2348]">
                Salon & Academy
              </span>
              <span className="text-xs text-[#756B72] mt-0.5">Godhra, Gujarat</span>
            </div>

            <div className="hidden sm:block w-[1px] h-20 bg-[#C98FA5]/30" aria-hidden="true" />

            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span className="text-lg font-semibold text-[#292329]">
                  Trusted for Quality Care & Training
                </span>
              </div>
              <p className="text-sm text-[#756B72]">
                Visit us at Trishul Complex, Bamroli Rd, or reach out on WhatsApp for bookings and course details.
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-4">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A2348] hover:text-[#C9A45C] transition-colors"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Review Placeholders / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {REVIEWS_DATA.map((review, idx) => (
            <div
              key={review.id}
              className="bg-white rounded-xl p-7 border border-[#C98FA5]/25 shadow-xs hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-[#C9A45C]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#C9A45C] text-[#C9A45C]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <MessageSquareQuote className="w-6 h-6 text-[#C98FA5]/30" />
                </div>

                <p className="text-sm text-[#292329]/80 italic leading-relaxed mb-6">
                  &ldquo;{review.note}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#F7E9ED] flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#292329]">
                    {review.label} #{idx + 1}
                  </div>
                  <div className="text-[11px] text-[#756B72]">{review.dateBadge}</div>
                </div>
                <span className="text-[11px] font-medium text-[#5A2348] bg-[#F7E9ED] px-2.5 py-0.5 rounded-sm">
                  {BUSINESS_INFO.shortName}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-[#756B72]/80">
            * Testimonial slots ready for verified client and academy graduate reviews.
          </p>
        </div>
      </div>
    </section>
  );
};
