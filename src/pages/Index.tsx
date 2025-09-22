import Header from '@/components/Header';
import Hero from '@/components/Hero';
import UpcomingDepartures from '@/components/UpcomingDepartures';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <UpcomingDepartures />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
