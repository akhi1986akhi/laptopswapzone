import SellHero from '@/components/sell/SellHero';
import QuoteWizard from '@/components/sell/QuoteWizard';
import WhySellHere from '@/components/sell/WhySellHere';
import SellFAQ from '@/components/sell/SellFAQ';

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