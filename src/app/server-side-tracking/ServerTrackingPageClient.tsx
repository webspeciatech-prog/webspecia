'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowRight, 
  Server, 
  Check, 
  X, 
  ChevronDown, 
  AlertTriangle,
  Award,
  Database,
  Cpu,
  RefreshCw,
  GitMerge,
  Scale
} from 'lucide-react';
import { Badge } from '../../components/ui';
import CTABanner from '../../components/sections/CTABanner';
import Clients from '../../components/sections/Clients';

const comparisonRows = [
  {
    aspect: 'Data Accuracy',
    client: '20–40% data lost due to ad blockers',
    server: 'Highly accurate & deduplicated data',
    isWinner: 'server'
  },
  {
    aspect: 'Ad Blocker Impact',
    client: 'High – Scripts often blocked',
    server: 'Low – Server requests are rarely blocked',
    isWinner: 'server'
  },
  {
    aspect: 'Page Speed',
    client: 'Can slow down due to JS tags',
    server: 'Faster – No scripts on frontend',
    isWinner: 'server'
  },
  {
    aspect: 'Privacy Compliance',
    client: 'Minimal control over PII',
    server: 'Full control, easier GDPR/CCPA compliance',
    isWinner: 'server'
  },
  {
    aspect: 'Setup Complexity',
    client: 'Simple script setup',
    server: 'Moderate – Requires config & testing',
    isWinner: 'both'
  },
  {
    aspect: 'CRM Integration',
    client: 'Manual and limited',
    server: 'Advanced – CRM + ad platform sync',
    isWinner: 'server'
  },
  {
    aspect: 'Best For',
    client: 'Small websites with basic goals',
    server: 'Performance marketers, DTC brands, agencies',
    isWinner: 'server'
  }
];

const impactStats = [
  { value: '30%', label: 'Better Attribution Accuracy', desc: 'Recapture lost sales conversion data.' },
  { value: '2x', label: 'Higher Revenue per Ad', desc: 'Optimize ad delivery algorithms with rich signals.' },
  { value: 'Forrester', label: '85% of Marketers Say', desc: 'First-party data is critical to delivering personalized experiences.' },
  { value: '3x', label: 'More Efficient Targeting', desc: 'Build sharper lookalike lists with verified inputs.' },
  { value: '90%', label: 'Improved Compliance', desc: 'Enforce user consent policy directly on host server.' }
];

const proReasons = [
  {
    title: 'Incorrect Setup = Incorrect Reports',
    desc: 'A single misstep can send wrong values to GA4 or Meta — killing attribution, budgets, and trust.',
    icon: AlertTriangle,
    color: 'red'
  },
  {
    title: 'Missed Deduplication',
    desc: 'Without event IDs and proper config, events fire twice — inflating results and misleading platforms.',
    icon: RefreshCw,
    color: 'indigo'
  },
  {
    title: 'Tracking the Wrong Events',
    desc: 'Pros know what truly matters: purchases, leads, scrolls, add-to-cart — not every click under the sun.',
    icon: TargetIcon,
    color: 'violet'
  },
  {
    title: 'Key Values Must Persist',
    desc: 'GCLID, FBC, FBP, UTM — if lost between client and server, you lose attribution accuracy completely.',
    icon: Database,
    color: 'cyan'
  },
  {
    title: 'Events Must Be Tested Live',
    desc: 'Pros use debug tools, test environments, and real browser sessions to ensure clean, valid tracking.',
    icon: Cpu,
    color: 'violet'
  },
  {
    title: 'Consent, Cookies & Legal Compliance',
    desc: 'Professionals know how to respect user consent, maintain cookie lifespans, and align with privacy laws (like GDPR/CCPA).',
    icon: Scale,
    color: 'indigo'
  },
  {
    title: 'Every Platform Has Different Rules',
    desc: 'Meta, GA4, TikTok, LinkedIn — each platform has its own quirks. Pros tailor event formats, API calls, and parameters.',
    icon: GitMerge,
    color: 'cyan'
  },
  {
    title: 'Business Context Matters',
    desc: 'Professionals align events with your funnel — not generic templates. B2B ≠ D2C ≠ SaaS.',
    icon: Award,
    color: 'violet'
  }
];

