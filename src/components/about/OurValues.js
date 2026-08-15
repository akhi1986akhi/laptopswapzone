// components/about/OurValues.js
const values = [
  {
    code: "01",
    title: "Grade honestly",
    accent: "#B4FF39",
    description: "Every grade is set by inspection, not by what sells faster. A Grade C stays a Grade C.",
  },
  {
    code: "02",
    title: "Back it with a real warranty",
    accent: "#4C8DFF",
    description: "6 months on every unit, no asterisks for used stock, no upsell required to get coverage.",
  },
  {
    code: "03",
    title: "Fair on both sides",
    accent: "#FFD166",
    description: "Sellers get honest quotes with no post-inspection lowballing. Buyers get what the listing says.",
  },
  {
    code: "04",
    title: "Keep hardware in use longer",
    accent: "#A78BFA",
    description: "Every resold laptop is one less unit in a landfill. We buy, grade, and resell — we don't just recycle for parts.",
  },
];

export default function OurValues() {
  return (
    <section className="py-16 md:py-20 bg-[#0A0E17] border-y border-[#232838]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9] mb-8">
          WHAT_WE_STAND_FOR
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => (
            <div
              key={v.code}
              className="bg-[#10141F] border border-[#232838] p-6"
              style={{ clipPath: 'polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%)' }}
            >
              <span className="font-display text-2xl font-semibold mb-4 block" style={{ color: v.accent }}>
                {v.code}
              </span>
              <h3 className="font-display text-base font-semibold text-[#F5F7FA] mb-2">{v.title}</h3>
              <p className="text-sm text-[#8992A9] leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}