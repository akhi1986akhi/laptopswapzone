"use client";
import ProductGrid from '@/components/laptops/ProductGrid';

export default function BrandProductGrid({ products }) {
  const handleBuyClick = (id) => alert(`Product ${id} added to cart!`);
  return <ProductGrid products={products} onBuyClick={handleBuyClick} />;
}