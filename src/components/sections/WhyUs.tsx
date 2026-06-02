'use client';

import { motion } from 'framer-motion';
import { whyUs } from '../../data';
import { SectionHeading } from '../ui';
import { Sparkles, Eye, ShieldCheck, Zap, Layers, Award } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  'AI-First Strategy': <Sparkles className="text-brand-violet" size={20} />,
  '100% Data Transparency': <Eye className="text-brand-violet" size={20} />,
  'Privacy-Compliant by Default': <ShieldCheck className="text-brand-violet" size={20} />,
  'Speed to Market': <Zap className="text-brand-violet" size={20} />,
  'Full-Stack Growth': <Layers className="text-brand-violet" size={20} />,
  '13+ Years Proven': <Award className="text-brand-violet" size={20} />,
};

export default function WhyUs() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Gradient side glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-violet/8 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-cyan/6 blur-[120px] rounded-full pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionHeading
          badge="Why Webspecia"
          title="The unfair advantage"
          highlight="others don't have"
          subtitle="We're not just a marketing agency. We're a growth infrastructure partner — built for the AI era."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-light rounded-2xl p-6 group border border-black/5 hover:border-black/20 transition-all duration-300 hover:shadow-[0_8px_25px_rgba(0,0,0,0.05)] bg-[#EFECE6]/50"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-violet/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                {iconMap[item.title] || <Sparkles className="text-brand-violet" size={20} />}
              </div>
              <h3 className="font-syne font-bold text-lg text-text-primary mb-2">{item.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed font-sans">{item.desc}</p>

              {/* Bottom accent line */}
              <div className="mt-4 h-px bg-gradient-to-r from-brand-violet/40 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
