// components/HowItWorks.js
"use client";
import React, { useState } from 'react';

const flows = {
  buy: {
    label: "Buying",
    accent: "#4C8DFF",
    steps: [
      { title: "Browse graded listings", description: "Filter by brand, budget, and condition grade — A, B, or C." },
      { title: "Check the report", description: "Every listing shows battery health, cosmetic notes, and diagnostics." },
      { title: "Order with cover", description: "6-month warranty and 30-day returns included, no add-on needed." },
      { title: "Delivered, ready to use", description: "Arrives charged, wiped, and set up — just sign in." },
    ],
  },
  sell: {
    label: "Selling",
    accent: "#B4FF39",
    steps: [
      { title: "Get an instant estimate", description: "Enter brand and condition, see a price in seconds." },
      { title: "Ship it free", description: "Prepaid label, drop off at any courier point." },
      { title: "We inspect it", description: "30-point check confirms the grade and final offer." },
      { title: "Get paid in 48h", description: "Bank transfer once inspection is confirmed — no haggling." },
    ],
  },
};

const HowItWorks = () => {
  const [active, setActive] = useState("buy");
  const flow = flows[active];

  return (
    <section className="py-16 md:py-24 bg-[#060810]">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF]">
              // HOW_IT_WORKS
            </span>
            <h2 className="font-display mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[#F5F7FA]">
              Buying or selling, either way it's simple
            </h2>
          </div>

          {/* Flow toggle */}
          <div className="flex border border-[#232838] w-fit">
            {Object.entries(flows).map(([key, f]) => (
              <button
                key={key}
                onClick={() => setActive(key)}
                className="font-mono text-xs tracking-[0.15em] px-5 py-3 transition-all duration-200"
                style={{
                  color: active === key ? "#060810" : "#8992A9",
                  backgroundColor: active === key ? f.accent : "transparent",
                }}
              >
                {f.label.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {flow.steps.map((step, i) => (
            <div
              key={step.title}
              className="relative bg-[#10141F] border border-[#232838] p-6 flex flex-col"
              style={{ clipPath: 'polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%)' }}
            >
              <span
                className="font-display text-3xl font-semibold mb-4"
                style={{ color: flow.accent }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-base font-semibold text-[#F5F7FA] mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-[#8992A9] leading-relaxed">{step.description}</p>

              {i < flow.steps.length - 1 && (
                <span className="hidden lg:block absolute top-6 -right-3 text-[#232838] font-mono text-xl">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;