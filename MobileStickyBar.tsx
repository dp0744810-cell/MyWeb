/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, Calendar, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

interface MobileStickyBarProps {
  onOpenBooking: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onOpenBooking }) => {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFF9F5]/95 backdrop-blur-md border-t border-[#C98FA5]/30 px-3 py-2.5 shadow-lg flex items-center justify-between gap-2 safe-area-pb"
      style={{ maxHeight: '60px' }}
    >
      <a
        href={BUSINESS_INFO.phoneTel}
        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-2.5 text-xs font-semibold text-white bg-[#5A2348] hover:bg-[#4a1c3b] active:scale-[0.98] rounded-md transition-all shadow-xs"
      >
        <Phone className="w-3.5 h-3.5 text-[#C9A45C]" />
        <span className="truncate">Call</span>
      </a>

      <a
        href={BUSINESS_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 active:scale-[0.98] rounded-md transition-all shadow-xs"
      >
        <MessageCircle className="w-3.5 h-3.5 text-white" />
        <span className="truncate">WhatsApp</span>
      </a>

      <button
        onClick={onOpenBooking}
        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-2.5 text-xs font-semibold text-[#5A2348] bg-[#F7E9ED] hover:bg-[#C98FA5]/25 border border-[#C98FA5]/40 active:scale-[0.98] rounded-md transition-all cursor-pointer"
      >
        <Calendar className="w-3.5 h-3.5 text-[#5A2348]" />
        <span className="truncate">Book</span>
      </button>
    </div>
  );
};
