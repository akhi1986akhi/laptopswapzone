import CategorySection from "./_component/_categorySection/CategorySection";
import ConditionGrading from "./_component/_condition-grading/ConditionGrading";
import FAQ from "./_component/_faq/FAQ";
import Hero from "./_component/_hero/Hero";
import HowItWorks from "./_component/_how-it-works/HowItWorks";
import ProductSection from "./_component/_productSection/ProductSection";
import SellYourLaptop from "./_component/_sell-your-laptop/SellYourLaptop";
import Testimonials from "./_component/_testimonials/Testimonials";
import WarrantyBand from "./_component/_waranty-band/WarrantyBand";

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function Home() {
  return (
    <>
    <Hero/>
    <ProductSection/>
    <CategorySection/>
    <ConditionGrading/>
    <WarrantyBand/>
    <SellYourLaptop/>
    <HowItWorks/>
    <Testimonials/>
    <FAQ/>
    </>
  );
}
