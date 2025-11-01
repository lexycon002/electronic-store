import { NextResponse } from "next/server";
import rawProducts from "../../../../data/products.json";

// Convert USD to Naira
function usdToNaira(usdPrice) {
  if (!usdPrice) return "0.00";
  const cleanPrice = usdPrice.replace('$', '').replace(',', '');
  const nairaAmount = parseFloat(cleanPrice) * 850;
  return nairaAmount.toFixed(2);
}

export async function GET() {
  try {
    console.log("Loaded products length:", rawProducts?.length || 0);

    const formattedProducts = (rawProducts || [])
      .filter(p => p.title && p.thumb_url && p["price_info.price_str"]) // Only include products with required fields
      .map((p, index) => ({
        id: p.goods_id || index,
        name: p.title.trim(), // Clean up title
        image: p.thumb_url,
        price: usdToNaira(p["price_info.price_str"]),
        oldPrice: usdToNaira(p["price_info.market_price_str"] || p["price_info.price_str"]), // Fallback to regular price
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
