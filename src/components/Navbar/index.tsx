"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BiMenu, BiX } from "react-icons/bi";
import { NAVBAR_ITEMS } from "@/constants/components";
import { profile } from "@/utils/profile";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || open ? "border-b border-line bg-base_col/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="page flex h-16 items-center justify-between">
        <Link href="/" className="text-sm font-semibold tracking-tight text-secondary">
          {profile.shortName}
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {NAVBAR_ITEMS.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm transition-colors ${
                isActive(item.href) ? "text-secondary" : "text-primary hover:text-secondary"
              }`}
            >
              {item.title}
            </Link>
          ))}
          <a href={`mailto:${profile.email}`} className="btn-ghost !px-4 !py-1.5">
            Contact
          </a>
        </div>

        <button
          className="text-secondary md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(v => !v)}
        >
          {open ? <BiX size={26} /> : <BiMenu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="page flex flex-col gap-1 pb-6 md:hidden">
          {NAVBAR_ITEMS.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-2 py-2.5 text-base ${
                isActive(item.href) ? "bg-white/[0.04] text-secondary" : "text-primary"
              }`}
            >
              {item.title}
            </Link>
          ))}
          <a href={`mailto:${profile.email}`} className="btn-primary mt-3">
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
