// components/brands/BrandFAQ.js
"use client";
import React, { useState } from 'react';

export default function BrandFAQ({ brand }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-16 md:py-20 bg-[#0A0E17] border-t border-[#232838] mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs tracking-[0.25em]" style={{ color: brand.accent }}>
          // {brand.name.toUpperCase()}_FAQ
        </span>
        <h2 className="font-display mt-3 text-2xl md:text-3xl font-semibold tracking-tight text-[#F5F7FA] mb-8">
          Questions specific to {brand.name}
        </h2>

        <div>
          {brand.faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.q} className="border-b border-[#232838]">
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="font-display text-base font-medium text-[#F5F7FA]">{faq.q}</span>
                  <span
                    className="font-mono text-xl text-[#8992A9] shrink-0 transition-transform duration-300"
                    style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                  >
                    +
                  </span>
                </button>
                <div className="overflow-hidden transition-all duration-300" style={{ maxHeight: isOpen ? '200px' : '0px' }}>
                  <p className="text-sm text-[#8992A9] leading-relaxed pb-5 max-w-2xl">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}