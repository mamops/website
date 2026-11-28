"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrandLogo } from "@/components/brand/BrandLogo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/work/", label: "Work" },
  { href: "/contact/", label: "Contact" },
];

function linkClassName(href: string, active: boolean) {
  const isContact = href === "/contact/";
  if (isContact) {
    return active
      ? "rounded-full bg-orange px-4 py-2 text-sm font-semibold text-ink"
      : "rounded-full px-4 py-2 text-sm font-semibold text-orange hover:text-orange/85";
  }
  return active
    ? "rounded-full bg-navy/10 px-4 py-2 text-sm font-medium text-navy"
    : "rounded-full px-4 py-2 text-sm font-medium text-muted hover:text-ink";
}

function mobileLinkClassName(href: string, active: boolean) {
  const isContact = href === "/contact/";
  if (isContact) {
    return active
      ? "block rounded-2xl bg-orange px-4 py-3 text-base font-semibold text-ink"
      : "block rounded-2xl px-4 py-3 text-base font-semibold text-orange hover:bg-orange/10";
  }
  return active
    ? "block rounded-2xl bg-navy/10 px-4 py-3 text-base font-medium text-navy"
    : "block rounded-2xl px-4 py-3 text-base font-medium text-ink hover:bg-navy/5";
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto max-w-[90rem] px-6 lg:px-10">
        <div className="mt-4 flex min-h-[4.75rem] items-center justify-between rounded-full border border-ink/10 bg-cream/95 px-6 shadow-[0_8px_32px_rgba(40,37,56,0.06)] backdrop-blur-md">
          <BrandLogo variant="light" size="nav" linkToHome />

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/" || pathname === ""
                  : pathname?.startsWith(link.href.replace(/\/$/, ""));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition-colors ${linkClassName(link.href, !!active)}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden rounded-full p-2.5 text-ink hover:bg-ink/5"
            aria-expanded={isOpen}
            aria-label="Toggle menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden mx-6 mt-2 rounded-3xl border border-ink/10 bg-cream p-4 shadow-lg"
          >
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/" || pathname === ""
                  : pathname?.startsWith(link.href.replace(/\/$/, ""));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`transition-colors ${mobileLinkClassName(link.href, !!active)}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}