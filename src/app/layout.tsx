"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import AOS from "aos";
import "aos/dist/aos.css";

import "@/styles/globals.css";
import { inter, mono } from "@/constants/font";
import { Navbar, Footer } from "@/components";

export default function RootLayout({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    AOS.init({ duration: 600, easing: "ease-out", once: true, offset: 40 });
  }, []);

  const isAdmin = ["/auth/superadmin", "/dashboard/superadmin"].includes(pathname);

  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} scroll-smooth`}>
      <head />
      <body className="font-sans">
        {!isAdmin && <Navbar />}
        <main className="min-h-screen">{children}</main>
        {!isAdmin && <Footer />}
      </body>
    </html>
  );
}
