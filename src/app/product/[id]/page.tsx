"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { formatToNaira } from "@/_lib/utils";
import { Check, Minus, Plus, ShoppingCart } from "lucide-react";
import { toast } from 'react-toastify';
import TopFeatured from '@/components/TopFeatured';

// Payment methods use a single combined image saved in public/images/payment.png

export default function ProductDetail() {
  const params = useParams();
  const id = params?.id as string;
  type Product = {
    id: string | number;
    name: string;
    image: string;
    price: string;
    oldPrice: string;
    description: string;
    categories: string[];
  };

  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [showFade, setShowFade] = useState(false);
  const [showOoze, setShowOoze] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews'>('description');
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product");
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProduct();
  }, [id]);

  const handleIncrement = () => setQuantity(prev => prev + 1);
  const handleDecrement = () => setQuantity(prev => Math.max(1, prev - 1));

  const handleAddToCart = async () => {
    if (!product) return;
    // Start fade overlay
    setAddingToCart(true);
    setShowFade(true);

    // small fade in
    await new Promise((r) => setTimeout(r, 300));

    // start oozing bubbles
    setShowOoze(true);

    // keep oozing for a short duration
    await new Promise((r) => setTimeout(r, 1200));

    // finish animation
    setShowOoze(false);
    setShowFade(false);

    // simulate adding to cart now
    addToCart({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity: quantity,
    });

    try {
      toast.success(`${product.name} added to cart`);
    } catch (err) {
      console.warn('Toast failed', err);
    }

    setAddingToCart(false);
    setAddedToCart(true);
  };

  if (loading) return <div className="text-center p-8">Loading...</div>;
  if (!product) return <div className="text-center p-8">Product not found</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left Column - Product Images */}
        <div className="space-y-4">
          <div className="relative h-[500px] bg-white rounded-lg">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-4"
              unoptimized
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((idx) => (
              <div key={idx} className="relative h-24 bg-white rounded cursor-pointer hover:ring-2 ring-purple-600">
                <Image
                  src={product.image}
                  alt={`${product.name} view ${idx}`}
                  fill
                  className="object-contain p-2"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Product Info */}
        <div className="space-y-6">
          {/* Breadcrumb */}
          <nav className="text-sm text-gray-500">
            Home / Audio & Video / {product.categories?.[0]}
          </nav>

          {/* Title and Price */}
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">{product.name}</h1>
            <div className="flex items-baseline gap-4">
              <div className="text-3xl font-bold text-purple-600">
                {formatToNaira(product.price)}
              </div>
              {product.oldPrice !== "0.00" && (
                <div className="text-xl text-gray-400 line-through">
                  {formatToNaira(product.oldPrice)}
                </div>
              )}
            </div>
          </div>

          {/* Key Features */}
          <div className="space-y-2">
            <h3 className="font-semibold">Key Features</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              <li>Newest technology</li>
              <li>Best in class components</li>
              <li>Enhanced UHD 3840 × 2160</li>
              <li>Maintenance free</li>
              <li>15 years warranty</li>
            </ul>
          </div>

          {/* Add to Cart Section */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 py-6 border-t border-b">
            <div className="flex items-center border rounded bg-white shadow-sm w-full sm:w-auto">
              <button
                onClick={handleDecrement}
                className="px-3 sm:px-5 py-2.5 sm:py-3 hover:bg-gray-50 active:bg-gray-100 flex-1 sm:flex-none"
                disabled={quantity <= 1}
              >
                <Minus size={14} />
              </button>
              <span className="px-4 sm:px-6 py-2.5 sm:py-3 border-x min-w-[48px] sm:min-w-[64px] text-center text-base sm:text-lg">
                {quantity}
              </span>
              <button
                onClick={handleIncrement}
                className="px-3 sm:px-5 py-2.5 sm:py-3 hover:bg-gray-50 active:bg-gray-100 flex-1 sm:flex-none"
              >
                <Plus size={16} />
              </button>
            </div>

            <div className="flex-1 w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <button
                  onClick={handleAddToCart}
                  className={`w-full flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-lg text-sm sm:text-base transition-all ${
                    addedToCart
                      ? 'bg-green-600 hover:bg-green-700'
                      : 'bg-purple-600 hover:bg-purple-700'
                  } text-white relative z-0`}
                >
                  {addingToCart ? (
                    <>
                      <ShoppingCart size={20} />
                      Adding...
                    </>
                  ) : addedToCart ? (
                    <>
                      <Check size={20} />
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={20} />
                      Add to Cart
                    </>
                  )}
                </button>

                {/* Fade overlay + oozing bubbles */}
                {(showFade || showOoze) && (
                  <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity ${showFade ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="absolute inset-0 bg-white/40 rounded-lg" />
                    {showOoze && (
                      <div className="relative z-10 flex items-center gap-3">
                        <span className="ooze-bubble" />
                        <span className="ooze-bubble" />
                        <span className="ooze-bubble" />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {addedToCart && (
                <Link
                  href="/cart"
                  className="w-full sm:w-auto text-center px-4 sm:px-6 py-2.5 sm:py-3.5 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 text-sm sm:text-base font-medium"
                >
                  View Cart
                </Link>
              )}
            </div>
          </div>

          {/* Payment Methods */}
          <div className="flex items-center">
            <div className="relative h-10 w-96">
              <Image
                src="/images/payment.png"
                alt="Payment methods"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mt-12">
        <div className="border-b">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('description')}
              className={`py-4 font-medium relative ${
                activeTab === 'description' ? 'text-purple-600' : 'text-gray-600'
              }`}
            >
              Description
              {activeTab === 'description' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`py-4 font-medium relative ${
                activeTab === 'reviews' ? 'text-purple-600' : 'text-gray-600'
              }`}
            >
              Reviews (0)
              {activeTab === 'reviews' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600" />
              )}
            </button>
          </div>
        </div>

        <div className="py-8">
          {activeTab === 'description' ? (
            <div className="prose max-w-none">
              <TopFeatured />
            </div>
          ) : (
            <div className="text-gray-600">No reviews yet.</div>
          )}
        </div>
      </div>

      {/* animation styles for add-to-cart oozing effect */}
      <style jsx>{`
        .ooze-bubble {
          display: inline-block;
          width: 10px;
          height: 10px;
          border-radius: 9999px;
          background: rgba(255,255,255,0.95);
          box-shadow: 0 2px 6px rgba(0,0,0,0.08);
          animation: ooze 900ms ease-in-out infinite;
        }
        .ooze-bubble:nth-child(2) { animation-delay: 140ms; }
        .ooze-bubble:nth-child(3) { animation-delay: 280ms; }

        @keyframes ooze {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.9); opacity: 0.25; }
          100% { transform: scale(1); opacity: 1; }
        }

        /* smooth fade overlay transition */
        .fade-overlay { transition: opacity 220ms ease; }
      `}</style>
    </div>
  );
}