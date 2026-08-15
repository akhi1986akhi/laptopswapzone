import AboutHero from '@/components/about/AboutHero';
import OurStory from '@/components/about/OurStory';
import OurValues from '@/components/about/OurValues';
import TeamSection from '@/components/about/TeamSection';
import AboutCTA from '@/components/about/AboutCTA';

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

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