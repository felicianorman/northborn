"use client";

import { useEffect, useState } from "react";
import NavLink from "./NavLink";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/tour", label: "Tour" },
  { href: "/news", label: "News" },
  { href: "/band", label: "Band" },
  { href: "/music", label: "Music" },
];

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  // Handle mounting and animation
  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      // Trigger animation after mount
      setTimeout(() => setIsAnimating(true), 10);
    } else {
      setIsAnimating(false);
      // Wait for animation to finish before unmounting
      const timer = setTimeout(() => setShouldRender(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!shouldRender) return null;

  return (
    <>
      <div
        className={`fixed inset-0 bg-black z-[100] md:hidden transition-opacity duration-300 ease-in-out ${
          isAnimating ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex flex-col h-screen">
          <div className={`flex items-center justify-end p-6 transition-transform duration-300 ease-in-out ${
            isAnimating ? 'translate-y-0' : '-translate-y-4'
          }`}>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-zinc-800 transition-colors"
              aria-label="Close menu"
            >
              <svg
                className="w-6 h-6 text-zinc-400"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex-1 p-6 flex items-center justify-center bg-black">
            <div className="flex flex-col gap-4 w-full h-full">
              {navigationLinks.map((link, index) => (
                <div
                  key={link.href}
                  className={`transition-all duration-300 ease-in-out ${
                    isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <NavLink
                    href={link.href}
                    mobile
                    onClick={onClose}
                  >
                    {link.label}
                  </NavLink>
                </div>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
