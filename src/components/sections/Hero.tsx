'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import HeroAnimation from '../effects/HeroAnimation';

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-28 pb-16 bg-[#F7F5F0]">
      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* Main container */}
      <div className="container-custom relative z-10 w-full px-4">
        {/* Main layout grid - split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-24 items-center text-left">
          
          {/* Left Column: Heading, Subtitle, and CTAs (Span 7) */}
          <div className="lg:col-span-7 space-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans font-bold text-[#191919] leading-[1.2] sm:leading-[1.15] tracking-tight text-[5.6vw] sm:text-[5.4vw] lg:text-[34px] xl:text-[42px] 2xl:text-[50px]"
            >
              <span className="block whitespace-nowrap">
                If{' '}
                <span className="relative inline-block underline decoration-[3.5px] underline-offset-[8px] decoration-[#191919]">
                  AI
                </span>{' '}
                can&apos;t{' '}
                <span className="relative inline-block underline decoration-[3.5px] underline-offset-[8px] decoration-[#191919]">
                  see
                </span>{' '}
                your{' '}
                <span className="relative inline-block underline decoration-[3.5px] underline-offset-[8px] decoration-[#191919]">
                  business
                </span>
                ,
              </span>
              <span className="block mt-1.5 sm:mt-2.5 whitespace-nowrap">
                your customers can&apos;t either.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[#565656] text-lg sm:text-xl md:text-2xl leading-[1.45] max-w-xl"
            >
              Discover lost revenue, AI visibility gaps, and competitors capturing your customers — before it&apos;s too late.
            </motion.p>

            {/* Action CTAs Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap gap-4 items-center pt-2"
            >
              <a href="https://scan.webspecia.in/" className="btn-primary text-sm py-3.5 px-8 font-semibold flex items-center gap-1 group">
                Scan My Website Free <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </a>
              <Link href="/book-strategy-call" className="btn-secondary text-sm py-3.5 px-8 font-semibold flex items-center gap-1 group">
                Book Strategy Call <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </Link>
            </motion.div>

            {/* Feature / Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.45 }}
              className="flex flex-wrap gap-y-4 gap-x-6 items-center text-xs font-sans text-[#8A8A8A] border-t border-black/5 pt-8 max-w-xl"
            >
              <div className="flex items-center gap-3">
                {/* Tiny circular badges representing clients */}
                <div className="flex -space-x-2">
                  {['#E2E8F0', '#CBD5E1', '#94A3B8', '#64748B', '#475569'].map((c, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full border border-[#F7F5F0] flex items-center justify-center text-[9px] font-bold text-[#191919]"
                      style={{ background: c }}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <span className="font-medium text-[#565656]">200+ brands trust us</span>
              </div>

              <div className="w-px h-4 bg-black/10 hidden sm:block" />

              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#191919]" />
                <span>Google Partner</span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#191919]" />
                <span>AI-Powered Strategy</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Futuristic AI Animation Viewport (Span 5) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
            <HeroAnimation />
          </div>

        </div>
      </div>
    </section>
  );
}
