import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { TopicsSection } from '@/components/TopicsSection';
import { AttendeesSection } from '@/components/AttendeesSection';
import { WhyAttendSection } from '@/components/WhyAttendSection';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <TopicsSection />
      <AttendeesSection />
      <WhyAttendSection />
      <Footer />
    </div>
  );
};

export default Index;
