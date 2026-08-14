// components/SellYourLaptop.js
"use client";
import React, { useState } from 'react';

const brands = ["Apple", "Dell", "HP", "Lenovo", "Asus"];
const conditions = [
  { key: "excellent", label: "Excellent", multiplier: 0.75 },
  { key: "good", label: "Good", multiplier: 0.6 },
  { key: "fair", label: "Fair", multiplier: 0.4 },
];

// Placeholder base values per brand — swap for a real pricing lookup later
const baseValues = {
  Apple: 900,
  Dell: 550,
  HP: 500,
  Lenovo: 480,
  Asus: 460,
};

const SellYourLaptop = () => {
  const [brand, setBrand] = useState(brands[0]);
  const [condition, setCondition] = useState(conditions[1].key);
  const [showEstimate, setShowEstimate] = useState(false);

  const selectedCondition = conditions.find((c) => c.key === condition);
  const estimate = Math.round(baseValues[brand] * selectedCondition.multiplier);

  const handleGetQuote = () => setShowEstimate(true);

  return (
    <section className="py-16 md:py-24 bg-[#4C8DFF] relative overflow-hidden">
      {/* faint grid texture for hardware feel */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(#060810 1px, transparent 1px), linear-gradient(90deg, #060810 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: pitch */}
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#060810]/70">
              // SELL_YOUR_LAPTOP
            </span>
            <h2 className="font-display mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[#060810] leading-[1.1]">
              Turn your old laptop into instant cash
            </h2>
            <p className="text-[#060810]/80 text-base md:text-lg mt-4 max-w-md">
              Get a price in seconds, ship it free, get paid within 48 hours
              of inspection. No lowballing after the fact.
            </p>

            <div className="mt-8 flex items-center gap-8">
              <div>
                <p className="font-mono text-2xl font-semibold text-[#060810]">48h</p>
                <p className="font-mono text-[11px] tracking-[0.1em] text-[#060810]/70">
                  AVG_PAYOUT_TIME
                </p>
              </div>
              <div className="h-8 w-px bg-[#060810]/20" />
              <div>
                <p className="font-mono text-2xl font-semibold text-[#060810]">Free</p>
                <p className="font-mono text-[11px] tracking-[0.1em] text-[#060810]/70">
                  SHIPPING_LABEL
                </p>
              </div>
            </div>
          </div>

          {/* Right: mini quote form */}
          <div
            className="bg-[#060810] border border-[#232838] p-6 md:p-8"
            style={{ clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)' }}
          >
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#8992A9]">
              QUICK_QUOTE
            </span>

            {/* Brand select */}
            <div className="mt-5">
              <label className="block text-sm text-[#F5F7FA] mb-2">Brand</label>
              <div className="grid grid-cols-3 gap-2">
                {brands.map((b) => (
                  <button
                    key={b}
                    onClick={() => {
                      setBrand(b);
                      setShowEstimate(false);
                    }}
                    className="font-mono text-xs tracking-[0.05em] px-3 py-2.5 border transition-all duration-200"
                    style={{
                      borderColor: brand === b ? "#4C8DFF" : "#232838",
                      color: brand === b ? "#4C8DFF" : "#8992A9",
                    }}
                  >
                    {b.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Condition select */}
            <div className="mt-5">
              <label className="block text-sm text-[#F5F7FA] mb-2">Condition</label>
              <div className="grid grid-cols-3 gap-2">
                {conditions.map((c) => (
                  <button
                    key={c.key}
                    onClick={() => {
                      setCondition(c.key);
                      setShowEstimate(false);
                    }}
                    className="font-mono text-xs tracking-[0.05em] px-3 py-2.5 border transition-all duration-200"
                    style={{
                      borderColor: condition === c.key ? "#4C8DFF" : "#232838",
                      color: condition === c.key ? "#4C8DFF" : "#8992A9",
                    }}
                  >
                    {c.label.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA / estimate */}
            <div className="mt-6 pt-6 border-t border-[#232838]">
              {!showEstimate ? (
                <button
                  onClick={handleGetQuote}
                  className="w-full bg-[#4C8DFF] hover:bg-[#3A7AE8] text-[#060810] px-6 py-3.5 text-base font-semibold transition-all duration-300"
                >
                  Get instant estimate
                </button>
              ) : (
                <div>
                  <p className="font-mono text-[11px] tracking-[0.1em] text-[#8992A9] mb-1">
                    ESTIMATED_VALUE
                  </p>
                  <p className="font-display text-4xl font-semibold text-[#F5F7FA] mb-4">
                    ${estimate}
                  </p>
                  <a
                    href="/sell"
                    className="block text-center w-full bg-[#4C8DFF] hover:bg-[#3A7AE8] text-[#060810] px-6 py-3.5 text-base font-semibold transition-all duration-300"
                  >
                    Start selling
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SellYourLaptop;