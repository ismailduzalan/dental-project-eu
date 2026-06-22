import Header from '@/components/header';
import Hero from '@/components/hero';
import ServicesPricing from '@/components/services-pricing';
import OurClinic from '@/components/our-clinic';
import MedicalTourism from '@/components/medical-tourism';
import About from '@/components/about';
import ReviewsShowcase from '@/components/reviews-showcase';
import Contact from '@/components/contact';
import Footer from '@/components/footer';
import WhatsAppFloat from '@/components/whatsapp-float';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ServicesPricing />
      <OurClinic />
      <MedicalTourism />
      <About />
      <ReviewsShowcase />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
