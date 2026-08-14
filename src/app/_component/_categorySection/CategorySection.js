// components/CategorySection.js
import CategoryCard from '@/app/_component/_categoryCard/categoryCard';

const categories = [
  {
    code: "CAT/01 — GAM",
    title: "Gaming Laptops",
    description: "High-refresh displays, discrete GPUs, and thermals built for sustained load.",
    count: "18 models",
    imageUrl: "/image/placeholder.webp",
    accent: "#4C8DFF",
    link: "/category/gaming"
  },
  {
    code: "CAT/02 — BIZ",
    title: "Business Laptops",
    description: "TPM security, long battery life, and chassis rated for daily travel.",
    count: "24 models",
    imageUrl: "/image/placeholder.webp",
    accent: "#B4FF39",
    link: "/category/business"
  },
  {
    code: "CAT/03 — ULT",
    title: "Ultrabooks",
    description: "Sub-1.3kg builds without cutting battery life or screen quality.",
    count: "15 models",
    imageUrl: "/image/placeholder.webp",
    accent: "#FF6B6B",
    link: "/category/ultrabooks"
  },
  {
    code: "CAT/04 — STU",
    title: "Student Laptops",
    description: "Budget-first specs that still handle research, code, and lectures.",
    count: "21 models",
    imageUrl: "/image/placeholder.webp",
    accent: "#FFD166",
    link: "/category/student"
  },
  {
    code: "CAT/05 — ACC",
    title: "Accessories",
    description: "Keyboards, docks, bags, and everything that lives around the laptop.",
    count: "40+ items",
    imageUrl: "/image/placeholder.webp",
    accent: "#A78BFA",
    link: "/category/accessories"
  }
];

const CategorySection = () => {
  return (
    <section className="py-16 md:py-24 bg-[#060810]">
      <div className="container px-4 md:px-6">
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF]">
              // BROWSE_CATALOG
            </span>
            <h2 className="font-display mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[#F5F7FA]">
              Shop by category
            </h2>
          </div>
          <p className="text-[#8992A9] text-sm max-w-sm">
            Every category is spec'd, benchmarked, and ready to compare — pick a lane to narrow the lineup.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {categories.map((category) => (
            <CategoryCard key={category.title} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;