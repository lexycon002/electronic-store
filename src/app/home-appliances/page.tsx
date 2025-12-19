"use client";

import React, { useState, useMemo } from "react";
import { category as categories } from "@/_lib/utils";
import { formatToNaira } from "@/_lib/utils";
import Image from "next/image";
import Link from "next/link";
import productsData from "../../../data/products.json";
import type { RawProduct } from "@/_lib/types";
import { Menu, X } from "lucide-react";

// Category descriptions mapping
const categoryDescriptions: Record<string, string> = {
  "All": "Browse our entire collection of electronics, gadgets, and home essentials. Find the latest and best-selling products across all categories in one place.",
  "Audio": "Experience immersive sound with our range of audio products, including speakers, soundbars, headphones, and home theater systems. Perfect for music lovers and movie enthusiasts.",
  "TV & Video": "Discover cutting-edge TVs and video equipment, from 4K smart TVs to projectors and monitors. Enjoy stunning visuals and advanced features for your home entertainment.",
  "Computers & Accessories": "Upgrade your workspace or gaming setup with our selection of laptops, desktops, monitors, and essential computer accessories. Performance and reliability for every need.",
  "Smart Devices": "Explore smartwatches, fitness trackers, and home automation devices designed to make your life easier, healthier, and more connected.",
  "Gaming": "Level up your play with the latest gaming consoles, controllers, headsets, and accessories. Everything you need for an unbeatable gaming experience.",
  "Phones & Tablets": "Shop the newest smartphones, tablets, and mobile accessories. Stay connected with top brands and the latest technology.",
  "Kitchen Appliances": "Make cooking and meal prep a breeze with our kitchen appliances, including blenders, air fryers, coffee makers, and more. Designed for convenience and efficiency.",
  "Home Appliances": "Find reliable home appliances like washing machines, air conditioners, fans, and more. Keep your home comfortable and running smoothly.",
  "Lighting & Decor": "Brighten up your space with stylish lighting and decor. Choose from smart bulbs, LED strips, lamps, and decorative accents for every room.",
  "Cameras & Photography": "Capture every moment with our cameras, action cams, and photography accessories. Perfect for professionals and hobbyists alike.",
  "Wearables": "Stay on top of your health and notifications with our range of wearables, including smartwatches and fitness bands.",
  "Tools & Equipment": "Get the job done with our selection of power tools, hand tools, and equipment for home improvement and repairs.",
  "Fashion & Accessories": "Express your style with our fashion picks, including bags, shoes, watches, and more. Accessories for every occasion.",
  "Beauty & Personal Care": "Look and feel your best with beauty devices, grooming tools, and personal care essentials.",
  "Sports & Fitness": "Achieve your fitness goals with sports equipment, gym gear, and activewear for every workout.",
  "Furniture & Home Living": "Furnish your home with comfortable and stylish furniture, from sofas and beds to storage solutions.",
  "Cleaning & Maintenance": "Keep your home spotless with cleaning tools, vacuums, and maintenance supplies.",
  "Automotive": "Maintain your vehicle with our automotive accessories, tools, and gadgets for a smooth ride.",
  "Pet Supplies": "Pamper your pets with beds, toys, feeders, and grooming products for dogs, cats, and more.",
  "Toys & Kids": "Delight children with educational toys, games, and entertainment for all ages.",
  "Outdoor & Travel": "Gear up for adventure with outdoor equipment, travel bags, camping gear, and more."
};


function getCategoryKeywords(label: string) {
  const cat = categories.find((c) => c.label === label);
  return cat?.keywords || [];
}

