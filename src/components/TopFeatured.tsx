"use client";

import React, { useEffect, useState } from "react";
import { categories, category, formatToNaira } from "@/_lib/utils";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";

type Product = {
  id: string | number;
  name: string;
  image: string;
  price: string;
  oldPrice: string;
  discount: number;
  rating: number;
  sales: string;
  url: string;
};

function TopFeatured() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categoryIdx, setCategoryIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [displayCount, setDisplayCount] = useState(16); // Initial number of items

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // --- Filter Products by Category ---
  const activeCategory = category[categoryIdx];
  const filtered = products.filter((product) => {
    const title = (product.name || "").toLowerCase();
    const activeKeywords = activeCategory.keywords?.map((k) => k.toLowerCase()) || [];

    // "All" category shows everything
    if (activeKeywords.length === 0) return true;

    // Exclude unwanted terms
    const excludedTerms = [
      "furniture",
      "shelf",
      "table",
      "rack",
      "storage",
      "cabinet",
    ];
    if (excludedTerms.some((term) => title.includes(term))) return false;

    // Match if keyword appears anywhere in the title
    return activeKeywords.some((kw) => title.includes(kw));
  });

  const sorted = [...filtered];
  const displayedProducts = sorted.slice(0, displayCount);

  return (
    <div>
      <div className="flex flex-col items-center lg:flex-row justify-between mb-4 mx-5">
        <h2 className="text-xl mb-3 font-bold text-gray-900 lg:text-3xl">
          Top Featured Products
        </h2>
        <div className="flex gap-2 items-center">
          <select
            id="category"
            value={categoryIdx}
            onChange={(e) => setCategoryIdx(Number(e.target.value))}
            className="border rounded px-2 py-1"
          >
            {category.map((cat, idx) => (
              <option key={cat.label} value={idx}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center text-gray-600">Loading...</div>
      ) : error ? (
        <div className="text-red-600 text-center">{error}</div>
      ) : sorted.length === 0 ? (
        <div className="text-center text-gray-500">No products found.</div>
      ) : (
        <>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayedProducts.map((product) => (
              <li
                key={String(product.id)}
                className="bg-white p-4 rounded shadow hover:shadow-lg transition-shadow"
              >
                <div className="font-semibold mb-2 line-clamp-2">
                  {product.name}
                </div>
                {product.image && (
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={400}
                    className="w-full h-40 object-contain mb-2"
                    unoptimized
                  />
                )}
                <div className="text-md text-gray-600 md:text-lg">
                  Price: {formatToNaira(product.price)}
                </div>
                {product.oldPrice !== "0.00" && (
                  <div className="text-sm text-gray-500 line-through">
                    {formatToNaira(product.oldPrice)}
                  </div>
                )}
                {product.rating > 0 && (
                  <div className="text-sm text-yellow-500">
                    ⭐ {product.rating}
                  </div>
                )}
                <div className="flex justify-between items-center mt-2">
                  <div className="text-sm text-gray-400 lg:text-md">
                    {product.sales && product.sales !== "0"
                      ? `Sold: ${product.sales}`
                      : "No sales yet"}
                  </div>
                  <button className="cursor-pointer p-2 text-purple-600 hover:text-purple-950 transition-colors">
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {displayedProducts.length < sorted.length && (
            <div className="text-center mt-8 mb-8">
              <button
                onClick={() => setDisplayCount((prev) => prev + 12)}
                className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              >
                Load More ({sorted.length - displayedProducts.length} more items)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default TopFeatured;
