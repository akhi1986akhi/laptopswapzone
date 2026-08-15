// components/support/ContactForm.js
"use client";
import React, { useState } from 'react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF]">
          // OPEN_A_TICKET
        </span>
        <h2 className="font-display mt-3 text-2xl md:text-3xl font-semibold tracking-tight text-[#F5F7FA] mb-8">
          Still stuck? Send us the details
        </h2>

        {submitted ? (
          <div className="bg-[#10141F] border border-[#B4FF39] p-8 text-center">
            <p className="font-mono text-xs tracking-[0.15em] text-[#B4FF39] mb-2">TICKET_SUBMITTED</p>
            <p className="text-sm text-[#8992A9]">We&apos;ll reply to your email within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-[11px] tracking-[0.1em] text-[#8992A9] mb-2">NAME</label>
                <input
                  required
                  type="text"
                  className="w-full px-4 py-3 bg-[#10141F] text-[#F5F7FA] text-sm border border-[#232838] focus:border-[#4C8DFF] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] tracking-[0.1em] text-[#8992A9] mb-2">EMAIL</label>
                <input
                  required
                  type="email"
                  className="w-full px-4 py-3 bg-[#10141F] text-[#F5F7FA] text-sm border border-[#232838] focus:border-[#4C8DFF] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] tracking-[0.1em] text-[#8992A9] mb-2">TOPIC</label>
              <select
                required
                defaultValue=""
                className="w-full appearance-none px-4 py-3 bg-[#10141F] text-[#F5F7FA] text-sm border border-[#232838] focus:border-[#4C8DFF] focus:outline-none"
              >
                <option value="" disabled>Select a topic</option>
                <option>Orders & Shipping</option>
                <option>Returns & Warranty</option>
                <option>Condition & Grading</option>
                <option>Selling a Laptop</option>
                <option>Account & Payments</option>
                <option>Something Else</option>
              </select>
            </div>

            <div>
              <label className="block font-mono text-[11px] tracking-[0.1em] text-[#8992A9] mb-2">ORDER_ID (OPTIONAL)</label>
              <input
                type="text"
                placeholder="e.g. SKU/00234"
                className="w-full px-4 py-3 bg-[#10141F] text-[#F5F7FA] text-sm border border-[#232838] focus:border-[#4C8DFF] focus:outline-none placeholder:text-[#5A6178]"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] tracking-[0.1em] text-[#8992A9] mb-2">MESSAGE</label>
              <textarea
                required
                rows={5}
                className="w-full px-4 py-3 bg-[#10141F] text-[#F5F7FA] text-sm border border-[#232838] focus:border-[#4C8DFF] focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="bg-[#4C8DFF] hover:bg-[#3A7AE8] text-[#060810] px-6 py-3.5 text-sm font-semibold transition-colors duration-200 w-full sm:w-auto"
            >
              Submit ticket
            </button>
          </form>
        )}
      </div>
    </section>
  );
}