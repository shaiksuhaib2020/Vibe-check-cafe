"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportConfig } from "@/lib/motion";
import { SectionHeading } from "./ui/SectionHeading";
import { 
  Flame, 
  Leaf, 
  CircleDot, 
  Droplet, 
  Layers, 
  Sparkles, 
  Check 
} from "lucide-react";

const ingredientCards = [
  {
    title: "100% Premium Halal Meat",
    desc: "Never frozen, hand-rolled beef and chicken smash patties seared on an iron griddle to lock in intense juices and create that lacy crust.",
    icon: <Flame className="w-6 h-6 text-brand" />,
  },
  {
    title: "Fresh Farm Vegetables",
    desc: "Crisp garden lettuce, ripe tomatoes, sweet red onions, and refreshing cucumbers sliced fresh throughout the day—never wilted.",
    icon: <Leaf className="w-6 h-6 text-brand" />,
  },
  {
    title: "Artisan Brioche Buns",
    desc: "Soft, pillowy buns lightly toasted with butter on the griddle so they hold their structure against dripping juices and melted cheese.",
    icon: <CircleDot className="w-6 h-6 text-brand" />,
  },
  {
    title: "Handcrafted Secret Sauces",
    desc: "Our legendary Vibe Check sauce and fiery Nashville oils are whipped up in-house daily without artificial preservatives or flavor enhancers.",
    icon: <Droplet className="w-6 h-6 text-brand" />,
  },
  {
    title: "Melted Premium Cheese",
    desc: "Real high-melt American cheddar and smoked cheese blankets that drape over every smashed patty for maximum gooey satisfaction.",
    icon: <Layers className="w-6 h-6 text-brand" />,
  },
  {
    title: "Authentic Spice Blends",
    desc: "Custom spice rubs featuring cracked black pepper, sea salt, cayenne, and roasted garlic to give every burger an audacious kick.",
    icon: <Sparkles className="w-6 h-6 text-brand" />,
  },
];

const marqueeItems = [
  "100% HALAL CERTIFIED",
  "•",
  "HAND-SMASHED PATTIES",
  "•",
  "NEVER FROZEN BEEF",
  "•",
  "ARTISAN BRIOCHE BUNS",
  "•",
  "FIERY NASHVILLE SPICE",
  "•",
  "SECRET VIBE SAUCE",
  "•",
  "CRISPY LACE EDGES",
  "•",
  "MELTING CHEDDAR BLANKET",
  "•",
];

export const Ingredients: React.FC = () => {
  return (
    <section id="ingredients" className="section-padding bg-surface-1 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Pure Quality"
          title="EVERY SINGLE LAYER ENGINEERED FOR FLAVOR."
          description="Great smash burgers aren't made by accident. They are the result of uncompromising ingredient standards and obsessive attention to texture, temperature, and freshness."
          align="center"
          theme="light"
        />

        {/* Icon-Led Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12"
        >
          {ingredientCards.map((card, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="p-8 rounded-[24px] bg-surface-0 shadow-card border border-text-primary/5 hover:border-brand/30 transition-all flex flex-col items-start text-left group"
            >
              {/* Circular brand-light badge */}
              <div className="w-14 h-14 rounded-full bg-brand-light flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:bg-brand group-hover:text-surface-0 transition-all">
                {React.cloneElement(card.icon, {
                  className: "w-6 h-6 text-brand group-hover:text-surface-0 transition-colors",
                })}
              </div>

              <h3 className="font-display font-bold text-xl text-text-primary mb-3">
                {card.title}
              </h3>
              <p className="font-body text-sm sm:text-base text-text-muted leading-relaxed">
                {card.desc}
              </p>

              <div className="mt-6 pt-4 border-t border-text-primary/5 w-full flex items-center gap-2 text-xs font-bold text-brand uppercase tracking-wider">
                <Check className="w-4 h-4" />
                <span>Vibe Checked Daily</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Pure CSS Continuous Marquee Texture Beneath the Cards */}
      <div className="mt-16 pt-8 border-t border-text-primary/10 overflow-hidden relative select-none">
        <div className="animate-marquee flex items-center gap-8 font-display font-extrabold text-lg sm:text-2xl text-text-primary/20 whitespace-nowrap tracking-widest uppercase">
          {/* Repeat list twice for seamless infinite loop */}
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className={item === "•" ? "text-brand/40" : ""}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
