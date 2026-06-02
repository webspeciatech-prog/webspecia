'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '../ui';

// Custom SVG and Styled Logo components matching the user's reference image
function VentlyLogo() {
  return (
    <span className="font-sans font-extrabold text-2xl tracking-tight text-[#0F4C81]">Vently</span>
  );
}

function VlccLogo() {
  return (
    <span className="font-serif font-extrabold text-3xl tracking-wide text-[#E65C00]">VLCC</span>
  );
}

function BodycraftLogo() {
  return (
    <div className="flex items-center gap-2">
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#C0392B] flex-shrink-0" fill="currentColor">
        <path d="M12 2c0 0-4 4.5-4 7.5c0 2.5 1.8 4.5 4 4.5s4-2 4-4.5C16 6.5 12 2 12 2z"/>
      </svg>
      <div className="flex flex-col leading-none text-left">
        <span className="font-sans font-bold text-[14px] tracking-tight text-[#222]">bodycraft</span>
        <span className="font-sans text-[7px] tracking-widest text-[#666] uppercase">clinic • salon</span>
      </div>
    </div>
  );
}

function GrtLogo() {
  return (
    <div className="flex items-center gap-2">
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#0099FF] flex-shrink-0" fill="currentColor">
        <polygon points="12,2 22,8 17,20 7,20 2,8" />
      </svg>
      <div className="flex flex-col leading-none text-left">
        <span className="font-sans font-extrabold text-[14px] tracking-tight text-[#111]">GRT</span>
        <span className="font-sans text-[7px] tracking-widest text-[#0099FF] uppercase font-bold">MALAYSIA</span>
      </div>
    </div>
  );
}

function UltraVioletsLogo() {
  return (
    <div className="flex items-center justify-center bg-[#1A0933] px-3 py-1.5 rounded-lg border border-purple-900/30">
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#D4AF37] mr-1 flex-shrink-0" fill="currentColor">
        <path d="M12 2l8 4v6c0 5.5-4.5 10-8 10s-8-4.5-8-10V6l8-4zm0 4a3 3 0 0 0-3 3c0 2.2 3 5.5 3 5.5s3-3.3 3-5.5a3 3 0 0 0-3-3z"/>
      </svg>
      <span className="font-serif font-bold text-[9px] text-white tracking-widest uppercase">Ultraviolets</span>
    </div>
  );
}

function AnalytixLabsLogo() {
  return (
    <div className="flex items-center gap-1">
      <span className="font-sans font-bold text-[12px] tracking-tight text-[#0F3057] uppercase">ANALYTIX</span>
      <div className="flex items-center bg-[#00A8CC] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">LABS</div>
    </div>
  );
}

function CallyzerLogo() {
  return (
    <div className="flex items-center gap-2">
      <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#F39C12] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
      <span className="font-sans font-extrabold text-sm text-[#222]">Callyzer</span>
    </div>
  );
}

function EarSolutionsLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#2980B9] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M8.5 6a4 4 0 0 1 7 0c0 3-4 6-4 6s-3-3-3-6z" />
        <circle cx="11.5" cy="17.5" r="2.5" />
      </svg>
      <span className="font-sans font-bold text-xs text-[#222]">Ear Solutions</span>
    </div>
  );
}

function HearingBlissLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#1ABC9C] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M12 2a3 3 0 0 0-3 3c0 3 3 6 3 6s3-3 3-3a3 3 0 0 0-3-3z"/>
        <path d="M12 11c-3.3 0-6 2.7-6 6v3h12v-3c0-3.3-2.7-6-6-6z"/>
      </svg>
      <span className="font-sans font-bold text-xs text-[#222]">hearing bliss</span>
    </div>
  );
}

function DehradunLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#27AE60] flex-shrink-0" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
      <div className="flex flex-col leading-none text-left">
        <span className="font-sans font-bold text-[9px] text-[#222] uppercase tracking-tighter">DEHRADUN</span>
        <span className="font-sans font-extrabold text-[8px] text-[#27AE60] tracking-tighter">SMART CITY LTD.</span>
      </div>
    </div>
  );
}

function AhlanAvenueLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#9B59B6] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="6" width="18" height="14" rx="2" />
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </svg>
      <span className="font-sans font-extrabold text-xs text-[#222]">Ahlan Avenue</span>
    </div>
  );
}

function LondonDentalLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#2980B9] flex-shrink-0" fill="currentColor">
        <path d="M12 2C8.5 2 7 5 7 8c0 5 5 14 5 14s5-9 5-14c0-3-1.5-6-5-6zm0 9c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/>
      </svg>
      <div className="flex flex-col leading-none text-left">
        <span className="font-sans font-bold text-[10px] text-[#222]">LONDON</span>
        <span className="font-sans text-[7px] text-[#2980B9] font-bold tracking-wider">DENTAL CLINIC</span>
      </div>
    </div>
  );
}

function AvnAyurvedaLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#27AE60] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/>
      </svg>
      <div className="flex flex-col leading-none text-left">
        <span className="font-sans font-black text-[11px] text-[#27AE60] tracking-tight leading-none">AVN</span>
        <span className="font-sans text-[7px] text-[#666] tracking-wider font-bold">Ayurveda</span>
      </div>
    </div>
  );
}

function JuiceTimeLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E67E22] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l3 1.5" />
      </svg>
      <span className="font-sans font-black text-xs text-[#222] tracking-wider uppercase">Juicetime</span>
    </div>
  );
}

function InsonoLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E74C3C] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M3 10v4M6 6v12M9 10v4M12 4v16M15 8v8M18 10v4M21 6v12" />
      </svg>
      <span className="font-sans font-bold text-xs text-[#222]">Insono</span>
    </div>
  );
}

function HearwellLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-4 h-4 rounded-full border-2 border-[#E74C3C] flex items-center justify-center flex-shrink-0">
        <div className="w-1.5 h-1.5 bg-[#E74C3C] rounded-full" />
      </div>
      <span className="font-sans font-bold text-xs text-[#222] tracking-tight">hearwell</span>
    </div>
  );
}

const clientLogos = [
  { component: VentlyLogo, name: 'Vently' },
  { component: VlccLogo, name: 'VLCC' },
  { component: BodycraftLogo, name: 'Bodycraft' },
  { component: GrtLogo, name: 'GRT Malaysia' },
  { component: UltraVioletsLogo, name: 'UltraViolets' },
  { component: AnalytixLabsLogo, name: 'AnalytixLabs' },
  { component: CallyzerLogo, name: 'Callyzer' },
  { component: EarSolutionsLogo, name: 'Ear Solutions' },
  { component: HearingBlissLogo, name: 'Hearing Bliss' },
  { component: DehradunLogo, name: 'Dehradun Smart City' },
  { component: AhlanAvenueLogo, name: 'Ahlan Avenue' },
  { component: LondonDentalLogo, name: 'London Dental' },
  { component: AvnAyurvedaLogo, name: 'AVN Ayurveda' },
  { component: JuiceTimeLogo, name: 'Juicetime' },
  { component: InsonoLogo, name: 'Insono' },
  { component: HearwellLogo, name: 'Hearwell' },
];

export default function Clients() {
  return (
    <section className="section-padding relative overflow-hidden bg-[#F7F5F0]">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-black/5" />
      
      <div className="container-custom relative z-10">
        <div className="mb-12">
          <SectionHeading
            badge="Client Success"
            title="From Unicorns to Governments —"
            highlight="They All Trust Webspecia"
            subtitle="Trusted by 50+ brands in health, education, beauty, and public sector."
          />
        </div>

        {/* Responsive Grid representing the logo layout */}
        <div className="flex sm:grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 overflow-x-auto sm:overflow-x-visible pb-4 sm:pb-0 snap-x snap-mandatory scrollbar-thin">
          {clientLogos.map((client, i) => {
            const LogoComp = client.component;
            return (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="bg-white rounded-2xl border border-black/5 hover:border-black/10 shadow-[0_4px_12px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.03)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center p-4 h-20 w-[140px] sm:w-auto flex-shrink-0 sm:flex-shrink snap-start"
              >
                <LogoComp />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
