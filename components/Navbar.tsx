"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LANGUAGE_OPTIONS,
  useLanguage,
  type AppLanguage,
} from "./LanguageProvider";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { href: "/", label: t.navHome },
    { href: "/calculator", label: t.navCalculator },
    { href: "/laws", label: t.navLaws },
  ];

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FFFFFF]/90 backdrop-blur-md border-b border-[#E2DACB]">
      <div className="h-1 w-full bg-gradient-to-r from-[#0F5132] via-[#B08D57] to-[#0F5132]" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#0F5132] hover:opacity-90 transition-opacity shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src="/logo.png"
              alt="AsanZakat logo"
              width={36}
              height={36}
              className="w-9 h-9 rounded-lg object-cover border border-[#B08D57]/50 shadow-sm"
              priority
            />
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight text-[#1C1917]">
                {t.brandName}
              </span>
              <span className="text-[11px] leading-tight text-[#78716C] hidden sm:block">
                {t.brandTagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1"
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-[#0F5132] text-[#FFFFFF]"
                      : "text-[#1C1917] hover:bg-[#FAF8F5] hover:text-[#0F5132]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right controls: Top-5 Language Selector + Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="language-selector" className="sr-only">
              Select Language
            </label>
            <select
              id="language-selector"
              aria-label="Select Language"
              value={lang}
              onChange={(e) => setLang(e.target.value as AppLanguage)}
              className="min-h-[40px] max-w-[135px] sm:max-w-none px-2.5 py-1.5 rounded-lg border border-[#B08D57]/60 bg-[#FAF8F5] text-xs sm:text-sm font-semibold text-[#0F5132] hover:border-[#0F5132] focus:outline-none focus:ring-2 focus:ring-[#0F5132] cursor-pointer"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-[#E6E1D6] text-[#1C1917] hover:bg-[#FAF8F5] focus:outline-none focus:ring-2 focus:ring-[#0F5132]"
            >
              {mobileOpen ? (
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E6E1D6] bg-[#FFFFFF] px-4 py-3 space-y-1.5"
        >
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={`block w-full px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? "bg-[#0F5132] text-[#FFFFFF]"
                    : "text-[#1C1917] hover:bg-[#FAF8F5] hover:text-[#0F5132]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
