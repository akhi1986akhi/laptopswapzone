// app/brands/[brand]/page.js
import { notFound } from 'next/navigation';
import BrandHero from '@/components/brands/BrandHero';
import BrandSeries from '@/components/brands/BrandSeries';
import BrandFAQ from '@/components/brands/BrandFAQ';
import BrandProductGrid from '@/components/brands/BrandProductGrid';
import { getBrandData } from '@/lib/brandsData';

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const ALL_PRODUCTS = [
  { id: 1, sku: "SKU/001", image: '/image/product/p1.jfif', title: 'HP Pavilion 15', brand: 'HP', price: 250, grade: 'B', ram: '8GB' },
  { id: 2, sku: "SKU/002", image: '/image/product/p3.webp', title: 'Dell Inspiron 14', brand: 'Dell', price: 300, grade: 'A', ram: '16GB' },
  { id: 3, sku: "SKU/003", image: '/image/product/p1.jfif', title: 'MacBook Pro 14"', brand: 'Apple', price: 800, grade: 'New', ram: '16GB' },
  { id: 4, sku: "SKU/004", image: '/image/product/p2.jfif', title: 'MacBook Pro 13"', brand: 'Apple', price: 700, grade: 'A', ram: '8GB' },
  { id: 5, sku: "SKU/005", image: '/image/product/p3.webp', title: 'Acer Aspire 5', brand: 'Asus', price: 400, grade: 'B', ram: '16GB' },
  { id: 6, sku: "SKU/006", image: '/image/product/p2.jfif', title: 'Lenovo ThinkPad E14', brand: 'Lenovo', price: 350, grade: 'C', ram: '8GB' },
  { id: 7, sku: "SKU/007", image: '/image/product/p1.jfif', title: 'MacBook Air M2', brand: 'Apple', price: 650, grade: 'A', ram: '8GB' },
  { id: 8, sku: "SKU/008", image: '/image/product/p2.jfif', title: 'Dell XPS 13', brand: 'Dell', price: 900, grade: 'New', ram: '32GB' },
];

export default async function BrandPage({ params }) {
  const { brand: brandSlug } = await params;
  const brand = getBrandData(brandSlug);
  if (!brand) notFound();

  const brandProducts = ALL_PRODUCTS.filter((p) => p.brand === brand.name);

  return (
    <div className="bg-[#060810] min-h-screen">

      <BrandHero brand={brand} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <BrandSeries brand={brand} slug={brandSlug} />

        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-mono text-[11px] tracking-[0.15em] text-[#8992A9]">
              ALL_{brand.name.toUpperCase()}_LISTINGS
            </h2>
            <span className="font-mono text-[11px] tracking-[0.1em] text-[#8992A9]">
              {brandProducts.length} RESULTS
            </span>
          </div>
          <BrandProductGrid products={brandProducts} />
        </div>
      </div>

      <BrandFAQ brand={brand} />
      
    </div>
  );
}