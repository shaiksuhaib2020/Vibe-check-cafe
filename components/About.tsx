"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { scaleReveal, fadeUp, staggerContainer, viewportConfig } from "@/lib/motion";
import { SectionHeading } from "./ui/SectionHeading";
import { CheckCircle2, Award, Flame } from "lucide-react";

const craftsmanshipPoints = [
  {
    title: "Hand-Smashed to Order",
    desc: "Every patty is rolled fresh daily and smashed onto a screaming-hot iron griddle to create our signature crispy, lacy edge.",
  },
  {
    title: "Never Frozen, Always Bold",
    desc: "We use 100% locally sourced, halal-certified cuts. No preservatives, no fillers—just pure, uncompromising beef and chicken flavor.",
  },
  {
    title: "The Vibe Check Secret Sauce",
    desc: "Our proprietary house-made sauce is whipped fresh every morning, balancing tangy, smoky, and savory notes that elevate every bite.",
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="section-padding bg-surface-1 relative overflow-hidden">
      {/* Background Decorative Print-Menu Texture */}
      <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Asymmetric Overlapping Collage (Required images: about1, about2, about3) */}
          <div className="lg:col-span-6 relative pt-8 pb-12 sm:py-12">
            {/* Fine dot-texture and brand accent shape behind cluster */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-brand/10 rounded-[40px] transform rotate-6 -z-10 border-2 border-brand/20" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl -z-10" />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="relative min-h-[440px] sm:min-h-[540px] w-full max-w-lg mx-auto"
            >
              {/* Image 1: Dominant Center-Right Frame (about3.webp - Platter) */}
              <motion.div
                variants={scaleReveal}
                className="absolute top-0 right-0 w-[72%] sm:w-[68%] aspect-[4/5] rounded-[24px] overflow-hidden shadow-lift border-4 border-surface-0 z-10"
              >
                <Image
                  src="/images/about3.webp"
                  alt="Vibe Check Cafe full platter spread with double smash burger, loaded grilled wich, and fries"
                  fill
                  sizes="(max-width: 768px) 70vw, 40vw"
                  quality={85}
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>

              {/* Image 2: Offset Bottom-Left Frame (about2.webp - Street view eating) */}
              <motion.div
                variants={scaleReveal}
                className="absolute bottom-4 left-0 w-[62%] sm:w-[58%] aspect-[4/5] rounded-[24px] overflow-hidden shadow-lift border-4 border-surface-0 z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-300"
              >
                <Image
                  src="/images/about2.webp"
                  alt="Enjoying a fresh juicy smash burger in front of Hyderabad streets"
                  fill
                  sizes="(max-width: 768px) 60vw, 35vw"
                  quality={85}
                  className="object-cover"
                />
              </motion.div>

              {/* Image 3: Smaller Accent Top-Left Frame (about1.webp - Neon Double Smash) */}
              <motion.div
                variants={scaleReveal}
                className="absolute -top-4 left-4 sm:left-8 w-[42%] sm:w-[38%] aspect-square rounded-[20px] overflow-hidden shadow-card border-4 border-surface-0 z-30 transform rotate-6 hover:rotate-0 transition-transform duration-300"
              >
                <Image
                  src="/images/about1.webp"
                  alt="Close-up of crispy chicken double smash burger with melting cheese"
                  fill
                  sizes="(max-width: 768px) 40vw, 25vw"
                  quality={85}
                  className="object-cover"
                />
              </motion.div>

              {/* Decorative Floating Quality Pill */}
              <motion.div
                variants={fadeUp}
                className="absolute -bottom-2 right-4 z-40 bg-brand text-surface-0 px-5 py-3 rounded-full shadow-glow flex items-center gap-2 font-display font-extrabold text-sm uppercase tracking-wider"
              >
                <Flame className="w-4 h-4 fill-surface-0" />
                <span>100% Hand-Formed</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Customer-Centric Copy */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <SectionHeading
              eyebrow="Our Craftsmanship"
              title="NO SHORTCUTS. NO COMPROMISES. JUST PURE HEAT."
              description="We didn't open Vibe Check Cafe to serve another boring, microwave-reheated cafe snack. We built this place for people who respect the art of a proper, crusty, unapologetically juicy smash burger."
              align="left"
              theme="light"
            >
            </SectionHeading>

            {/* Craftsmanship Highlights */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mt-8 space-y-6 w-full"
            >
              {craftsmanshipPoints.map((point, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  className="flex items-start gap-4 p-5 rounded-[20px] bg-surface-0 shadow-card border border-text-primary/5 hover:border-brand/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-light text-brand flex items-center justify-center shrink-0 font-display font-bold text-lg">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-text-primary mb-1">
                      {point.title}
                    </h3>
                    <p className="font-body text-sm sm:text-base text-text-muted leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Bottom Quote / Tagline */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={fadeUp}
              className="mt-8 pl-4 border-l-4 border-brand italic font-body text-base sm:text-lg text-text-primary font-medium"
            >
              &ldquo;You don&apos;t need a fork and knife here. Grab it with both hands, let the cheese drip, and pass the vibe check.&rdquo;
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
