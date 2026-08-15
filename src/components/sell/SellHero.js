// components/sell/SellHero.js
export default function SellHero() {
  return (
    <div className="border-b border-[#232838] pt-24 pb-14 md:pt-28 md:pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="font-mono text-xs tracking-[0.25em] text-[#B4FF39]">
          // SELL_YOUR_LAPTOP
        </span>
        <h1 className="font-display mt-3 text-3xl md:text-5xl font-semibold tracking-tight text-[#F5F7FA] leading-[1.1]">
          Get paid for it, without the hassle
        </h1>
        <p className="text-base md:text-lg text-[#8992A9] mt-4 max-w-xl mx-auto">
          Answer a few questions, get an instant estimate, ship it free.
          Paid within 48 hours of inspection.
        </p>

        <div className="mt-10 flex items-center justify-center gap-8 md:gap-12">
          <div>
            <p className="font-display text-2xl md:text-3xl font-semibold text-[#F5F7FA]">2 min</p>
            <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mt-1">TO_GET_A_QUOTE</p>
          </div>
          <div className="w-px h-8 bg-[#232838]" />
          <div>
            <p className="font-display text-2xl md:text-3xl font-semibold text-[#B4FF39]">Free</p>
            <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mt-1">SHIPPING_LABEL</p>
          </div>
          <div className="w-px h-8 bg-[#232838]" />
          <div>
            <p className="font-display text-2xl md:text-3xl font-semibold text-[#F5F7FA]">48h</p>
            <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mt-1">AVG_PAYOUT</p>
          </div>
        </div>
      </div>
    </div>
  );
}