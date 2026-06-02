import Hero from '../components/sections/Hero';
import Clients from '../components/sections/Clients';
import Stats from '../components/sections/Stats';
import Services from '../components/sections/Services';
import WhyUs from '../components/sections/WhyUs';
import Certifications from '../components/sections/Certifications';
import FAQ from '../components/sections/FAQ';
import CTABanner from '../components/sections/CTABanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Clients />
      <Stats />
      <Services />
      <WhyUs />
      <Certifications />
      <FAQ />
      <CTABanner />
    </>
  );
}
