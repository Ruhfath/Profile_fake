"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bars3Icon, XMarkIcon, HomeIcon } from "@heroicons/react/24/outline";

const navLinks = [
  { href: "/Myproject", label: "My Project" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);

  // Detect scroll untuk perubahan background navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tutup mobile menu saat resize ke desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Tutup mobile menu saat klik di luar
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };
    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileMenuOpen]);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav
      ref={menuRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-white/20 dark:border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto max-w-6xl px-6">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo / Brand */}
          <Link
            href="/"
            onClick={closeMenu}
            className="group relative flex items-center gap-2 select-none"
          >
            {/* Home Icon */}
            <span className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 shadow-lg  group-hover:shadow-purple-500/50 transition-shadow duration-300">
              <HomeIcon className="w-5 h-5 text-white" />
              {/* Ping animation */}
              <span className="absolute inset-0 rounded-xl bg-blue-600 opacity-0 group-hover:opacity-40 animate-ping" />
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 group ${
                    isActive
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                  }`}
                >
                  {/* Hover / active pill background */}
                  <span
                    className={`absolute inset-0 rounded-lg transition-all duration-300 ${
                      isActive
                        ? "bg-blue-50 dark:bg-blue-950/40"
                        : "bg-transparent group-hover:bg-gray-100 dark:group-hover:bg-gray-800/50"
                    }`}
                  />
                  {/* Label */}
                  <span className="relative">{link.label}</span>
                  {/* Active underline bar */}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-blue-600" />
                  )}
                </Link>
              );
            })}

            {/* CTA Button */}
            <a
              href="/contact"
              className="ml-4 px-5 py-2 rounded-xl text-sm font-bold text-white bg-blue-600 shadow-md shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Hire Me ✨
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="navbar-mobile-toggle"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden relative p-2 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none transition-all duration-200"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span
              className={`absolute inset-0 rounded-xl transition-all duration-300 ${
                isMobileMenuOpen ? "bg-gray-100 dark:bg-gray-800" : ""
              }`}
            />
            <span className="relative block">
              {isMobileMenuOpen ? (
                <XMarkIcon className="w-6 h-6 transition-transform duration-300 rotate-90" />
              ) : (
                <Bars3Icon className="w-6 h-6 transition-transform duration-300" />
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ease-in-out ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl border-t border-gray-100 dark:border-gray-800/50 shadow-xl">
          <div className="container mx-auto max-w-6xl px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50 hover:text-blue-600 dark:hover:text-blue-400"
                  }`}
                >
                  {/* Active dot indicator */}
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                      isActive
                        ? "bg-blue-600 scale-100"
                        : "bg-gray-300 dark:bg-gray-600 scale-75"
                    }`}
                  />
                  {link.label}
                </Link>
              );
            })}

            {/* Mobile CTA */}
            <a
              href="/contact"
              onClick={closeMenu}
              className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white bg-blue-600 shadow-md shadow-blue-500/20 hover:shadow-blue-500/40 active:scale-95 transition-all duration-300"
            >
              Hire Me ✨
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}