// components/laptops/ProductGrid.js
"use client";
import React from 'react';

const gradeAccents = { A: "#B4FF39", B: "#4C8DFF", C: "#FFD166", New: "#A78BFA" };

function ProductCard({ product, onBuyClick }) {
  const accent = gradeAccents[product.grade] || "#4C8DFF";

  return (
    <div
      className="group relative h-full flex flex-col overflow-hidden bg-[#10141F] border border-[#232838] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
      style={{ '--accent': accent, clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)' }}
    >
      <div className="flex items-center justify-between px-4 pt-4">
        <span className="font-mono text-[10px] tracking-[0.18em] text-[#8992A9]">{product.sku}</span>
        <span
          className="font-display text-xs font-semibold w-5 h-5 flex items-center justify-center border"
          style={{ borderColor: accent, color: accent }}
          title={`Grade ${product.grade}`}
        >
          {product.grade === "New" ? "N" : product.grade}
        </span>
      </div>

      <div className="mt-3 px-4">
        <div className="relative w-full h-48 overflow-hidden bg-[#0A0E17] border border-[#1A1F2E]">
          <img
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            src={product.image}
            alt={product.title}
          />
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="font-mono text-[10px] tracking-[0.1em] px-2 py-1 border border-[#232838] text-[#8992A9]">
            {product.brand.toUpperCase()}
          </span>
          <span className="font-mono text-[10px] tracking-[0.1em] px-2 py-1 border border-[#232838] text-[#8992A9]">
            {product.ram}
          </span>
        </div>

        <h3 className="font-display text-base font-semibold text-[#F5F7FA] tracking-tight">
          {product.title}
        </h3>

        <p className="font-mono text-xl text-[#F5F7FA] mt-2 mb-5">
          ${product.price.toFixed(2)}
        </p>

        <button
          onClick={() => onBuyClick(product.id)}
          className="mt-auto flex items-center justify-between w-full border px-4 py-2.5 text-sm font-medium text-[#F5F7FA] transition-all duration-300"
          style={{ borderColor: "#232838" }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = accent)}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#232838")}
        >
          Buy now
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function ProductGrid({ products, onBuyClick }) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 border border-dashed border-[#232838]">
        <span className="font-mono text-xs tracking-[0.15em] text-[#8992A9]">NO_RESULTS</span>
        <p className="text-sm text-[#8992A9] mt-2">No laptops match your filters — try clearing some.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onBuyClick={onBuyClick} />
      ))}
    </div>
  );
}