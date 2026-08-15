// components/sell/QuoteWizard.js
"use client";
import React, { useState } from 'react';

const brands = ["Apple", "Dell", "HP", "Lenovo", "Asus", "Acer"];

const modelsByBrand = {
  Apple: ["MacBook Air", "MacBook Pro 13\"", "MacBook Pro 14\"/16\""],
  Dell: ["Inspiron", "XPS", "Latitude"],
  HP: ["Pavilion", "EliteBook", "Spectre"],
  Lenovo: ["ThinkPad", "IdeaPad", "Legion"],
  Asus: ["ZenBook", "VivoBook", "ROG"],
  Acer: ["Aspire", "Swift", "Predator"],
};

const ramOptions = ["8GB", "16GB", "32GB"];

const conditions = [
  { key: "excellent", label: "Excellent", desc: "No visible wear, works perfectly", multiplier: 0.75 },
  { key: "good", label: "Good", desc: "Light scuffs, works perfectly", multiplier: 0.6 },
  { key: "fair", label: "Fair", desc: "Visible wear, still works fine", multiplier: 0.42 },
  { key: "not-working", label: "Not working", desc: "Won't turn on or has a major fault", multiplier: 0.18 },
];

const baseValues = {
  Apple: 900, Dell: 550, HP: 500, Lenovo: 480, Asus: 460, Acer: 400,
};

const ramMultiplier = { "8GB": 0.85, "16GB": 1, "32GB": 1.25 };

const steps = ["Brand & model", "Specs", "Condition", "Your estimate"];

