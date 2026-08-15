// components/sell/SellFAQ.js
"use client";
import React, { useState } from 'react';

const faqs = [
  { q: "What if my laptop doesn't match the estimate once inspected?", a: "You'll get a revised offer before anything's finalized. If you don't accept it, we'll ship the laptop back to you for free." },
  { q: "How do I ship it?", a: "We email a prepaid shipping label after you request pickup — just print it, box the laptop, and drop it at any courier point." },
  { q: "Is my data safe?", a: "Every device goes through a secure data wipe as part of inspection, regardless of what you did beforehand." },
  { q: "Can I sell a laptop that won't turn on?", a: "Yes — select \"Not working\" as the condition. We still buy non-functional units, just at a lower estimate." },
  { q: "How do I get paid?", a: "Direct bank transfer within 48 hours of your device passing inspection." },
];

export default function SellFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs tracking-[0.25em] text-[#B4FF39]">// SELLING_FAQ</span>
        <h2 className="font-display mt-3 text-2xl md:text-3xl font-semibold tracking-tight text-[#F5F7FA] mb-8">
          Questions about selling
        </h2>

        <div>
          {faqs.map((faq, i) => {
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