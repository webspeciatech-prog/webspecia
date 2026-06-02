'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ChevronDown, 
  TrendingUp, 
  ArrowRight,
  Award,
  BookOpen,
  DollarSign
} from 'lucide-react';
import { Badge } from '../../components/ui';
import CTABanner from '../../components/sections/CTABanner';

interface CaseStudy {
  id: string;
  category: string;
  title: string;
  description: string;
  stats: string;
  challenge: string;
  solution: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: '1',
    category: 'CRM Integration',
    title: 'ZOHO + Graphy Integration',
    description: 'How ZOHO + Graphy Skyrocketed a Coaching Business.',
    stats: '+320% Lead Retention',
    challenge: 'Coaching leads were dropped due to manual tracking spreadsheets.',
    solution: 'Designed automated webhook triggers syncing Graphy courses with Zoho CRM.'
  },
  {
    id: '2',
    category: 'WhatsApp Automation',
    title: 'WhatsApp API with LeadSquared',
    description: 'WhatsApp API + LeadSquare CRM = More Leads + Better Control Over Data.',
    stats: '2.4x Response Rate',
    challenge: 'Delayed lead follow-ups reduced conversion rates of incoming ads.',
    solution: 'Built automated instant WhatsApp messages triggered via LeadSquared.'
  },
  {
    id: '3',
    category: 'Shopify Growth',
    title: 'Shopify WhatsApp Marketing',
    description: 'How Spikefitness Doubled Revenue with WhatsApp order alerts.',
    stats: '2x Revenue Growth',
    challenge: 'High checkout abandonment rates and low email open rates.',
    solution: 'Deployed automated WhatsApp recovery campaigns and shipping updates.'
  },
  {
    id: '4',
    category: 'Advanced Analytics',
    title: 'Offline Conversions with CallRail',
    description: 'How Vently Tracked Phone Call Leads to optimize advertising campaigns.',
    stats: '40% Attribution Boost',
    challenge: 'Unable to attribute offline phone inquiries to specific paid Google ads.',
    solution: 'Implemented dynamic phone number insertion and Google Ads attribution.'
  }
];

const faqs = [
  {
    q: 'How do you measure the success of these campaigns?',
    a: 'We track bottom-line metrics including Cost Per Acquisition (CPA) reductions, Return on Ad Spend (ROAS) multipliers, monthly recurring revenue, and CRM lead match rates. Every metric is integrated directly with your database, ensuring absolute attribution accuracy.'
  },
  {
    q: 'Are the integrations shown custom setups or standard packages?',
    a: 'Every case study highlights a custom integration. We build specific webhook queries, map personalized data fields, and design customized chatbot routing logic tailored entirely to our clients’ existing sales pipelines.'
  },
  {
    q: 'How long does it take to see results from these integrations?',
    a: 'Data integration and tracking improvements (like Meta CAPI and lead syncing) show results within 48 hours of going live. Sales automation and database nurturing campaigns typically scale and double conversions over a 30 to 90-day period.'
  },
  {
    q: 'Are these WhatsApp templates compliant with Meta guidelines?',
    a: 'Yes. We work strictly with Meta’s official Cloud API infrastructure. All templates are submitted and approved through the official Meta Business Manager, preventing spam flags and keeping delivery rates at 99%+.'
  },
  {
    q: 'Can you replicate these integrations for my custom CRM or ERP?',
    a: 'Absolutely. While we are official partners with platforms like Zoho, HubSpot, and Salesforce, we routinely build custom integrations for custom databases, SQL servers, and local ERP systems using secure API hooks.'
  }
];

