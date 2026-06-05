'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '../ui';

// Custom inline SVG logo mappings for a clean, pixel-perfect, premium look
const logoMap: Record<string, React.ReactNode> = {
  Zoho: (
    <img
      src="/logos/zoho-logo.png"
      alt="Zoho Logo"
      className="h-8 sm:h-10 w-auto object-contain select-none"
    />
  ),
  Stape: (
    <img
      src="/logos/stape-logo.png"
      alt="Stape Logo"
      className="h-8 sm:h-10 w-auto object-contain select-none"
    />
  ),
  Shopify: (
    <img
      src="/logos/shopify-logo.png"
      alt="Shopify Logo"
      className="h-8 sm:h-10 w-auto object-contain select-none"
    />
  ),
  Segment: (
    <img
      src="/logos/segment-logo.png"
      alt="Segment Logo"
      className="h-8 sm:h-10 w-auto object-contain select-none"
    />
  ),
  Meta: (
    <img
      src="/logos/meta-logo.png"
      alt="Meta Logo"
      className="h-8 sm:h-10 w-auto object-contain select-none"
    />
  ),
  'Google Partner': (
    <img
      src="/logos/google-partner-logo.png"
      alt="Google Partner Logo"
      className="h-8 sm:h-10 w-auto object-contain select-none"
    />
  ),
  Odoo: (
    <img
      src="/logos/oddo-logo.png"
      alt="Odoo Logo"
      className="h-8 sm:h-10 w-auto object-contain select-none"
    />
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
