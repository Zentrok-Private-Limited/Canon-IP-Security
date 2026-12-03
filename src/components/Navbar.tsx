"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Shield, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#plans" },
  { label: "FAQ", href: "#faq" },
  { label: "Support", href: "#support" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/canonLogo.svg"
            alt="Canon IP Security Authorized Logo"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
            priority
          />
          <div>
            <h2 className="text-sm font-bold tracking-tight text-slate-900">
              CANON IP SECURITY
            </h2>
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
              Authorized Partner
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden gap-8 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#CC0000]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a
            href="#plans"
            className="hidden sm:flex items-center gap-2 bg-[#CC0000] px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#A30000]"
          >
            <Shield className="h-3.5 w-3.5" />
            Secure Assets
          </a>

          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center p-2 text-slate-700 transition-colors hover:text-slate-900 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white px-6 py-4 shadow-sm lg:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium text-slate-600 transition-colors hover:text-[#CC0000]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#plans"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex sm:hidden items-center justify-center gap-2 bg-[#CC0000] py-3 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#A30000]"
            >
              <Shield className="h-3.5 w-3.5" />
              Secure Assets
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
