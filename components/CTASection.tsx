"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportConfig } from "@/lib/motion";
import { Button } from "./ui/Button";
import { ArrowUpRight, MapPin, Flame, Sparkles } from "lucide-react";

export const CTASection: React.FC = () => {
  return (
    <section className="relative py-24 sm:py-32 bg-accent text-surface-0 overflow-hidden">
      {/* Subtle grain/noise texture overlay so it doesn't read as a flat color block */}
      <div className="absolute inset-0 bg-grain opacity-60 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-light/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-surface-0/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="flex flex-col items-center gap-6"
        >
          {/* Eyebrow badge */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-0/15 text-surface-0 text-xs sm:text-sm font-bold uppercase tracking-widest border border-surface-0/20 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ready for the best smash in city?</span>
          </motion.div>

          {/* Bold Headline */}
          <motion.h2
            variants={fadeUp}
            className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight leading-[0.98] max-w-4xl"
          >
            EXPERIENCE HYDERABAD&apos;S MOST UNAPOLOGETIC BURGER TONIGHT.
          </motion.h2>

          {/* Supporting text */}
          <motion.p
            variants={fadeUp}
            className="font-body text-lg sm:text-xl text-surface-0/90 max-w-2xl leading-relaxed font-medium"
          >
            Don&apos;t settle for average. Sinking your teeth into hand-smashed beef or crispy Nashville chicken is just a visit or order away.
          </motion.p>

          {/* CTA Buttons Row */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-6 w-full sm:w-auto"
          >
            <Button
              variant="accent"
              size="lg"
              href="#branches"
              icon={<MapPin className="w-5 h-5" />}
              className="font-extrabold text-base px-10 shadow-lg hover:bg-brand-light"
            >
              Visit Our Branches
            </Button>
            <Button
              variant="ghost"
              size="lg"
              href="https://www.swiggy.com/city/hyderabad/vibe-check-cafe-mehdipatnam-jubilee-hills-rest1305003"
              target="_blank"
              rel="noopener noreferrer"
              icon={<ArrowUpRight className="w-5 h-5" />}
              className="font-bold text-base px-10"
            >
              Order on Swiggy Now
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
