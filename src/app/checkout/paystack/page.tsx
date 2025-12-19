"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { formatToNaira } from "@/_lib/utils";

export default function PaystackTest() {
  const router = useRouter();
  const { state: { items }, clearCart } = useCart();

  const subtotal = items.reduce((t, it) => t + (parseFloat(String(it.price).replace(/[^0-9.]/g, '')) || 0) * it.quantity, 0);

  function simulateSuccess() {
    // Simulate payment success
    clearCart();
    router.push('/order-confirmation');
  }

  function simulateFail() {
    router.push('/checkout');
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow text-center">
        <h2 className="text-2xl font-bold mb-4">Paystack Test Payment</h2>
        <p className="mb-4">This is a simulated Paystack checkout page for testing. Order total: <strong>{formatToNaira(subtotal.toString())}</strong></p>
        <div className="flex gap-3 justify-center">
          <button onClick={simulateSuccess} className="px-4 py-2 bg-green-600 text-white rounded">Simulate Success</button>
          <button onClick={simulateFail} className="px-4 py-2 bg-red-500 text-white rounded">Simulate Failure</button>
        </div>
      </div>
    </div>
  );
}
