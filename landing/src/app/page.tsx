import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import LiveMap from '@/components/LiveMap';
import WhyUs from '@/components/WhyUs';
import About from '@/components/About';
import SocialProof from '@/components/SocialProof';
import DriverForm from '@/components/DriverForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LiveMap />
        <WhyUs />
        <About />
        <SocialProof />
        <DriverForm />
      </main>
      <Footer />
    </>
  );
}
