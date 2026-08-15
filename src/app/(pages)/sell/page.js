import SellHero from '@/components/sell/SellHero';
import QuoteWizard from '@/components/sell/QuoteWizard';
import WhySellHere from '@/components/sell/WhySellHere';
import SellFAQ from '@/components/sell/SellFAQ';

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function SellPage() {
  return (
    <div className="bg-[#060810] min-h-screen">
   
      <SellHero />
      <QuoteWizard />
      <WhySellHere />
      <SellFAQ />
  
    </div>
  );
}