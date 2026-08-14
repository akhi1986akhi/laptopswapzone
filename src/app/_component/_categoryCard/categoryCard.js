// components/CategoryCard.js
import Image from 'next/image';
import Link from 'next/link';

const CategoryCard = ({ code, title, description, count, imageUrl, accent, link }) => {
  return (
    <Link href={link} className="group block h-full">
      <div
        className="relative h-full flex flex-col justify-between overflow-hidden bg-[#10141F] border border-[#232838] p-6 md:p-7 transition-all duration-300 hover:border-[var(--accent)] hover:-translate-y-1"
        style={{
          '--accent': accent,
          clipPath: 'polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)',
          boxShadow: '0 0 0 1px transparent'
        }}
      >
        {/* faint hardware photo, colorizes on hover */}
        <div className="pointer-events-none absolute -right-4 -bottom-4 w-36 h-36 opacity-[0.07] grayscale transition-all duration-500 group-hover:opacity-25 group-hover:grayscale-0">
          <Image src={imageUrl} alt="" fill className="object-contain" />
        </div>

        {/* spec code + status LED */}
        <div className="relative flex items-center justify-between mb-8">
          <span className="font-mono text-[11px] tracking-[0.18em] text-[#8992A9]">{code}</span>
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-50"
              style={{ backgroundColor: accent }}
            />
            <span className="relative inline-flex h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
          </span>
        </div>

        {/* content */}
        <div className="relative">
          <h3 className="font-display text-xl md:text-2xl font-semibold text-[#F5F7FA] mb-2 tracking-tight">
            {title}
          </h3>
          <p className="text-sm text-[#8992A9] leading-relaxed mb-6 max-w-[30ch]">
            {description}
          </p>
        </div>

        {/* count + arrow */}
        <div className="relative flex items-center justify-between pt-4 border-t border-[#232838]">
          <span className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9]">{count}</span>
          <span className="flex h-8 w-8 items-center justify-center border border-[#232838] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:translate-x-0.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;