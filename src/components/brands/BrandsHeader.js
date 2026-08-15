// components/brands/BrandsHeader.js
export default function BrandsHeader({ brandCount }) {
  return (
    <div className="border-b border-[#232838] pt-24 pb-8 md:pt-28 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-4">
          <a href="/" className="font-mono text-[11px] tracking-[0.1em] text-[#8992A9] hover:text-[#4C8DFF] transition-colors duration-200">
            HOME
          </a>
          <span className="font-mono text-[11px] text-[#5A6178]">/</span>
          <span className="font-mono text-[11px] tracking-[0.1em] text-[#F5F7FA]">BRANDS</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF]">
              // SHOP_BY_BRAND
            </span>
            <h1 className="font-display mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[#F5F7FA]">
              Every brand, graded the same way
            </h1>
            <p className="text-sm text-[#8992A9] mt-3 max-w-lg">
              Same 30-point inspection and grading system across every manufacturer —
              no brand gets an easier pass.
            </p>
          </div>
          <p className="font-mono text-xs tracking-[0.1em] text-[#8992A9] shrink-0">
            {brandCount} BRANDS_LISTED
          </p>
        </div>
      </div>
    </div>
  );
}