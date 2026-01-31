"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import NavLink from "./NavLink";
import Image from "next/image";

const MobileMenu = dynamic(() => import("./MobileMenu"), { ssr: false });

const navigationLinks = [
  { href: "/tour", label: "Tour" },
  { href: "/news", label: "News" },
  { href: "/band", label: "Band" },
  { href: "/music", label: "Music" },
];

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-black/95 backdrop-blur-md shadow-sm">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="block transition-opacity hover:opacity-80">
              <Image
                src="/logo.png"
                alt="Northborn"
                width={180}
                height={70}
                sizes="180px"
                priority
                fetchPriority="high"
                quality={70}
              />
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:gap-6">
            {navigationLinks.map((link) => (
              <NavLink href={link.href} key={link.href}>
                {link.label}
              </NavLink>
            ))}
          </div>

          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
          >
            <svg
              className="w-6 h-6 text-zinc-600 dark:text-zinc-400"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </header>
  );
}
