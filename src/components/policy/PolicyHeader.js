// components/policy/PolicyHeader.js
export default function PolicyHeader({ label, title, description }) {
  return (
    <div className="border-b border-[#232838] pt-24 pb-10 md:pt-28 md:pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-4">
          <a href="/" className="font-mono text-[11px] tracking-[0.1em] text-[#8992A9] hover:text-[#4C8DFF] transition-colors duration-200">HOME</a>
          <span className="font-mono text-[11px] text-[#5A6178]">/</span>
          <span className="font-mono text-[11px] tracking-[0.1em] text-[#F5F7FA]">{label}</span>
        </div>
        <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF]">// {label}</span>
        <h1 className="font-display mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[#F5F7FA]">{title}</h1>
        {description && <p className="text-sm text-[#8992A9] mt-3 max-w-lg">{description}</p>}
      </div>
    </div>
  );
}