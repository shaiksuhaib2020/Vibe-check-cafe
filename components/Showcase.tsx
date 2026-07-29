"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportConfig } from "@/lib/motion";
import { SectionHeading } from "./ui/SectionHeading";
import { Flame, Star, Zap, ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";

const menuHighlights = [
  {
    name: "OG Nashville Chicken",
    price: "₹200",
    badge: "Most Viral",
    desc: "Crispy fried chicken breast drenched in our fiery Nashville spice oil, topped with cool house pickles and creamy Vibe sauce.",
    image: "/images/about1.webp",
  },
  {
    name: "Double Smash Lamb",
    price: "₹380",
    badge: "Chef's Pride",
    desc: "Two hand-smashed premium lamb patties with lacy crusts, double American cheddar, sautéed mushrooms, and caramelized onions.",
    image: "/images/double_img.jpg",
  },
  {
    name: "Double Smash B**F",
    price: "₹330",
    badge: "The OG Classic",
    desc: "Our legendary beef smash burger. Uncompromised crust, double melted cheese, crisp lettuce, tomatoes, and dripping signature sauce.",
    image: "/images/about2.webp",
  },
  {
    name: "Wrap",
    price: "₹140",
    badge: "Fan Favorite",
    desc: "Grilled artisan bread overflowing with seasoned juicy chicken, spicy smoked cheese, and crispy golden fries on the side.",
    image: "/images/wrap_img.jpg",
  },
];

export const Showcase: React.FC = () => {
  return (
    <section id="showcase" className="section-padding bg-surface-0 relative overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Centered for distinct visual rhythm */}
        <SectionHeading
          eyebrow="The Viral Vibe Menu"
          title="BUILT FOR HYDERABAD'S LOUDEST CRAVINGS."
          description="From lacy beef smashes to fiery Nashville chicken, every item on our menu is engineered for maximum flavor impact. Here is what has the city talking."
          align="center"
          theme="light"
        />

        {/* Large Pull-Quote Statement Banner */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={fadeUp}
          className="my-12 p-8 sm:p-12 rounded-[28px] bg-gradient-to-r from-brand via-accent to-brand text-surface-0 shadow-lift relative overflow-hidden"
        >
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-surface-0/10 rounded-full blur-2xl pointer-events-none" />
          <div className="max-w-3xl mx-auto text-center relative z-10 flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-surface-0/20 flex items-center justify-center mb-2">
              <Zap className="w-6 h-6 text-surface-0 fill-surface-0" />
            </div>
            <p className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-tight leading-snug">
              &ldquo;We don&apos;t do subtle. We do flavor that slaps you across the face and leaves you planning your next visit before you even wipe your hands.&rdquo;
            </p>
            <span className="font-body text-xs sm:text-sm uppercase tracking-widest font-bold opacity-90">
              — The Vibe Check Philosophy
            </span>
          </div>
        </motion.div>

        {/* Dynamic Horizontal/Grid Reveal of Signature Items */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-8"
        >
          {menuHighlights.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.2 }}
              className="group flex flex-col bg-surface-1 rounded-[24px] overflow-hidden shadow-card border border-text-primary/5 hover:shadow-lift hover:border-brand/30 transition-all"
            >
              {/* Item Image Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  quality={80}
                  className="object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                />
                <div className="absolute top-3 left-3 bg-brand text-surface-0 font-display font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                  <Flame className="w-3 h-3 fill-surface-0" />
                  <span>{item.badge}</span>
                </div>
                <div className="absolute bottom-3 right-3 bg-surface-0/95 backdrop-blur-md text-brand font-display font-extrabold text-lg px-3.5 py-1 rounded-full shadow-md">
                  {item.price}
                </div>
              </div>

              {/* Item Content */}
              <div className="p-6 flex flex-col flex-grow justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-xl text-text-primary group-hover:text-brand transition-colors mb-2">
                    {item.name}
                  </h3>
                  <p className="font-body text-sm text-text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-text-primary/5 flex items-center justify-between">
                  <span className="font-body text-xs font-bold uppercase tracking-wider text-text-muted group-hover:text-text-primary transition-colors">
                    Smashed Fresh
                  </span>
                  <a
                    href="#branches"
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:text-accent uppercase tracking-wider group-hover:translate-x-1 transition-transform"
                  >
                    <span>Order</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Menu CTA */}
        <div className="mt-12 text-center flex justify-center">
          <Button
            variant="secondary"
            size="md"
            href="#branches"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Explore Full Menu at Our Locations
          </Button>
        </div>
      </div>
    </section>
  );
};
