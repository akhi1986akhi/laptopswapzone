// components/policy/LegalLayout.js
"use client";
import React, { useState } from 'react';

export default function LegalLayout({ label, title, lastUpdated, sections }) {
  const [activeId, setActiveId] = useState(sections[0]?.id);

  const scrollTo = (id) => {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <div className="border-b border-[#232838] pt-24 pb-10 md:pt-28 md:pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-4">
            <a href="/" className="font-mono text-[11px] tracking-[0.1em] text-[#8992A9] hover:text-[#4C8DFF] transition-colors duration-200">HOME</a>
            <span className="font-mono text-[11px] text-[#5A6178]">/</span>
            <span className="font-mono text-[11px] tracking-[0.1em] text-[#F5F7FA]">{label}</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F5F7FA]">{title}</h1>
          <p className="font-mono text-[11px] tracking-[0.1em] text-[#8992A9] mt-3">LAST_UPDATED: {lastUpdated}</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12">
          {/* Sticky TOC */}
          <nav className="hidden lg:block">
            <div className="sticky top-24 space-y-1">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => scrollTo(s.id)}
                  className="block text-left w-full font-mono text-[11px] tracking-[0.05em] py-2 border-l-2 pl-3 transition-colors duration-200"
                  style={{
                    borderColor: activeId === s.id ? "#4C8DFF" : "#232838",
                    color: activeId === s.id ? "#F5F7FA" : "#8992A9",
                  }}
                >
                  {s.heading}
                </button>
              ))}
            </div>
          </nav>

          {/* Content */}
          <div className="max-w-2xl">
            {sections.map((s) => (
              <div key={s.id} id={s.id} className="mb-12 scroll-mt-24">
                <h2 className="font-display text-xl font-semibold text-[#F5F7FA] mb-4">{s.heading}</h2>
                <div className="text-sm text-[#8992A9] leading-relaxed space-y-4">
                  {s.body.map((para, i) => <p key={i}>{para}</p>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}