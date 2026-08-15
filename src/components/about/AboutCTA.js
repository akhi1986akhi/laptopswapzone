// components/about/AboutCTA.js
export default function AboutCTA() {
  return (
    <section className="py-16 md:py-20 border-t border-[#232838]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#F5F7FA] mb-4">
          See the grading system for yourself
        </h2>
        <p className="text-sm md:text-base text-[#8992A9] mb-8 max-w-lg mx-auto">
          Browse graded listings, or get an instant quote if you've got a laptop to sell.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="/laptops" className="bg-[#4C8DFF] hover:bg-[#3A7AE8] text-[#060810] px-6 py-3.5 text-sm font-semibold transition-colors duration-200">
            Browse laptops
          </a>
          <a href="/sell" className="border border-[#232838] hover:border-[#B4FF39] hover:text-[#B4FF39] text-[#F5F7FA] px-6 py-3.5 text-sm font-medium transition-colors duration-200">
            Sell your laptop
          </a>
        </div>
      </div>
    </section>
  );
}