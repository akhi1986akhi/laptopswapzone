// components/support/ContactOptions.js
const options = [
  {
    title: "Live chat",
    detail: "Avg. response in under 2 minutes",
    accent: "#B4FF39",
    action: "Start chat",
    icon: (
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    ),
  },
  {
    title: "Email",
    detail: "Reply within 24 hours",
    accent: "#4C8DFF",
    action: "support@techlaptops.com",
    icon: <path d="M4 4h16v16H4z M22 6l-10 7L2 6" />,
  },
  {
    title: "Phone",
    detail: "Mon–Sat, 9am–7pm",
    accent: "#FFD166",
    action: "+1 (800) 555-0182",
    icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />,
  },
];

export default function ContactOptions() {
  return (
    <section className="py-16 md:py-20 bg-[#0A0E17] border-y border-[#232838]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9] mb-6">
          TALK_TO_A_HUMAN
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {options.map((opt) => (
            <div
              key={opt.title}
              className="flex flex-col items-start bg-[#10141F] border border-[#232838] p-6"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={opt.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mb-4">
                {opt.icon}
              </svg>
              <h3 className="font-display text-base font-semibold text-[#F5F7FA] mb-1">{opt.title}</h3>
              <p className="font-mono text-[11px] tracking-[0.05em] text-[#8992A9] mb-4">{opt.detail}</p>
              <button
                className="mt-auto font-mono text-xs tracking-[0.05em] px-4 py-2.5 border w-full text-center transition-colors duration-200"
                style={{ borderColor: opt.accent, color: opt.accent }}
              >
                {opt.action}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}