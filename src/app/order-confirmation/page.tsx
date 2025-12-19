"use client";

import React from "react";
import Link from "next/link";

export default function OrderConfirmation() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow text-center">
        <h1 className="text-3xl font-bold mb-4">Thank you — your order is confirmed!</h1>
        <p className="mb-6">We have received your order and will send updates to your email shortly.</p>
        <Link href="/" className="px-6 py-3 bg-purple-600 text-white rounded">Continue shopping</Link>
      </div>
    </div>
  );
}
