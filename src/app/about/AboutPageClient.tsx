'use client';

import { motion, type Variants } from 'framer-motion';
import Link from 'next/link';
import { 
  Target, 
  Lightbulb, 
  Users, 
  Globe, 
  Award, 
  Zap, 
  TrendingUp, 
  Cpu, 
  Search, 
  Compass, 
  Layers, 
  Lock 
} from 'lucide-react';
import { Badge, SectionHeading } from '../../components/ui';
import CTABanner from '../../components/sections/CTABanner';

const milestones = [
  { year: '2011', title: 'Founded', desc: 'Started as a small digital consultancy with a vision to simplify growth for Indian brands.' },
  { year: '2015', title: 'Google Partner', desc: 'Achieved Google Partner status — recognizing excellence in campaign management and results.' },
  { year: '2018', title: '100 Clients', desc: 'Crossed the 100-client milestone, spanning e-commerce, SaaS, healthcare, and real estate.' },
  { year: '2021', title: 'AI-First Pivot', desc: 'Became one of India\'s first agencies to build AI visibility audits and server-side tracking infrastructure.' },
  { year: '2023', title: 'Premier Partner', desc: 'Elevated to Google Premier Partner — top 3% of agencies in India.' },
  { year: '2024', title: '₹22Cr+ Revenue', desc: 'Crossed ₹22 crore in verified revenue generated for our client portfolio.' },
];