function HomeAppliance() {
  const [selectedCategory, setSelectedCategory] = useState("Home Appliances");
  const [currentPage, setCurrentPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false); // for mobile sidebar
  const itemsPerPage = 12;

  const [minPriceFilter, setMinPriceFilter] = useState<number | null>(null);
  const [maxPriceFilter, setMaxPriceFilter] = useState<number | null>(null);

  const getRate = () => {
    let rate = 800;
    try {
      const env =
        typeof process !== "undefined"
          ? process.env.NEXT_PUBLIC_USD_TO_NGN || undefined
          : undefined;
      const parsed = env ? Number(env) : NaN;
      if (Number.isFinite(parsed) && parsed > 0) rate = parsed;
    } catch {}
    return rate;
  };

  const rate = getRate();

  const usdStringToNgnNumber = React.useCallback(
    (usdStr?: string | null): number => {
      if (!usdStr) return 0;
      const clean = String(usdStr).replace(/[^0-9.]/g, "");
      const usd = parseFloat(clean || "0") || 0;
      return Math.round(usd * rate);
    },
    [rate]
  );

  const raw = productsData as RawProduct[];

  // Build a per-category baseline dataset so each menu shows relevant items
  const categoryFilteredBase = React.useMemo(() => {
    if (selectedCategory === "All") return raw;
    const keywords = getCategoryKeywords(selectedCategory).map((k) => k.toLowerCase());
    return raw.filter((product) => {
      const name = ((product.title as string) || (product.name as string) || "").toLowerCase();
      // match if any keyword or the label words appear in product title
      const byKeywords = keywords.some((kw) => name.includes(kw));
      const labelWords = selectedCategory.toLowerCase().split(/\s+|&/).map((s) => s.trim()).filter(Boolean);
      const byLabel = labelWords.some((w) => name.includes(w));
      return byKeywords || byLabel;
    });
  }, [raw, selectedCategory]);

  const allPrices = categoryFilteredBase.map((p) =>
    usdStringToNgnNumber(
      (p["price_info.price_str"] as string | undefined) || (p.price as string | undefined)
    )
  );
  const dataMin = Math.min(...allPrices.filter(Boolean));
  const dataMax = Math.max(...allPrices.filter(Boolean));

  React.useEffect(() => {
    if (minPriceFilter === null) setMinPriceFilter(dataMin || 0);
    if (maxPriceFilter === null) setMaxPriceFilter(dataMax || 0);
    setCurrentPage(1);
  }, [selectedCategory, dataMin, dataMax, minPriceFilter, maxPriceFilter]);

  const filteredProducts = useMemo(() => {
    // Start from the per-category base dataset, then apply price filtering
    return categoryFilteredBase.filter((product) => {
      const priceNgn = usdStringToNgnNumber(
        (product["price_info.price_str"] as string | undefined) ||
          (product.price as string | undefined)
      );
      const minOK = minPriceFilter !== null ? priceNgn >= (minPriceFilter as number) : true;
      const maxOK = maxPriceFilter !== null ? priceNgn <= (maxPriceFilter as number) : true;
      return minOK && maxOK;
    });
  }, [categoryFilteredBase, minPriceFilter, maxPriceFilter, usdStringToNgnNumber]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const paginatedProducts = React.useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  // Compute a compact set of page buttons to display (windowed pager)
  const pagesToShow = React.useMemo(() => {
    if (totalPages <= 6) return Array.from({ length: totalPages }, (_, i) => i + 1);
    // show first 4 pages, ellipsis, last - but handle current page positioning
    if (currentPage <= 4) return [1, 2, 3, 4, '...', totalPages];
    if (currentPage >= totalPages - 3) return [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
  }, [totalPages, currentPage]);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#f7fbfc]">
      {/* Mobile header */}
      <div className="flex items-center justify-between md:hidden bg-white p-4 shadow-sm">
        <h1 className="text-xl font-bold text-blue-700">
          {selectedCategory}
        </h1>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 border rounded-md"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky md:flex-shrink-0 top-0 left-0 h-full md:h-auto bg-white w-64 p-6 border-r z-50 transform transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } md:top-16 md:self-start`}
      >
        <h2 className="text-lg font-bold mb-6 flex justify-between items-center">
          Categories
          <button
            className="md:hidden text-gray-500"
            onClick={() => setMenuOpen(false)}
          >
            <X size={18} />
          </button>
        </h2>
        <ul className="space-y-2 overflow-y-auto h-[calc(100vh-150px)] md:h-auto">
          {categories.map((cat) => (
            <li key={cat.label}>
              <button
                className={`w-full text-left px-2 py-1 rounded transition ${
                  selectedCategory === cat.label
                    ? "bg-purple-100 text-purple-700 font-semibold"
                    : "hover:bg-gray-100"
                }`}
                onClick={() => {
                  setSelectedCategory(cat.label);
                  setMenuOpen(false);
                }}
              >
                {cat.label}
              </button>
            </li>
          ))}
        </ul>
        {/* Price filter - numeric inputs and reset */}
        <div className="mt-6 pt-4 border-t">
          <h3 className="text-sm font-semibold mb-2">Filter by price</h3>
          <div className="text-xs text-gray-500 mb-2">Prices shown in Naira</div>
          <div className="flex items-center gap-2">
            <label className="text-xs">Min</label>
            <input
              aria-label="Minimum price"
              type="number"
              value={minPriceFilter ?? ''}
              onChange={(e) => {
                const v = e.target.value === '' ? null : Number(e.target.value);
                if (v === null || Number.isNaN(v)) {
                  setMinPriceFilter(null);
                } else {
                  const clamped = Math.max(dataMin || 0, Math.min(v, dataMax || v));
                  setMinPriceFilter(clamped);
                }
                setCurrentPage(1);
              }}
              className="w-full px-2 py-1 border rounded text-sm"
            />
          </div>
          <div className="flex items-center gap-2 mt-2">
            <label className="text-xs">Max</label>
            <input
              aria-label="Maximum price"
              type="number"
              value={maxPriceFilter ?? ''}
              onChange={(e) => {
                const v = e.target.value === '' ? null : Number(e.target.value);
                if (v === null || Number.isNaN(v)) {
                  setMaxPriceFilter(null);
                } else {
                  const clamped = Math.max(dataMin || v, Math.min(v, dataMax || v));
                  setMaxPriceFilter(clamped);
                }
                setCurrentPage(1);
              }}
              className="w-full px-2 py-1 border rounded text-sm"
            />
          </div>
          <div className="mt-3 flex items-center gap-2">
            <button
              onClick={() => {
                setMinPriceFilter(dataMin || 0);
                setMaxPriceFilter(dataMax || 0);
                setCurrentPage(1);
              }}
              className="px-3 py-1 text-sm bg-white border rounded hover:bg-gray-50"
            >
              Reset
            </button>
            <div className="text-xs text-gray-400">Range: {formatToNaira(dataMin || 0)} - {formatToNaira(dataMax || 0)}</div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 md:hidden"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 md:p-8 mt-4 md:mt-0">
        <h1 className="hidden md:block text-4xl font-bold text-blue-700 mb-2">
          {selectedCategory}
        </h1>
        <p className="text-gray-700 mb-6 max-w-xl text-sm sm:text-base">
          {categoryDescriptions[selectedCategory] || "Browse our products."}
        </p>

        <div className="mb-4 text-gray-500 text-sm sm:text-base">
          Showing {filteredProducts.length} result
          {filteredProducts.length !== 1 ? "s" : ""}
        </div>

        {/* Responsive product grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {paginatedProducts.map((product) => (
            <Link
              key={product.id ?? product.goods_id}
              href={`/product/${product.goods_id ?? product.id}`}
              className="bg-white rounded-lg shadow p-3 sm:p-4 flex flex-col items-center hover:shadow-lg transition"
            >
              {product.thumb_url || (product.image as string) ? (
                <Image
                  src={
                    (product.thumb_url as string) ||
                    (product.image as string) ||
                    ""
                  }
                  alt={
                    (product.title as string) ||
                    (product.name as string) ||
                    "product"
                  }
                  width={160}
                  height={160}
                  className="object-contain mb-2 w-full h-40"
                  unoptimized
                />
              ) : (
                <div className="w-full h-40 bg-gray-100 mb-2" />
              )}
              <div className="font-semibold text-center mb-1 text-sm sm:text-base h-14 overflow-hidden">
                {(product.title as string) || (product.name as string)}
              </div>
              <div className="text-purple-700 font-bold mb-1 text-sm sm:text-lg">
                {formatToNaira(
                  (product["price_info.price_str"] as string) ||
                    (product.price as string)
                )}
              </div>
              {((product["price_info.market_price_str"] as string) ||
                (product.oldPrice as string)) && (
                <div className="text-xs sm:text-sm text-gray-400 line-through">
                  {formatToNaira(
                    (product["price_info.market_price_str"] as string) ||
                      (product.oldPrice as string)
                  )}
                </div>
              )}
            </Link>
          ))}
        </div>

        {/* Pagination controls */}
        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-center space-x-2 sm:space-x-3 flex-wrap">
            <button
              className="px-3 py-1 bg-white border rounded disabled:opacity-50 text-sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              Prev
            </button>
            <div className="flex items-center space-x-1">
              {pagesToShow.map((pg, idx) =>
                typeof pg === "number" ? (
                  <button
                    key={pg}
                    onClick={() => setCurrentPage(pg)}
                    className={`px-3 py-1 rounded text-sm ${
                      pg === currentPage ? "bg-purple-600 text-white" : "bg-white border"
                    }`}
                  >
                    {pg}
                  </button>
                ) : (
                  <span key={`dots-${idx}`} className="px-2 text-sm text-gray-400">...</span>
                )
              )}
            </div>
            <button
              className="px-3 py-1 bg-white border rounded disabled:opacity-50 text-sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default HomeAppliance;

// function getCategoryKeywords(label: string) {
//   const cat = categories.find((c) => c.label === label);
//   return cat?.keywords || [];
// }

// function HomeAppliance() {
//   const [selectedCategory, setSelectedCategory] = useState("Home Appliances");
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 12;

//   // Price filter state (values are in NGN)
//   const [minPriceFilter, setMinPriceFilter] = useState<number | null>(null);
//   const [maxPriceFilter, setMaxPriceFilter] = useState<number | null>(null);

//   // Helper to derive exchange rate (same logic as formatToNaira)
//   const getRate = () => {
//     let rate = 800;
//     try {
//       const env = typeof process !== 'undefined' ? (process.env.NEXT_PUBLIC_USD_TO_NGN || undefined) : undefined;
//       const parsed = env ? Number(env) : NaN;
//       if (Number.isFinite(parsed) && parsed > 0) rate = parsed;
//     } catch {
//       // ignore
//     }
//     return rate;
//   };

//   const rate = getRate();

//   const usdStringToNgnNumber = React.useCallback((usdStr?: string | null): number => {
//     if (!usdStr) return 0;
//     const clean = String(usdStr).replace(/[^0-9.]/g, "");
//     const usd = parseFloat(clean || "0") || 0;
//     return Math.round(usd * rate);
//   }, [rate]);

//   // Convert productsData to typed array
//   const raw = productsData as RawProduct[];

//   // Compute available min/max prices from the dataset (NGN)
//   const allPrices = raw.map((p) => usdStringToNgnNumber((p["price_info.price_str"] as string | undefined) || (p.price as string | undefined)));
//   const dataMin = Math.min(...allPrices.filter(Boolean));
//   const dataMax = Math.max(...allPrices.filter(Boolean));

//   // Initialize filters to full range on first render
//   React.useEffect(() => {
//     if (minPriceFilter === null) setMinPriceFilter(dataMin || 0);
//     if (maxPriceFilter === null) setMaxPriceFilter(dataMax || 0);
//     // reset to page 1 when category changes
//     setCurrentPage(1);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [selectedCategory]);

//   // Filter products by selected category and price
//   const filteredProducts = useMemo(() => {
//     const keywords = selectedCategory === "All" ? [] : getCategoryKeywords(selectedCategory).map((k) => k.toLowerCase());
//     const matched = raw.filter((product: RawProduct) => {
//       const name = ((product.title as string) || (product.name as string) || "").toLowerCase();
//       const byCat = selectedCategory === "All" ? true : keywords.some((kw) => name.includes(kw));
//       if (!byCat) return false;
//       const priceNgn = usdStringToNgnNumber((product["price_info.price_str"] as string | undefined) || (product.price as string | undefined));
//       const minOK = minPriceFilter !== null ? priceNgn >= (minPriceFilter as number) : true;
//       const maxOK = maxPriceFilter !== null ? priceNgn <= (maxPriceFilter as number) : true;
//       return minOK && maxOK;
//     });
//     return matched;
//   }, [raw, selectedCategory, minPriceFilter, maxPriceFilter, usdStringToNgnNumber]);

//   // Pagination
//   const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
//   const paginatedProducts = React.useMemo(() => {
//     const start = (currentPage - 1) * itemsPerPage;
//     return filteredProducts.slice(start, start + itemsPerPage);
//   }, [filteredProducts, currentPage, itemsPerPage]);

//   return (
//     <div className="flex min-h-screen bg-[#f7fbfc]">
//       {/* Sidebar */}
//       <aside className="w-64 border-r p-6 bg-white">
//         <h2 className="text-lg font-bold mb-6">Categories</h2>
//         <ul className="space-y-2">
//           {categories.map((cat) => (
//             <li key={cat.label}>
//               <button
//                 className={`w-full text-left px-2 py-1 rounded transition ${
//                   selectedCategory === cat.label
//                     ? "bg-purple-100 text-purple-700 font-semibold"
//                     : "hover:bg-gray-100"
//                 }`}
//                 onClick={() => setSelectedCategory(cat.label)}
//               >
//                 {cat.label}
//               </button>
//             </li>
//           ))}
//         </ul>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-8">
//         <h1 className="text-4xl font-bold text-blue-700 mb-2">{selectedCategory}</h1>
//         <p className="text-gray-700 mb-6" style={{ maxWidth: 700 }}>
//           {categoryDescriptions[selectedCategory] || "Browse our products."}
//         </p>
//         <div className="mb-4 text-gray-500">
//           Showing {filteredProducts.length} result{filteredProducts.length !== 1 ? "s" : ""}
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
//           {paginatedProducts.map((product) => (
//             <div key={product.id ?? product.goods_id} className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
//               {product.thumb_url || (product.image as string) ? (
//                 <Image
//                   src={(product.thumb_url as string) || (product.image as string) || ''}
//                   alt={(product.title as string) || (product.name as string) || 'product'}
//                   width={180}
//                   height={180}
//                   className="object-contain mb-2"
//                   unoptimized
//                 />
//               ) : (
//                 <div className="w-40 h-40 bg-gray-100 mb-2" />
//               )}
//               <div className="font-semibold text-center mb-1">{(product.title as string) || (product.name as string)}</div>
//               <div className="text-lg text-purple-700 font-bold mb-1">
//                 {formatToNaira((product["price_info.price_str"] as unknown as string) || (product.price as string))}
//               </div>
//               {( (product["price_info.market_price_str"] as unknown as string) || (product.oldPrice as string)) && (
//                 <div className="text-sm text-gray-400 line-through">
//                   {formatToNaira((product["price_info.market_price_str"] as unknown as string) || (product.oldPrice as string))}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//         {/* Pagination controls */}
//         {totalPages > 1 && (
//           <div className="mt-6 flex items-center justify-center space-x-3">
//             <button
//               className="px-3 py-1 bg-white border rounded disabled:opacity-50"
//               disabled={currentPage === 1}
//               onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
//             >
//               Prev
//             </button>
//             <div className="flex items-center space-x-1">
//               {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
//                 <button
//                   key={pg}
//                   onClick={() => setCurrentPage(pg)}
//                   className={`px-3 py-1 rounded ${pg === currentPage ? 'bg-purple-600 text-white' : 'bg-white border'}`}
//                 >
//                   {pg}
//                 </button>
//               ))}
//             </div>
//             <button
//               className="px-3 py-1 bg-white border rounded disabled:opacity-50"
//               disabled={currentPage === totalPages}
//               onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
//             >
//               Next
//             </button>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }

// export default HomeAppliance;