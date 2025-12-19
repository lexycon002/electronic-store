"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { formatToNaira } from "@/_lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const { state: { items }, clearCart } = useCart();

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

  const subtotal = items.reduce((total, item) => {
    const price = parseFloat(String(item.price).replace(/[^0-9.]/g, "")) || 0;
    return total + price * item.quantity;
  }, 0);

  function validate() {
    const errs: string[] = [];
    if (!form.firstName.trim()) errs.push("Billing First name is a required field.");
    if (!form.lastName.trim()) errs.push("Billing Last name is a required field.");
    if (!form.address.trim()) errs.push("Billing Street address is a required field.");
    if (!form.city.trim()) errs.push("Billing Town / City is a required field.");
    if (!form.zip.trim()) errs.push("Billing ZIP Code is a required field.");
    if (!form.phone.trim()) errs.push("Billing Phone is a required field.");
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.push("Billing Email address is a required field.");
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
    // If no payment chosen, prompt user to choose before placing order
    if (!paymentMethod) {
      setErrors(["Please choose a payment method (Paystack or Stripe) before placing order."]);
      return;
    }

    // Redirect to the corresponding test payment page (simulates real integration)
    router.push(`/checkout/${paymentMethod}`);
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {errors.length > 0 && (
            <div className="border border-red-400 bg-red-50 text-red-700 p-4 mb-6">
              <ul className="list-disc pl-5">
                {errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6 w-4/5 bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-2">Contact</h2>
            <input
              aria-label="Email Address"
              placeholder="Email Address *"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`w-full px-3 py-2 border rounded ${errors.some(er => er.toLowerCase().includes('email')) ? 'border-red-500' : ''}`}
            />

            <h3 className="text-lg font-semibold">Billing Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <input
                placeholder="First name *"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                className={`px-3 py-2 border rounded ${errors.some(er => er.toLowerCase().includes('first name')) ? 'border-red-500' : ''}`}
              />
              <input
                placeholder="Last name *"
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                className={`px-3 py-2 border rounded ${errors.some(er => er.toLowerCase().includes('last name')) ? 'border-red-500' : ''}`}
              />
            </div>

            <div>
              {/* Full country selector */}
              <select
                className="w-full px-3 py-1 h-10 border rounded mb-3"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
              >
                {[
                  'Afghanistan','Åland Islands','Albania','Algeria','American Samoa','Andorra','Angola','Anguilla','Antarctica','Antigua and Barbuda','Argentina','Armenia','Aruba','Australia','Austria','Azerbaijan','Bahamas','Bahrain','Bangladesh','Barbados','Belarus','Belgium','Belize','Benin','Bermuda','Bhutan','Bolivia','Bonaire, Sint Eustatius and Saba','Bosnia and Herzegovina','Botswana','Bouvet Island','Brazil','British Indian Ocean Territory','Brunei Darussalam','Bulgaria','Burkina Faso','Burundi','Cabo Verde','Cambodia','Cameroon','Canada','Cayman Islands','Central African Republic','Chad','Chile','China','Christmas Island','Cocos (Keeling) Islands','Colombia','Comoros','Congo','Congo (Democratic Republic)','Cook Islands','Costa Rica','Côte d’Ivoire','Croatia','Cuba','Curaçao','Cyprus','Czechia','Denmark','Djibouti','Dominica','Dominican Republic','Ecuador','Egypt','El Salvador','Equatorial Guinea','Eritrea','Estonia','Eswatini','Ethiopia','Falkland Islands (Malvinas)','Faroe Islands','Fiji','Finland','France','French Guiana','French Polynesia','French Southern Territories','Gabon','Gambia','Georgia','Germany','Ghana','Gibraltar','Greece','Greenland','Grenada','Guadeloupe','Guam','Guatemala','Guernsey','Guinea','Guinea-Bissau','Guyana','Haiti','Heard Island and McDonald Islands','Holy See','Honduras','Hong Kong','Hungary','Iceland','India','Indonesia','Iran','Iraq','Ireland','Isle of Man','Israel','Italy','Jamaica','Japan','Jersey','Jordan','Kazakhstan','Kenya','Kiribati','Kuwait','Kyrgyzstan','Lao People\'s Democratic Republic','Latvia','Lebanon','Lesotho','Liberia','Libya','Liechtenstein','Lithuania','Luxembourg','Macao','Madagascar','Malawi','Malaysia','Maldives','Mali','Malta','Marshall Islands','Martinique','Mauritania','Mauritius','Mayotte','Mexico','Micronesia','Moldova','Monaco','Mongolia','Montenegro','Montserrat','Morocco','Mozambique','Myanmar','Namibia','Nauru','Nepal','Netherlands','New Caledonia','New Zealand','Nicaragua','Niger','Nigeria','Niue','Norfolk Island','North Macedonia','Northern Mariana Islands','Norway','Oman','Pakistan','Palau','Palestine','Panama','Papua New Guinea','Paraguay','Peru','Philippines','Pitcairn','Poland','Portugal','Puerto Rico','Qatar','Réunion','Romania','Russian Federation','Rwanda','Saint Barthélemy','Saint Helena, Ascension and Tristan da Cunha','Saint Kitts and Nevis','Saint Lucia','Saint Martin (French part)','Saint Pierre and Miquelon','Saint Vincent and the Grenadines','Samoa','San Marino','Sao Tome and Principe','Saudi Arabia','Senegal','Serbia','Seychelles','Sierra Leone','Singapore','Sint Maarten (Dutch part)','Slovakia','Slovenia','Solomon Islands','Somalia','South Africa','South Georgia and the South Sandwich Islands','South Korea','South Sudan','Spain','Sri Lanka','Sudan','Suriname','Svalbard and Jan Mayen','Sweden','Switzerland','Syrian Arab Republic','Taiwan','Tajikistan','Tanzania','Thailand','Timor-Leste','Togo','Tokelau','Tonga','Trinidad and Tobago','Tunisia','Turkey','Turkmenistan','Turks and Caicos Islands','Tuvalu','Uganda','Ukraine','United Arab Emirates','United Kingdom (UK)','United States (US)','United States Minor Outlying Islands','Uruguay','Uzbekistan','Vanuatu','Venezuela','Viet Nam','Virgin Islands (British)','Virgin Islands (U.S.)','Wallis and Futuna','Western Sahara','Yemen','Zambia','Zimbabwe'
                ].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <input
                placeholder="House number and street name *"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className={`w-full px-3 py-2 border rounded ${errors.some(er => er.toLowerCase().includes('street')) ? 'border-red-500' : ''}`}
              />
            </div>

            <input
              placeholder="Apartment, suite, unit, etc. (optional)"
              value={form.apartment}
              onChange={(e) => setForm({ ...form, apartment: e.target.value })}
              className="w-full px-3 py-2 border rounded"
            />

            <div className="grid grid-cols-3 gap-4">
              <input
                placeholder="Town / City *"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className={`px-3 py-2 border rounded ${errors.some(er => er.toLowerCase().includes('town') || er.toLowerCase().includes('city')) ? 'border-red-500' : ''}`}
              />
              <select className="px-3 py-2 border rounded">
                <option>California</option>
              </select>
              <input
                placeholder="Postcode / ZIP *"
                value={form.zip}
                onChange={(e) => setForm({ ...form, zip: e.target.value })}
                className={`px-3 py-2 border rounded ${errors.some(er => er.toLowerCase().includes('zip') || er.toLowerCase().includes('zip code')) ? 'border-red-500' : ''}`}
              />
            </div>

            <input
              placeholder="Phone *"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className={`w-full px-3 py-2 border rounded ${errors.some(er => er.toLowerCase().includes('phone')) ? 'border-red-500' : ''}`}
            />

            <div>
              <label className="block font-medium mb-1">Additional Information</label>
              <textarea
                placeholder="Notes about your order, e.g. special notes for delivery."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full px-3 py-2 border rounded h-24"
              />
            </div>

            <div className="flex justify-start items-center">
              <Link href="/home" className="text-sm text-gray-600">Continue shopping</Link>
            </div>
          </form>
        </div>

        <aside className="bg-white h-fit p-6 rounded shadow">
          <h3 className="text-lg font-bold mb-4">Your Order</h3>
          <div className="space-y-3">
            {items.map((it) => (
              <div key={it.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={it.image} alt={it.name} className="w-12 h-12 object-contain" />
                  <div>
                    <div className="text-sm font-medium">{it.name}</div>
                    <div className="text-xs text-gray-500">Qty: {it.quantity}</div>
                  </div>
                </div>
                <div className="text-sm font-semibold">{formatToNaira((parseFloat(String(it.price).replace(/[^0-9.]/g, '')) * it.quantity).toString())}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 border-t pt-4">
            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span>{formatToNaira(subtotal.toString())}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>{formatToNaira(subtotal.toString())}</span>
            </div>
          </div>

          {/* Payment methods when form is valid */}
          <div className="mt-6">
            <h4 className="font-semibold mb-2">Payment</h4>
            <div className="space-y-2">
              <label className={`flex items-center gap-3 p-2 border rounded ${paymentMethod === 'paystack' ? 'border-purple-600' : ''}`}>
                <input type="radio" name="payment" checked={paymentMethod === 'paystack'} onChange={() => setPaymentMethod('paystack')} />
                <span>Pay with Paystack</span>
              </label>
              <label className={`flex items-center gap-3 p-2 border rounded ${paymentMethod === 'stripe' ? 'border-purple-600' : ''}`}>
                <input type="radio" name="payment" checked={paymentMethod === 'stripe'} onChange={() => setPaymentMethod('stripe')} />
                <span>Pay with Stripe</span>
              </label>
            </div>
            <div className="mt-4">
              <button onClick={handleSubmit} className="w-full py-3 bg-green-600 text-white rounded">Place Order {formatToNaira(subtotal.toString())}</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
