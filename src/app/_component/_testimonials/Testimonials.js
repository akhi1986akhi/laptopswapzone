// components/Testimonials.js
import React from 'react';

const reviews = [
  {
    initials: "RK",
    name: "Rohan K.",
    grade: "Grade A · MacBook Pro",
    accent: "#B4FF39",
    quote: "Battery health matched the listing exactly. Screen looked untouched.",
  },
  {
    initials: "SP",
    name: "Sneha P.",
    grade: "Grade B · Dell Inspiron",
    accent: "#4C8DFF",
    quote: "Sold my old laptop in two days, payment came through right on schedule.",
  },
  {
    initials: "AV",
    name: "Arjun V.",
    grade: "Grade C · ThinkPad",
    accent: "#FFD166",
    quote: "Wear was exactly as described, and it saved me a lot over new pricing.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 md:py-24 bg-[#0A0E17]">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF]">
              // VERIFIED_BUYERS
            </span>
            <h2 className="font-display mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[#F5F7FA]">
              Condition as described, every time
            </h2>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-semibold text-[#F5F7FA]">4.8</span>
            <span className="font-mono text-xs tracking-[0.1em] text-[#8992A9]">/ 5 · 2,100+ ORDERS</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="bg-[#10141F] border border-[#232838] p-6 flex flex-col"
              style={{ clipPath: 'polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%)' }}
            >
              <p className="text-[#F5F7FA] text-base leading-relaxed mb-6">
                &ldquo;{r.quote}&rdquo;
              </p>
              <div className="mt-auto flex items-center gap-3 pt-5 border-t border-[#232838]">
                <span
                  className="font-mono text-xs font-semibold w-9 h-9 flex items-center justify-center border"
                  style={{ borderColor: r.accent, color: r.accent }}
                >
                  {r.initials}
                </span>
                <div>
                  <p className="text-sm text-[#F5F7FA] font-medium">{r.name}</p>
                  <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9]">{r.grade}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;