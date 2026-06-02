'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '../ui';

// Custom inline SVG logo mappings for a clean, pixel-perfect, premium look
const logoMap: Record<string, React.ReactNode> = {
  Zoho: (
    <svg viewBox="0 0 100 45" className="h-10 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="10" width="14" height="14" rx="2" stroke="#E53935" strokeWidth="2.5" transform="rotate(-5 12 17)" />
      <rect x="22" y="5" width="14" height="14" rx="2" stroke="#43A047" strokeWidth="2.5" transform="rotate(10 29 12)" />
      <rect x="38" y="12" width="14" height="14" rx="2" stroke="#1E88E5" strokeWidth="2.5" transform="rotate(-8 45 19)" />
      <rect x="54" y="8" width="14" height="14" rx="2" stroke="#FFB300" strokeWidth="2.5" transform="rotate(6 61 15)" />
      <text x="36" y="38" fill="#191919" fontSize="9" fontWeight="900" letterSpacing="2" fontFamily="sans-serif" textAnchor="middle">ZOHO</text>
    </svg>
  ),
  Stape: (
    <svg viewBox="0 0 100 30" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 6 L12 6 C16 6, 17 9, 14 12 L9 18 C6 21, 8 24, 12 24 L19 24" stroke="#F05A28" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="25" y="21" fill="#191919" fontSize="16" fontWeight="bold" fontFamily="sans-serif">Stape</text>
    </svg>
  ),
  Shopify: (
    <svg viewBox="0 0 100 30" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 9 L21 7 L24 23 L9 25 Z" fill="#95BF47" />
      <path d="M15 9 C15 6, 17 4, 19 4 C21 4, 22 6, 22 9" stroke="#95BF47" strokeWidth="2.5" fill="none" />
      <path d="M16 13 C14 14, 14 16, 16 17 C18 18, 19 19, 17 21" stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <text x="29" y="21" fill="#191919" fontSize="15" fontWeight="bold" fontFamily="sans-serif">shopify</text>
    </svg>
  ),
  Segment: (
    <svg viewBox="0 0 100 30" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 6 C8 6, 5 11, 5 15 C5 19, 8 24, 14 24" stroke="#52BD95" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M9 11 L19 11" stroke="#52BD95" strokeWidth="2" />
      <path d="M9 19 L19 19" stroke="#52BD95" strokeWidth="2" />
      <text x="25" y="20" fill="#52BD95" fontSize="13" fontWeight="bold" fontFamily="sans-serif">Segment</text>
    </svg>
  ),
  Meta: (
    <svg viewBox="0 0 100 30" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 15 C6 10, 14 10, 17 15 C20 20, 28 20, 28 15 C28 10, 20 10, 17 15 C14 20, 6 20, 6 15 Z" stroke="#0081FB" strokeWidth="3" strokeLinejoin="round" fill="none" />
      <text x="35" y="21" fill="#061F3D" fontSize="15" fontWeight="bold" fontFamily="sans-serif">Meta</text>
    </svg>
  ),
  'Google Partner': (
    <svg viewBox="0 0 100 30" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="4" width="3.5" height="22" rx="1.5" fill="#4285F4" />
      <text x="14" y="14" fontSize="8.5" fontWeight="bold" fontFamily="sans-serif" letterSpacing="-0.2">
        <tspan fill="#4285F4">G</tspan>
        <tspan fill="#EA4335">o</tspan>
        <tspan fill="#FBBC05">o</tspan>
        <tspan fill="#4285F4">g</tspan>
        <tspan fill="#34A853">l</tspan>
        <tspan fill="#EA4335">e</tspan>
      </text>
      <text x="14" y="23" fill="#757575" fontSize="8" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.2">Partner</text>
    </svg>
  ),
  Odoo: (
    <svg viewBox="0 0 100 30" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="50" y="21" fill="#7C3AED" fontSize="18" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle" letterSpacing="0.5">odoo</text>
    </svg>
  ),
};

const platforms = [
  'Zoho',
  'Stape',
  'Shopify',
  'Segment',
  'Meta',
  'Google Partner',
  'Odoo'
];

export default function Certifications() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-brand-violet/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionHeading
          badge="Certified & Verified"
          title="Partnered with the"
          highlight="world's best platforms"
          subtitle="Our certifications aren't just badges — they're proof of technical excellence and verified expertise."
        />

        <div className="flex sm:grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 max-w-6xl mx-auto overflow-x-auto sm:overflow-x-visible pb-4 sm:pb-0 snap-x snap-mandatory scrollbar-thin">
          {platforms.map((platform, i) => (
            <motion.div
              key={platform}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="bg-white border border-black/5 rounded-2xl aspect-[1.4/1] flex items-center justify-center p-5 shadow-[0_4px_20px_rgba(0,0,0,0.015)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.035)] hover:border-black/10 transition-all duration-300 cursor-default w-[160px] sm:w-auto flex-shrink-0 sm:flex-shrink snap-start"
            >
              {logoMap[platform]}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
