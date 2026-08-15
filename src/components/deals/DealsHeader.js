// components/deals/DealsHeader.js
export default function DealsHeader({ dealCount }) {
  return (
    <div className="border-b border-[#232838] pt-24 pb-8 md:pt-28 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-4">
          <a href="/" className="font-mono text-[11px] tracking-[0.1em] text-[#8992A9] hover:text-[#4C8DFF] transition-colors duration-200">
            HOME
          </a>
          <span className="font-mono text-[11px] text-[#5A6178]">/</span>
          <span className="font-mono text-[11px] tracking-[0.1em] text-[#F5F7FA]">DEALS</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#FF6B6B]">
              // LIMITED_TIME
            </span>
            <h1 className="font-display mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[#F5F7FA]">
              Today&apos;s deals
            </h1>
            <p className="text-sm text-[#8992A9] mt-3 max-w-lg">
              Price drops on graded stock — refreshed daily, first come first served.
            </p>
          </div>
          <p className="font-mono text-xs tracking-[0.1em] text-[#8992A9] shrink-0">
            {dealCount} DEALS_LIVE
          </p>
        </div>
      </div>
    </div>
  );
}