import AboutHero from '@/components/about/AboutHero';
import OurStory from '@/components/about/OurStory';
import OurValues from '@/components/about/OurValues';
import TeamSection from '@/components/about/TeamSection';
import AboutCTA from '@/components/about/AboutCTA';

export default function AboutPage() {
  return (
    <div className="bg-[#060810] min-h-screen">
  
      <AboutHero />
      <OurStory />
      <OurValues />
      <TeamSection />
      <AboutCTA />
  
    </div>
  );
}