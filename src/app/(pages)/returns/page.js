import PolicyHeader from '@/components/policy/PolicyHeader';

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const timeline = [
  { code: "01", title: "Request a return", description: "Within 30 days of delivery, start a return from your order page or contact support with your order ID." },
  { code: "02", title: "Ship it back", description: "We email a prepaid return label — box it up and drop it at any courier point, no cost to you." },
  { code: "03", title: "We inspect it", description: "Confirms the item matches what was sent — usually completed within 2 business days of arrival." },
  { code: "04", title: "Refund issued", description: "Full refund to your original payment method, typically reflecting within 5-7 business days." },
];

const coverage = [
  { title: "Covered", accent: "#B4FF39", items: ["Item not as described", "Grade mismatch from listing", "Dead on arrival / hardware fault", "Wrong item shipped", "Changed your mind (within 30 days)"] },
  { title: "Not covered", accent: "#FF6B6B", items: ["Physical damage after delivery", "Return window expired (30+ days)", "Missing original accessories you received", "Data/software issues unrelated to hardware"] },
];

export default function ReturnsPage() {
  return (
    <div className="bg-[#060810] min-h-screen">
     
      <PolicyHeader
        label="RETURNS"
        title="Returns & warranty"
        description="30-day returns and a 6-month hardware warranty on every order, every grade."
      />

      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9] mb-6">HOW_A_RETURN_WORKS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {timeline.map((step) => (
              <div key={step.code} className="bg-[#10141F] border border-[#232838] p-6" style={{ clipPath: 'polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%)' }}>
                <span className="font-display text-3xl font-semibold text-[#4C8DFF] mb-4 block">{step.code}</span>
                <h3 className="font-display text-base font-semibold text-[#F5F7FA] mb-2">{step.title}</h3>
                <p className="text-sm text-[#8992A9] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <h2 className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9] mb-6">WHAT_THE_POLICY_COVERS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {coverage.map((group) => (
              <div key={group.title} className="bg-[#10141F] border border-[#232838] p-6">
                <h3 className="font-display text-base font-semibold mb-4" style={{ color: group.accent }}>{group.title}</h3>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#F5F7FA]">
                      <span className="mt-1.5 h-1 w-1 rounded-full shrink-0" style={{ backgroundColor: group.accent }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between flex-wrap gap-4 bg-[#0A0E17] border border-[#232838] px-6 py-5">
            <p className="text-sm text-[#8992A9]">Need to start a return on an existing order?</p>
            <a href="/support#contact" className="font-mono text-xs tracking-[0.1em] px-5 py-2.5 border border-[#4C8DFF] text-[#4C8DFF] hover:bg-[#4C8DFF] hover:text-[#060810] transition-colors duration-200">
              CONTACT_SUPPORT →
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}