export default function QuoteWizard() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ brand: "", model: "", ram: "16GB", condition: "" });
  const [contact, setContact] = useState({ name: "", email: "" });
  const [requested, setRequested] = useState(false);

  const canProceed = () => {
    if (step === 0) return form.brand && form.model;
    if (step === 1) return form.ram;
    if (step === 2) return form.condition;
    return true;
  };

  const goNext = () => canProceed() && setStep((s) => Math.min(s + 1, steps.length - 1));
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const selectedCondition = conditions.find((c) => c.key === form.condition);
  const estimate = form.brand && selectedCondition
    ? Math.round(baseValues[form.brand] * selectedCondition.multiplier * ramMultiplier[form.ram])
    : 0;

  const handleRequestPickup = (e) => {
    e.preventDefault();
    setRequested(true);
  };

  return (
    <section className="py-16 md:py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* progress */}
        <div className="flex items-center gap-2 mb-10">
          {steps.map((label, i) => (
            <div key={label} className="flex items-center gap-2 flex-1">
              <div
                className="h-1 flex-1 transition-colors duration-300"
                style={{ backgroundColor: i <= step ? "#B4FF39" : "#232838" }}
              />
            </div>
          ))}
        </div>
        <p className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9] mb-8">
          STEP_{step + 1}/{steps.length} — {steps[step].toUpperCase()}
        </p>

        <div
          className="bg-[#10141F] border border-[#232838] p-6 md:p-8"
          style={{ clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)' }}
        >
          {/* Step 0: Brand & model */}
          {step === 0 && (
            <div>
              <label className="block text-sm text-[#F5F7FA] mb-3">Brand</label>
              <div className="grid grid-cols-3 gap-2 mb-6">
                {brands.map((b) => (
                  <button
                    key={b}
                    onClick={() => setForm((f) => ({ ...f, brand: b, model: "" }))}
                    className="font-mono text-xs tracking-[0.05em] px-3 py-2.5 border transition-all duration-200"
                    style={{
                      borderColor: form.brand === b ? "#B4FF39" : "#232838",
                      color: form.brand === b ? "#B4FF39" : "#8992A9",
                    }}
                  >
                    {b.toUpperCase()}
                  </button>
                ))}
              </div>

              {form.brand && (
                <>
                  <label className="block text-sm text-[#F5F7FA] mb-3">Model</label>
                  <div className="grid grid-cols-1 gap-2">
                    {modelsByBrand[form.brand].map((m) => (
                      <button
                        key={m}
                        onClick={() => setForm((f) => ({ ...f, model: m }))}
                        className="text-left font-mono text-xs tracking-[0.05em] px-4 py-3 border transition-all duration-200"
                        style={{
                          borderColor: form.model === m ? "#B4FF39" : "#232838",
                          color: form.model === m ? "#B4FF39" : "#8992A9",
                        }}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Step 1: Specs */}
          {step === 1 && (
            <div>
              <label className="block text-sm text-[#F5F7FA] mb-3">RAM</label>
              <div className="grid grid-cols-3 gap-2">
                {ramOptions.map((r) => (
                  <button
                    key={r}
                    onClick={() => setForm((f) => ({ ...f, ram: r }))}
                    className="font-mono text-xs tracking-[0.05em] px-3 py-3 border transition-all duration-200"
                    style={{
                      borderColor: form.ram === r ? "#B4FF39" : "#232838",
                      color: form.ram === r ? "#B4FF39" : "#8992A9",
                    }}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#5A6178] mt-4">
                Not sure? Check "About this Mac" or Windows System Info — we'll verify it during inspection either way.
              </p>
            </div>
          )}

          {/* Step 2: Condition */}
          {step === 2 && (
            <div className="space-y-2">
              {conditions.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setForm((f) => ({ ...f, condition: c.key }))}
                  className="w-full text-left flex items-center justify-between px-4 py-3.5 border transition-all duration-200"
                  style={{
                    borderColor: form.condition === c.key ? "#B4FF39" : "#232838",
                    backgroundColor: form.condition === c.key ? "#B4FF3914" : "transparent",
                  }}
                >
                  <div>
                    <p className="text-sm text-[#F5F7FA] font-medium">{c.label}</p>
                    <p className="text-xs text-[#8992A9] mt-0.5">{c.desc}</p>
                  </div>
                  {form.condition === c.key && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B4FF39" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Step 3: Estimate + contact */}
          {step === 3 && (
            <div>
              <p className="font-mono text-[11px] tracking-[0.1em] text-[#8992A9] mb-1">
                {form.brand.toUpperCase()} {form.model.toUpperCase()} · {form.ram} · {selectedCondition?.label.toUpperCase()}
              </p>
              <p className="font-display text-4xl md:text-5xl font-semibold text-[#F5F7FA] mb-1">
                ${estimate}
              </p>
              <p className="text-xs text-[#5A6178] mb-8">
                Final offer confirmed after free inspection — usually within ±5% of this estimate.
              </p>

              {requested ? (
                <div className="bg-[#0A0E17] border border-[#B4FF39] p-6 text-center">
                  <p className="font-mono text-xs tracking-[0.15em] text-[#B4FF39] mb-2">PICKUP_REQUESTED</p>
                  <p className="text-sm text-[#8992A9]">
                    Check your email for a prepaid shipping label — we'll send it within the hour.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRequestPickup} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      required
                      type="text"
                      placeholder="Full name"
                      value={contact.name}
                      onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))}
                      className="px-4 py-3 bg-[#0A0E17] text-[#F5F7FA] text-sm border border-[#232838] focus:border-[#B4FF39] focus:outline-none placeholder:text-[#5A6178]"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email address"
                      value={contact.email}
                      onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
                      className="px-4 py-3 bg-[#0A0E17] text-[#F5F7FA] text-sm border border-[#232838] focus:border-[#B4FF39] focus:outline-none placeholder:text-[#5A6178]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#B4FF39] hover:bg-[#9FE828] text-[#060810] px-6 py-3.5 text-sm font-semibold transition-colors duration-200"
                  >
                    Get free shipping label
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* nav buttons */}
        {!(step === 3 && requested) && (
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={goBack}
              disabled={step === 0}
              className="font-mono text-xs tracking-[0.1em] text-[#8992A9] hover:text-[#F5F7FA] disabled:opacity-0 transition-colors duration-200"
            >
              ← BACK
            </button>
            {step < 3 && (
              <button
                onClick={goNext}
                disabled={!canProceed()}
                className="font-mono text-xs tracking-[0.1em] px-5 py-2.5 border transition-colors duration-200 disabled:opacity-30"
                style={{ borderColor: "#B4FF39", color: "#B4FF39" }}
              >
                CONTINUE →
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}