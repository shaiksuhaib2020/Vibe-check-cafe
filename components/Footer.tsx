"use client";

import React from "react";
import Image from "next/image";
import { Flame, Phone, MapPin, ExternalLink, Clock, Utensils } from "lucide-react";

const InstagramIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-footer-bg text-surface-0/80 pt-20 pb-12 overflow-hidden border-t border-surface-0/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-surface-0/10">
          
          {/* Col 1: Brand & Bio (Span 4) */}
          <div className="lg:col-span-4 flex flex-col items-start gap-6">
            <a
              href="#"
              className="flex items-center gap-2 text-3xl font-display font-extrabold tracking-tight text-surface-0 hover:text-brand transition-colors"
            >
              <div className="w-10 h-10 relative rounded-full overflow-hidden shadow-md">
                <Image src="/images/logo.webp" alt="Vibe Check Cafe Logo" fill className="object-cover" />
              </div>
              <span>VIBE CHECK<span className="text-brand">.</span></span>
            </a>
            <p className="font-body text-sm sm:text-base text-surface-0/70 leading-relaxed max-w-sm">
              The ultimate smashed burger experience in Hyderabad. Generous, hot, halal-certified, and made to order with relentless flavor.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/vibecheck.cafe"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-surface-0/10 hover:bg-brand text-surface-0 flex items-center justify-center transition-all hover:scale-110"
                aria-label="Follow Vibe Check Cafe on Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href="tel:09985458546"
                className="w-11 h-11 rounded-full bg-surface-0/10 hover:bg-brand text-surface-0 flex items-center justify-center transition-all hover:scale-110"
                aria-label="Call Vibe Check Cafe at 099854 58546"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href="https://www.swiggy.com/city/hyderabad/vibe-check-cafe-mehdipatnam-jubilee-hills-rest1305003"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-surface-0/10 hover:bg-brand text-surface-0 flex items-center justify-center transition-all hover:scale-110"
                aria-label="Order Vibe Check Cafe on Swiggy"
              >
                <Utensils className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation (Span 2) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-brand">
              Navigation
            </h4>
            <ul className="space-y-3 font-body text-sm text-surface-0/80">
              <li><a href="#about" className="hover:text-brand transition-colors">The Vibe</a></li>
              <li><a href="#showcase" className="hover:text-brand transition-colors">Craftsmanship</a></li>
              <li><a href="#ingredients" className="hover:text-brand transition-colors">Ingredients</a></li>
              <li><a href="#branches" className="hover:text-brand transition-colors">Locations</a></li>
            </ul>
          </div>

          {/* Col 3: Locations (Span 3) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-brand">
              Our Branches
            </h4>
            <div className="space-y-4 font-body text-sm text-surface-0/80">
              <div>
                <p className="font-bold text-surface-0">Tolichowki Flagship</p>
                <p className="text-xs text-surface-0/60 mt-0.5">Opp. Vijaya Diagnostic, Deluxe Colony, Toli Chowki, Hyderabad</p>
              </div>
              <div>
                <p className="font-bold text-surface-0">Malakpet Branch</p>
                <p className="text-xs text-brand italic mt-0.5">Opening soon — call for info</p>
              </div>
            </div>
          </div>

          {/* Col 4: Quick Contact & Swiggy Order (Span 3) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="font-display font-bold text-sm uppercase tracking-widest text-brand">
              Instant Order & Info
            </h4>
            <div className="space-y-3 font-body text-sm">
              <a
                href="tel:09985458546"
                className="flex items-center gap-2.5 text-surface-0/90 hover:text-brand transition-colors"
              >
                <Phone className="w-4 h-4 text-brand shrink-0" />
                <span className="font-bold">099854 58546</span>
              </a>
              <div className="flex items-center gap-2.5 text-surface-0/80">
                <Clock className="w-4 h-4 text-brand shrink-0" />
                <span>1:00 PM – 2:00 AM Daily</span>
              </div>
              <div className="pt-2">
                <a
                  href="https://www.swiggy.com/city/hyderabad/vibe-check-cafe-mehdipatnam-jubilee-hills-rest1305003"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-brand/20 border border-brand/40 text-brand-light font-bold text-xs uppercase tracking-wider hover:bg-brand hover:text-surface-0 transition-all shadow-sm"
                >
                  <span>Order on Swiggy</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Terms */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-body text-surface-0/60">
          <p>© {currentYear} Vibe Check Cafe — Hyderabad. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-surface-0 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-surface-0 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-surface-0 transition-colors">Halal Certification</a>
          </div>
        </div>
      </div>

      {/* Awwwards-Tier Massive Watermark Logo at Bottom */}
      <div className="mt-12 select-none pointer-events-none overflow-hidden flex justify-center opacity-10">
        <span className="font-display font-extrabold text-[15vw] leading-none tracking-tighter text-brand whitespace-nowrap">
          VIBE CHECK
        </span>
      </div>
    </footer>
  );
};
