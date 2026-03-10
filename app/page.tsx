import Header from '@/components/header';
import Hero from '@/components/hero';
import ServicesPricing from '@/components/services-pricing';
import MedicalTourism from '@/components/medical-tourism';
import About from '@/components/about';
import Contact from '@/components/contact';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ServicesPricing />
      <MedicalTourism />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
