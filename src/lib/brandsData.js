// lib/brandsData.js
export const brandsData = {
  apple: {
    name: "Apple",
    tagline: "MacBooks, inspected and graded — not just wiped and resold.",
    accent: "#A78BFA",
    count: 24,
    priceFrom: 550,
    avgBatteryHealth: 87,
    series: [
      { name: "MacBook Air", models: 9 },
      { name: "MacBook Pro", models: 12 },
      { name: "iMac", models: 3 },
    ],
    faqs: [
      { q: "Is AppleCare included?", a: "No — AppleCare is tied to the original owner and can't be transferred. Every unit still carries our standard 6-month warranty regardless." },
      { q: "Will it run the latest macOS?", a: "We list the macOS version each unit currently supports on its product page, so you can check compatibility before buying." },
      { q: "How is battery health measured on a MacBook?", a: "We pull the cycle count and maximum capacity directly from macOS system diagnostics, not a visual estimate." },
      { q: "Is it iCloud/Activation Lock free?", a: "Yes — every unit is verified free of Activation Lock before it's listed for sale." },
    ],
  },
  dell: {
    name: "Dell",
    tagline: "Business-grade Dell laptops, tested for the office, not just the eye test.",
    accent: "#4C8DFF",
    count: 31,
    priceFrom: 220,
    avgBatteryHealth: 85,
    series: [
      { name: "Inspiron", models: 14 },
      { name: "XPS", models: 9 },
      { name: "Latitude", models: 8 },
    ],
    faqs: [
      { q: "Do these come with Windows licensed?", a: "Yes — every unit ships with a genuine, activated Windows license tied to the device." },
      { q: "Are these ex-corporate/leased units?", a: "Some are — we note the source (retail return, corporate lease-end) on each listing." },
      { q: "Is the battery original Dell?", a: "Yes, unless a listing specifically notes a replacement, in which case it's stated on the product page." },
    ],
  },
};

export const getBrandData = (slug) => brandsData[slug?.toLowerCase()] || null;