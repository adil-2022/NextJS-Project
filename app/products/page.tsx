"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import CategoryFilter from "@/components/CategoryFilter";
import { products } from "@/lib/products";
import Image from "next/image";

export default function ProductsPage() {
  const [category, setCategory] = useState("All");

  const categories = Array.from(
    new Set(products.map((p) => p.category))
  );

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <main
      className="
        min-h-screen
        bg-[url('/images/Back_Products.jpg')]
        bg-cover
        bg-center
        bg-no-repeat
      "
    >
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">Products</h2>

        {/* Layout */}
        <div className="flex gap-8">
          
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-6">
            
            {/* Category Filter */}
            <CategoryFilter
              categories={categories}
              selected={category}
              onChange={setCategory}
            />

            {/* Promotion Image */}
            <div className="bg-white rounded-xl shadow p-3">
              <Image
                src="/images/Home.jpg"
                alt="Special Promotion"
                width={200}
                height={300}
                className="rounded-lg object-cover"
              />
              <p className="mt-3 text-center font-semibold text-red-600">
                🔥 Limited Offer!
              </p>
            </div>

          </div>

          {/* RIGHT COLUMN: Products */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6 flex-1">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

        </div>
      </div>
    </main>
  );
}
