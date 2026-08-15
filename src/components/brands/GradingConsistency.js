// components/brands/GradingConsistency.js
export default function GradingConsistency() {
  const points = [
    { code: "01", title: "Same 30-point check", description: "Identical inspection checklist regardless of manufacturer." },
    { code: "02", title: "Independent technicians", description: "No brand partnerships influence grading outcomes." },
    { code: "03", title: "Battery tested, not estimated", description: "Cycle count and capacity measured on every unit." },
  ];

  return (
    <section className="py-12 md:py-16 bg-[#0A0E17] border-y border-[#232838] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {points.map((point) => (
            <div key={point.code} className="flex items-start gap-4 sm:border-l sm:pl-6 first:sm:border-l-0 first:sm:pl-0" style={{ borderColor: "#232838" }}>
              <span className="font-mono text-xs tracking-[0.1em] text-[#4C8DFF] pt-1">{point.code}</span>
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