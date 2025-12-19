"use client";

import React, { useEffect, useState } from "react";
import { category, formatToNaira } from "@/_lib/utils";
import { paginate, getCompactPageRange } from "@/_lib/pagination";
import Image from "next/image";
import Link from "next/link";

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
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12; // show 12 items per page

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
  const { items: pageItems, totalPages } = paginate(sorted, currentPage, itemsPerPage);
  const pageRange = getCompactPageRange(totalPages, currentPage);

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
            onChange={(e) => { setCategoryIdx(Number(e.target.value)); setCurrentPage(1); }}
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
            {pageItems.map((product) => (
              <li key={String(product.id)}>
                <Link
                  href={`/product/${product.id}`}
                  className="block bg-white p-4 rounded shadow hover:shadow-lg transition-shadow"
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
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-8 mb-8">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className={`px-3 py-1 rounded ${currentPage === 1 ? 'bg-gray-200 text-gray-500' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
              >
                Prev
              </button>

              <div className="flex gap-1">
                {pageRange.map((p, idx) =>
                  p === "..." ? (
                    <span key={`dot-${idx}`} className="px-3 py-1">&hellip;</span>
                  ) : (
                    <button
                      key={p}
                      onClick={() => setCurrentPage(p)}
                      className={`px-3 py-1 rounded ${p === currentPage ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 border'}`}
                      aria-current={p === currentPage ? 'page' : undefined}
                    >
                      {p}
                    </button>
                  )
                )}
              </div>

              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className={`px-3 py-1 rounded ${currentPage === totalPages ? 'bg-gray-200 text-gray-500' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default TopFeatured;
