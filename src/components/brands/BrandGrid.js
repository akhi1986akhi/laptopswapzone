// components/brands/BrandGrid.js
import Link from 'next/link';

const brands = [
  { name: "Apple", code: "BRD/01", count: 24, priceFrom: 550, accent: "#A78BFA" },
  { name: "Dell", code: "BRD/02", count: 31, priceFrom: 220, accent: "#4C8DFF" },
  { name: "HP", code: "BRD/03", count: 28, priceFrom: 200, accent: "#B4FF39" },
  { name: "Lenovo", code: "BRD/04", count: 19, priceFrom: 250, accent: "#FFD166" },
  { name: "Asus", code: "BRD/05", count: 15, priceFrom: 240, accent: "#FF6B6B" },
  { name: "Acer", code: "BRD/06", count: 12, priceFrom: 210, accent: "#4CE0D2" },
];

const BrandCard = ({ name, code, count, priceFrom, accent }) => (
  <Link href={`/laptops?brand=${name}`} className="group block h-full">
    <div
      className="relative h-full flex flex-col justify-between bg-[#10141F] border border-[#232838] p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
      style={{ '--accent': accent, clipPath: 'polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)' }}
    >
      {/* code + status dot */}
      <div className="flex items-center justify-between mb-10">
        <span className="font-mono text-[11px] tracking-[0.18em] text-[#8992A9]">{code}</span>
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-50" style={{ backgroundColor: accent }} />
          <span className="relative inline-flex h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
        </span>
      </div>

      {/* brand name — the visual anchor */}
      <h3 className="font-display text-3xl md:text-4xl font-semibold text-[#F5F7FA] tracking-tight mb-8">
        {name}
      </h3>

      {/* stats row */}
      <div className="flex items-end justify-between pt-4 border-t border-[#232838]">
        <div>
          <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mb-1">IN_STOCK</p>
          <p className="text-sm text-[#F5F7FA]">{count} models</p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mb-1">FROM</p>
          <p className="font-mono text-lg text-[#F5F7FA]">${priceFrom}</p>
        </div>
      </div>

      {/* hover arrow */}
      <div className="absolute top-6 right-6 md:top-7 md:right-7 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17 17 7M7 7h10v10" />
        </svg>
      </div>
    </div>
  </Link>
);

export default function BrandGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {brands.map((brand) => (
        <BrandCard key={brand.name} {...brand} />
      ))}
    </div>
  );
}