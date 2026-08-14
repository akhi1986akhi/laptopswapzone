// components/FAQ.js
"use client";
import React, { useState } from 'react';

const faqs = [
  {
    q: "What's the difference between used and refurbished?",
    a: "Used means sold as-is after inspection. Refurbished means we've replaced or repaired parts (battery, keyboard, etc.) to bring it up to the listed grade before selling.",
  },
  {
    q: "How is battery health measured?",
    a: "We run a diagnostic cycle count check on every unit and list the result as a percentage of original capacity — not an estimate.",
  },
  {
    q: "What happens if the laptop isn't as described?",
    a: "You have 30 days to return it for a full refund, no restocking fee, regardless of reason.",
  },
  {
    q: "How fast do I get paid when I sell?",
    a: "Within 48 hours of the unit passing inspection at our facility, direct to your bank account.",
  },
  {
    q: "Do I need to wipe my data before selling?",
    a: "No — we securely wipe every device as part of the inspection process, following data-erasure standards.",
  },
];

const FAQItem = ({ q, a, index, isOpen, onClick }) => (
  <div className="border-b border-[#232838]">
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between gap-6 py-6 text-left"
    >
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs text-[#4C8DFF]">{String(index + 1).padStart(2, '0')}</span>
        <span className="font-display text-base md:text-lg font-medium text-[#F5F7FA]">{q}</span>
      </div>
      <span
        className="font-mono text-xl text-[#8992A9] shrink-0 transition-transform duration-300"
        style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
      >
        +
      </span>
    </button>
    <div
      className="overflow-hidden transition-all duration-300"
      style={{ maxHeight: isOpen ? '200px' : '0px' }}
    >
      <p className="text-sm text-[#8992A9] leading-relaxed pb-6 pl-9 max-w-2xl">{a}</p>
    </div>
  </div>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-16 md:py-24 bg-[#060810]">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF]">
            // FAQ
          </span>
          <h2 className="font-display mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[#F5F7FA]">
            Common questions
          </h2>
        </div>

        <div>
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.q}
              index={i}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;