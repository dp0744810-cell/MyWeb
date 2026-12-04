/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationContactSection } from './components/LocationContactSection';
import { AppointmentCTA } from './components/AppointmentCTA';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { MobileStickyBar } from './components/MobileStickyBar';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);

  const handleOpenBooking = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedServiceId(undefined);
  };

  const handleVisitUsClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#292329] flex flex-col font-sans selection:bg-[#C98FA5]/30 selection:text-[#5A2348]">
      {/* Sticky Navigation */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Single-Page Structure */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* 2. Trust / Rating Strip */}
        <TrustStrip />

        {/* 3. About Section */}
        <AboutSection onVisitUsClick={handleVisitUsClick} />

        {/* 4. Services Section */}
        <ServicesSection onSelectService={(serviceId) => handleOpenBooking(serviceId)} />

        {/* 5. Why Choose Us Section */}
        <WhyChooseUs />

        {/* 6. Gallery / Beauty Experience Section */}
        <GallerySection />

        {/* 7. Reviews Section */}
        <ReviewsSection />

        {/* 8. Location & Contact Section */}
        <LocationContactSection onOpenBooking={() => handleOpenBooking()} />

        {/* 9. Appointment CTA Section */}
        <AppointmentCTA onOpenBooking={() => handleOpenBooking()} />
      </main>

      {/* 10. Footer */}
      <Footer />

      {/* Interactive Booking & Inquiry Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        preselectedServiceId={selectedServiceId}
      />

      {/* Mobile Sticky Quick Action Bar */}
      <MobileStickyBar onOpenBooking={() => handleOpenBooking()} />
    </div>
  );
}
