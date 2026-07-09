"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import type { ImageRecord } from "@/types/image";

interface HeaderProps {
  logo: ImageRecord | null;
  collegeName?: string;
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#admissions", label: "Admissions" },
  { href: "#academics", label: "Academics" },
  { href: "#departments", label: "Departments" },
  { href: "#placements", label: "Placements" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
  { href: "#notices", label: "Notice" },
];

export default function Header({ logo, collegeName = "NRI University" }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "navbar-glass shadow-soft"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo & College Name */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className={`relative w-12 h-12 rounded-xl overflow-hidden transition-all duration-300 ${
                isScrolled ? "" : "brightness-110"
              }`}>
                {logo?.image_url ? (
                  <Image
                    src={logo.image_url}
                    alt={logo.title || "College Logo"}
                    fill
                    className="object-contain p-1"
                    priority
                  />
                ) : (
                  <div className={`w-full h-full flex items-center justify-center text-xl font-bold ${
                    isScrolled ? "bg-primary-500 text-white" : "bg-white/20 text-white"
                  }`}>
                    N
                  </div>
                )}
              </div>
              <span className={`font-heading font-bold text-xl transition-colors duration-300 ${
                isScrolled ? "text-primary-500" : "text-white"
              }`}>
                {collegeName}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                    isScrolled
                      ? "text-gray-700 hover:text-primary-500 hover:bg-primary-50"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              {/* Search Toggle */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className={`p-2.5 rounded-xl transition-all duration-300 ${
                  isScrolled
                    ? "text-gray-600 hover:bg-gray-100"
                    : "text-white/90 hover:bg-white/10"
                }`}
              >
                <Search className="w-5 h-5" />
              </button>

{/* Login Button */}
              <Link
                href="/auth/login"
                className={`hidden sm:inline-flex text-sm font-medium transition-all duration-300 ${
                  isScrolled
                    ? "text-primary-600 hover:text-primary-500"
                    : "text-white/90 hover:text-white"
                }`}
              >
                Login
              </Link>

              {/* Apply Now Button */}
              <Link
                href="#admissions"
                className="hidden sm:inline-flex btn-secondary text-sm px-5 py-2.5"
              >
                Apply Now
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className={`xl:hidden p-2.5 rounded-xl transition-all duration-300 ${
                  isScrolled
                    ? "text-gray-600 hover:bg-gray-100"
                    : "text-white/90 hover:bg-white/10"
                }`}
              >
                {isMobileOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar (expanded) */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`border-t ${isScrolled ? "border-gray-100" : "border-white/10"}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search courses, departments, events..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full pl-12 pr-4 py-3 rounded-xl border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                      isScrolled
                        ? "bg-gray-50 border-gray-200 text-gray-900"
                        : "bg-white/10 border-white/20 text-white placeholder:text-white/60"
                    }`}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 xl:hidden"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-premium"
            >
              <div className="flex flex-col h-full pt-24 px-6">
                <div className="space-y-1">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileOpen(false)}
                        className="flex items-center justify-between px-4 py-3 rounded-xl text-gray-700 hover:text-primary-500 hover:bg-primary-50 transition-all duration-200"
                      >
                        <span className="font-medium">{link.label}</span>
                        <ChevronDown className="w-4 h-4 -rotate-90" />
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-gray-100">
                  <Link
                    href="#admissions"
                    onClick={() => setIsMobileOpen(false)}
                    className="btn-secondary w-full text-center"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}