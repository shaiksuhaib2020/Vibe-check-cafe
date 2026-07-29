"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Flame, ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "./ui/Button";

const navLinks = [
  { name: "The Vibe", href: "#about" },
  { name: "Craftsmanship", href: "#showcase" },
  { name: "Ingredients", href: "#ingredients" },
  { name: "Locations", href: "#branches" },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial state
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-surface-0/90 backdrop-blur-md border-b border-text-primary/10 py-3.5 shadow-sm"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="group flex items-center gap-2 text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-brand hover:text-accent transition-colors"
          aria-label="Vibe Check Cafe Home"
        >
          <div className="w-9 h-9 relative rounded-full overflow-hidden shadow-md group-hover:scale-105 transition-transform">
            <Image src="/images/logo.webp" alt="Vibe Check Cafe Logo" fill className="object-cover" />
          </div>
          <span>VIBE CHECK<span className="text-text-primary">.</span></span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 bg-surface-1/80 border border-text-primary/5 px-6 py-2 rounded-full shadow-sm backdrop-blur-sm">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-body text-sm font-semibold text-text-primary/80 hover:text-brand transition-colors relative py-1"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            href="#branches"
            icon={<MapPin className="w-3.5 h-3.5" />}
          >
            Find a Branch
          </Button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full bg-surface-1 text-text-primary hover:bg-brand-light hover:text-brand transition-colors focus-visible:outline-2 focus-visible:outline-brand"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-surface-0/95 backdrop-blur-lg border-b border-text-primary/10 shadow-lg"
          >
            <div className="px-6 pt-4 pb-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-display font-bold text-xl text-text-primary hover:text-brand py-2 border-b border-text-primary/5 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 flex flex-col sm:hidden gap-3">
                <Button
                  variant="primary"
                  size="md"
                  href="#branches"
                  icon={<MapPin className="w-4 h-4" />}
                  className="w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Find a Branch
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
