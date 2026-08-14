// components/Navbar.js
"use client";
import { useState } from 'react';

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/laptops" },
  { label: "Brands", href: "/brands" },
  { label: "Deals", href: "/deals" },
  { label: "Support", href: "/support" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-[#060810]/95 backdrop-blur-sm border-b border-[#232838] fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <span className="font-display text-xl font-semibold text-[#F5F7FA] tracking-tight">
              TechLaptops
            </span>
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4C8DFF] opacity-50" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4C8DFF]" />
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono text-xs tracking-[0.1em] text-[#8992A9] hover:text-[#F5F7FA] px-3 py-2 transition-colors duration-200"
              >
                {link.label.toUpperCase()}
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-1">
            {/* Sell CTA — desktop only, distinct from nav links */}
            <a
              href="/sell"
              className="hidden md:inline-flex items-center font-mono text-xs tracking-[0.1em] px-4 py-2 border border-[#232838] text-[#B4FF39] hover:border-[#B4FF39] transition-colors duration-200 mr-2"
            >
              SELL_YOUR_LAPTOP
            </a>

            {/* Search */}
            <button
              aria-label="Search"
              className="p-2 text-[#8992A9] hover:text-[#4C8DFF] transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-[#4C8DFF]"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Account */}
            <button
              aria-label="Account"
              className="p-2 text-[#8992A9] hover:text-[#4C8DFF] transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-[#4C8DFF]"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>

            {/* Cart */}
            <button
              aria-label="Cart, 3 items"
              className="relative p-2 text-[#8992A9] hover:text-[#4C8DFF] transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-[#4C8DFF]"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute top-0.5 right-0.5 bg-[#4C8DFF] text-[#060810] rounded-full text-[10px] font-mono font-semibold w-4 h-4 flex items-center justify-center">
                3
              </span>
            </button>

            {/* Mobile menu toggle */}
            <button
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="ml-1 md:hidden p-2 text-[#8992A9] hover:text-[#4C8DFF] transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-[#4C8DFF]"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300 border-t border-[#232838]"
        style={{ maxHeight: mobileOpen ? '400px' : '0px' }}
      >
        <div className="px-4 pt-3 pb-5 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block font-mono text-xs tracking-[0.1em] text-[#8992A9] hover:text-[#F5F7FA] py-3 border-b border-[#161B2B]"
            >
              {link.label.toUpperCase()}
            </a>
          ))}
          <a
            href="/sell"
            className="block font-mono text-xs tracking-[0.1em] text-[#B4FF39] py-3"
          >
            SELL_YOUR_LAPTOP →
          </a>
        </div>
      </div>
    </nav>
  );
}