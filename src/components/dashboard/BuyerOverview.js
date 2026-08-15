// src/components/dashboard/BuyerOverview.js
export default function BuyerOverview() {
  return (
    <div>
      <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF]">// BUYER_OVERVIEW</span>
      <h1 className="font-display text-2xl md:text-3xl font-semibold text-[#F5F7FA] mt-2 mb-8">Your account</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-[#10141F] border border-[#232838] p-6">
          <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mb-2">ACTIVE_ORDERS</p>
          <p className="font-display text-2xl font-semibold text-[#F5F7FA]">2</p>
        </div>
        <div className="bg-[#10141F] border border-[#232838] p-6">
          <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mb-2">SAVED_ITEMS</p>
          <p className="font-display text-2xl font-semibold text-[#F5F7FA]">5</p>
        </div>
        <div className="bg-[#10141F] border border-[#232838] p-6">
          <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mb-2">WARRANTY_ACTIVE</p>
          <p className="font-display text-2xl font-semibold text-[#B4FF39]">1</p>
        </div>
      </div>
    </div>
  );
}