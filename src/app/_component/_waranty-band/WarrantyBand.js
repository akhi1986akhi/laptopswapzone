// components/WarrantyBand.js
import React from 'react';

const points = [
  {
    code: "01",
    title: "6-month warranty",
    description: "Covers hardware faults on every unit, every grade.",
  },
  {
    code: "02",
    title: "30-day returns",
    description: "Not what you expected? Send it back, full refund.",
  },
  {
    code: "03",
    title: "Free diagnostics",
    description: "Battery, screen, and keyboard checked before it ships.",
  },
  {
    code: "04",
    title: "Verified sellers only",
    description: "Every listing traced back to an inspected, ID-checked source.",
  },
];

const WarrantyBand = () => {
  return (
    <section className="py-10 md:py-12 bg-[#0A0E17] border-y border-[#232838]">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {points.map((point, i) => (
            <div
              key={point.code}
              className="flex items-start gap-4 lg:border-l lg:pl-6 first:lg:border-l-0 first:lg:pl-0"
              style={{ borderColor: "#232838" }}
            >
              <span className="font-mono text-xs tracking-[0.1em] text-[#4C8DFF] pt-1">
                {point.code}
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-[#F5F7FA] mb-1">
                  {point.title}
                </h3>
                <p className="text-sm text-[#8992A9] leading-relaxed">
                  {point.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WarrantyBand;