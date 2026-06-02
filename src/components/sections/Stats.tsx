'use client';

import { motion } from 'framer-motion';
import { useInView, useCountUp } from '../../hooks';
import { stats } from '../../data';
import { SectionHeading } from '../ui';
import { Stat } from '../../types';

// Custom inline SVG logo mappings matching the user's first screenshot
const statIconMap: Record<string, React.ReactNode> = {
  experience: (
    <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#191919] mb-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="36" r="14" />
      <circle cx="32" cy="36" r="10" />
      <circle cx="32" cy="33" r="3.2" />
      <path d="M26 42 C26 39, 29 38, 32 38 C35 38, 38 39, 38 42" />
      <path d="M25 49 L20 58 L28 54 L36 58 L31 49" />
      <polygon points="17,14 18,17 21,17 19,19 20,22 17,20 14,22 15,19 13,17 16,17" fill="currentColor" stroke="none" />
      <polygon points="24,10 25,13 28,13 26,15 27,18 24,16 21,18 22,15 20,13 23,13" fill="currentColor" stroke="none" />
      <polygon points="32,8 33,11 36,11 34,13 35,16 32,14 29,16 30,13 28,11 31,11" fill="currentColor" stroke="none" />
      <polygon points="40,10 41,13 44,13 42,15 43,18 40,16 37,18 38,15 36,13 39,13" fill="currentColor" stroke="none" />
      <polygon points="47,14 48,17 51,17 49,19 50,22 47,20 44,22 45,19 43,17 46,17" fill="currentColor" stroke="none" />
    </svg>
  ),
  clients: (
    <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#191919] mb-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="17" />
      <path d="M15 32 H49" />
      <ellipse cx="32" cy="32" rx="8" ry="17" />
      <ellipse cx="32" cy="32" rx="17" ry="6" />
      <circle cx="16" cy="20" r="2.5" fill="currentColor" />
      <circle cx="48" cy="18" r="2.5" fill="currentColor" />
      <circle cx="45" cy="45" r="2.5" fill="currentColor" />
      <circle cx="20" cy="46" r="2.5" fill="currentColor" />
      <path d="M22 26 L16 20" />
      <path d="M42 26 L48 18" />
      <path d="M40 40 L45 45" />
      <path d="M24 40 L20 46" />
    </svg>
  ),
  spend: (
    <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#191919] mb-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 28 L48 24 L52 38 L22 42 Z" fill="white" />
      <path d="M14 22 L44 18 L48 32 L18 36 Z" fill="white" />
      <path d="M10 16 L40 12 L44 26 L14 30 Z" fill="white" />
      <ellipse cx="27" cy="21" rx="5" ry="3" transform="rotate(-7 27 21)" />
      <path d="M14 18 L19 17" />
      <path d="M35 21 L40 20" />
    </svg>
  ),
  revenue: (
    <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#191919] mb-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 10 V46 H54" />
      <path d="M16 40 L26 30 L36 34 L50 16" />
      <path d="M44 16 H50 V22" />
      <ellipse cx="44" cy="42" rx="6" ry="2" fill="white" />
      <path d="M38 42 V46 C38 47, 44 48, 50 46 V42" fill="white" />
      <ellipse cx="32" cy="44" rx="6" ry="2" fill="white" />
      <path d="M26 44 V48 C26 49, 32 50, 38 48 V44" fill="white" />
    </svg>
  ),
  conversion: (
    <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#191919] mb-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 16 H48 L38 34 V48 L26 48 V34 Z" />
      <path d="M22 22 H42" />
      <path d="M25 28 H39" />
      <circle cx="44" cy="44" r="6" />
      <path d="M44 38 L44 40" />
      <path d="M44 48 L44 50" />
      <path d="M38 44 L40 44" />
      <path d="M48 44 L50 44" />
      <circle cx="32" cy="9" r="5" fill="white" />
      <path d="M32 7 V11" />
      <path d="M30 9 H34" />
    </svg>
  ),
  automation: (
    <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#191919] mb-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="18" r="4" />
      <path d="M14 28 C14 24, 17 23, 20 23 C23 23, 26 24, 26 28" />
      <circle cx="44" cy="18" r="5" />
      <path d="M44 11 V13" />
      <path d="M44 23 V25" />
      <path d="M37 18 H39" />
      <path d="M49 18 H51" />
      <rect x="14" y="38" width="12" height="12" rx="2" />
      <line x1="14" y1="44" x2="26" y2="44" />
      <circle cx="18" cy="41" r="1" fill="currentColor" />
      <circle cx="18" cy="47" r="1" fill="currentColor" />
      <rect x="38" y="38" width="12" height="14" rx="1.5" />
      <line x1="42" y1="42" x2="48" y2="42" />
      <line x1="42" y1="46" x2="48" y2="46" />
      <circle cx="32" cy="32" r="4" fill="white" />
      <path d="M31 32 l1 1 l2 -2" />
      <path d="M27 20 H37" />
      <path d="M20 29 V37" />
      <path d="M44 24 V37" />
    </svg>
  ),
};

interface StatCardProps {
  stat: Stat;
  index: number;
}

function StatCard({ stat, index }: StatCardProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  
  // Safe Hook usage: conditional calculation target inside hook call
  const numericTarget = typeof stat.value === 'number' ? stat.value : 0;
  const count = useCountUp(numericTarget, 2000, inView);

  // Render display value dynamically
  const displayValue = typeof stat.value === 'number' ? count : stat.value;

  const isStringValue = typeof stat.value === 'string';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="gradient-border-hover rounded-2xl p-4 xs:p-5 sm:p-6 flex flex-col items-center justify-center text-center group cursor-default bg-[#EFECE6]/40"
    >
      {/* Icon placed above the digits */}
      <div className="mb-2 group-hover:scale-105 transition-transform duration-300">
        {statIconMap[stat.icon]}
      </div>

      {/* Counter */}
      <div className={`font-sans font-extrabold text-[#191919] tracking-tight mb-2 leading-tight ${
        isStringValue
          ? 'text-xl xs:text-2xl md:text-3xl lg:text-4xl'
          : 'text-3xl md:text-4xl'
      }`}>
        {stat.prefix || ''}
        <span>{displayValue}</span>
        <span className="text-[#565656]">
          {stat.suffix}
        </span>
      </div>

      <p className="text-[#565656] text-sm font-medium leading-snug font-sans">{stat.label}</p>
    </motion.div>
  );
}

export default function Stats() {
  const [headingRef, headingInView] = useInView<HTMLDivElement>();

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Subtle BG glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-violet/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container-custom relative z-10">
        <div ref={headingRef}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading
              badge="Proven Results"
              title="Numbers that"
              highlight="speak volumes"
              subtitle="13+ years of delivering measurable growth across 200+ brands and ₹22Cr+ in verified revenue."
            />
          </motion.div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
