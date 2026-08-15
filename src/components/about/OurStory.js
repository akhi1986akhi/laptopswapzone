// components/about/OurStory.js
const stats = [
  { value: "2019", label: "FOUNDED" },
  { value: "40,000+", label: "DEVICES_GRADED" },
  { value: "4.8/5", label: "AVG_RATING" },
  { value: "6", label: "COUNTRIES_SHIPPED" },
];

export default function OurStory() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF]">// HOW_WE_STARTED</span>
            <h2 className="font-display mt-3 text-2xl md:text-3xl font-semibold tracking-tight text-[#F5F7FA] mb-5">
              Built by people who got burned first
            </h2>
            <div className="space-y-4 text-sm md:text-base text-[#8992A9] leading-relaxed">
              <p>
                Our founders bought three "excellent condition" laptops from three
                different marketplaces in the same month — two arrived with battery
                health under 60%, undisclosed. That gap between what's promised and
                what's delivered is the entire reason this company exists.
              </p>
              <p>
                We built a 30-point inspection process, made grading criteria public,
                and backed every listing with a real warranty. No more guessing what
                "like new" actually means.
              </p>
              <p>
                Today we grade and resell laptops across six countries, and we buy
                back devices too — closing the loop instead of just running a storefront.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-[#10141F] border border-[#232838] p-6">
                <p className="font-display text-2xl md:text-3xl font-semibold text-[#F5F7FA]">{stat.value}</p>
                <p className="font-mono text-[10px] tracking-[0.1em] text-[#8992A9] mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}