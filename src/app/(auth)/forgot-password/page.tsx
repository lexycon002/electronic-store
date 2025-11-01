"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";

function ForgotPassword() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br p-6">
      {/* Logo + Brand Name */}
      <div className="flex items-center gap-2 mb-6 text-white">
        <ShoppingBag size={36} />
        <h2 className="text-3xl font-extrabold tracking-wide">
          Electronic Store
        </h2>
      </div>

      {/* Forgot Password Card */}
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl w-full max-w-md p-8">
        <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Reset Your Password
        </h3>

        <p className="text-center text-gray-600 mb-6 text-sm leading-relaxed">
          Enter your email address below and we’ll send you a link to reset
          your password.
        </p>

        {/* Forgot Password Form */}
        <form className="flex flex-col gap-5">
          <div className="flex flex-col">
            <label
              htmlFor="email"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Email Address
            </label>
            <input
              className="h-12 px-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
              type="email"
              id="email"
              name="email"
              placeholder="Enter your registered email"
              required
            />
          </div>

          <button
            type="submit"
            className="mt-4 h-12 w-full bg-purple-600 cursor-pointer text-white font-semibold rounded-lg hover:bg-purple-700 active:scale-[.98] transition-all shadow-lg"
          >
            Send Reset Link
          </button>

          <p className="text-center text-sm text-gray-600 mt-3">
            Remembered your password?{" "}
            <a
              href="/login"
              className="text-purple-700 font-semibold hover:underline"
            >
              Log In
            </a>
          </p>
        </form>
      </div>

      {/* Footer */}
      <p className="mt-8 text-sm text-white/70">
        © {new Date().getFullYear()} Electronic Store. All rights reserved.
      </p>
    </div>
  );
}

export default ForgotPassword;
