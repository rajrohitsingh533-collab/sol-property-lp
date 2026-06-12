import EnquiryModalProvider from '@/components/EnquiryModalProvider';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Film from '@/components/Film';
import Residences from '@/components/Residences';
import Amenities from '@/components/Amenities';
import Location from '@/components/Location';
import PaymentPlan from '@/components/PaymentPlan';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import StickyMobileCta from '@/components/StickyMobileCta';

export default function HomePage() {
  return (
    <EnquiryModalProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Film />
        <Residences />
        <Amenities />
        <Location />
        <PaymentPlan />
        <ContactSection />
      </main>
      <Footer />
      <StickyMobileCta />
    </EnquiryModalProvider>
  );
}
