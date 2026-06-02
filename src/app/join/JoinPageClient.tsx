'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Heart, Users, TrendingUp, BarChart } from 'lucide-react';
import { Badge } from '../../components/ui';

const perks = [
  { icon: Zap, title: 'Remote-First', desc: 'Work from anywhere. Results matter, not attendance.' },
  { icon: TrendingUp, title: 'Fast Growth', desc: 'Real responsibility on day one. No corporate waiting.' },
  { icon: Heart, title: 'Health Benefits', desc: 'Medical insurance for you and your family.' },
  { icon: Users, title: 'Great Team', desc: 'Work with some of the sharpest growth minds in India.' },
  { icon: BarChart, title: 'Profit Share', desc: 'Senior roles share in company growth milestones.' },
];

const openPositions = [
  {
    title: 'Performance Marketing Executive',
    skills: 'Google Ads, Meta Ads, Analytics',
    location: 'Noida (On-site)'
  },
  {
    title: 'CRM Automation Specialist',
    skills: 'Zoho CRM, Deluge, API Integration',
    location: 'Remote / Hybrid'
  },
  {
    title: 'Frontend Developer',
    skills: 'HTML, CSS, JS, React',
    location: 'Noida'
  },
  {
    title: 'Content & SEO Strategist',
    skills: 'SEO Writing, SurferSEO, Keyword Research',
    location: 'Remote'
  }
];

export default function JoinPageClient() {
  const [form, setForm] = useState({ name: '', email: '', role: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const inputClass = 'w-full bg-white border border-black/10 rounded-xl px-4 py-3.5 text-sm text-[#191919] placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#191919] transition-colors font-sans';

  return (
    <div className="bg-[#F7F5F0] text-[#191919] min-h-screen">
      {/* Hero */}
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute -top-20 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="container-custom relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.7 }} 
            className="max-w-4xl mx-auto text-center flex flex-col items-center"
          >
            <div className="mb-6"><Badge color="green">We're Hiring </Badge></div>
            <h1 className="font-sans font-bold text-[7.6vw] xs:text-[7vw] sm:text-4xl md:text-5xl lg:text-6xl text-[#191919] mb-5 leading-[1.2]">
              Build the future of AI-powered marketing.
            </h1>
            <p className="text-[#565656] text-lg leading-relaxed font-sans mb-8 max-w-2xl">
              Join a team that's redefining what a marketing agency can do. We move fast, think big, and celebrate results. If you're ready to grow your career — you belong here.
            </p>
            <a href="#openings" className="btn-primary text-base py-3.5 px-7">
              View Openings <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-14">
            <Badge color="violet">Perks & Benefits</Badge>
            <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#191919] mt-4 mb-3">Why Webspecia?</h2>
            <p className="text-[#565656] font-sans">More than a job — a platform to do the best work of your career.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {perks.map((p, i) => {
              const IconComp = p.icon;
              return (
                <motion.div key={p.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="bg-white rounded-2xl p-6 border border-black/5 hover:shadow-md transition-all duration-300 group">
                  <div className="w-11 h-11 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <IconComp size={20} className="text-indigo-600" />
                  </div>
                  <h3 className="font-sans font-bold text-lg text-[#191919] mb-1">{p.title}</h3>
                  <p className="text-[#565656] text-sm font-sans leading-relaxed">{p.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="openings" className="section-padding bg-white relative">
        <div className="absolute inset-x-0 top-0 h-px bg-black/5" />
        <div className="container-custom">
          <div className="text-center mb-14">
            <Badge color="violet">Current Openings</Badge>
            <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#191919] mt-4 mb-3">Join Our Team</h2>
            <p className="text-[#565656] font-sans">We're hiring! Explore current openings and build your career with Webspecia.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-10">
            {openPositions.map((pos) => (
              <div 
                key={pos.title}
                className="bg-[#F7F5F0] rounded-2xl p-6 border border-black/5 flex flex-col justify-between hover:shadow-md transition-shadow duration-300"
              >
                <div>
                  <h3 className="font-sans font-bold text-base sm:text-lg text-[#191919] mb-3 leading-snug">
                    {pos.title}
                  </h3>
                  <div className="space-y-2 text-xs sm:text-sm font-sans mb-6">
                    <p className="text-[#565656]">
                      <span className="font-bold text-[#191919]">Skills: </span>
                      {pos.skills}
                    </p>
                    <p className="text-[#565656]">
                      <span className="font-bold text-[#191919]">Location: </span>
                      {pos.location}
                    </p>
                  </div>
                </div>
                <a 
                  href="#apply" 
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 font-sans mt-auto"
                >
                  Apply Now <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-sm font-sans text-[#565656]">
              Please share your resume at{' '}
              <a 
                href="mailto:info@webspecia.in" 
                className="font-bold text-indigo-600 hover:underline"
              >
                info@webspecia.in
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="section-padding bg-[#F7F5F0] relative">
        <div className="absolute inset-x-0 top-0 h-px bg-black/5" />
        <div className="container-custom max-w-2xl">
          <div className="text-center mb-10">
            <Badge color="cyan">Application Form</Badge>
            <h2 className="font-sans font-bold text-3xl text-[#191919] mt-4 mb-3">Don't see your role? Apply anyway.</h2>
            <p className="text-[#565656] font-sans text-sm">We're always looking for exceptional people. Send us your details and we'll be in touch.</p>
          </div>
          {submitted ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-black/5">
              <p className="text-4xl mb-4">🎉</p>
              <h3 className="font-sans font-bold text-xl text-[#191919] mb-2">Application Received!</h3>
              <p className="text-[#565656] text-sm font-sans">We'll review your profile and reach out within 5 business days.</p>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="bg-white rounded-3xl p-8 border border-black/5 space-y-5 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#565656] mb-2 uppercase tracking-wide font-sans">Name *</label>
                  <input type="text" required placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#565656] mb-2 uppercase tracking-wide font-sans">Email *</label>
                  <input type="email" required placeholder="you@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inputClass} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#565656] mb-2 uppercase tracking-wide font-sans">Role You're Interested In</label>
                <input type="text" placeholder="e.g. Growth Marketer, Developer..." value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#565656] mb-2 uppercase tracking-wide font-sans">Tell Us About Yourself *</label>
                <textarea required rows={5} placeholder="Share your experience, skills, and why you want to join Webspecia..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className={`${inputClass} resize-none`} />
              </div>
              <button type="submit" className="btn-primary w-full justify-center py-4 text-base">
                Submit Application <ArrowRight size={18} />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
