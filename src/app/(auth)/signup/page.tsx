"use client";

import React from "react";
import Image from "next/image";

function SignUp() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Signup Card */}
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl w-full max-w-md p-8">
        <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Create an Account
        </h3>

        {/* Google Signup */}
        <button
          type="button"
          className="flex items-center justify-center cursor-pointer gap-3 w-full h-12 border border-gray-300 rounded-lg hover:bg-gray-100 transition-all font-medium text-gray-700 mb-5"
        >
          <Image
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google Icon"
            width={24}
            height={24}
          />
          Sign up with Google
        </button>

        <div className="relative flex items-center justify-center my-4">
          <hr className="w-full border-gray-300" />
          <span className="absolute bg-white px-3 text-gray-500 text-sm">
            or continue with email
          </span>
        </div>

        {/* Signup Form */}
        <form className="flex flex-col gap-5">
          <div className="flex flex-col">
            <label
              htmlFor="username"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Username
            </label>
            <input
              className="h-12 px-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
              type="text"
              id="username"
              name="username"
              placeholder="Enter your username"
              required
            />
          </div>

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

          <button
            type="submit"
            className="mt-4 h-12 w-full bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 active:scale-[.98] transition-all shadow-lg"
          >
            Sign Up
          </button>

          <p className="text-center text-sm text-gray-600 mt-3">
            Already have an account?{" "}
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

export default SignUp;
