"use client"
export default function BrandSeries({ brand, slug }) {
  return (
    <section className="py-4">
      <h2 className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9] mb-5">
        BROWSE_BY_SERIES
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {brand.series.map((s) => (
          <a
            key={s.name}
            href={`/laptops?brand=${brand.name}&series=${s.name}`}
            className="group flex items-center justify-between px-5 py-4 bg-[#10141F] border border-[#232838] transition-all duration-200"
            style={{ '--accent': brand.accent }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = brand.accent)}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#232838")}
          >
            <div>
              <p className="font-display text-base font-semibold text-[#F5F7FA]">{s.name}</p>
              <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mt-1">{s.models} MODELS</p>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={brand.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        ))}
      </div>
    </section>
  );
}