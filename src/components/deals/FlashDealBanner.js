"use client";
import React, { useState, useEffect } from 'react';

function getTimeLeft(targetDate) {
  const diff = Math.max(0, targetDate - Date.now());
  return {
    hours: Math.floor(diff / (1000 * 60 * 60)),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function FlashDealBanner() {
  const [targetDate, setTargetDate] = useState(null);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Deals reset at midnight — replace with a real deal-end timestamp from your backend
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    setTargetDate(midnight);
  }, []);

  useEffect(() => {
    if (!targetDate) return;

    setTimeLeft(getTimeLeft(targetDate));

    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section className="bg-[#1A0E12] border-b border-[#3A1520]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6B6B] opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF6B6B]" />
            </span>
            <span className="font-mono text-xs tracking-[0.15em] text-[#FF6B6B]">
              PRICES_RESET_IN
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono">
            {[
              { value: timeLeft.hours, label: "HRS" },
              { value: timeLeft.minutes, label: "MIN" },
              { value: timeLeft.seconds, label: "SEC" },
            ].map((unit, i) => (
              <React.Fragment key={unit.label}>
                <div className="flex flex-col items-center bg-[#10141F] border border-[#3A1520] px-3 py-1.5 min-w-[52px]">
                  <span className="text-lg font-semibold text-[#F5F7FA]">{pad(unit.value)}</span>
                  <span className="text-[9px] tracking-[0.1em] text-[#8992A9]">{unit.label}</span>
                </div>
                {i < 2 && <span className="text-[#3A1520] text-lg">:</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}