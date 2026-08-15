// components/deals/DealsGrid.js
"use client";
import React from 'react';

function StockBar({ stock, totalStock }) {
  const pct = Math.max(6, Math.round((stock / totalStock) * 100));
  const low = stock <= 3;
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-mono text-[10px] tracking-[0.1em]" style={{ color: low ? "#FF6B6B" : "#8992A9" }}>
          {low ? `ONLY ${stock} LEFT` : `${stock} IN STOCK`}
        </span>
      </div>
      <div className="h-1 w-full bg-[#232838]">
        <div
          className="h-1 transition-all duration-300"
          style={{ width: `${pct}%`, backgroundColor: low ? "#FF6B6B" : "#4C8DFF" }}
        />
      </div>
    </div>
  );
}

function DealCard({ deal, onBuyClick }) {
  const discount = Math.round(((deal.originalPrice - deal.price) / deal.originalPrice) * 100);

  return (
    <div
      className="group relative h-full flex flex-col overflow-hidden bg-[#10141F] border border-[#232838] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B6B]"
      style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)' }}
    >
      {/* discount badge */}
      <div className="absolute top-4 left-4 z-10 bg-[#FF6B6B] text-[#060810] font-mono text-xs font-bold px-2.5 py-1">
        -{discount}%
      </div>

      <div className="flex items-center justify-end px-4 pt-4">
        <span className="font-mono text-[10px] tracking-[0.18em] text-[#8992A9]">{deal.sku}</span>
      </div>

      <div className="mt-3 px-4">
        <div className="relative w-full h-48 overflow-hidden bg-[#0A0E17] border border-[#1A1F2E]">
          <img
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            src={deal.image}
            alt={deal.title}
          />
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5">
        <span className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mb-2">
          {deal.brand.toUpperCase()} · GRADE {deal.grade}
        </span>

        <h3 className="font-display text-base font-semibold text-[#F5F7FA] tracking-tight mb-3">
          {deal.title}
        </h3>

        <div className="flex items-baseline gap-2 mb-4">
          <span className="font-mono text-xl text-[#F5F7FA]">${deal.price}</span>
          <span className="font-mono text-sm text-[#5A6178] line-through">${deal.originalPrice}</span>
        </div>

        <div className="mb-5">
          <StockBar stock={deal.stock} totalStock={deal.totalStock} />
        </div>

        <button
          onClick={() => onBuyClick(deal.id)}
          className="mt-auto flex items-center justify-between w-full bg-[#FF6B6B] hover:bg-[#E85555] px-4 py-2.5 text-sm font-semibold text-[#060810] transition-colors duration-300"
        >
          Grab this deal
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#060810" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function DealsGrid({ deals, onBuyClick }) {
  if (deals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 border border-dashed border-[#232838]">
        <span className="font-mono text-xs tracking-[0.15em] text-[#8992A9]">NO_DEALS_LEFT</span>
        <p className="text-sm text-[#8992A9] mt-2">Check back after the reset for new drops.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {deals.map((deal) => (
        <DealCard key={deal.id} deal={deal} onBuyClick={onBuyClick} />
      ))}
    </div>
  );
}