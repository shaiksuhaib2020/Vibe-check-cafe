"use client";

import React from "react";
import { motion } from "framer-motion";
import { staggerContainer, viewportConfig } from "@/lib/motion";
import { SectionHeading } from "./ui/SectionHeading";
import { BranchCard, BranchProps } from "./BranchCard";

const branchesData: BranchProps[] = [
  {
    name: "Tolichowki Flagship",
    area: "Tolichowki",
    address:
      "8-1-364/60, Opp. Vijaya Diagnostic Centre, Deluxe Colony, Janaki Nagar Colony, Toli Chowki, Hyderabad, Telangana 500008",
    isPlaceholder: false,
    phone: "099854 58546",
    mapsUrl: "https://maps.google.com/?q=8-1-364/60+Deluxe+Colony+Toli+Chowki+Hyderabad",
    image: "/images/address.webp",
    hours: "1:00 PM – 2:00 AM",
  },
  {
    name: "Malakpet Branch",
    area: "Malakpet",
    address: "Address coming soon — call 099854 58546 for directions.",
    isPlaceholder: true,
    phone: "099854 58546",
    mapsUrl: "https://maps.google.com/?q=Malakpet+Hyderabad",
    image: "/images/address2.webp",
    hours: "Opening Soon",
  },
];

export const Branches: React.FC = () => {
  return (
    <section id="branches" className="section-padding bg-surface-0 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Our Locations"
          title="FIND YOUR NEAREST VIBE CHECK."
          description="Whether you are craving a late-night smash burger in Tolichowki or preparing for our Malakpet launch, we are ready to serve Hyderabad's freshest burgers."
          align="center"
          theme="light"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-12"
        >
          {branchesData.map((branch, index) => (
            <BranchCard key={index} {...branch} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
