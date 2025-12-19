"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatToNaira } from "@/_lib/utils";

export default function CartPage() {
  const { state: { items }, updateQuantity, removeFromCart } = useCart();

  const subtotal = items.reduce((total, item) => {
    const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
    return total + (price * item.quantity);
  }, 0);

  if (!items || items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Cart</h1>

        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-xl font-medium mb-4">Your cart is empty</p>
          <p className="text-gray-600 mb-6">Looks like you haven&apos;t added anything to your cart yet.</p>
          <Link href="/home" className="inline-block px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items - Takes up 2 columns */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow p-6">
            <table className="min-w-full table-fixed">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 w-1/2">Product</th>
                  <th className="text-right py-3 w-36">Price</th>
                  <th className="text-center py-3 w-36">Quantity</th>
                  <th className="text-right py-3 w-40">Subtotal</th>
                  <th className="py-3 w-12" />
                </tr>
              </thead>
              <tbody>
                {items.map((item) => {
                  const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
                  const subtotal = price * item.quantity;

                  return (
                    <tr key={item.id} className="border-b">
                      <td className="py-3">
                        <div className="flex items-center gap-4">
                          <div className="relative w-20 h-20">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="object-contain"
                              unoptimized
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-medium">{item.name}</h3>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 text-right">{formatToNaira(item.price)}</td>
                      <td className="py-3">
                        <div className="flex items-center border rounded max-w-[120px]">
                          <button
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="px-3 py-1 hover:bg-gray-100"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="px-3 py-1 border-x min-w-[40px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-3 py-1 hover:bg-gray-100"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </td>
                      <td className="py-3 text-right">{formatToNaira(subtotal.toString())}</td>
                      <td className="py-3 text-center">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 border rounded-full hover:border-red-600 hover:text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <X size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cart Totals - Takes up 1 column */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Cart totals</h2>
            <div className="space-y-4">
              <div className="flex justify-between border-b py-2">
                <span>Subtotal</span>
                <span>{formatToNaira(subtotal.toString())}</span>
              </div>
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>{formatToNaira(subtotal.toString())}</span>
              </div>

              {/* Coupon Section */}
              <div className="mt-6">
                <h3 className="text-lg mb-2">Have a coupon?</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    className="flex-1 px-3 py-2 border rounded"
                  />
                  <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">
                    Apply
                  </button>
                </div>
              </div>

              {/* Checkout Button */}
              <Link href="/checkout" className="w-full block text-center py-3 mt-6 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                Proceed to checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}