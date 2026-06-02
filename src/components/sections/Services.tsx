'use client';

import { motion } from 'framer-motion';
import { 
  Rocket, 
  Laptop, 
  Code, 
  Activity, 
  Database, 
  Settings, 
  MessageSquare,
  Target
} from 'lucide-react';
import { services } from '../../data';
import { SectionHeading } from '../ui';
import { Service } from '../../types';

// Map service titles to clean Lucide icons matching the second screenshot
const serviceIcons: Record<string, React.ReactNode> = {
  'Google Ads': (
    // Custom SVG for Google Ads logo in solid black
    <svg className="w-10 h-10 text-black" viewBox="0 0 24 24" fill="currentColor">
      <path d="M15.3 2.3c-.5-.8-1.5-1.1-2.3-.7L4.7 6.4c-.8.5-1.1 1.5-.7 2.3l4.8 8.3c.5.8 1.5 1.1 2.3.7l8.3-4.8c.8-.5 1.1-1.5.7-2.3L15.3 2.3zm-3 12.8L7.5 7.9c-.3-.5-.1-1.1.4-1.4l1-.6c.5-.3 1.1-.1 1.4.4l4.8 8.3c.3.5.1 1.1-.4 1.4l-1 .6c-.4.2-1 .1-1.4-.4z"/>
    </svg>
  ),
  'SEO & Content': <Rocket className="w-10 h-10 text-black" strokeWidth={1.5} />,
  'CRM Consultation': <Laptop className="w-10 h-10 text-black" strokeWidth={1.5} />,
  'Website Development': <Code className="w-10 h-10 text-black" strokeWidth={1.5} />,
  'Server Side Tracking': <Activity className="w-10 h-10 text-black" strokeWidth={1.5} />,
  'First-Party Data Setup': <Database className="w-10 h-10 text-black" strokeWidth={1.5} />,
  'CRM Development': <Settings className="w-10 h-10 text-black" strokeWidth={1.5} />,
  'WhatsApp API': <MessageSquare className="w-10 h-10 text-black" strokeWidth={1.5} />,
};

interface ServiceCardProps {
  service: Service;
  index: number;
}

function ServiceCard({ service, index }: ServiceCardProps) {
  const icon = serviceIcons[service.title] || <Target className="w-10 h-10 text-black" strokeWidth={1.5} />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="bg-white border border-black/5 rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-[0_10px_30px_rgba(0,0,0,0.02)] transition-shadow duration-300 cursor-default min-h-[250px] w-[280px] sm:w-auto flex-shrink-0 sm:flex-shrink snap-start"
    >
      {/* Centered Icon */}
      <div className="mb-5 flex items-center justify-center">
        {icon}
      </div>

      {/* Centered Title */}
      <h3 className="font-syne font-bold text-lg text-[#191919] mb-3">
        {service.title}
      </h3>

      {/* Centered Short Description */}
      <p className="text-[#565656] text-sm leading-relaxed font-sans max-w-[240px]">
        {service.desc}
      </p>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="section-padding bg-[#F7F5F0]">
      <div className="container-custom relative z-10">
        <SectionHeading
          badge="What We Do"
          title="Results-Driven Digital Services to"
          highlight="Grow Your Brand Smarter"
          subtitle="From Google Ads to CRM automation, SEO to server-side tracking — everything you need to attract, convert, and retain high-value customers."
        />

        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 overflow-x-auto sm:overflow-x-visible pb-4 sm:pb-0 snap-x snap-mandatory scrollbar-thin">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
