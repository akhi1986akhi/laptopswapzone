// components/brands/BrandHero.js
export default function BrandHero({ brand }) {
  return (
    <div className="border-b border-[#232838] pt-24 pb-10 md:pt-28 md:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-6">
          <a href="/" className="font-mono text-[11px] tracking-[0.1em] text-[#8992A9] hover:text-[#4C8DFF] transition-colors duration-200">HOME</a>
          <span className="font-mono text-[11px] text-[#5A6178]">/</span>
          <a href="/brands" className="font-mono text-[11px] tracking-[0.1em] text-[#8992A9] hover:text-[#4C8DFF] transition-colors duration-200">BRANDS</a>
          <span className="font-mono text-[11px] text-[#5A6178]">/</span>
          <span className="font-mono text-[11px] tracking-[0.1em] text-[#F5F7FA]">{brand.name.toUpperCase()}</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div>
            <span className="font-mono text-xs tracking-[0.25em]" style={{ color: brand.accent }}>
              // BRAND_PROFILE
            </span>
            <h1 className="font-display mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-[#F5F7FA]">
              {brand.name}
            </h1>
            <p className="text-sm md:text-base text-[#8992A9] mt-3 max-w-md">
              {brand.tagline}
            </p>
          </div>

          {/* stat block */}
          <div className="flex gap-8 lg:gap-10 shrink-0">
            <div>
              <p className="font-display text-2xl md:text-3xl font-semibold text-[#F5F7FA]">{brand.count}</p>
              <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mt-1">MODELS_IN_STOCK</p>
            </div>
            <div className="w-px bg-[#232838]" />
            <div>
              <p className="font-mono text-2xl md:text-3xl font-semibold text-[#F5F7FA]">${brand.priceFrom}</p>
              <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mt-1">STARTING_FROM</p>
            </div>
            <div className="w-px bg-[#232838]" />
            <div>
              <p className="font-display text-2xl md:text-3xl font-semibold" style={{ color: brand.accent }}>{brand.avgBatteryHealth}%</p>
              <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mt-1">AVG_BATTERY_HEALTH</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}