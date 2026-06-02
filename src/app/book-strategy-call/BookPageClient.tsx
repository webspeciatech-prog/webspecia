'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle, Calendar, Users, Zap, Shield, Clock } from 'lucide-react';
import { Badge } from '../../components/ui';

const benefits = [
  '30-minute focused session — no fluff',
  'AI visibility audit of your current online presence',
  'Competitor gap analysis for your top 3 rivals',
  'Custom growth roadmap for your industry',
  'Revenue opportunity estimate',
  'Zero commitment — 100% free',
];

const trustBadges = [
  { icon: Users, value: '200+', label: 'Brands Served' },
  { icon: Zap, value: '₹22Cr+', label: 'Revenue Generated' },
  { icon: Shield, value: '13+', label: 'Years Experience' },
  { icon: Clock, value: '24h', label: 'Avg Response Time' },
];

export default function BookPageClient() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', goal: '' });
  const [submitted, setSubmitted] = useState(false);
  const inputClass = 'w-full bg-white border border-black/10 rounded-xl px-4 py-3.5 text-sm text-[#191919] placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#191919] transition-colors font-sans';

  return (
    <div className="bg-[#F7F5F0] text-[#191919]">
      <section className="relative pt-28 pb-16 overflow-hidden min-h-screen">
        <div className="absolute inset-0 grid-bg opacity-25" />

        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left — Value prop */}
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <div className="mb-6">
                <Badge color="violet">Free Strategy Session</Badge>
              </div>

              <h1 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-[#191919] mb-5 leading-[1.1]">
                Discover your{' '}
                <span className="relative inline-block underline decoration-[3.5px] underline-offset-[8px] decoration-[#191919]">
                  growth strategy.
                </span>
              </h1>

              <p className="text-[#565656] text-lg leading-relaxed font-sans mb-8">
                Our strategists will analyze your current marketing setup, identify exactly where you're losing money, and show you a clear path to AI-first growth — no pitch, just insights.
              </p>

              {/* Benefits */}
              <div className="space-y-3 mb-10">
                {benefits.map((b) => (
                  <div key={b} className="flex items-center gap-3">
                    <CheckCircle size={17} className="text-green-600 flex-shrink-0" />
                    <span className="text-[#565656] text-sm font-sans">{b}</span>
                  </div>
                ))}
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-4">
                {trustBadges.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="rounded-2xl p-4 flex items-center gap-3 border border-black/5 bg-[#EFECE6]/40">
                    <div className="w-9 h-9 rounded-xl bg-black/5 flex items-center justify-center flex-shrink-0 text-[#191919]">
                      <Icon size={17} />
                    </div>
                    <div>
                      <p className="font-syne font-bold text-lg text-[#191919]">{value}</p>
                      <p className="text-[#8A8A8A] text-xs font-sans">{label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — Form */}
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
              <div className="rounded-3xl p-8 border border-black/10 bg-[#EFECE6]/40 sticky top-24">
                {submitted ? (
                  <div className="text-center py-10">
                    <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-5">
                      <span className="text-4xl">🎉</span>
                    </div>
                    <h2 className="font-syne font-bold text-2xl text-[#191919] mb-3">You're Booked!</h2>
                    <p className="text-[#565656] text-sm font-sans mb-6">Our strategy team will send a calendar invite within 24 hours. Check your inbox.</p>
                    <Link href="/" className="btn-secondary text-sm py-2.5 px-6">Back to Home</Link>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 mb-6 text-[#191919]">
                      <Calendar size={20} />
                      <h2 className="font-syne font-bold text-xl">Book Your Free Call</h2>
                    </div>

                    <a 
                      href="https://wa.me/916206372640" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="mb-6 flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl border border-green-500/30 bg-green-500/5 hover:bg-green-500/10 text-green-700 font-sans font-bold text-sm sm:text-base transition-colors"
                    >
                      <svg className="w-5 h-5 fill-green-600 flex-shrink-0" viewBox="0 0 24 24">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003 5.324 5.328 0 11.859 0c3.161.001 6.132 1.233 8.367 3.471 2.235 2.238 3.461 5.213 3.459 8.375-.005 6.537-5.33 11.861-11.86 11.861h-.002c-2.008-.001-3.98-.532-5.748-1.54L0 24zm6.544-3.791c1.69.99 3.585 1.516 5.316 1.517h.002c5.441 0 9.868-4.426 9.872-9.87.002-2.637-1.02-5.116-2.883-6.983a9.816 9.816 0 0 0-6.98-2.881C6.442 3.992 2.016 8.42 2.012 13.865c-.001 1.83.479 3.619 1.392 5.187l-.955 3.491 3.552-.939zM17.65 15.65c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.36.24-.68.08-.32-.16-1.34-.49-2.56-1.58-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.15-.15.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.7-.97-2.33-.26-.61-.52-.53-.71-.54-.19-.01-.4-.01-.61-.01-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.8.66.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.52.26-.75.26-1.39.18-1.52-.08-.13-.29-.21-.61-.37z"/>
                      </svg>
                      Direct Chat on WhatsApp
                    </a>

                    <div className="flex items-center gap-3 mb-6">
                      <div className="h-px bg-black/10 flex-1" />
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-sans">Or Fill Out The Form</span>
                      <div className="h-px bg-black/10 flex-1" />
                    </div>

                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#565656] mb-2 uppercase tracking-wide font-sans">Name *</label>
                          <input type="text" required placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputClass} />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#565656] mb-2 uppercase tracking-wide font-sans">Email *</label>
                          <input type="email" required placeholder="work@company.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inputClass} />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#565656] mb-2 uppercase tracking-wide font-sans">Phone *</label>
                        <input type="tel" required placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={inputClass} />
                      </div>



                      <div>
                        <label className="block text-xs font-semibold text-[#565656] mb-2 uppercase tracking-wide font-sans">Primary Goal *</label>
                        <textarea required rows={3} placeholder="What's your #1 growth challenge right now?" value={form.goal} onChange={e => setForm({ ...form, goal: e.target.value })} className={`${inputClass} resize-none`} />
                      </div>

                      <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                        className="btn-primary w-full justify-center py-4 text-base font-semibold flex items-center gap-1.5 group">
                        Book Free Strategy Call <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                      </motion.button>

                      <p className="text-[#8A8A8A] text-xs text-center font-sans">No spam. No pitch. Just pure strategy.</p>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
