'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '../ui';

// Custom SVG and Styled Logo components matching the user's reference image
function VentlyLogo() {
  return (
    <img
      src="/logos/vently.png"
      alt="Vently Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function VlccLogo() {
  return (
    <img
      src="/logos/vlcc-logo.svg"
      alt="VLCC Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function BodycraftLogo() {
  return (
    <img
      src="/logos/bodycraft1-logo.png"
      alt="Bodycraft Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function GrtLogo() {
  return (
    <img
      src="/logos/GRT-LOGO-.webp"
      alt="GRT Malaysia Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function GovSealLogo() {
  return (
    <img
      src="/logos/Maharastra-police.jpg"
      alt="Maharashtra Police Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function AnalytixLabsLogo() {
  return (
    <img
      src="/logos/analytic-lab.webp"
      alt="AnalytixLabs Logo"
      className="h-8 sm:h-10 w-auto object-contain select-none"
    />
  );
}

function CallyzerLogo() {
  return (
    <img
      src="/logos/Callyzer-logo.svg"
      alt="Callyzer Logo"
      className="h-8 sm:h-10 w-auto object-contain select-none"
    />
  );
}

function EarSolutionsLogo() {
  return (
    <img
      src="/logos/ear-solution.png"
      alt="Ear Solutions Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function HearingBlissLogo() {
  return (
    <img
      src="/logos/hearing-bliss.webp"
      alt="Hearing Bliss Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function DehradunLogo() {
  return (
    <img
      src="/logos/dehradun-logo.png"
      alt="Dehradun Smart City Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function UltraVioletsLogo() {
  return (
    <img
      src="/logos/Miss-logo.png"
      alt="Miss Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function AhlanAvenueLogo() {
  return (
    <img
      src="/logos/ahalan.jpg"
      alt="Ahlan Avenue Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function LondonDentalLogo() {
  return (
    <img
      src="/logos/london-dental.png"
      alt="London Dental Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function AvnAyurvedaLogo() {
  return (
    <img
      src="/logos/AVN-logo.png"
      alt="AVN Ayurveda Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function JuiceTimeLogo() {
  return (
    <img
      src="/logos/juice-logo.png"
      alt="Juice Time Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function InsonoLogo() {
  return (
    <img
      src="/logos/insono.webp"
      alt="Insono Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function HearwellLogo() {
  return (
    <img
      src="/logos/HearWell-Logo.webp"
      alt="Hearwell Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

function HearwaveLogo() {
  return (
    <img
      src="/logos/hearwave-logo.png"
      alt="Hearwave Logo"
      className="h-10 sm:h-12 w-auto object-contain select-none"
    />
  );
}

const clientLogos = [
  { component: VentlyLogo, name: 'Vently' },
  { component: VlccLogo, name: 'VLCC' },
  { component: BodycraftLogo, name: 'Bodycraft' },
  { component: GrtLogo, name: 'GRT Malaysia' },
  { component: GovSealLogo, name: 'Government Seal' },
  { component: AnalytixLabsLogo, name: 'AnalytixLabs' },
  { component: CallyzerLogo, name: 'Callyzer' },
  { component: EarSolutionsLogo, name: 'Ear Solutions' },
  { component: HearingBlissLogo, name: 'Hearing Bliss' },
  { component: DehradunLogo, name: 'Dehradun Smart City' },
  { component: UltraVioletsLogo, name: 'Ultra Rich' },
  { component: AhlanAvenueLogo, name: 'Ahlan Avenue' },
  { component: LondonDentalLogo, name: 'London Dental' },
  { component: AvnAyurvedaLogo, name: 'AVN Ayurveda' },
  { component: JuiceTimeLogo, name: 'Juicetime' },
  { component: InsonoLogo, name: 'Insono' },
  { component: HearwellLogo, name: 'Hearwell' },
  { component: HearwaveLogo, name: 'Hearwave' },
];

export default function Clients() {
  return (
    <section className="section-padding relative overflow-hidden bg-[#F7F5F0]">
      
      <div className="container-custom relative z-10">
        <div className="mb-12">
          <SectionHeading
            badge="Client Success"
            title="From Unicorns to Governments —"
            highlight="They All Trust Webspecia"
            subtitle="Trusted by 50+ brands in health, education, beauty, and public sector."
          />
        </div>

        {/* Responsive Grid representing the logo layout matching user's screenshot */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
          {clientLogos.map((client, i) => {
            const LogoComp = client.component;
            return (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl border border-black/5 hover:border-black/10 shadow-[0_4px_12px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.03)] transition-all duration-300 flex items-center justify-center p-4 h-24 sm:h-28 cursor-pointer"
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
