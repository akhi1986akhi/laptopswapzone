// components/laptops/SortBar.js
"use client";
import React from 'react';

const sortOptions = [
  { key: "relevance", label: "Relevance" },
  { key: "price-low", label: "Price: Low to High" },
  { key: "price-high", label: "Price: High to Low" },
  { key: "newest", label: "Newest first" },
];

export default function SortBar({ resultCount, totalCount, sortBy, onSortChange, onOpenMobileFilters }) {
  return (
    <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-[#232838]">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileFilters}
          className="lg:hidden flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-[#F5F7FA] border border-[#232838] px-3 py-2"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6h16M7 12h10M10 18h4" />
          </svg>
          FILTERS
        </button>
        <p className="font-mono text-xs tracking-[0.1em] text-[#8992A9]">
          SHOWING {resultCount} / {totalCount}
        </p>
      </div>

      <div className="relative">
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="appearance-none bg-[#10141F] border border-[#232838] text-[#F5F7FA] font-mono text-xs tracking-[0.05em] pl-4 pr-9 py-2.5 focus:outline-none focus:border-[#4C8DFF] cursor-pointer"
        >
          {sortOptions.map((opt) => (
            <option key={opt.key} value={opt.key}>{opt.label}</option>
          ))}
        </select>
        <svg
          className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
          width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#8992A9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  );
}