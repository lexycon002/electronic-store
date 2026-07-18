"use client";

import Link from "next/link";
import { Search, X, Menu, ShoppingCart, ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // for mobile only
  const { state: { items } } = useCart();

  return (
    <div>
      {/* Top Navbar */}
      <div className="flex items-center justify-between p-4 bg-purple-950 text-white">
        {/* Logo Area */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu Icon */}
          {isMenuOpen ? (
            <X
              className="text-3xl cursor-pointer lg:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
          ) : (
            <Menu
              className="text-3xl cursor-pointer lg:hidden"
              onClick={() => setIsMenuOpen(true)}
            />
          )}
          <Link href="/home">
              <h2 className="font-bold text-xl md:text-3xl">Electronic Store</h2>
          </Link>
        </div>

        {/* Search Area */}
        <div className="relative hidden md:inline-block">
          <input
            type="search"
            placeholder="Search..."
            className="border-2 rounded-sm outline-none pl-2 h-8 w-96 text-white bg-purple-800 border-purple-600 focus:border-white transition"
          />
          <Search className="absolute right-2 top-1.5 text-gray-500 cursor-pointer" />
        </div>

        {/* Cart Area */}
        <div className="relative">
          <Link href="/cart">
            <ShoppingCart className="text-3xl cursor-pointer" />
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {items.length}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Bottom Navbar (Menu) */}
      <nav
        className={`bg-purple-700 text-white text-lg transition-all duration-500 overflow-hidden
        ${isMenuOpen ? "max-h-[600px] py-4" : "max-h-0 py-0"}
        lg:max-h-full lg:py-3`}
      >
        <ul className="flex flex-col lg:flex-row lg:items-center justify-center gap-6">
          {/* Dropdown Menu */}
          <li className="relative group">
            {/* Parent Item */}
            <span
              className="flex items-center justify-between pr-5 cursor-pointer"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <span className="px-4 py-2">All Products</span>
              {/* Mobile arrow only */}
              <ChevronDown
                className={`w-5 h-5 lg:hidden transition-transform duration-300 ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </span>

            {/* Dropdown Items */}
            <ul
              className={`bg-purple-600 shadow-lg mt-2 w-full lg:w-60 overflow-hidden transition-all duration-700
              lg:absolute lg:top-10 lg:left-0 lg:opacity-0 lg:invisible lg:group-hover:opacity-100 lg:group-hover:visible lg:max-h-80
              ${isDropdownOpen ? "max-h-64 opacity-100 visible" : "max-h-0 opacity-0 invisible lg:opacity-0 lg:invisible"} z-50`}
            >
              <li className="px-4 py-2 hover:bg-white hover:text-black">
                <Link href="/products/phones">
                  <span className="flex items-center">
                    <ChevronRight /> Mobile Phones
                  </span>
                </Link>
              </li>
              <li className="px-4 py-2 hover:bg-white hover:text-black">
                <Link href="/products/laptops">
                  <span className="flex items-center">
                    <ChevronRight /> Air Conditioner
                  </span>
                </Link>
              </li>
              <li className="px-4 py-2 hover:bg-white hover:text-black">
                <Link href="/products/kitchen">
                  <span className="flex items-center">
                    <ChevronRight /> Kitchen Appliances
                  </span>
                </Link>
              </li>
              <li className="px-4 py-2 hover:bg-white hover:text-black">
                <Link href="/products/pcs">
                  <span className="flex items-center">
                    <ChevronRight /> PCs & Laptops
                  </span>
                </Link>
              </li>
            </ul>
          </li>

          {/* Normal Menu Items */}
          <li className="px-4 py-2 hover:bg-white hover:text-black">
            <Link href="/home-appliances">Home Appliances</Link>
          </li>
          <li className="px-4 py-2 hover:bg-white hover:text-black">
            <Link href="/audio">Audio & Videos</Link>
          </li>
          <li className="px-4 py-2 hover:bg-white hover:text-black">
            <Link href="/products/refrigerator">Refrigerator</Link>
          </li>
          <li className="px-4 py-2 hover:bg-white hover:text-black">
            <Link href="/products/new">New Arrivals</Link>
          </li>
          <li className="px-4 py-2 hover:bg-white hover:text-black">
            <Link href="/products/deals">Today&apos;s Deal</Link>
          </li>
          <li className="px-4 py-2 hover:bg-white hover:text-black">
            <Link href="/products/gifts">Gift Cards</Link>
          </li>
          <li className="px-4 py-2 hover:bg-white hover:text-black">
            <Link href="/login">Login</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
