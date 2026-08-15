"use client";
import React, { useState } from 'react';

export default function SupportHeader({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <div className="border-b border-[#232838] pt-24 pb-12 md:pt-28 md:pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF]">
          // SUPPORT
        </span>
        <h1 className="font-display mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[#F5F7FA]">
          How can we help?
        </h1>
        <p className="text-sm text-[#8992A9] mt-3">
          Search common issues, or jump straight to a topic below.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex gap-2 max-w-lg mx-auto">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search battery health, returns, warranty..."
            className="flex-1 px-4 py-3.5 bg-[#10141F] text-[#F5F7FA] text-sm border border-[#232838] focus:border-[#4C8DFF] focus:outline-none placeholder:text-[#5A6178]"
          />
          <button
            type="submit"
            className="bg-[#4C8DFF] hover:bg-[#3A7AE8] text-[#060810] px-6 py-3.5 text-sm font-semibold transition-colors duration-200 shrink-0"
          >
            Search
          </button>
        </form>
      </div>
    </div>
  );
}