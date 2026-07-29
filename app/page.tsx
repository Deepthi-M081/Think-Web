import HeroSection from '@/components/HeroSection';
import Mission from '@/components/Mission';
import Portfolio from '@/components/Portfolio';
import Services from '@/components/Services';
import Process from '@/components/Process';
import AboutTeam from '@/components/AboutTeam';
import Testimonials from '@/components/Testimonials';
import OurPromise from '@/components/OurPromise';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <Mission />
      <Portfolio />
      <Services />
      <Process />
      <AboutTeam />
      {/* <Testimonials /> */}
      <OurPromise />
      <Contact />
      <Footer />
    </main>
  );
}
