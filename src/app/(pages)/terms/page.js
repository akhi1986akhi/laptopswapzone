
import LegalLayout from '@/components/policy/LegalLayout';

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const sections = [
  {
    id: "acceptance",
    heading: "Acceptance of terms",
    body: [
      "By accessing or using TechLaptops, you agree to be bound by these terms. If you don't agree, please don't use the site.",
      "We may update these terms from time to time. Continued use after changes means you accept the revised terms.",
    ],
  },
  {
    id: "listings",
    heading: "Product listings & grading",
    body: [
      "Every used listing displays a condition grade (A, B, or C) determined by our internal inspection process. Grades reflect cosmetic and functional condition at time of listing.",
      "While we aim for accuracy, minor variations between listing and delivered condition may occur — these are covered under our returns policy.",
    ],
  },
  {
    id: "orders",
    heading: "Orders & payment",
    body: [
      "Orders are confirmed once payment is successfully processed. Prices are shown in USD and include applicable taxes at checkout.",
      "We reserve the right to cancel orders in cases of pricing errors, stock unavailability, or suspected fraud, with a full refund issued.",
    ],
  },
  {
    id: "selling",
    heading: "Selling your device",
    body: [
      "Instant quotes are estimates based on the information you provide. Final offers are confirmed after physical inspection and may differ by up to 5%.",
      "By shipping a device to us, you confirm you are the rightful owner and that the device is free of any lock (e.g. Activation Lock, FRP) preventing resale.",
    ],
  },
  {
    id: "liability",
    heading: "Limitation of liability",
    body: [
      "TechLaptops is not liable for indirect, incidental, or consequential damages arising from use of our products or services, to the extent permitted by law.",
      "Our total liability for any claim is limited to the amount paid for the relevant order.",
    ],
  },
  {
    id: "contact",
    heading: "Contact",
    body: [
      "Questions about these terms can be sent to legal@techlaptops.com or through our support page.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="bg-[#060810] min-h-screen">

      <LegalLayout label="TERMS" title="Terms & conditions" lastUpdated="August 1, 2026" sections={sections} />
   
    </div>
  );
}