import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Marketplace } from '@/components/Marketplace';
import { Assistant } from '@/components/Assistant';
import { Pricing } from '@/components/Pricing';
import { Testimonials } from '@/components/Testimonials';
import { FAQ } from '@/components/FAQ';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marketplace />
        <Assistant />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
