"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatToNaira } from "@/_lib/utils";

const countryOptions = [
  "United Kingdom (UK)",
  "United States (US)",
  "Nigeria",
  "Canada",
  "Germany",
  "Australia",
];

export default function CheckoutPage() {
  const router = useRouter();
  const {
    state: { items },
  } = useCart();

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    country: "United Kingdom (UK)",
    zip: "",
    phone: "",
    notes: "",
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);

  const subtotal = useMemo(
    () =>
      items.reduce((total, item) => {
        const price = parseFloat(String(item.price).replace(/[^0-9.]/g, "")) || 0;
        return total + price * item.quantity;
      }, 0),
    [items]
  );

  const shippingEstimate = subtotal > 0 ? 1500 : 0;
  const grandTotal = subtotal + shippingEstimate;

  const progressSteps = [
    { label: "Shipping", active: true },
    { label: "Payment", active: paymentMethod !== null },
    { label: "Review", active: false },
  ];

  const fieldClass =
    "w-full rounded-[28px] border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 shadow-sm transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

  function validate() {
    const errs: string[] = [];
    if (!form.firstName.trim()) errs.push("First name is required.");
    if (!form.lastName.trim()) errs.push("Last name is required.");
    if (!form.address.trim()) errs.push("Street address is required.");
    if (!form.city.trim()) errs.push("Town / City is required.");
    if (!form.zip.trim()) errs.push("ZIP code is required.");
    if (!form.phone.trim()) errs.push("Phone number is required.");
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.push("A valid email address is required.");
    return errs;
  }

  function handleSubmit(e?: React.SyntheticEvent) {
    if (e) e.preventDefault();
    const errs = validate();
    if (errs.length > 0) {
      setErrors(errs);
      return;
    }
    setErrors([]);
    if (!paymentMethod) {
      setErrors(["Select a payment method before placing your order."]);
      return;
    }
    router.push(`/checkout/${paymentMethod}`);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="container mx-auto px-4 py-10 lg:px-6 lg:py-14"
    >
      <section className="mb-10 rounded-[32px] border border-white/90 bg-white/90 p-6 shadow-soft backdrop-blur-xl lg:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <span className="inline-flex rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
              Premium Checkout
            </span>
            <div className="space-y-2">
              <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
                Secure, effortless checkout
              </h1>
              <p className="max-w-2xl text-base text-neutral-600">
                Complete your order with a premium cart experience crafted for fast, confident purchases.
              </p>
            </div>
          </div>
          <div className="grid w-full grid-cols-3 gap-3 text-center text-sm text-neutral-600 sm:w-[420px]">
            {progressSteps.map((step) => (
              <div
                key={step.label}
                className={`rounded-[28px] border px-4 py-3 ${
                  step.active
                    ? "border-primary/20 bg-primary/5 text-primary"
                    : "border-neutral-200 bg-neutral-50"
                }`}
              >
                {step.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex min-h-[360px] items-center justify-center rounded-[32px] border border-dashed border-neutral-300 bg-white/90 p-10 shadow-soft"
        >
          <div className="max-w-md text-center">
            <h2 className="mb-4 text-3xl font-semibold text-neutral-950">Your cart is empty</h2>
            <p className="mb-6 text-neutral-600">
              Add premium electronics to your cart and enjoy a fast, modern checkout experience.
            </p>
            <Link
              href="/home"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-700"
            >
              Continue shopping
            </Link>
          </div>
        </motion.div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr]">
          <motion.section
            layout
            className="space-y-8 rounded-[32px] bg-white p-6 shadow-soft lg:p-8"
          >
            {errors.length > 0 && (
              <div className="rounded-3xl border border-error/20 bg-error/10 p-4 text-sm text-error">
                <p className="font-semibold">We found a few issues:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {errors.map((err, index) => (
                    <li key={index}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-3">
                <h2 className="text-xl font-semibold text-neutral-950">Contact details</h2>
                <label className="block text-sm font-medium text-neutral-700">Email address</label>
                <input
                  type="email"
                  aria-label="Email address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={fieldClass}
                />
              </div>
              <div className="space-y-3">
                <h2 className="text-xl font-semibold text-neutral-950">Billing address</h2>
                <label className="block text-sm font-medium text-neutral-700">Street address</label>
                <input
                  type="text"
                  aria-label="Street address"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House number and street"
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-neutral-700">First name</label>
                <input
                  type="text"
                  aria-label="First name"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  placeholder="First name"
                  className={fieldClass}
                />
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-neutral-700">Last name</label>
                <input
                  type="text"
                  aria-label="Last name"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  placeholder="Last name"
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-neutral-700">City</label>
                <input
                  type="text"
                  aria-label="City"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="City"
                  className={fieldClass}
                />
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-neutral-700">State / Region</label>
                <input
                  type="text"
                  aria-label="State or region"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  placeholder="State / Region"
                  className={fieldClass}
                />
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-neutral-700">ZIP code</label>
                <input
                  type="text"
                  aria-label="ZIP code"
                  value={form.zip}
                  onChange={(e) => setForm({ ...form, zip: e.target.value })}
                  placeholder="ZIP code"
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-neutral-700">Country</label>
                <select
                  aria-label="Country"
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className={fieldClass}
                >
                  {countryOptions.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-neutral-700">Phone number</label>
                <input
                  type="tel"
                  aria-label="Phone number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+1 234 567 8900"
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-neutral-700">Apartment, suite, unit, etc. (optional)</label>
              <input
                type="text"
                aria-label="Apartment or unit"
                value={form.apartment}
                onChange={(e) => setForm({ ...form, apartment: e.target.value })}
                placeholder="Apartment, suite, unit..."
                className={fieldClass}
              />
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-neutral-700">Order notes</label>
              <textarea
                aria-label="Order notes"
                rows={4}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Add special delivery instructions or gift notes."
                className={fieldClass}
              />
            </div>
          </motion.section>

          <aside className="space-y-8 rounded-[32px] bg-gradient-to-br from-white to-slate-50 p-6 shadow-soft lg:p-8">
            <div className="flex items-center gap-3 text-sm text-neutral-500">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                $</span>
              <div>Order summary</div>
            </div>

            <div className="space-y-4 rounded-3xl border border-neutral-200 bg-white p-5">
              {items.map((item) => {
                const itemPrice = parseFloat(String(item.price).replace(/[^0-9.]/g, "")) || 0;
                return (
                  <div key={item.id} className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 rounded-3xl border border-neutral-200 object-contain p-2"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-neutral-950">{item.name}</p>
                      <p className="text-xs text-neutral-500">Qty {item.quantity}</p>
                    </div>
                    <p className="text-sm font-semibold text-neutral-950">
                      {formatToNaira((itemPrice * item.quantity).toString())}
                    </p>
                  </div>
                );
              })}
              <div className="rounded-3xl bg-neutral-50 p-4 text-sm text-neutral-600">
                <p className="font-medium text-neutral-900">Need help?</p>
                <p>
                  Contact our checkout team at <span className="text-primary">support@electronicstore.com</span>.
                </p>
              </div>
            </div>

            <div className="space-y-4 rounded-3xl border border-neutral-200 bg-white p-5 text-sm text-neutral-600">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>{formatToNaira(subtotal.toString())}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping estimate</span>
                <span>{formatToNaira(shippingEstimate.toString())}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Discount</span>
                <span className="text-success">-₦0</span>
              </div>
            </div>

            <div className="rounded-3xl bg-primary/5 p-6 text-center">
              <p className="text-sm uppercase tracking-[0.2em] text-primary">Total</p>
              <p className="mt-2 text-3xl font-semibold text-neutral-950">{formatToNaira(grandTotal.toString())}</p>
            </div>

            <div className="grid gap-3">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-neutral-900">Choose payment</p>
                <div className="grid gap-3">
                  <label className="flex items-center justify-between gap-4 rounded-[28px] border border-neutral-200 bg-white p-3 text-sm transition hover:border-primary hover:bg-primary/5">
                    <span>Paystack</span>
                    <input
                      type="radio"
                      name="payment-method"
                      value="paystack"
                      checked={paymentMethod === "paystack"}
                      onChange={() => setPaymentMethod("paystack")}
                      className="peer sr-only"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-4 rounded-[28px] border border-neutral-200 bg-white p-3 text-sm transition hover:border-primary hover:bg-primary/5">
                    <span>Stripe</span>
                    <input
                      type="radio"
                      name="payment-method"
                      value="stripe"
                      checked={paymentMethod === "stripe"}
                      onChange={() => setPaymentMethod("stripe")}
                      className="peer sr-only"
                    />
                  </label>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="inline-flex w-full items-center justify-center rounded-[28px] bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-700"
              >
                Continue to payment
              </button>
              <Link
                href="/cart"
                className="inline-flex w-full items-center justify-center rounded-[28px] border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-50"
              >
                Review cart
              </Link>
            </div>
          </aside>
        </div>
      )}
    </motion.div>
  );
}