const faqs = [
  {
    q: 'What is Server-Side Tracking?',
    a: "Server-side tracking allows you to run tracking scripts (like Google Analytics or Meta Pixel) on a secure cloud server instead of directly on your visitor's browser. The browser sends data to your server, which then securely routes it to the target ad and analytics platforms."
  },
  {
    q: 'How does it bypass ad blockers and iOS 14+ cookie rules?',
    a: 'Ad blockers and privacy restrictions block popular third-party scripts. By routing data through a custom first-party subdomain (like tracking.yourdomain.com), browsers and ad blockers recognize the requests as essential first-party signals and allow them to execute cleanly.'
  },
  {
    q: 'What is Meta Conversions API (CAPI) and why do I need it?',
    a: "Meta CAPI is the official server-side interface for Facebook Ads. When combined with standard browser pixel tracking, it deduplicates events, matches users with higher accuracy, and recaptures the 20-40% of conversion events that web browsers fail to report."
  },
  {
    q: 'Does Server-Side Tracking improve my website speed?',
    a: 'Yes, significantly. Moving tracking tags from the client browser to the server container reduces the execution of heavy JavaScript files on the user’s device. This lowers CPU overhead, improves Core Web Vitals, and enhances overall SEO page score.'
  },
  {
    q: 'How does server-side tracking protect customer privacy?',
    a: 'With client-side tracking, third-party JavaScript scripts run uncontrolled in the browser and can scrape sensitive PII. With server-side tracking, you act as the gatekeeper. You can filter, clean, and securely hash data on your server before transmitting it to third-party endpoints.'
  },
  {
    q: 'Is a professional setup really necessary?',
    a: 'Yes. Implementing server-side tracking requires setting up cloud server instances (like Google Cloud Platform or Stape.io), custom DNS configurations, GTM Server variables, custom deduplication keys, and event triggers. A misconfiguration can break your tracking schemas, cause double-counting, or cause budget misallocation.'
  }
];

// Inline Target Icon since lucide target might not be available or clean
function TargetIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

