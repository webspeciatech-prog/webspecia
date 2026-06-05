'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CTABanner() {
  return (
    <section className="section-padding relative overflow-hidden bg-[#F7F5F0]">
      {/* Subtle background mesh */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191919]/5 border border-black/10 text-[#191919] text-sm font-semibold mb-6 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-[#191919] animate-pulse" />
            Limited Strategy Slots Available
          </div>

          <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-[#191919] mb-6 leading-[1.1] tracking-tight">
            Ready to grow{' '}
            <span className="relative inline-block underline decoration-[3.5px] underline-offset-[8px] decoration-[#191919]">
              faster than AI?
            </span>
          </h2>

          <p className="text-[#565656] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-sans">
            Get a free AI visibility audit and discover exactly what revenue you're leaving on the table. Our strategy team will show you the gaps — no commitment required.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <a
                href="https://scan.webspecia.in/"
                className="btn-primary text-base py-4 px-9"
              >
                Scan My Website Free
              </a>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/book-strategy-call"
                className="btn-secondary text-base py-4 px-9"
              >
                Book Strategy Call
              </Link>
            </motion.div>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-[#8A8A8A] text-sm font-sans">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              No credit card required
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#191919]" />
              Results in 24 hours
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#191919]" />
              200+ brands already growing
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
