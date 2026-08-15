// app/laptops/page.js
"use client";
import React, { useState, useMemo } from 'react';
import Navbar from '@/app/_component/_navbar/Navbar';
import Footer from '@/app/_component/_footer/Footer';
import ShopHeader from '@/components/laptops/ShopHeader';
import FilterSidebar from '@/components/laptops/FilterSidebar';
import SortBar from '@/components/laptops/SortBar';
import ProductGrid from '@/components/laptops/ProductGrid';
import Pagination from '@/components/laptops/Pagination';

const ALL_PRODUCTS = [
  { id: 1, sku: "SKU/001", image: '/image/product/p1.jfif', title: 'HP Pavilion 15', brand: 'HP', price: 250, grade: 'B', ram: '8GB', createdAt: 5 },
  { id: 2, sku: "SKU/002", image: '/image/product/p3.webp', title: 'Dell Inspiron 14', brand: 'Dell', price: 300, grade: 'A', ram: '16GB', createdAt: 12 },
  { id: 3, sku: "SKU/003", image: '/image/product/p1.jfif', title: 'MacBook Pro 14"', brand: 'Apple', price: 800, grade: 'New', ram: '16GB', createdAt: 1 },
  { id: 4, sku: "SKU/004", image: '/image/product/p2.jfif', title: 'MacBook Pro 13"', brand: 'Apple', price: 700, grade: 'A', ram: '8GB', createdAt: 8 },
  { id: 5, sku: "SKU/005", image: '/image/product/p3.webp', title: 'Acer Aspire 5', brand: 'Asus', price: 400, grade: 'B', ram: '16GB', createdAt: 3 },
  { id: 6, sku: "SKU/006", image: '/image/product/p2.jfif', title: 'Lenovo ThinkPad E14', brand: 'Lenovo', price: 350, grade: 'C', ram: '8GB', createdAt: 20 },
  { id: 7, sku: "SKU/007", image: '/image/product/p1.jfif', title: 'HP EliteBook 840', brand: 'HP', price: 550, grade: 'A', ram: '16GB', createdAt: 6 },
  { id: 8, sku: "SKU/008", image: '/image/product/p2.jfif', title: 'Dell XPS 13', brand: 'Dell', price: 900, grade: 'New', ram: '32GB', createdAt: 2 },
  { id: 9, sku: "SKU/009", image: '/image/product/p3.webp', title: 'Lenovo Legion 5', brand: 'Lenovo', price: 950, grade: 'B', ram: '32GB', createdAt: 15 },
];

const PAGE_SIZE = 6;

const priceInRange = (price, rangeKey) => {
  if (!rangeKey) return true;
  if (rangeKey === "under-300") return price < 300;
  if (rangeKey === "300-600") return price >= 300 && price <= 600;
  if (rangeKey === "600-900") return price >= 600 && price <= 900;
  if (rangeKey === "900-plus") return price > 900;
  return true;
};

export default function LaptopsPage() {
  const [filters, setFilters] = useState({ grades: [], brands: [], ram: [], priceRange: null });
  const [sortBy, setSortBy] = useState("relevance");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleInArray = (arr, value) =>
    arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];

  const updateFilters = (updater) => {
    setFilters(updater);
    setCurrentPage(1);
  };

  const filteredProducts = useMemo(() => {
    let result = ALL_PRODUCTS.filter((p) => {
      if (filters.grades.length > 0 && !filters.grades.includes(p.grade)) return false;
      if (filters.brands.length > 0 && !filters.brands.includes(p.brand)) return false;
      if (filters.ram.length > 0 && !filters.ram.includes(p.ram)) return false;
      if (!priceInRange(p.price, filters.priceRange)) return false;
      return true;
    });

    if (sortBy === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === "newest") result = [...result].sort((a, b) => a.createdAt - b.createdAt);

    return result;
  }, [filters, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleBuyClick = (id) => alert(`Product ${id} added to cart!`);

  return (
    <div className="bg-[#060810] min-h-screen">
      <ShopHeader resultCount={ALL_PRODUCTS.length} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">
          {/* Desktop sidebar */}
          <div className="hidden lg:block">
            <FilterSidebar
              filters={filters}
              onToggleGrade={(g) => updateFilters((f) => ({ ...f, grades: toggleInArray(f.grades, g) }))}
              onToggleBrand={(b) => updateFilters((f) => ({ ...f, brands: toggleInArray(f.brands, b) }))}
              onToggleRam={(r) => updateFilters((f) => ({ ...f, ram: toggleInArray(f.ram, r) }))}
              onSetPriceRange={(r) => updateFilters((f) => ({ ...f, priceRange: r }))}
              onClearAll={() => updateFilters({ grades: [], brands: [], ram: [], priceRange: null })}
            />
          </div>

          {/* Main content */}
          <div>
            <SortBar
              resultCount={filteredProducts.length}
              totalCount={ALL_PRODUCTS.length}
              sortBy={sortBy}
              onSortChange={setSortBy}
              onOpenMobileFilters={() => setMobileFiltersOpen(true)}
            />
            <ProductGrid products={paginatedProducts} onBuyClick={handleBuyClick} />
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/70"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-[#060810] border-l border-[#232838] p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-xs tracking-[0.15em] text-[#F5F7FA]">FILTERS</span>
              <button onClick={() => setMobileFiltersOpen(false)} className="text-[#8992A9]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <FilterSidebar
              filters={filters}
              onToggleGrade={(g) => updateFilters((f) => ({ ...f, grades: toggleInArray(f.grades, g) }))}
              onToggleBrand={(b) => updateFilters((f) => ({ ...f, brands: toggleInArray(f.brands, b) }))}
              onToggleRam={(r) => updateFilters((f) => ({ ...f, ram: toggleInArray(f.ram, r) }))}
              onSetPriceRange={(r) => updateFilters((f) => ({ ...f, priceRange: r }))}
              onClearAll={() => updateFilters({ grades: [], brands: [], ram: [], priceRange: null })}
            />
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full mt-6 bg-[#4C8DFF] text-[#060810] font-semibold py-3"
            >
              Show {filteredProducts.length} results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}