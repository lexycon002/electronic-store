"use client";

import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import CustomButton from "./CustomButton";
import { formatToNaira } from '@/_lib/utils';

type Product = {
  id: string | number;
  goods_id?: string | number;
  name: string;
  image: string;
  price: string;
  oldPrice: string;
  discount?: number;
  rating?: number;
  sales?: string;
  url?: string;
  err?: string;
};

export default function FeaturedProd() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) {
          const text = await res.text();
          setError(`API error: ${res.status} ${text}`);
          setLoading(false);
          return;
        }

        const data = await res.json();
        const list = Array.isArray(data) ? (data as Product[]) : [];
        setProducts(list.slice(0, 8));
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError(String(err));
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <section className="my-10 px-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold text-gray-900 lg:text-3xl">Todays Best Deal</h1>
        <a href="#" className="text-purple-600 hover:underline font-semibold md:text-xl lg:text-2xl">
          See more
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {loading ? (
          <div className="col-span-full text-gray-500">Loading...</div>
        ) : error ? (
          <div className="col-span-full text-red-600">{error}</div>
        ) : products.length > 0 ? (
          products.map((product) => (
            <a
              key={product.id}
              href={`/product/${product.id ?? product.goods_id}`}
              className="relative bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition block"
            >
              <span className="absolute top-3 left-3 bg-gray-100 text-gray-800 text-xs font-bold px-3 py-1 rounded-full">
                Sale!
              </span>

              <Image
                src={product.image || "/images/placeholder.png"}
                alt={product.name}
                className="w-full h-48 object-contain mb-4"
                width={400}
                height={400}
                unoptimized
              />

              <div>
                <div className="flex text-yellow-400 mb-1">
                  {Array.from({ length: Math.max(1, Math.round(product.rating || 4)) }).map((_, j) => (
                    <span key={j}>★</span>
                  ))}
                </div>

                <h2 className="text-md font-semibold text-gray-900 line-clamp-2">
                  {product.name}
                </h2>

                <div className="mt-2">
                  <span className="text-gray-400 line-through mr-2">{formatToNaira(product.oldPrice)}</span>
                  <span className="text-black font-bold">{formatToNaira(product.price)}</span>
                </div>
              </div>

              <div className="gap-4 p-4 flex items-center justify-between">
                    <CustomButton label="Buy Now" className="flex items-center justify-center w-60"/>
                    <CustomButton label={<ShoppingCart size={27}/>} className="w-20 p-4 flex items-center justify-center"/>
                    </div>
            </a>
          ))
        ) : (
          <div className="col-span-full text-gray-500">No products available</div>
        )}
      </div>
    </section>
  );
}
