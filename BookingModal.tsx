/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Phone, CheckCircle2, Sparkles, Send, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_DATA } from '../data/salonData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedServiceId,
}) => {
  const [selectedService, setSelectedService] = useState<string>('hair-care');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:30 AM');
  const [note, setNote] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedServiceId) {
      setSelectedService(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setIsSubmitted(true);
  };

  const resetAndClose = () => {
    setIsSubmitted(false);
    setName('');
    setPhone('');
    setDate('');
    setNote('');
    onClose();
  };

  const serviceName = SERVICES_DATA.find((s) => s.id === selectedService)?.title || 'Beauty Service';

  const whatsappMessageUrl = `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Hello RB Salon & Academy, I would like to enquire about ${serviceName}.${
      name ? ` Name: ${name}.` : ''
    }${date ? ` Preferred Date: ${date}.` : ''} Preferred Time: ${time}.${
      note ? ` Notes: ${note}` : ''
    }`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#292329]/70 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#FFF9F5] rounded-2xl shadow-2xl border border-[#C98FA5]/30 overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Strip */}
        <div className="bg-[#5A2348] text-white px-6 py-5 flex items-center justify-between border-b border-[#C9A45C]/30">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-[#C9A45C] uppercase tracking-wider font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{BUSINESS_INFO.name}</span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold mt-0.5">
              Book Appointment or Enquire
            </h3>
          </div>
          <button
            onClick={resetAndClose}
            className="text-white/80 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          {isSubmitted ? (
            /* Success confirmation */
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-2xl font-bold text-[#5A2348] mb-2">
                Thank You, {name}!
              </h4>
              <p className="text-sm text-[#756B72] mb-6 max-w-sm mx-auto leading-relaxed">
                Your enquiry for <strong className="text-[#292329]">{serviceName}</strong> is ready. For instant confirmation, send it via WhatsApp or call us directly.
              </p>

              <div className="bg-white p-4 rounded-xl border border-[#C98FA5]/25 mb-6 text-left text-xs space-y-1.5 text-[#292329]">
                <div><span className="text-[#756B72]">Service / Course:</span> <span className="font-semibold">{serviceName}</span></div>
                {date && <div><span className="text-[#756B72]">Preferred Date:</span> <span className="font-semibold">{date}</span></div>}
                <div><span className="text-[#756B72]">Preferred Time:</span> <span className="font-semibold">{time}</span></div>
                <div><span className="text-[#756B72]">Location:</span> <span className="font-semibold">{BUSINESS_INFO.shortAddress}, {BUSINESS_INFO.locality}</span></div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappMessageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-md transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-white bg-[#5A2348] hover:bg-[#4a1c3b] rounded-md transition-all"
                >
                  <Phone className="w-4 h-4 text-[#C9A45C]" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <button
                  onClick={resetAndClose}
                  className="w-full inline-flex items-center justify-center py-3 px-4 text-xs font-semibold text-[#5A2348] bg-white border border-[#5A2348]/20 hover:bg-[#F7E9ED] rounded-md transition-all cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            /* Booking Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Service Selection */}
              <div>
                <label className="block text-xs font-semibold text-[#292329] uppercase tracking-wider mb-2">
                  Select Service or Academy Course
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {SERVICES_DATA.map((srv) => (
                    <button
                      type="button"
                      key={srv.id}
                      onClick={() => setSelectedService(srv.id)}
                      className={`py-2 px-3 text-xs font-medium rounded-md border text-left transition-all cursor-pointer truncate ${
                        selectedService === srv.id
                          ? 'border-[#5A2348] bg-[#5A2348] text-white shadow-xs'
                          : 'border-[#C98FA5]/30 bg-white text-[#292329] hover:bg-[#F7E9ED]'
                      }`}
                    >
                      {srv.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="client-name" className="block text-xs font-semibold text-[#292329] mb-1">
                    Your Name *
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white rounded-md border border-[#C98FA5]/30 focus:outline-hidden focus:border-[#5A2348] focus:ring-1 focus:ring-[#5A2348] transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="client-phone" className="block text-xs font-semibold text-[#292329] mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="client-phone"
                    type="tel"
                    required
                    placeholder="e.g. 06355 351 515"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white rounded-md border border-[#C98FA5]/30 focus:outline-hidden focus:border-[#5A2348] focus:ring-1 focus:ring-[#5A2348] transition-colors"
                  />
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="client-date" className="block text-xs font-semibold text-[#292329] mb-1">
                    Preferred Date
                  </label>
                  <input
                    id="client-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white rounded-md border border-[#C98FA5]/30 focus:outline-hidden focus:border-[#5A2348] focus:ring-1 focus:ring-[#5A2348] transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="client-time" className="block text-xs font-semibold text-[#292329] mb-1">
                    Preferred Time
                  </label>
                  <select
                    id="client-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white rounded-md border border-[#C98FA5]/30 focus:outline-hidden focus:border-[#5A2348] focus:ring-1 focus:ring-[#5A2348] transition-colors"
                  >
                    <option value="10:00 AM">10:00 AM - Morning</option>
                    <option value="11:30 AM">11:30 AM - Late Morning</option>
                    <option value="01:30 PM">01:30 PM - Afternoon</option>
                    <option value="03:30 PM">03:30 PM - Afternoon</option>
                    <option value="05:30 PM">05:30 PM - Evening</option>
                    <option value="07:00 PM">07:00 PM - Evening</option>
                  </select>
                </div>
              </div>

              {/* Special Note / Request */}
              <div>
                <label htmlFor="client-note" className="block text-xs font-semibold text-[#292329] mb-1">
                  Specific Requests or Course Questions (Optional)
                </label>
                <textarea
                  id="client-note"
                  rows={2}
                  placeholder="Salon service preferences or academy course details..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-white rounded-md border border-[#C98FA5]/30 focus:outline-hidden focus:border-[#5A2348] focus:ring-1 focus:ring-[#5A2348] transition-colors resize-none"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-white bg-[#5A2348] hover:bg-[#4a1c3b] active:scale-[0.98] rounded-md transition-all shadow-sm hover:shadow-md cursor-pointer border border-[#C9A45C]/30"
                >
                  <Send className="w-4 h-4 text-[#C9A45C]" />
                  <span>Continue Booking</span>
                </button>
              </div>

              {/* Quick direct call & WhatsApp alternative */}
              <div className="text-center pt-2">
                <p className="text-xs text-[#756B72]">
                  Prefer instant booking?{' '}
                  <a
                    href={BUSINESS_INFO.phoneTel}
                    className="font-semibold text-[#5A2348] hover:underline"
                  >
                    Call {BUSINESS_INFO.phoneDisplay}
                  </a>{' '}
                  or{' '}
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-emerald-700 hover:underline"
                  >
                    WhatsApp {BUSINESS_INFO.whatsappDisplay}
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
