import PolicyHeader from '@/components/policy/PolicyHeader';

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const speeds = [
  { code: "STD", title: "Standard", eta: "3-5 business days", price: "Free on orders $50+", accent: "#4C8DFF" },
  { code: "EXP", title: "Express", eta: "1-2 business days", price: "$14.99", accent: "#B4FF39" },
  { code: "SEL", title: "Sell-side pickup", eta: "Label emailed in 1 hour", price: "Always free", accent: "#A78BFA" },
];

const faqs = [
  { q: "Do you ship internationally?", a: "Currently US and Canada only. International shipping is on our roadmap." },
  { q: "How do I track my order?", a: "A tracking link is emailed as soon as your order ships, and it's also visible on your order page." },
  { q: "Is packaging protective for used units?", a: "Yes — every laptop ships in a fitted, shock-absorbing box regardless of grade." },
];

export default function ShippingPage() {
  return (
    <div className="bg-[#060810] min-h-screen">
   
      <PolicyHeader
        label="SHIPPING"
        title="Shipping & delivery"
        description="Every order ships tracked and insured. Sell-side shipping is always free."
      />

      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9] mb-6">SHIPPING_OPTIONS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
            {speeds.map((s) => (
              <div key={s.code} className="bg-[#10141F] border border-[#232838] p-6" style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)' }}>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-[#8992A9]">{s.code}</span>
                  <span className="relative flex h-2 w-2">
                    <span className="relative inline-flex h-2 w-2 rounded-full" style={{ backgroundColor: s.accent }} />
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#F5F7FA] mb-2">{s.title}</h3>
                <p className="text-sm text-[#8992A9] mb-6">{s.eta}</p>
                <p className="font-mono text-sm pt-4 border-t border-[#232838]" style={{ color: s.accent }}>{s.price}</p>
              </div>
            ))}
          </div>

          <h2 className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9] mb-6">SHIPPING_FAQ</h2>
          <div className="max-w-2xl">
            {faqs.map((f) => (
              <div key={f.q} className="border-b border-[#232838] py-5">
                <p className="font-display text-base font-medium text-[#F5F7FA] mb-1.5">{f.q}</p>
                <p className="text-sm text-[#8992A9] leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     
    </div>
  );
}