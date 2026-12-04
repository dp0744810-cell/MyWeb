/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_DATA, GalleryItem } from '../data/salonData';

export const GallerySection: React.FC = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + GALLERY_DATA.length) % GALLERY_DATA.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % GALLERY_DATA.length);
    }
  };

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#F7E9ED]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="w-5 h-[1.5px] bg-[#C9A45C]" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5A2348]">
              ATMOSPHERE & ARTISTRY
            </span>
            <span className="w-5 h-[1.5px] bg-[#C9A45C]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#292329] mb-4">
            A Glimpse of Beauty & Elegance
          </h2>
          <p className="text-base text-[#756B72]">
            Visual inspiration reflecting our commitment to graceful styling, radiant skin rituals, and serene parlour care.
          </p>
        </div>

        {/* Gallery Grid: Asymmetric 3-column / 2-column mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_DATA.map((item: GalleryItem, index: number) => {
            const isTall = index === 0 || index === 3;
            return (
              <div
                key={item.id}
                onClick={() => openLightbox(index)}
                className={`group relative overflow-hidden rounded-xl bg-white border border-[#C98FA5]/30 cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300 ${
                  isTall ? 'sm:row-span-1 lg:row-span-1' : ''
                }`}
              >
                <div className="relative aspect-4/3 sm:aspect-3/4 w-full overflow-hidden bg-[#F7E9ED]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  {/* Subtle Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#292329]/80 via-[#292329]/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                  {/* Expand icon pill */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-xs flex items-center justify-center text-[#5A2348] opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100 shadow-sm">
                    <Maximize2 className="w-4 h-4 text-[#5A2348]" />
                  </div>

                  {/* Caption Info */}
                  <div className="absolute bottom-0 inset-x-0 p-5 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C9A45C] mb-1">
                      {item.category}
                    </div>
                    <h3 className="font-serif text-lg font-bold text-white leading-snug drop-shadow-sm">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Gallery Disclaimer / Clarification */}
        <div className="mt-8 text-center">
          <p className="text-xs text-[#756B72]/80">
            Representative aesthetic imagery. Real client portfolio captures can be updated seamlessly.
          </p>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#292329]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-20 cursor-pointer"
            aria-label="Close image lightbox"
          >
            <X className="w-7 h-7" />
          </button>

          {/* Prev Button */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors z-20 cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors z-20 cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Active Image Container */}
          <div
            className="relative max-w-4xl max-h-[85vh] w-full flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={GALLERY_DATA[selectedImageIndex].image}
              alt={GALLERY_DATA[selectedImageIndex].alt}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain shadow-2xl border border-white/10"
            />
            <div className="mt-4 text-center">
              <span className="text-xs uppercase tracking-widest text-[#C9A45C] font-medium block mb-1">
                {GALLERY_DATA[selectedImageIndex].category}
              </span>
              <h4 className="font-serif text-xl font-bold text-white">
                {GALLERY_DATA[selectedImageIndex].title}
              </h4>
              <p className="text-xs text-white/60 mt-1">
                Image {selectedImageIndex + 1} of {GALLERY_DATA.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
