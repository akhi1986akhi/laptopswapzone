// components/laptops/FilterSidebar.js
"use client";
import React from 'react';

const grades = [
  { key: "A", label: "Excellent", accent: "#B4FF39" },
  { key: "B", label: "Good", accent: "#4C8DFF" },
  { key: "C", label: "Fair", accent: "#FFD166" },
  { key: "New", label: "Brand New", accent: "#A78BFA" },
];

const brands = ["Apple", "Dell", "HP", "Lenovo", "Asus"];
const ramOptions = ["8GB", "16GB", "32GB"];
const priceRanges = [
  { key: "under-300", label: "Under $300" },
  { key: "300-600", label: "$300 – $600" },
  { key: "600-900", label: "$600 – $900" },
  { key: "900-plus", label: "$900+" },
];

function FilterGroup({ title, children }) {
  return (
    <div className="py-6 border-b border-[#232838] first:pt-0 last:border-b-0">
      <h3 className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9] mb-4">{title}</h3>
      {children}
    </div>
  );
}

export default function FilterSidebar({ filters, onToggleGrade, onToggleBrand, onToggleRam, onSetPriceRange, onClearAll }) {
  const hasActiveFilters =
    filters.grades.length > 0 || filters.brands.length > 0 || filters.ram.length > 0 || filters.priceRange;

  return (
    <aside className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-[11px] tracking-[0.15em] text-[#F5F7FA]">FILTERS</span>
        {hasActiveFilters && (
          <button
            onClick={onClearAll}
            className="font-mono text-[11px] tracking-[0.1em] text-[#4C8DFF] hover:text-[#F5F7FA] transition-colors duration-200"
          >
            CLEAR_ALL
          </button>
        )}
      </div>

      <FilterGroup title="CONDITION_GRADE">
        <div className="space-y-2">
          {grades.map((g) => {
            const active = filters.grades.includes(g.key);
            return (
              <button
                key={g.key}
                onClick={() => onToggleGrade(g.key)}
                className="w-full flex items-center justify-between px-3 py-2.5 border transition-all duration-200"
                style={{
                  borderColor: active ? g.accent : "#232838",
                  backgroundColor: active ? `${g.accent}14` : "transparent",
                }}
              >
                <span className="flex items-center gap-2">
                  <span
                    className="font-display text-sm font-semibold w-5 text-center"
                    style={{ color: g.accent }}
                  >
                    {g.key}
                  </span>
                  <span className="text-sm text-[#F5F7FA]">{g.label}</span>
                </span>
                {active && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={g.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="BRAND">
        <div className="space-y-2">
          {brands.map((b) => {
            const active = filters.brands.includes(b);
            return (
              <label key={b} className="flex items-center gap-3 cursor-pointer group">
                <span
                  className="w-4 h-4 border flex items-center justify-center transition-all duration-200 shrink-0"
                  style={{ borderColor: active ? "#4C8DFF" : "#232838" }}
                >
                  {active && (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#4C8DFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  )}
                </span>
                <input type="checkbox" className="hidden" checked={active} onChange={() => onToggleBrand(b)} />
                <span className="text-sm text-[#F5F7FA] group-hover:text-[#4C8DFF] transition-colors duration-200">
                  {b}
                </span>
              </label>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="PRICE_RANGE">
        <div className="space-y-2">
          {priceRanges.map((r) => {
            const active = filters.priceRange === r.key;
            return (
              <button
                key={r.key}
                onClick={() => onSetPriceRange(active ? null : r.key)}
                className="w-full text-left px-3 py-2.5 border font-mono text-xs tracking-[0.05em] transition-all duration-200"
                style={{
                  borderColor: active ? "#4C8DFF" : "#232838",
                  color: active ? "#4C8DFF" : "#8992A9",
                }}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="RAM">
        <div className="flex flex-wrap gap-2">
          {ramOptions.map((r) => {
            const active = filters.ram.includes(r);
            return (
              <button
                key={r}
                onClick={() => onToggleRam(r)}
                className="font-mono text-xs tracking-[0.05em] px-3 py-2 border transition-all duration-200"
                style={{
                  borderColor: active ? "#4C8DFF" : "#232838",
                  color: active ? "#4C8DFF" : "#8992A9",
                }}
              >
                {r}
              </button>
            );
          })}
        </div>
      </FilterGroup>
    </aside>
  );
}