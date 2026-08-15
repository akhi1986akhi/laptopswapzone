// src/components/dashboard/SellerOverview.js
export default function SellerOverview() {
  return (
    <div>
      <span className="font-mono text-xs tracking-[0.25em] text-[#B4FF39]">// SELLER_OVERVIEW</span>
      <h1 className="font-display text-2xl md:text-3xl font-semibold text-[#F5F7FA] mt-2 mb-8">Your account</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-[#10141F] border border-[#232838] p-6">
          <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mb-2">DEVICES_LISTED</p>
          <p className="font-display text-2xl font-semibold text-[#F5F7FA]">3</p>
        </div>
        <div className="bg-[#10141F] border border-[#232838] p-6">
          <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mb-2">IN_INSPECTION</p>
          <p className="font-display text-2xl font-semibold text-[#F5F7FA]">1</p>
        </div>
        <div className="bg-[#10141F] border border-[#232838] p-6">
          <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mb-2">TOTAL_EARNED</p>
          <p className="font-display text-2xl font-semibold text-[#B4FF39]">$1,240</p>
        </div>
      </div>
    </div>
  );
}