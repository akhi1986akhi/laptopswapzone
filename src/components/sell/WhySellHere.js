// components/sell/WhySellHere.js
const points = [
  { code: "01", title: "No lowball after inspection", description: "Final offer stays within ±5% of your instant estimate." },
  { code: "02", title: "Free, tracked shipping", description: "Prepaid label, drop off at any courier point near you." },
  { code: "03", title: "Data wiped for you", description: "Secure erasure included — you don't need to do it yourself." },
  { code: "04", title: "Paid in 48 hours", description: "Straight to your bank account once inspection is confirmed." },
];

export default function WhySellHere() {
  return (
    <section className="py-12 md:py-16 bg-[#0A0E17] border-y border-[#232838]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {points.map((point) => (
            <div key={point.code} className="flex items-start gap-4 lg:border-l lg:pl-6 first:lg:border-l-0 first:lg:pl-0" style={{ borderColor: "#232838" }}>
              <span className="font-mono text-xs tracking-[0.1em] text-[#B4FF39] pt-1">{point.code}</span>
              <div>
                <h3 className="font-display text-base font-semibold text-[#F5F7FA] mb-1">{point.title}</h3>
                <p className="text-sm text-[#8992A9] leading-relaxed">{point.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}