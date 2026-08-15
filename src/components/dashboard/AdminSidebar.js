// components/dashboard/AdminSidebar.js
"use client";
import { useRouter } from 'next/navigation';

const links = [
  { label: "Overview", href: "/admin/dashboard" },
  { label: "Listings", href: "/admin/listings" },
  { label: "Users", href: "/admin/users" },
  { label: "Orders", href: "/admin/orders" },
  { label: "Payouts", href: "/admin/payouts" },
];

export default function AdminSidebar({ user }) {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  return (
    <aside className="w-64 shrink-0 border-r border-[#232838] p-6 hidden md:flex flex-col">
      <div className="mb-10">
        <span className="font-display text-lg font-semibold text-[#F5F7FA]">TechLaptops</span>
        <p className="font-mono text-[10px] tracking-[0.15em] text-[#FF6B6B] mt-1">ADMIN_PANEL</p>
      </div>

      <nav className="flex-1 space-y-1">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="block font-mono text-xs tracking-[0.05em] text-[#8992A9] hover:text-[#F5F7FA] px-3 py-2.5 border-l-2 border-transparent hover:border-[#FF6B6B] transition-all duration-200"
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