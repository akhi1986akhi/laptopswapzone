// src/components/dashboard/AdminOverview.js
const stats = [
  { code: "01", label: "TOTAL_USERS", value: "1,240" },
  { code: "02", label: "ACTIVE_LISTINGS", value: "312" },
  { code: "03", label: "PENDING_PAYOUTS", value: "18" },
  { code: "04", label: "ORDERS_TODAY", value: "47" },
];

export default function AdminOverview() {
  return (
    <div>
      <span className="font-mono text-xs tracking-[0.25em] text-[#FF6B6B]">// ADMIN_OVERVIEW</span>
      <h1 className="font-display text-2xl md:text-3xl font-semibold text-[#F5F7FA] mt-2 mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s) => (
          <div key={s.code} className="bg-[#10141F] border border-[#232838] p-6">
            <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mb-2">{s.label}</p>
            <p className="font-display text-2xl font-semibold text-[#F5F7FA]">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}