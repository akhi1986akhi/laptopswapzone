export default function Hero() {
  return (
    <section
      className="relative h-screen flex items-center justify-center overflow-hidden bg-cover bg-center bg-[#060810]"
      style={{ backgroundImage: "url('/image/home/dell-laptop-1.jpg')" }}
    >
      {/* Engineered gradient overlay, not a flat dim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#060810] via-[#060810]/80 to-[#060810]/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#060810]/60 via-transparent to-[#060810]/60" />

      {/* Vertical spec strip — left edge, like a chassis label */}
      <div className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 z-10 flex-col items-center gap-6">
        <span className="font-mono text-[10px] tracking-[0.3em] text-[#8992A9] [writing-mode:vertical-rl]">
          MODEL/2026 · IN_STOCK · SHIP_24H
        </span>
        <span className="h-16 w-px bg-[#232838]" />
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4C8DFF] opacity-50" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4C8DFF]" />
        </span>
      </div>

      {/* Content container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF] inline-block mb-6">
          // NEW_ARRIVALS
        </span>

        <h1 className="font-display text-5xl md:text-7xl font-semibold mb-6 text-[#F5F7FA] tracking-tight leading-[1.05]">
          Cutting-edge laptops,
          <br />
          shipped brand new
        </h1>

        <p className="text-lg md:text-xl mb-10 text-[#8992A9] max-w-2xl mx-auto">
          Premium performance and sleek design, benchmarked before it leaves the warehouse.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-5">
          <a
            href="#browse"
            className="bg-[#4C8DFF] hover:bg-[#3A7AE8] text-[#060810] px-8 py-4 text-lg font-semibold transition-all duration-300"
            style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)' }}
          >
            Explore collection
          </a>
          <a
            href="#premium"
            className="bg-transparent border border-[#232838] text-[#F5F7FA] hover:border-[#4C8DFF] hover:text-[#4C8DFF] px-8 py-4 text-lg font-medium transition-all duration-300"
          >
            Premium models
          </a>
        </div>

        {/* Featured brands — spec ticker style */}
        <div className="mt-16 flex flex-col items-center gap-4">
          <span className="font-mono text-[10px] tracking-[0.25em] text-[#8992A9]">
            FEATURED_BRANDS
          </span>
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-3">
            {['DELL', 'HP', 'ASUS', 'LENOVO', 'APPLE'].map((brand, i) => (
              <span key={brand} className="flex items-center gap-8">
                <span className="font-mono text-sm tracking-[0.1em] text-[#8992A9] hover:text-[#F5F7FA] transition-colors duration-300">
                  {brand}
                </span>
                {i < 4 && <span className="h-3 w-px bg-[#232838]" />}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#features" className="flex flex-col items-center text-[#8992A9] hover:text-[#4C8DFF] transition-colors duration-300">
          <span className="mb-2 font-mono text-[10px] tracking-[0.2em]">SCROLL</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </section>
  );
}