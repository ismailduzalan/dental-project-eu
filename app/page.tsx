import dynamic from 'next/dynamic';
import Header from '@/components/header';
import Hero from '@/components/hero';
import ServicesPricing from '@/components/services-pricing';
import MedicalTourism from '@/components/medical-tourism';
import About from '@/components/about';
import ReviewsShowcase from '@/components/reviews-showcase';
import Faq from '@/components/faq';
import Contact from '@/components/contact';
import Footer from '@/components/footer';
import WhatsAppFloat from '@/components/whatsapp-float';

const OurClinic = dynamic(() => import('@/components/our-clinic'), {
  loading: () => <div className="min-h-[32rem] bg-white" aria-hidden />,
});

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main id="main-content">
        <Hero />
        <ServicesPricing />
        <OurClinic />
        <MedicalTourism />
        <About />
        <ReviewsShowcase />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
