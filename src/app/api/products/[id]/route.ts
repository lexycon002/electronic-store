import { NextRequest, NextResponse } from "next/server";
import * as fs from "fs";
import * as path from "path";

type RawProduct = {
  thumb_url: string;
  title: string;
  "price_info.price_str": string;
  "price_info.market_price_str": string;
  "price_info.reduction": number;
  "comment.goods_score": number;
  sales_num: string;
  goods_id: number;
};

type Product = {
  id: string | number;
  name: string;
  price: string;
  oldPrice: string;
  image: string;
  description?: string;
  rating?: number;
  sales?: string;
};

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const productsPath = path.join(process.cwd(), "data", "products.json");
    const data = fs.readFileSync(productsPath, "utf-8");
    const rawProducts: RawProduct[] = JSON.parse(data);

    const rawProduct = rawProducts.find((p) => String(p.goods_id) === id);
    if (!rawProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Transform the raw product data into our expected format
    const transformedProduct: Product = {
      id: rawProduct.goods_id,
      name: rawProduct.title,
      price: rawProduct["price_info.price_str"],
      oldPrice: rawProduct["price_info.market_price_str"],
      image: rawProduct.thumb_url,
      rating: rawProduct["comment.goods_score"],
      sales: rawProduct.sales_num
    };

    // Add some sample categories based on the product name
    const categories = [];
    const name = transformedProduct.name.toLowerCase();
    
    if (name.includes("watch") || name.includes("smart")) categories.push("Smart Watches");
    if (name.includes("phone") || name.includes("mobile")) categories.push("Phones");
    if (name.includes("laptop") || name.includes("computer")) categories.push("Computers");
    if (name.includes("tv") || name.includes("television")) categories.push("TVs");
    if (name.includes("kitchen") || name.includes("blender")) categories.push("Kitchen Appliances");
    if (name.includes("home") || name.includes("appliance")) categories.push("Home Appliances");
    if (name.includes("projector")) categories.push("Projectors");
    if (name.includes("speaker") || name.includes("audio")) categories.push("Audio Equipment");
    
    // Add a generic category if none matched
    if (categories.length === 0) categories.push("Electronics");

    // Add a sample description
    const description = `The ${transformedProduct.name} is a high-quality electronic device designed to meet your needs. It comes with excellent features and reliability you can trust.`;

    return NextResponse.json({
      ...transformedProduct,
      categories,
      description
    });
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}