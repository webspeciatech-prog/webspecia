'use client';

import { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react';
import { Badge } from '../../components/ui';

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'info@webspecia.in', href: 'mailto:info@webspecia.in' },
  { icon: Phone, label: 'Phone', value: '+91 62063 72640', href: 'tel:+916206372640' },
  { icon: MapPin, label: 'Location', value: '414, Fourth Floor, Angel Mega Mall Kaushambi, Ghaziabad, Uttar Pradesh 201012', href: '#' },
  { icon: Clock, label: 'Response Time', value: 'Within 24 hours', href: '#' },
];

export default function ContactPageClient() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '', service: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = 'w-full bg-white border border-black/10 rounded-xl px-4 py-3.5 text-sm text-[#191919] placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#191919] transition-colors font-sans';

  return (
    <div className="bg-[#F7F5F0] text-[#191919]">
      {/* Hero */}
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />

        <div className="container-custom relative z-10">
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-4xl mx-auto text-center flex flex-col items-center">
            <motion.div variants={itemVariants} className="mb-6">
              <Badge color="cyan">Let's Talk Growth</Badge>
            </motion.div>
            <motion.h1 variants={itemVariants} className="font-sans font-bold text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[#191919] mb-5 leading-tight whitespace-nowrap overflow-visible">
              Start your{' '}
              <span className="relative inline-block underline decoration-[3.5px] underline-offset-[4px] md:underline-offset-[8px] decoration-[#191919]">
                growth story today.
              </span>
            </motion.h1>
            <motion.p variants={itemVariants} className="text-[#565656] text-base sm:text-lg leading-relaxed font-sans max-w-2xl">
              Whether you have a specific challenge or just want to explore what's possible — we're ready to listen and build a plan that works.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="pb-24 relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="lg:col-span-3"
            >
              <div className="rounded-3xl p-8 border border-black/10 bg-[#EFECE6]/40">
                <h2 className="font-syne font-bold text-2xl text-[#191919] mb-6">Send us a message</h2>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4 border border-green-500/20">
                      <span className="text-3xl">✅</span>
                    </div>
                    <h3 className="font-syne font-bold text-xl text-[#191919] mb-2">Message Sent!</h3>
                    <p className="text-[#565656] font-sans text-sm">We'll get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-[#565656] mb-2 uppercase tracking-wide font-sans">Your Name *</label>
                        <input type="text" required placeholder="Aarav Sharma" value={form.name}
                          onChange={e => setForm({ ...form, name: e.target.value })} className={inputClass} />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#565656] mb-2 uppercase tracking-wide font-sans">Email *</label>
                        <input type="email" required placeholder="aarav@company.com" value={form.email}
                          onChange={e => setForm({ ...form, email: e.target.value })} className={inputClass} />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#565656] mb-2 uppercase tracking-wide font-sans">Company</label>
                      <input type="text" placeholder="Your Company" value={form.company}
                        onChange={e => setForm({ ...form, company: e.target.value })} className={inputClass} />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#565656] mb-2 uppercase tracking-wide font-sans">Service Interested In</label>
                      <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}
                        className={`${inputClass} appearance-none`}>
                        <option value="">Select a service...</option>
                        <option value="google-ads">Google Ads</option>
                        <option value="seo">SEO & Content</option>
                        <option value="crm">CRM Consultation</option>
                        <option value="tracking">Server Side Tracking</option>
                        <option value="whatsapp">WhatsApp API</option>
                        <option value="other">Other / Not sure</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#565656] mb-2 uppercase tracking-wide font-sans">Message *</label>
                      <textarea required rows={5} placeholder="Tell us about your business and goals..."
                        value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                        className={`${inputClass} resize-none`} />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-primary w-full justify-center py-4 text-base font-semibold flex items-center gap-1.5 group"
                    >
                      Send Message <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="lg:col-span-2 space-y-6"
            >
              <div>
                <h2 className="font-syne font-bold text-2xl text-[#191919] mb-2">Contact Details</h2>
                <p className="text-[#565656] text-sm font-sans">Prefer a direct conversation? Here's how to reach us.</p>
              </div>

              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} className="flex items-start gap-4 p-5 rounded-2xl border border-black/5 hover:border-black/20 hover:shadow-sm bg-[#EFECE6]/40 transition-all duration-300 group cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#191919] group-hover:text-white transition-colors text-[#191919]">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-[#8A8A8A] font-sans mb-0.5">{label}</p>
                    <p className="text-[#191919] font-semibold text-sm font-sans">{value}</p>
                  </div>
                </a>
              ))}

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/916206372640"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-5 rounded-2xl border border-green-200 bg-green-50 hover:bg-green-100/50 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0 text-green-700">
                  <MessageCircle size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-green-800 font-bold text-sm font-sans">Chat on WhatsApp</p>
                  <p className="text-[#8A8A8A] text-xs font-sans">Instant responses during business hours</p>
                </div>
                <span className="text-green-700 font-semibold transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
