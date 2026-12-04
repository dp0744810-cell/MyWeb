/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * RB Salon & Academy - Central Business Data & Config
 *
 * BUSINESS DETAILS:
 * - Name: RB Salon & Academy
 * - Address: 2nd floor, Trishul Complex, Bamroli Rd, opp. Shakti Supar Market, Bamroli Road Area, Godhra, Gujarat 389001
 * - Call: 06355 351 515
 * - WhatsApp: 6355 351 515
 */

import heroImage from '@/src/assets/images/hero_salon_beauty_1790166962890.jpg';
import aboutImage from '@/src/assets/images/about_salon_interior_1790166977364.jpg';
import bridalImage from '@/src/assets/images/gallery_bridal_makeup_1790166993714.jpg';
import hairImage from '@/src/assets/images/gallery_hair_styling_1790167006472.jpg';
import skincareImage from '@/src/assets/images/gallery_skincare_glow_1790167018327.jpg';

export const BUSINESS_INFO = {
  name: 'RB Salon & Academy',
  shortName: 'RB Salon',
  category: 'Beauty Salon & Training Academy',
  phoneDisplay: '06355 351 515',
  phoneTel: 'tel:06355351515',
  phoneRaw: '06355351515',
  whatsappDisplay: '6355 351 515',
  whatsappRaw: '916355351515',
  whatsappUrl: 'https://wa.me/916355351515',
  address: '2nd floor, Trishul Complex, Bamroli Rd, opp. Shakti Supar Market, Bamroli Road Area, Godhra, Gujarat 389001',
  shortAddress: '2nd Floor, Trishul Complex, Bamroli Rd',
  landmark: 'Opp. Shakti Supar Market',
  locality: 'Bamroli Road Area, Godhra',
  state: 'Gujarat',
  pincode: '389001',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=RB+Salon+%26+Academy+Trishul+Complex+Bamroli+Rd+Godhra+Gujarat+389001',
  eyebrow: 'SALON • BEAUTY • ACADEMY',
  heroHeading: 'Where Beauty Meets Confidence',
  heroDescription:
    'Step into RB Salon & Academy on Bamroli Road, Godhra—offering bespoke hair, skin, and bridal services alongside hands-on professional beauty academy training.',
};

export interface ServiceCategory {
  id: string;
  title: string;
  shortDesc: string;
  details: string[];
  iconType: 'hair' | 'skin' | 'makeup' | 'personal' | 'academy';
}

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: 'hair-care',
    title: 'Hair Care & Styling',
    shortDesc: 'Precision hair styling, cuts, and nourishing salon treatments.',
    details: [
      'Trend-forward cuts & blowouts',
      'Nourishing hair spa & treatments',
      'Bridal & occasion hair styling',
    ],
    iconType: 'hair',
  },
  {
    id: 'skin-care',
    title: 'Skin Care & Facials',
    shortDesc: 'Tailored skincare rituals designed for healthy, radiant skin.',
    details: [
      'Refreshing facial therapies',
      'Deep cleansing & gentle exfoliation',
      'Pre-bridal glow & hydration care',
    ],
    iconType: 'skin',
  },
  {
    id: 'makeup-beauty',
    title: 'Bridal & Party Makeup',
    shortDesc: 'Refined makeup artistry for weddings, festivities, and milestones.',
    details: [
      'Bridal & engagement makeup',
      'Festive, reception & party looks',
      'Personal grooming & beauty care',
    ],
    iconType: 'makeup',
  },
  {
    id: 'beauty-academy',
    title: 'Beauty Academy',
    shortDesc: 'Hands-on professional training to launch your beauty career.',
    details: [
      'Makeup artistry & bridal courses',
      'Hair styling & skin care modules',
      'Practical salon-floor mentorship',
    ],
    iconType: 'academy',
  },
];

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_US_DATA: WhyChooseUsItem[] = [
  {
    id: 'personalized',
    title: 'Personalized Salon Care',
    description:
      'Every guest receives attentive, customized hair, skin, and makeup services tailored to their look and comfort.',
  },
  {
    id: 'academy',
    title: 'Professional Beauty Academy',
    description:
      'Structured, practical training programs led with real salon expertise to prepare aspiring beauty artists.',
  },
  {
    id: 'location',
    title: 'Prime Bamroli Road Address',
    description:
      'Conveniently located on the 2nd floor of Trishul Complex, opp. Shakti Supar Market in Bamroli Road Area, Godhra.',
  },
  {
    id: 'connect',
    title: 'Direct Call & WhatsApp',
    description:
      'Quick appointment scheduling and academy course enquiries directly by phone or WhatsApp on 6355 351 515.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
}

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'bridal-artistry',
    title: 'Bridal Makeup & Adornment',
    category: 'Makeup & Beauty',
    image: bridalImage,
    alt: 'Refined bridal makeup artistry with delicate gold accents at RB Salon & Academy',
  },
  {
    id: 'hair-styling',
    title: 'Floral Wave Styling',
    category: 'Hair Care',
    image: hairImage,
    alt: 'Artisanal hair styling detail with fresh floral adornment',
  },
  {
    id: 'skincare-glow',
    title: 'Nourishing Skincare Rituals',
    category: 'Skin Care',
    image: skincareImage,
    alt: 'Luxury botanical skincare essentials and soothing salon atmosphere',
  },
  {
    id: 'boutique-space',
    title: 'Salon & Academy Studio',
    category: 'Atmosphere',
    image: aboutImage,
    alt: 'Warm, peaceful interior with modern styling space and soft champagne accents',
  },
  {
    id: 'radiant-portrait',
    title: 'Signature Elegance',
    category: 'Academy & Artistry',
    image: heroImage,
    alt: 'Radiant beauty editorial highlighting natural confidence and refined technique',
  },
];

export interface ReviewPlaceholder {
  id: string;
  rating: number;
  label: string;
  note: string;
  dateBadge: string;
}

export const REVIEWS_DATA: ReviewPlaceholder[] = [
  {
    id: 'review-1',
    rating: 5,
    label: 'Salon Client Feedback',
    note: 'Share verified client testimonials about hair care, facials, and warm hospitality at RB Salon & Academy.',
    dateBadge: 'Salon Experience',
  },
  {
    id: 'review-2',
    rating: 5,
    label: 'Bridal Makeup Feedback',
    note: 'Feature real feedback from brides and celebration guests styled at our Bamroli Road studio.',
    dateBadge: 'Bridal Artistry',
  },
  {
    id: 'review-3',
    rating: 5,
    label: 'Academy Student Story',
    note: 'Highlight graduate experiences from our hands-on beauty, hair, and makeup training courses.',
    dateBadge: 'Beauty Academy',
  },
];
