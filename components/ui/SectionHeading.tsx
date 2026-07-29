"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportConfig } from "@/lib/motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark" | "accent";
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className = "",
}) => {
  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
  };

  const titleColorClasses = {
    light: "text-text-primary",
    dark: "text-surface-0",
    accent: "text-surface-0",
  };

  const descColorClasses = {
    light: "text-text-muted",
    dark: "text-surface-0/80",
    accent: "text-surface-0/90",
  };

  const eyebrowColorClasses = {
    light: "text-brand bg-brand-light/80 border border-brand/20",
    dark: "text-brand-light bg-brand/20 border border-brand-light/30",
    accent: "text-surface-0 bg-surface-0/20 border border-surface-0/30",
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={`flex flex-col gap-4 max-w-2xl ${alignmentClasses[align]} ${className}`}
    >
      {eyebrow && (
        <motion.div
          variants={fadeUp}
          className={`inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${eyebrowColorClasses[theme]}`}
        >
          {eyebrow}
        </motion.div>
      )}

      <motion.h2
        variants={fadeUp}
        className={`font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.08] ${titleColorClasses[theme]}`}
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={fadeUp}
          className={`font-body text-base sm:text-lg leading-relaxed ${descColorClasses[theme]}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
};
