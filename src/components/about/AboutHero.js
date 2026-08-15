// components/about/AboutHero.js
export default function AboutHero() {
  return (
    <div className="border-b border-[#232838] pt-24 pb-16 md:pt-28 md:pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF]">
          // OUR_STORY
        </span>
        <h1 className="font-display mt-3 text-3xl md:text-5xl font-semibold tracking-tight text-[#F5F7FA] leading-[1.1]">
          We think buying used shouldn't feel like a gamble
        </h1>
        <p className="text-base md:text-lg text-[#8992A9] mt-5 max-w-xl mx-auto">
          TechLaptops started because too many people got burned by "like new"
          listings that weren't. So we built the inspection process we wished existed.
        </p>
      </div>
    </div>
  );
}