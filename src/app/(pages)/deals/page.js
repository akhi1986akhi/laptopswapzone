"use client";
import React from 'react';
import DealsHeader from '@/components/deals/DealsHeader';
import FlashDealBanner from '@/components/deals/FlashDealBanner';
import DealsGrid from '@/components/deals/DealsGrid';

const DEALS = [
  { id: 1, sku: "DEAL/001", image: '/image/product/p1.jfif', title: 'HP Pavilion 15', brand: 'HP', grade: 'B', price: 189, originalPrice: 250, stock: 4, totalStock: 20 },
  { id: 2, sku: "DEAL/002", image: '/image/product/p3.webp', title: 'Dell Inspiron 14', brand: 'Dell', grade: 'A', price: 229, originalPrice: 300, stock: 2, totalStock: 15 },
  { id: 3, sku: "DEAL/003", image: '/image/product/p2.jfif', title: 'MacBook Air M2', brand: 'Apple', grade: 'A', price: 549, originalPrice: 650, stock: 7, totalStock: 25 },
  { id: 4, sku: "DEAL/004", image: '/image/product/p1.jfif', title: 'Lenovo ThinkPad E14', brand: 'Lenovo', grade: 'C', price: 259, originalPrice: 350, stock: 3, totalStock: 18 },
  { id: 5, sku: "DEAL/005", image: '/image/product/p3.webp', title: 'Acer Aspire 5', brand: 'Asus', grade: 'B', price: 299, originalPrice: 400, stock: 9, totalStock: 22 },
  { id: 6, sku: "DEAL/006", image: '/image/product/p2.jfif', title: 'Dell XPS 13', brand: 'Dell', grade: 'New', price: 749, originalPrice: 900, stock: 1, totalStock: 10 },
];

export default function DealsPage() {
  const handleBuyClick = (id) => alert(`Deal ${id} added to cart!`);

  return (
    <div className="bg-[#060810] min-h-screen">

      <DealsHeader dealCount={DEALS.length} />
      <FlashDealBanner />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <DealsGrid deals={DEALS} onBuyClick={handleBuyClick} />
      </div>

  
    </div>
  );
}