const values = [
  { icon: Target, title: 'Results First', desc: 'Every decision is measured against one question: does it grow the business?' },
  { icon: Lightbulb, title: 'AI-Native', desc: 'We build systems that work for the next decade — not last year\'s playbook.' },
  { icon: Users, title: 'Partner Mindset', desc: 'We operate like a co-founder, not a vendor. Your goals become our goals.' },
  { icon: Globe, title: 'Global Standards', desc: 'World-class execution delivered by an India-based team with international expertise.' },
  { icon: Award, title: 'Certified Excellence', desc: 'Google Premier, Meta, Zoho, Shopify — verified technical depth across platforms.' },
  { icon: Zap, title: 'Speed & Precision', desc: 'From strategy to live campaigns in 7 days. Rapid iteration, zero guesswork.' },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function AboutPageClient() {
  return (
    <div className="bg-[#F7F5F0] text-[#191919]">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center pt-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />

        <div className="container-custom relative z-10 py-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div variants={itemVariants} className="mb-6 flex justify-center">
              <Badge color="violet">
                <span className="w-1.5 h-1.5 rounded-full bg-[#191919] animate-pulse" />
                13+ Years of Growth
              </Badge>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-sans font-bold text-[5.8vw] xs:text-[5.2vw] sm:text-4xl md:text-5xl lg:text-6xl text-[#191919] mb-8 leading-[1.2] max-w-4xl mx-auto flex flex-col gap-1 sm:gap-2 items-center"
            >
              <span className="whitespace-nowrap">
                We don&apos;t just run{' '}
                <span className="relative inline-block underline decoration-[3.5px] underline-offset-[6px] md:underline-offset-[8px] decoration-[#191919]">
                  campaigns
                </span>.
              </span>
              <span className="whitespace-nowrap">
                We build{' '}
                <span className="relative inline-block underline decoration-[3.5px] underline-offset-[6px] md:underline-offset-[8px] decoration-[#191919]">
                  growth machines
                </span>.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-[#565656] text-base sm:text-lg leading-relaxed max-w-3xl mx-auto mb-10 font-sans"
            >
              Webspecia is India's most technically advanced AI + performance marketing agency. We combine data infrastructure, AI visibility strategy, and proven paid media execution to deliver growth that compounds.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center">
              <Link href="/book-strategy-call" className="btn-primary py-3.5 px-8 flex items-center gap-1.5 group">
                Work With Us <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </Link>
              <Link href="/case-studies" className="btn-secondary py-3.5 px-8 flex items-center gap-1.5 group">
                See Our Work <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section-padding bg-white relative">
        <div className="absolute inset-x-0 top-0 h-px bg-black/5" />
        <div className="container-custom">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge color="violet">Who We Are</Badge>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#191919] mt-4 mb-4">Who We Are</h2>
            <p className="text-[#565656] text-base sm:text-lg font-sans leading-relaxed">
              Welcome to <span className="font-bold text-[#191919]">Webspecia</span>, a 360° digital marketing company dedicated to transforming how businesses connect, communicate, and grow in the digital era.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            
            {/* Left Column: Expertise & Why Choose Us */}
            <div className="space-y-12">
              
              {/* Expertise Block */}
              <div>
                <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#191919] mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-[#191919] rounded-full inline-block" />
                  Our Expertise
                </h3>
                <p className="text-sm text-[#565656] font-sans mb-6">
                  In today's fast-paced digital world, businesses need more than visibility—they need impact. Our passionate team specializes in:
                </p>
                <div className="space-y-3.5">
                  {[
                    { text: 'Performance Marketing & Branding', icon: TrendingUp },
                    { text: 'CRM Automation & Customer Experience', icon: Cpu },
                    { text: 'SEO, Analytics & First-Party Tracking', icon: Search },
                    { text: 'Strategy, Execution, and Growth Funnels', icon: Compass }
                  ].map((item) => (
                    <div 
                      key={item.text}
                      className="bg-[#F7F5F0] rounded-r-2xl rounded-l-md border-l-[3.5px] border-[#191919] px-5 py-4 flex items-center gap-3 hover:bg-slate-50 hover:shadow-sm transition-all duration-300"
                    >
                      <item.icon size={18} className="text-[#191919] flex-shrink-0" />
                      <span className="font-sans font-bold text-sm sm:text-base text-[#191919]">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why Choose Us Block */}
              <div>
                <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#191919] mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-[#191919] rounded-full inline-block" />
                  Why Choose Us?
                </h3>
                <div className="space-y-3.5">
                  {[
                    { text: 'Holistic, End-to-End Marketing Stack', icon: Layers },
                    { text: 'AI-Driven Visibility Optimization', icon: Zap },
                    { text: 'Privacy-First Data & Security Standards', icon: Lock },
                    { text: '13+ Years of Proven Business Scale', icon: Award }
                  ].map((item) => (
                    <div 
                      key={item.text}
                      className="bg-[#F7F5F0] rounded-r-2xl rounded-l-md border-l-[3.5px] border-[#191919] px-5 py-4 flex items-center gap-3 hover:bg-slate-50 hover:shadow-sm transition-all duration-300"
                    >
                      <item.icon size={18} className="text-[#191919] flex-shrink-0" />
                      <span className="font-sans font-bold text-sm sm:text-base text-[#191919]">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Our Products */}
            <div className="space-y-6">
              <div>
                <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#191919] mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-[#191919] rounded-full inline-block" />
                  Our Products
                </h3>
                <p className="text-sm text-[#565656] font-sans mb-6">
                  Proprietary technologies built to streamline customer acquisition and lifecycle communication:
                </p>
                <div className="space-y-4">
                  {[
                    {
                      name: 'Xpress',
                      desc: 'Create & manage campaigns with ease. From SEO to Social, built for speed & results.',
                      color: 'border-[#191919]'
                    },
                    {
                      name: 'Xbot',
                      desc: 'AI-powered chatbots to automate communication and enhance customer engagement.',
                      color: 'border-[#191919]'
                    },
                    {
                      name: 'Xforms',
                      desc: 'High-converting multi-step forms that boost lead generation and data collection.',
                      color: 'border-[#191919]'
                    }
                  ].map((product) => (
                    <div 
                      key={product.name}
                      className={`bg-[#F7F5F0] rounded-r-2xl rounded-l-md border-l-[3.5px] ${product.color} p-6 hover:bg-slate-50 hover:shadow-sm transition-all duration-300`}
                    >
                      <h4 className="font-syne font-bold text-lg text-[#191919] mb-1.5">{product.name}</h4>
                      <p className="text-xs sm:text-sm text-[#565656] font-sans leading-relaxed">{product.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding relative overflow-hidden">
        <div className="container-custom">
          <SectionHeading
            badge="Our Story"
            title="A decade of"
            highlight="building winners"
            subtitle="From humble beginnings to India's leading AI-first growth agency."
          />

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-black/10 hidden md:block" />

            <div className="space-y-12">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`flex flex-col md:items-center gap-4 md:gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`w-full md:flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="rounded-2xl p-6 border border-black/5 bg-[#EFECE6]/40 hover:border-black/20 hover:shadow-sm transition-all duration-300">
                      <p className="text-[#191919] font-syne font-bold text-2xl mb-1">{m.year}</p>
                      <h3 className="font-syne font-bold text-xl text-[#191919] mb-2">{m.title}</h3>
                      <p className="text-[#565656] text-sm leading-relaxed font-sans">{m.desc}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex w-4 h-4 rounded-full bg-[#191919] border-2 border-[#F7F5F0] flex-shrink-0" />

                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding relative overflow-hidden">
        <div className="container-custom relative z-10">
          <SectionHeading
            badge="What Drives Us"
            title="Our core"
            highlight="principles"
            subtitle="The values that guide every strategy, campaign, and client relationship."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl p-6 border border-black/5 hover:border-black/20 transition-all duration-300 group bg-[#EFECE6]/40 hover:shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-black/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <v.icon size={22} className="text-[#191919]" />
                </div>
                <h3 className="font-syne font-bold text-lg text-[#191919] mb-2">{v.title}</h3>
                <p className="text-[#565656] text-sm leading-relaxed font-sans">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
