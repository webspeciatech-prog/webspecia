'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowRight, 
  Check, 
  TrendingUp, 
  DollarSign, 
  ArrowDownRight, 
  Smartphone, 
  Heart, 
  Layers, 
  Zap, 
  GitMerge, 
  SlidersHorizontal,
  Route, 
  CheckCircle2, 
  Database,
  Eye,
  Bookmark
} from 'lucide-react';
import { Badge } from '../../components/ui';
import CTABanner from '../../components/sections/CTABanner';

// Stats Array matching screenshot 2
const stats = [
  { value: '20% ↑', label: 'Higher Conversion Rate', desc: 'Step-by-step progressive layout.', icon: TrendingUp, color: 'violet' },
  { value: '30% ↑', label: 'More Lead Data Captured', desc: 'Through conversational flow.', icon: Layers, color: 'cyan' },
  { value: '₹1 Cr+', label: 'Saved in Wasted Ad Budget', desc: 'By pre-qualifying leads better.', icon: DollarSign, color: 'violet' },
  { value: '42% ↓', label: 'Lower Abandonment Rate', desc: 'Simplifying each visual step.', icon: ArrowDownRight, color: 'cyan' },
  { value: '3x', label: 'More Mobile Completions', desc: 'Optimized for modern mobile users.', icon: Smartphone, color: 'violet' },
  { value: '80%', label: 'Users Prefer Conversational UI', desc: 'Rather than long clunky forms.', icon: Heart, color: 'cyan' },
  { value: '65%', label: 'Increase in Follow-Up Success', desc: 'Through automated lead routing.', icon: GitMerge, color: 'violet' },
  { value: '2x', label: 'Faster Submission Time', desc: 'Compared to traditional static forms.', icon: Zap, color: 'cyan' }
];

// Why XForms Works array matching screenshot 3
const reasons = [
  {
    title: 'Step-by-Step Funnels',
    desc: 'Break long, intimidating forms into tiny, digestible steps. Reduce user cognitive load and boost completion rates dramatically.',
    icon: SlidersHorizontal
  },
  {
    title: 'Conditional Logic',
    desc: 'Show or hide questions dynamically based on previous answers. Keep form paths highly relevant to every individual user.',
    icon: Route
  },
  {
    title: 'Progress Indicators',
    desc: 'Visually show users how close they are to completion. Keep them motivated and engaged to cross the finish line.',
    icon: CheckCircle2
  },
  {
    title: 'CRM Integrations',
    desc: 'Send captured lead data instantly to Zoho CRM, HubSpot, LeadSquare, Salesforce, or webhook endpoints in real-time.',
    icon: Database
  },
  {
    title: 'Inline Validation',
    desc: 'Validate user inputs (emails, phones, codes) in real-time. Block spam and ensure only clean, accurate leads hit your database.',
    icon: Eye
  },
  {
    title: 'Save & Return',
    desc: 'Let users save their progress and resume where they left off. Crucial for high-end enterprise requests and multi-page audits.',
    icon: Bookmark
  }
];