export default function ServerTrackingPageClient() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div className="bg-[#F7F5F0] text-[#191919] overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute -top-40 right-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="container-custom relative z-10">
          <div className="max-w-4xl text-left">
            <div className="mb-6">
              <Badge color="violet"><Server size={12} className="inline mr-1.5" /> Server-Side Tracking</Badge>
            </div>
            
            <h1 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl text-[#191919] mb-6 leading-[1.05] tracking-tight">
              Stop losing 40% of your data.
            </h1>
            
            <p className="text-[#565656] text-base sm:text-xl leading-relaxed mb-10 max-w-2xl font-sans">
              Browser-based tracking is dying. Server-side tracking captures every conversion, bypasses ad blockers, and sends cleaner signals to your ad platforms — so your AI bidding actually works.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/book-strategy-call" className="btn-primary py-4 px-8 text-base">
                Get Server-Side Setup <ArrowRight size={18} />
              </Link>
              <Link href="/contact" className="btn-secondary py-4 px-8 text-base">
                Talk to an Expert
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLIENT-SIDE VS SERVER-SIDE COMPARISON */}
      <section className="section-padding bg-white relative">
        <div className="absolute inset-x-0 top-0 h-px bg-black/5" />
        
        <div className="container-custom relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge color="cyan">Platform Comparison</Badge>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#191919] mt-4 mb-3">
              Client-Side (Browser side) vs Server-Side Tracking
            </h2>
            <p className="text-[#565656] text-sm sm:text-base font-sans">
              A clear comparison to help you choose the smarter path for your marketing ROI and privacy compliance.
            </p>
          </div>

          {/* Cards Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            
            {/* Client-Side */}
            <div className="bg-[#F7F5F0] rounded-3xl border border-black/5 p-6 sm:p-8 text-left relative flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg">👁️</span>
                  <h3 className="font-syne font-bold text-xl text-[#191919]">Client-Side Tracking</h3>
                </div>
                <p className="text-sm text-[#565656] font-sans leading-relaxed">
                  Client-side tracking relies on browser-based scripts like Facebook Pixel or Google Analytics. Since it operates within the user's browser, it is vulnerable to ad blockers, browser restrictions, and user actions—often leading to incomplete or inaccurate tracking data.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs text-red-500 font-semibold font-sans">
                <X size={14} /> Vulnerable to browser privacy settings
              </div>
            </div>

            {/* Server-Side */}
            <div className="bg-white rounded-3xl border-2 border-indigo-600 p-6 sm:p-8 text-left relative flex flex-col justify-between shadow-lg">
              <div className="absolute -top-3.5 right-6 bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider font-sans">
                Recommended
              </div>
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg">🧠</span>
                  <h3 className="font-syne font-bold text-xl text-[#191919]">Server-Side Tracking</h3>
                </div>
                <p className="text-sm text-[#565656] font-sans leading-relaxed">
                  With server-side tracking, data is securely collected on your server and sent directly to platforms like Facebook and Google Analytics—maximising tracking accuracy, improving ad performance, and ensuring full privacy compliance.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs text-green-600 font-semibold font-sans">
                <Check size={14} /> 100% data control & reliability
              </div>
            </div>

          </div>

          {/* Detailed Aspect Table */}
          <div className="max-w-4xl mx-auto mt-16 overflow-hidden rounded-2xl border border-black/5 shadow-sm">
            <div className="w-full overflow-x-auto">
              <div className="min-w-[640px]">
                <div className="bg-indigo-600 text-white p-4 font-sans font-bold text-sm grid grid-cols-12 gap-4 text-left">
                  <div className="col-span-4 flex items-center gap-1.5">
                    <span>📌 Aspect</span>
                  </div>
                  <div className="col-span-4">Client-Side</div>
                  <div className="col-span-4">Server-Side</div>
                </div>
                
                <div className="divide-y divide-black/5 bg-[#F7F5F0]">
                  {comparisonRows.map((row) => (
                    <div key={row.aspect} className="p-4 grid grid-cols-12 gap-4 text-left font-sans text-xs sm:text-sm items-center hover:bg-slate-50 transition-colors">
                      <div className="col-span-4 font-bold text-[#191919]">{row.aspect}</div>
                      <div className="col-span-4 text-red-700/80 font-medium">{row.client}</div>
                      <div className="col-span-4 text-green-700 font-semibold">{row.server}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. REAL-WORLD IMPACT STATS */}
      <section className="section-padding relative overflow-hidden bg-[#F7F5F0]">
        <div className="container-custom relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge color="violet">First-Party Data Impact</Badge>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#191919] mt-4 mb-3">
              The Real-World Impact of First-Party Data
            </h2>
            <p className="text-[#565656] text-sm sm:text-base font-sans">
              These numbers prove why switching to first-party tracking isn't optional — it's essential for scale, accuracy, and ROI.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-12 max-w-6xl mx-auto text-center">
            {impactStats.map((stat, idx) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl border border-black/5 p-6 hover:shadow-md transition-all duration-300 flex flex-col justify-center items-center min-h-[160px]"
              >
                {stat.value === 'Forrester' ? (
                  <div className="flex flex-col justify-center items-center h-full">
                    <p className="text-xs sm:text-sm text-slate-700 italic font-sans leading-relaxed mb-3">
                      "85% of marketers say first-party data is critical to delivering personalized experiences."
                    </p>
                    <span className="text-[10px] sm:text-xs text-slate-500 font-bold font-sans uppercase tracking-wider">
                      — Forrester
                    </span>
                  </div>
                ) : (
                  <>
                    <div className="font-sans font-extrabold text-3xl sm:text-4xl text-[#191919] mb-2">
                      {stat.value}
                    </div>
                    <div className="font-sans font-bold text-xs sm:text-sm text-[#191919] mb-1.5">
                      {stat.label}
                    </div>
                    <div className="text-[10px] sm:text-xs text-slate-500 font-sans leading-relaxed">
                      {stat.desc}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-center pt-4">
            <Link href="/book-strategy-call" className="btn-primary py-3.5 px-8 text-sm">
              Book a Free Tracking Strategy Call
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY YOU SHOULD HIRE A PRO */}
      <section className="section-padding bg-white text-[#191919] relative">
        <div className="absolute inset-x-0 top-0 h-px bg-black/5" />
        <div className="container-custom relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge color="violet">Expert Services</Badge>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#191919] mt-4 mb-3">
              Why You Should Hire a Pro for Server-Side Tracking
            </h2>
            <p className="text-[#565656] text-sm sm:text-base font-sans">
              Getting it wrong doesn't just mean bad data — it can break your marketing. Here's why professionals are worth it.
            </p>
          </div>

          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16 max-w-6xl mx-auto text-left overflow-x-auto sm:overflow-x-visible pb-4 sm:pb-0 snap-x snap-mandatory scrollbar-thin">
            {proReasons.map((reason, idx) => {
              const IconComp = reason.icon;
              return (
                <div
                  key={reason.title}
                  className="bg-[#F7F5F0] border border-black/5 rounded-2xl p-5 hover:shadow-md transition-all duration-300 flex flex-col justify-between w-[280px] sm:w-auto flex-shrink-0 sm:flex-shrink snap-start group"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 transition-transform">
                      <IconComp size={18} />
                    </div>
                    <h3 className="font-sans font-bold text-sm sm:text-base text-[#191919] mb-2 leading-tight">
                      {reason.title}
                    </h3>
                    <p className="text-[#565656] text-xs sm:text-sm font-sans leading-relaxed">
                      {reason.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col items-center gap-4">
            <p className="text-xs sm:text-sm text-[#565656] font-sans">Want clean, accurate tracking across your stack?</p>
            <Link href="/book-strategy-call" className="btn-primary py-3.5 px-8 text-sm">
              Book a Free Strategy Session
            </Link>
          </div>
        </div>
      </section>

      {/* 5. TRUSTED BY CLIENTS SHOWCASE */}
      <Clients />

      {/* 6. QUESTION & ANSWER FAQS SECTION */}
      <section className="section-padding relative overflow-hidden bg-[#F7F5F0]">
        <div className="absolute inset-x-0 top-0 h-px bg-black/5" />
        
        <div className="container-custom relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge color="violet">FAQ</Badge>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#191919] mt-4 mb-3">
              Server-Side Tracking FAQs — Answers to Key Questions
            </h2>
            <p className="text-[#565656] text-sm sm:text-base font-sans">
              Find technical answers about setup configuration, server scaling, cookie lifetimes, and security.
            </p>
          </div>

          {/* QA Accordions */}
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
