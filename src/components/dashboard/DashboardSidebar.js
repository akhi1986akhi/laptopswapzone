// src/components/dashboard/DashboardSidebar.js
"use client";
import { useRouter } from 'next/navigation';

const roleConfig = {
  admin: {
    accent: "#FF6B6B",
    panelLabel: "ADMIN_PANEL",
    links: [
      { label: "Overview", href: "/dashboard" },
      { label: "Listings", href: "/dashboard/listings" },
      { label: "Users", href: "/dashboard/users" },
      { label: "Orders", href: "/dashboard/orders" },
      { label: "Payouts", href: "/dashboard/payouts" },
    ],
  },
  buyer: {
    accent: "#4C8DFF",
    panelLabel: "BUYER_PANEL",
    links: [
      { label: "Overview", href: "/dashboard" },
      { label: "My Orders", href: "/dashboard/orders" },
      { label: "Saved Items", href: "/dashboard/saved" },
      { label: "Account", href: "/dashboard/account" },
    ],
  },
  seller: {
    accent: "#B4FF39",
    panelLabel: "SELLER_PANEL",
    links: [
      { label: "Overview", href: "/dashboard" },
      { label: "My Listings", href: "/dashboard/listings" },
      { label: "Payouts", href: "/dashboard/payouts" },
      { label: "Account", href: "/dashboard/account" },
    ],
  },
};

export default function DashboardSidebar({ user, role }) {
  const router = useRouter();
  const config = roleConfig[role] || roleConfig.buyer;

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  return (
    <aside className="w-64 shrink-0 border-r border-[#232838] p-6 hidden md:flex flex-col">
      <div className="mb-10">
        <span className="font-display text-lg font-semibold text-[#F5F7FA]">TechLaptops</span>
        <p className="font-mono text-[10px] tracking-[0.15em] mt-1" style={{ color: config.accent }}>
          {config.panelLabel}
        </p>
      </div>

      <nav className="flex-1 space-y-1">
        {config.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="block font-mono text-xs tracking-[0.05em] text-[#8992A9] hover:text-[#F5F7FA] px-3 py-2.5 border-l-2 border-transparent transition-all duration-200"
            style={{ '--hover-accent': config.accent }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = config.accent)}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "transparent")}
          >
            {link.label.toUpperCase()}
          </a>
        ))}
      </nav>

      <div className="pt-6 border-t border-[#232838]">
        <p className="text-sm text-[#F5F7FA] truncate">{user.name}</p>
        <p className="text-xs text-[#8992A9] truncate mb-4">{user.email}</p>
        <button
          onClick={handleLogout}
          className="font-mono text-[11px] tracking-[0.1em] text-[#FF6B6B] hover:text-[#F5F7FA] transition-colors duration-200"
        >
          LOG_OUT →
        </button>
      </div>
    </aside>
  );
}