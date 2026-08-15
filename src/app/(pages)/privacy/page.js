
import LegalLayout from '@/components/policy/LegalLayout';

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const sections = [
  {
    id: "collection",
    heading: "Information we collect",
    body: [
      "We collect information you provide directly — name, email, shipping address, and payment details — when you place an order, request a quote, or contact support.",
      "We also collect device diagnostic data (battery health, cycle count) when you sell a laptop to us, solely for inspection and grading purposes.",
    ],
  },
  {
    id: "use",
    heading: "How we use your information",
    body: [
      "To process orders, payouts, and returns; to communicate about your order status; and to improve our grading and inspection process.",
      "We do not sell your personal information to third parties.",
    ],
  },
  {
    id: "sharing",
    heading: "Sharing your information",
    body: [
      "We share information with shipping carriers and payment processors only as needed to fulfill orders and payouts.",
      "We may disclose information if required by law or to protect against fraud.",
    ],
  },
  {
    id: "data-wipe",
    heading: "Data on sold devices",
    body: [
      "Any personal data remaining on a device you sell to us is permanently and securely erased as part of our inspection process, following industry data-erasure standards, regardless of whether you wiped it beforehand.",
    ],
  },
  {
    id: "rights",
    heading: "Your rights",
    body: [
      "You can request access to, correction of, or deletion of your personal data at any time by contacting privacy@techlaptops.com.",
    ],
  },
  {
    id: "cookies",
    heading: "Cookies",
    body: [
      "We use cookies for essential site functionality and to understand aggregate usage patterns. You can control cookie preferences through your browser settings.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-[#060810] min-h-screen">

      <LegalLayout label="PRIVACY" title="Privacy policy" lastUpdated="August 1, 2026" sections={sections} />

    </div>
  );
}