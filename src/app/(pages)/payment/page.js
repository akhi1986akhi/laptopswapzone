import PolicyHeader from '@/components/policy/PolicyHeader';

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const methods = [
  { title: "Credit / Debit card", detail: "Visa, Mastercard, Amex, Discover" },
  { title: "PayPal", detail: "Pay directly from your PayPal balance or linked card" },
  { title: "Buy now, pay later", detail: "Split into 4 interest-free payments via Klarna" },
  { title: "Bank transfer", detail: "For sell-side payouts, direct to your account" },
];

const security = [
  { code: "01", title: "PCI-DSS compliant checkout", description: "Card details never touch our servers directly." },
  { code: "02", title: "3D Secure on card payments", description: "Extra verification step for added protection." },
  { code: "03", title: "No stored card numbers", description: "Payment processors handle storage, not us." },
];

export default function PaymentPage() {
  return (
    <div className="bg-[#060810] min-h-screen">
  
      <PolicyHeader
        label="PAYMENT"
        title="Payment methods"
        description="Secure checkout, multiple ways to pay, and fast payouts if you're selling."
      />

      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9] mb-6">ACCEPTED_METHODS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-16">
            {methods.map((m, i) => (
              <div key={m.title} className="flex items-start gap-4 bg-[#10141F] border border-[#232838] p-6">
                <span className="font-mono text-xs tracking-[0.1em] text-[#4C8DFF] pt-1">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F5F7FA] mb-1">{m.title}</h3>
                  <p className="text-sm text-[#8992A9]">{m.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9] mb-6">HOW_PAYMENTS_ARE_SECURED</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-6 border-t border-[#232838]">
            {security.map((s) => (
              <div key={s.code} className="flex items-start gap-4 sm:border-l sm:pl-6 first:sm:border-l-0 first:sm:pl-0" style={{ borderColor: "#232838" }}>
                <span className="font-mono text-xs tracking-[0.1em] text-[#B4FF39] pt-1">{s.code}</span>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F5F7FA] mb-1">{s.title}</h3>
                  <p className="text-sm text-[#8992A9] leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}