
"use client";

import React from "react";
import Image from "next/image";

function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Login Card */}
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl w-full max-w-md p-8">
        <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Welcome Back
        </h3>

        {/* Google Login */}
        <button
          type="button"
          className="flex items-center justify-center gap-3 w-full h-12 border cursor-pointer border-gray-300 rounded-lg hover:bg-gray-100 transition-all font-medium text-gray-700 mb-5"
        >
          <Image
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google Icon"
            width={24}
            height={24}
          />
          Continue with Google
        </button>

        <div className="relative flex items-center justify-center my-4">
          <hr className="w-full border-gray-300" />
          <span className="absolute bg-white px-3 text-gray-500 text-sm">
            or sign in with email
          </span>
        </div>

        {/* Login Form */}
        <form className="flex flex-col gap-5">
          <div className="flex flex-col">
            <label
              htmlFor="email"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              className="h-12 px-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              className="h-12 px-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="flex justify-between items-center mt-2">
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" className="accent-purple-600" />
              Remember me
            </label>
            <a
              href="/forgot-password"
              className="text-sm text-purple-700 font-semibold hover:underline"
            >
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            className="mt-4 h-12 w-full bg-purple-600 cursor-pointer text-white font-semibold rounded-lg hover:bg-purple-700 active:scale-[.98] transition-all shadow-lg"
          >
            Log In
          </button>

          <p className="text-center text-sm text-gray-600 mt-3">
            Don’t have an account?{" "}
            <a
              href="/signup"
              className="text-purple-700 font-semibold hover:underline"
            >
              Sign Up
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

export default LoginPage;
