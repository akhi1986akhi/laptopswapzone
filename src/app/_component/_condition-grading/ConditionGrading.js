// components/ConditionGrading.js
"use client";
import React from 'react';

const grades = [
  {
    letter: "A",
    label: "Excellent",
    accent: "#B4FF39",
    description: "Looks and performs like new. Minimal signs of prior use.",
    checks: [
      { label: "Screen", value: "No visible marks" },
      { label: "Body", value: "No dents or scratches" },
      { label: "Battery health", value: "90%+" },
      { label: "Keyboard / trackpad", value: "Full function, no wear" },
    ],
  },
  {
    letter: "B",
    label: "Good",
    accent: "#4C8DFF",
    description: "Light cosmetic wear from normal use. Fully functional.",
    checks: [
      { label: "Screen", value: "Faint hairline scratches" },
      { label: "Body", value: "Minor scuffs, no dents" },
      { label: "Battery health", value: "80–90%" },
      { label: "Keyboard / trackpad", value: "Full function, light key shine" },
    ],
  },
  {
    letter: "C",
    label: "Fair",
    accent: "#FFD166",
    description: "Visible wear throughout. Great value, tested and working.",
    checks: [
      { label: "Screen", value: "Visible scratches, no cracks" },
      { label: "Body", value: "Dents and scuffs present" },
      { label: "Battery health", value: "70–80%" },
      { label: "Keyboard / trackpad", value: "Full function, visible wear" },
    ],
  },
];

const GradeCard = ({ letter, label, accent, description, checks }) => (
  <div
    className="relative flex flex-col h-full bg-[#10141F] border border-[#232838] p-6 md:p-7 transition-all duration-300 hover:border-[var(--accent)]"
    style={{ '--accent': accent, clipPath: 'polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)' }}
  >
    {/* Grade letter + label */}
    <div className="flex items-baseline gap-3 mb-4">
      <span className="font-display text-5xl font-semibold" style={{ color: accent }}>
        {letter}
      </span>
      <span className="font-mono text-xs tracking-[0.2em] text-[#8992A9] uppercase">
        {label}
      </span>
    </div>

    <p className="text-sm text-[#8992A9] leading-relaxed mb-6">{description}</p>

    {/* Checklist */}
    <ul className="mt-auto space-y-3 pt-5 border-t border-[#232838]">
      {checks.map((check) => (
        <li key={check.label} className="flex items-center justify-between gap-4">
          <span className="font-mono text-[11px] tracking-[0.08em] text-[#8992A9]">
            {check.label}
          </span>
          <span className="text-sm text-[#F5F7FA] text-right">{check.value}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ConditionGrading = () => {
  return (
    <section className="py-16 md:py-24 bg-[#060810]">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF]">
              // CONDITION_GRADES
            </span>
            <h2 className="font-display mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[#F5F7FA]">
              Know exactly what you&apos;re buying
            </h2>
          </div>
          <p className="text-[#8992A9] text-sm max-w-sm">
            Every laptop is inspected on 30+ points and graded before listing —
            no surprises when it arrives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {grades.map((grade) => (
            <GradeCard key={grade.letter} {...grade} />
          ))}
        </div>

        {/* Reassurance strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 pt-8 border-t border-[#232838]">
          <span className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9]">
            30-POINT_INSPECTION
          </span>
          <span className="h-3 w-px bg-[#232838]" />
          <span className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9]">
            GRADED_BY_TECHNICIANS
          </span>
          <span className="h-3 w-px bg-[#232838]" />
          <span className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9]">
            CONDITION_AS_DESCRIBED
          </span>
        </div>
      </div>
    </section>
  );
};

export default ConditionGrading;