export default function CaseStudiesPageClient() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div className="bg-[#F7F5F0] text-[#191919] overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-28 pb-12 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute -top-40 right-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="container-custom relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 25 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <div className="mb-6 flex justify-center">
              <Badge color="violet">Success Stories</Badge>
            </div>
            <h1 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl text-[#191919] mb-5 leading-tight tracking-tight">
              Real Results from Real Clients
            </h1>
            <p className="text-[#565656] text-base sm:text-lg leading-relaxed font-sans max-w-2xl mx-auto">
              See how we help businesses grow with automation, WhatsApp marketing, Shopify, analytics, and CRM integrations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. CASE STUDIES GRID */}
      <section className="pb-24 pt-4">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {caseStudies.map((study, idx) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-3xl border border-black/5 overflow-hidden shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow duration-300"
              >
                {/* Visual Stats Block instead of Video */}
                <div className="relative p-8 bg-slate-950 text-white overflow-hidden flex flex-col justify-between border-b border-black/5 min-h-[180px]">
                  {/* Subtle background abstract pattern */}
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-emerald-500/5" />
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl" />
                  
                  <div className="relative z-10 flex justify-between items-start">
                    <span className="text-[10px] font-bold bg-white/10 text-white px-2.5 py-1 rounded-full font-sans uppercase tracking-wider">
                      {study.category}
                    </span>
                    <span className="text-xs text-slate-400 font-sans">Case Study #{study.id}</span>
                  </div>

                  <div className="relative z-10 mt-6">
                    <p className="text-5xl font-sans font-extrabold tracking-tight text-white mb-1">
                      {study.stats.split(' ')[0]}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-300 font-medium font-sans">
                      {study.stats.substring(study.stats.indexOf(' ') + 1)}
                    </p>
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-6 text-left flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-sans font-bold text-lg sm:text-xl text-[#191919] mb-3 truncate leading-snug">
                      {study.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#565656] font-sans leading-relaxed mb-6">
                      {study.description}
                    </p>
                    
                    {/* Challenge & Solution details */}
                    <div className="space-y-3.5 mb-2">
                      <div className="text-xs font-sans">
                        <span className="font-bold text-[#191919] block mb-0.5">⚠️ The Challenge</span>
                        <span className="text-[#565656]">{study.challenge}</span>
                      </div>
                      <div className="text-xs font-sans">
                        <span className="font-bold text-indigo-600 block mb-0.5">✅ The Solution</span>
                        <span className="text-[#565656]">{study.solution}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-black/5 mt-6">
                    <Link 
                      href="/book-strategy-call"
                      className="text-xs font-bold text-[#191919] hover:text-indigo-600 flex items-center gap-1 font-sans transition-colors cursor-pointer"
                    >
                      Get Similar Results <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>

          {/* Subtext and Main CTA */}
          <div className="text-center mt-16 max-w-md mx-auto space-y-4">
            <p className="text-xs sm:text-sm text-slate-500 font-sans">
              More case studies coming soon. Stay tuned!
            </p>
            <div className="flex justify-center pt-2">
              <Link href="/book-strategy-call" className="btn-primary py-3.5 px-8 text-sm">
                Book a Free Strategy Call
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONSISTENT TRACK RECORD SECTION */}
      <section className="section-padding bg-white relative">
        <div className="absolute inset-x-0 top-0 h-px bg-black/5" />
        
        <div className="container-custom relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge color="cyan">Our Performance Matrix</Badge>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#191919] mt-4 mb-3">
              Consistent Results Across Verticals
            </h2>
            <p className="text-[#565656] text-sm sm:text-base font-sans">
              These aren't cherry-picked highlights — they are benchmarks of the tracking and automation models we deploy.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto text-center">
            {[
              { value: '340%', label: 'Average ROAS Improvement', icon: TrendingUp },
              { value: '₹22Cr+', label: 'Revenue Generated', icon: DollarSign },
              { value: '200+', label: 'Brands Served', icon: Award },
              { value: '48%', label: 'Average CAC Reduction', icon: BookOpen }
            ].map((metric, idx) => {
              const IconComp = metric.icon;
              return (
                <div 
                  key={metric.label}
                  className="bg-[#F7F5F0] rounded-2xl border border-black/5 p-6 hover:shadow-md transition-all duration-300 flex flex-col justify-center items-center"
                >
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-indigo-600 mb-3">
                    <IconComp size={18} />
                  </div>
                  <p className="font-sans font-extrabold text-3xl text-[#191919] mb-1">{metric.value}</p>
                  <p className="text-xs text-[#565656] font-sans font-semibold">{metric.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. QUESTION & ANSWER SECTIONS */}
      <section className="section-padding relative overflow-hidden bg-[#F7F5F0]">
        <div className="absolute inset-x-0 top-0 h-px bg-black/5" />
        
        <div className="container-custom relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge color="violet">FAQ</Badge>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#191919] mt-4 mb-3">
              Case Studies & Integration FAQs
            </h2>
            <p className="text-[#565656] text-sm sm:text-base font-sans">
              Frequently asked questions about technical setup timelines, compatibility, and results attribution.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4 text-left">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-black/5 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 font-sans font-bold text-sm sm:text-base text-[#191919] hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="leading-snug">{faq.q}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex-shrink-0 text-slate-400"
                    >
                      <ChevronDown size={18} />
                    </motion.div>
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-5 text-xs sm:text-sm text-[#565656] font-sans leading-relaxed border-t border-black/5 pt-4 bg-slate-50/50">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      <CTABanner />
    </div>
  );
}
