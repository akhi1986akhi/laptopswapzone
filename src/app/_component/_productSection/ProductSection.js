"use client";
import React from 'react';

const ACCENTS = ["#4C8DFF", "#B4FF39"]; // even-index cards get blue, odd get lime

const ProductCard = ({ image, title, price, onBuyClick, brand, isNew, sku, index }) => {
  const accent = ACCENTS[index % ACCENTS.length];

  return (
    <div
      className="group relative h-full flex flex-col overflow-hidden bg-[#10141F] border border-[#232838] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
      style={{ '--accent': accent, clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)' }}
    >
      {/* SKU row + status dot */}
      <div className="flex items-center justify-between px-4 pt-4">
        <span className="font-mono text-[10px] tracking-[0.18em] text-[#8992A9]">{sku}</span>
        <span className="relative flex h-2 w-2">
          {isNew && (
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-50"
              style={{ backgroundColor: accent }}
            />
          )}
          <span
            className="relative inline-flex h-2 w-2 rounded-full"
            style={{ backgroundColor: isNew ? accent : "#3A4155" }}
          />
        </span>
      </div>

      {/* Product image */}
      <div className="mt-3 px-4">
        <div className="relative w-full h-52 overflow-hidden bg-[#0A0E17] border border-[#1A1F2E]">
          <img
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            src={image}
            alt={title}
          />
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 mb-3">
          {isNew && (
            <span
              className="font-mono text-[10px] tracking-[0.1em] px-2 py-1 border"
              style={{ color: accent, borderColor: accent }}
            >
              NEW
            </span>
          )}
          <span className="font-mono text-[10px] tracking-[0.1em] px-2 py-1 border border-[#232838] text-[#8992A9]">
            {brand.toUpperCase()}
          </span>
        </div>

        <h3 className="font-display text-lg font-semibold text-[#F5F7FA] tracking-tight">
          {title}
        </h3>

        <p className="font-mono text-2xl text-[#F5F7FA] mt-2 mb-5">
          ${price.toFixed(2)}
        </p>

        <button
          onClick={onBuyClick}
          className="mt-auto flex items-center justify-between w-full border px-4 py-3 text-sm font-medium text-[#F5F7FA] transition-all duration-300"
          style={{ borderColor: "#232838" }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = accent)}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#232838")}
        >
          Buy now
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

const ProductSection = () => {
  const products = [
    { id: 1, image: './image/product/p1.jfif', title: 'HP Laptop', price: 250, brand: 'HP', isNew: true },
    { id: 2, image: './image/product/p3.webp', title: 'Dell Inspiron', price: 300, brand: 'Dell', isNew: false },
    { id: 3, image: './image/product/p1.jfif', title: 'MacBook Pro', price: 800, brand: 'Apple', isNew: true },
    { id: 4, image: './image/product/p2.jfif', title: 'MacBook Pro', price: 800, brand: 'Apple', isNew: false },
    { id: 5, image: './image/product/p3.webp', title: 'Acer Aspire', price: 400, brand: 'Acer', isNew: true },
    { id: 6, image: './image/product/p2.jfif', title: 'Lenovo ThinkPad', price: 350, brand: 'Lenovo', isNew: false },
  ];

  const handleBuyClick = (productId) => {
    alert(`Product ${productId} added to cart!`);
  };

  return (
    <section className="py-16 md:py-24 bg-[#060810]">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-[#4C8DFF]">
              // PRODUCT_CATALOG
            </span>
            <h2 className="font-display mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-[#F5F7FA]">
              Our products
            </h2>
          </div>
          <p className="text-[#8992A9] text-sm max-w-sm">
            In stock, spec-checked, ready to ship — {products.length} models listed right now.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              index={index}
              sku={`SKU/${String(product.id).padStart(3, '0')}`}
              image={product.image}
              title={product.title}
              price={product.price}
              brand={product.brand}
              isNew={product.isNew}
              onBuyClick={() => handleBuyClick(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;