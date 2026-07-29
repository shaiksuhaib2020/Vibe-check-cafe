import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Showcase } from "@/components/Showcase";
import { Ingredients } from "@/components/Ingredients";
import { Branches } from "@/components/Branches";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-surface-0 overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Showcase />
      <Ingredients />
      <Branches />
      <CTASection />
      <Footer />
    </main>
  );
}
