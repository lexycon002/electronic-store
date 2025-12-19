import { NextResponse } from "next/server";
import rawProducts from "../../../../data/products.json";

// NOTE: keep price strings in their original USD format here so
// the front-end can format to Naira consistently using the shared
// `formatToNaira` utility. Returning already-converted Naira here
// caused inconsistent display between the product list and detail pages.

export async function GET() {
  try {
    console.log("Loaded products length:", rawProducts?.length || 0);

    // Keep price fields as the raw USD strings (e.g. "$1,249.00").
    // The UI components call `formatToNaira` so conversion happens
    // consistently in one place.
    const formattedProducts = (rawProducts || [])
      .filter((p) => p.title && p.thumb_url && p["price_info.price_str"]) // Only include products with required fields
      .map((p, index) => ({
        id: p.goods_id || index,
        name: p.title.trim(), // Clean up title
        image: p.thumb_url,
        price: p["price_info.price_str"],
        oldPrice: p["price_info.market_price_str"] || p["price_info.price_str"], // Fallback to regular price
        discount: p["price_info.reduction"] || 0,
        rating: parseFloat(p["comment.goods_score"]) || 0,
        sales: p.sales_num || "0",
        url: p.link_url || "#",
      }));

    return NextResponse.json(formattedProducts);
  } catch (err) {
    console.error("Error loading products.json:", err);
    return NextResponse.json({ error: "Failed to load products" }, { status: 500 });
  }
}
