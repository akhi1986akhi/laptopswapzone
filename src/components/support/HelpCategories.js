// components/support/HelpCategories.js
const categories = [
  {
    code: "01",
    title: "Orders & Shipping",
    description: "Track an order, delivery times, shipping issues.",
    accent: "#4C8DFF",
    href: "/support/orders",
  },
  {
    code: "02",
    title: "Returns & Warranty",
    description: "Start a return, warranty claims, what's covered.",
    accent: "#B4FF39",
    href: "/support/returns",
  },
  {
    code: "03",
    title: "Condition & Grading",
    description: "What grades mean, battery health, inspection reports.",
    accent: "#FFD166",
    href: "/support/grading",
  },
  {
    code: "04",
    title: "Selling a Laptop",
    description: "Quote accuracy, payout timing, shipping your device.",
    accent: "#A78BFA",
    href: "/support/selling",
  },
  {
    code: "05",
    title: "Account & Payments",
    description: "Payment methods, invoices, login issues.",
    accent: "#FF6B6B",
    href: "/support/account",
  },
  {
    code: "06",
    title: "Something Else",
    description: "Can't find it? Talk to a real person below.",
    accent: "#4CE0D2",
    href: "#contact",
  },
];

export default function HelpCategories() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9] mb-6">
          BROWSE_TOPICS
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <a
              key={cat.title}
              href={cat.href}
              className="group relative flex flex-col justify-between h-full bg-[#10141F] border border-[#232838] p-6 transition-all duration-300 hover:-translate-y-1"
              style={{ '--accent': cat.accent }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = cat.accent)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#232838")}
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#8992A9]">
                  TOPIC/{cat.code}
                </span>
                <svg
                  width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={cat.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[#F5F7FA] mb-2">
                  {cat.title}
                </h3>
                <p className="text-sm text-[#8992A9] leading-relaxed">{cat.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}