"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowUpRight, MapPin, Sparkles, Flame, Star } from "lucide-react";
import { Button } from "./ui/Button";

const heroVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom * 0.15,
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
};

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] sm:min-h-[96vh] pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden flex items-center bg-surface-0">
      {/* Full-Bleed Background Image (hero.v.webp) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.v.webp"
          alt="Vibe Check Cafe store interior with neon Smash Burgers by the Click sign"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-center"
        />
        {/* Sophisticated gradient overlays for high typography contrast while highlighting the neon interior */}
        <div className="absolute inset-0 bg-gradient-to-r from-surface-0 via-surface-0/95 sm:via-surface-0/90 to-surface-0/60 sm:to-surface-0/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-0 via-surface-0/40 sm:via-transparent to-surface-0/60" />
        <div className="absolute inset-0 bg-grain opacity-40 mix-blend-overlay" />
      </div>

      {/* Restrained decorative ambient glow */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-brand/10 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-1/3 right-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="max-w-3xl flex flex-col items-start text-left">
          {/* Eyebrow */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={heroVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-light text-brand text-xs sm:text-sm font-bold uppercase tracking-widest mb-6 shadow-sm border border-brand/20 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 fill-brand" />
            <span>Hyderabad&apos;s Most Audacious Burger</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={heroVariants}
            className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl tracking-tight text-text-primary leading-[0.96] mb-6 break-words"
          >
            FLAME-SEARED<span className="text-brand">.</span> <br />
            UNAPOLOGETICALLY <br />
            <span className="bg-gradient-to-r from-brand via-accent to-brand bg-clip-text text-transparent">
              JUICY.
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={heroVariants}
            className="font-body text-lg sm:text-xl text-text-primary/90 font-medium max-w-xl leading-relaxed mb-8"
          >
            Hand-formed smash patties with lacy, caramelized edges, layered with melting premium cheese and our secret dripping Vibe Check sauce. Built fresh to order for Hyderabad&apos;s loudest cravings.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={heroVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <Button
              variant="primary"
              size="lg"
              href="#showcase"
              icon={<ArrowUpRight className="w-5 h-5" />}
              className="shadow-md"
            >
              Explore The Menu
            </Button>
            <Button
              variant="outline"
              size="lg"
              href="#branches"
              icon={<MapPin className="w-5 h-5" />}
              className="bg-surface-0/60 backdrop-blur-sm"
            >
              Find Nearest Branch
            </Button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={heroVariants}
            className="mt-12 pt-8 border-t border-text-primary/10 flex flex-wrap items-center gap-6 sm:gap-10 text-xs sm:text-sm font-semibold text-text-muted uppercase tracking-wider"
          >
            <div className="flex items-center gap-2 bg-surface-0/60 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-text-primary/5">
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-brand fill-brand" />
                ))}
              </div>
              <span className="text-text-primary font-bold">4.9/5 Star Vibe</span>
            </div>
            <div className="flex items-center gap-2 bg-surface-0/60 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-text-primary/5">
              <Flame className="w-4 h-4 text-brand" />
              <span className="text-text-primary font-bold">100% Halal Certified Meat</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