export default function XformsPageClient() {
  // States for live interactive widget
  const [step, setStep] = useState<number>(1);
  const [marketingGoal, setMarketingGoal] = useState<string>('');
  const [adSpend, setAdSpend] = useState<string>('');
  const [currentCrm, setCurrentCrm] = useState<string>('');

  const resetForm = () => {
    setStep(1);
    setMarketingGoal('');
    setAdSpend('');
    setCurrentCrm('');
  };

  return (
    <div className="bg-[#F7F5F0] text-[#191919] overflow-hidden">
      
      {/* 1. HERO SECTION WITH FORM INTERACTION COMPARISON */}
      <section className="relative min-h-[95vh] flex items-center pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute -top-40 right-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Copy Column */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <div className="mb-6">
                <Badge color="violet">Next-Gen Lead Forms</Badge>
              </div>
              
              <h1 className="font-sans font-bold text-[28px] xs:text-[32px] sm:text-5xl md:text-6xl text-[#191919] mb-6 leading-[1.2] sm:leading-[1.1] tracking-tight">
                The Smarter Way to Capture Leads—Not Just Faster, But Better.
              </h1>
              
              <p className="text-[#565656] text-base sm:text-lg leading-relaxed mb-8 max-w-xl font-sans">
                Multi-step forms break down decision fatigue, keep users engaged, and collect cleaner, richer lead data. That means less wasted ad spend, more conversions, and better-qualified prospects in your CRM.
              </p>
              
              {/* Checkmarks list */}
              <ul className="space-y-4 mb-10 w-full">
                {[
                  '20% higher completion rates vs single-step forms',
                  'Saved ₹1 Crore+ in wasted ad spend for clients',
                  '30% richer lead data & higher sales pipeline quality'
                ].map((text, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-700 flex-shrink-0">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className="text-sm sm:text-base text-[#191919] font-sans font-semibold">{text}</span>
                  </li>
                ))}
              </ul>
              
              <div className="flex flex-wrap gap-4">
                <Link href="/book-strategy-call" className="btn-primary py-4 px-8 text-base">
                  Book Your Xforms Demo
                </Link>
                <Link href="#calculator" className="btn-secondary py-4 px-8 text-base">
                  Try Interactive Form
                </Link>
              </div>
            </div>
            
            {/* Visual Column - Form Comparison */}
            <div className="lg:col-span-5 flex flex-col gap-6 relative">
              
              {/* Background gradient glow */}
              <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-3xl -z-10 transform scale-90" />

              <div className="bg-white rounded-3xl border border-black/5 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.04)] relative">
                <div className="flex items-center justify-between pb-4 border-b border-black/5 mb-6">
                  <span className="text-xs font-bold text-slate-400 font-sans tracking-widest uppercase">Traditional vs XForms</span>
                  <span className="text-[10px] bg-indigo-500/10 text-indigo-700 px-2 py-0.5 rounded-full font-sans font-bold">Side-by-Side</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  
                  {/* Clunky Static Form */}
                  <div className="border border-red-200 bg-red-50/20 rounded-2xl p-4 text-left">
                    <span className="text-[9px] bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded-full font-sans">CLUNKY STATIC FORM</span>
                    <h4 className="text-[11px] font-bold text-slate-800 font-sans mt-3 mb-2">Example Conversation</h4>
                    
                    <div className="space-y-2 mb-3">
                      <div className="text-[9px] text-slate-400 font-sans">Do you like our chat interface?</div>
                      <div className="space-y-1">
                        {["It's so cool!", "Hmm... it's ok", "Die, Fobi, Die!"].map((opt, i) => (
                          <div key={i} className="flex items-center gap-1.5 text-[9px] text-slate-600 font-sans">
                            <input type="radio" disabled checked={i===0} className="w-2.5 h-2.5" />
                            <span>{opt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="text-[9px] text-slate-400 font-sans mb-1">Write something that will keep us busy</div>
                      <div className="h-6 bg-slate-100 rounded border border-slate-200 text-[8px] text-slate-400 px-2 flex items-center">
                        Your answer
                      </div>
                    </div>

                    <div className="h-7 bg-[#3B82F6] rounded flex items-center justify-center text-white text-[9px] font-bold">
                      SUBMIT
                    </div>
                  </div>

                  {/* Progressive XForm */}
                  <div className="border border-green-200 bg-green-50/20 rounded-2xl p-4 text-left shadow-sm relative overflow-hidden">
                    <span className="text-[9px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full font-sans">PROGRESSIVE XFORM</span>
                    
                    <div className="mt-4 bg-[#0A192F] text-white rounded-xl p-3 border border-white/5 shadow-inner">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center text-[9px] font-bold">🤖</div>
                        <div className="bg-white/10 px-2 py-1 rounded-lg rounded-tl-none text-[9px] font-sans">
                          Do you like our chat interface?
                        </div>
                      </div>

                      <div className="bg-indigo-600 rounded-lg p-2.5 text-center text-[10px] font-bold font-sans">
                        Choose your option:
                        <div className="space-y-1.5 mt-2">
                          {["It's so cool!", "Hmm... it's ok", "Die, Fobi, Die!"].map((opt, i) => (
                            <div key={i} className={`py-1 rounded text-[9px] font-sans transition-colors cursor-pointer border ${
                              i === 0 ? 'bg-white text-indigo-700 border-white font-bold' : 'bg-white/10 border-white/10 text-white'
                            }`}>
                              {opt}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-[8px] text-slate-400 font-sans">
                      <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Active Conversions</span>
                      <span className="text-green-600 font-bold font-sans">98% Completion</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. WHY XFORMS STATS GRID */}
      <section className="section-padding relative overflow-hidden bg-[#F7F5F0]">
        <div className="absolute inset-x-0 top-0 h-px bg-black/5" />
        
        <div className="container-custom relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge color="cyan">Conversions by the Numbers</Badge>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#191919] mt-4 mb-4 leading-tight">
              Why XForms? Numbers That Prove the Difference
            </h2>
            <p className="text-[#565656] text-sm sm:text-base font-sans">
              Designed for high-converting experiences. Built for marketers who want results.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-white rounded-2xl border border-black/5 p-6 hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center text-center group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-white border border-black/5 flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 transition-transform">
                    <IconComp size={18} />
                  </div>
                  <div className="font-syne font-bold text-3xl sm:text-4xl text-[#191919] mb-1">
                    {stat.value}
                  </div>
                  <div className="font-sans font-semibold text-xs sm:text-sm text-[#191919] mb-1">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-slate-500 font-sans leading-relaxed">
                    {stat.desc}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHY XFORMS WORKS SECTION */}
      <section className="section-padding relative overflow-hidden bg-[#F7F5F0]">
        <div className="absolute inset-x-0 top-0 h-px bg-black/5" />
        
        <div className="container-custom relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge color="violet">Features & Integration</Badge>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#191919] mt-4 mb-3">
              Why Xforms Works
            </h2>
            <p className="text-[#565656] text-sm sm:text-base font-sans">
              Elegantly engineered lead experiences that combine custom rules, logic, and data pipes.
            </p>
          </div>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto md:overflow-x-visible pb-4 md:pb-0 snap-x snap-mandatory scrollbar-thin">
            {reasons.map((reason, idx) => {
              const IconComp = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-white rounded-2xl border border-black/5 p-6 hover:shadow-lg transition-all duration-300 group text-left w-[280px] md:w-auto flex-shrink-0 md:flex-shrink snap-start"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F7F5F0] flex items-center justify-center text-[#191919] mb-5 group-hover:scale-110 transition-transform">
                    <IconComp size={20} />
                  </div>
                  <h3 className="font-syne font-bold text-lg text-[#191919] mb-2">{reason.title}</h3>
                  <p className="text-[#565656] text-sm leading-relaxed font-sans">{reason.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. LIVE INTERACTIVE FORM WIDGET */}
      <section id="calculator" className="section-padding relative overflow-hidden bg-[#F7F5F0]">
        <div className="absolute inset-x-0 top-0 h-px bg-black/5" />
        
        <div className="container-custom relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge color="green">Live Demo Widget</Badge>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#191919] mt-4 mb-3">
              Experience an XForm in Action
            </h2>
            <p className="text-[#565656] text-sm sm:text-base font-sans">
              Interact with the progressive form widget below to get a custom conversion estimate.
            </p>
          </div>

          {/* Interactive Form Widget */}
          <div className="max-w-xl mx-auto bg-white border border-black/5 rounded-3xl p-6 sm:p-8 shadow-sm">
            
            {/* Progress bar */}
            <div className="w-full bg-slate-200 h-1.5 rounded-full mb-8 overflow-hidden">
              <div 
                className="bg-indigo-600 h-full transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-5 text-left"
                >
                  <span className="text-[10px] font-bold text-indigo-600 tracking-wider font-sans uppercase">Step 1 of 3</span>
                  <h3 className="font-syne font-bold text-xl text-[#191919]">What is your primary marketing challenge?</h3>
                  
                  <div className="space-y-2">
                    {[
                      'High ad click cost but low form conversions',
                      'Wasting budget on unqualified lead phone numbers',
                      'Inability to automatically sync leads to CRM',
                      'Lacking multi-step tracking & analytics'
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => {
                          setMarketingGoal(opt);
                          setStep(2);
                        }}
                        className="w-full text-left p-4 rounded-xl border border-black/5 bg-white hover:border-indigo-600 hover:shadow-sm font-sans font-semibold text-sm transition-all flex items-center justify-between group cursor-pointer"
                      >
                        <span>{opt}</span>
                        <ArrowRight size={16} className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-5 text-left"
                >
                  <span className="text-[10px] font-bold text-indigo-600 tracking-wider font-sans uppercase">Step 2 of 3</span>
                  <h3 className="font-syne font-bold text-xl text-[#191919]">What is your approximate monthly ad spend?</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'Less than ₹50k / mo',
                      '₹50k - ₹2 Lakhs / mo',
                      '₹2 Lakhs - ₹10 Lakhs / mo',
                      '₹10 Lakhs+ / mo'
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => {
                          setAdSpend(opt);
                          setStep(3);
                        }}
                        className="w-full text-center py-4 px-4 rounded-xl border border-black/5 bg-white hover:border-indigo-600 hover:shadow-sm font-sans font-semibold text-sm transition-all cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  
                  <button 
                    onClick={() => setStep(1)}
                    className="text-xs text-slate-500 font-sans font-semibold hover:underline block pt-2 cursor-pointer"
                  >
                    ← Back to step 1
                  </button>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-5 text-left"
                >
                  <span className="text-[10px] font-bold text-indigo-600 tracking-wider font-sans uppercase">Step 3 of 3</span>
                  <h3 className="font-syne font-bold text-xl text-[#191919]">Which CRM pipeline do you use today?</h3>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {['Zoho CRM', 'HubSpot', 'Salesforce', 'No CRM (Google Sheets)'].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => {
                          setCurrentCrm(opt);
                          setStep(4);
                        }}
                        className="w-full text-center py-4 px-3 rounded-xl border border-black/5 bg-white hover:border-indigo-600 hover:shadow-sm font-sans font-semibold text-sm transition-all cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  <button 
                    onClick={() => setStep(2)}
                    className="text-xs text-slate-500 font-sans font-semibold hover:underline block pt-2 cursor-pointer"
                  >
                    ← Back to step 2
                  </button>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-4"
                >
                  <div className="w-12 h-12 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto text-xl">
                    🎉
                  </div>
                  
                  <div>
                    <h3 className="font-syne font-bold text-2xl text-[#191919] mb-1">Your Custom Conversion Report</h3>
                    <p className="text-xs text-slate-500 font-sans">Based on your parameters and budget filters.</p>
                  </div>

                  <div className="bg-[#F7F5F0] rounded-2xl border border-black/5 p-5 text-left space-y-3.5 max-w-sm mx-auto shadow-inner">
                    <div className="flex justify-between items-center text-xs border-b border-black/5 pb-2">
                      <span className="text-slate-500 font-sans">CRM Target:</span>
                      <strong className="text-[#191919] font-sans font-bold">{currentCrm}</strong>
                    </div>
                    <div className="flex justify-between items-center text-xs border-b border-black/5 pb-2">
                      <span className="text-slate-500 font-sans">Monthly Ad spend:</span>
                      <strong className="text-[#191919] font-sans font-bold">{adSpend}</strong>
                    </div>
                    <div className="flex justify-between items-center text-sm pt-1">
                      <span className="text-slate-700 font-semibold font-sans">Estimated Conversion Lift:</span>
                      <strong className="text-green-600 font-sans font-bold text-lg">+28.4%</strong>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 font-sans max-w-xs mx-auto leading-relaxed">
                    XForms handles template authorization, validation filtering, and instant automated syncing to your pipelines.
                  </p>

                  <div className="flex justify-center gap-3 pt-2">
                    <Link href="/book-strategy-call" className="btn-primary py-3 px-6 text-xs">
                      Claim Your Free Setup Call
                    </Link>
                    <button 
                      onClick={resetForm}
                      className="btn-secondary py-3 px-5 text-xs cursor-pointer"
                    >
                      Reset Form
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
