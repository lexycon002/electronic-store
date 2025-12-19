"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PageShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";

  // Paths that should NOT show Navbar/Footer
  const authPaths = ["/login", "/signup", "/auth"];

  const isAuthRoute = authPaths.some((p) => pathname === p || pathname.startsWith(p + "/"));

  return (
    <>
      {!isAuthRoute && <Navbar />}
      <main>{children}</main>
      {!isAuthRoute && <Footer />}
    </>
  );
}
