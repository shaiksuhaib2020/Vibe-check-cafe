"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { MapPin, Phone, Navigation, Clock, AlertCircle } from "lucide-react";
import { Button } from "./ui/Button";

export interface BranchProps {
  name: string;
  area: string;
  address: string;
  isPlaceholder?: boolean;
  phone: string;
  mapsUrl: string;
  image: string;
  hours: string;
}

export const BranchCard: React.FC<BranchProps> = ({
  name,
  area,
  address,
  isPlaceholder = false,
  phone,
  mapsUrl,
  image,
  hours,
}) => {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="bg-surface-1 rounded-[28px] overflow-hidden shadow-card hover:shadow-lift border border-text-primary/10 flex flex-col justify-between transition-all"
    >
      {/* Branch Photo Frame */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-surface-0">
        <Image
          src={image}
          alt={`Vibe Check Cafe ${name} location`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          quality={85}
          className="object-cover hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute top-4 left-4 bg-brand text-surface-0 font-display font-bold text-xs uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 fill-surface-0" />
          <span>{area}</span>
        </div>
        {isPlaceholder && (
          <div className="absolute top-4 right-4 bg-accent/90 backdrop-blur-sm text-surface-0 font-body font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full shadow-md flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Opening Soon</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-text-primary/10 pb-4">
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-text-primary">
              {name}
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-muted bg-surface-0 px-3 py-1 rounded-full border border-text-primary/5">
              <Clock className="w-3.5 h-3.5 text-brand" />
              <span>{hours}</span>
            </span>
          </div>

          {/* Address Box */}
          <div className="min-h-[72px] flex items-start gap-3">
            <MapPin className="w-5 h-5 text-brand shrink-0 mt-0.5" />
            {isPlaceholder ? (
              <p className="font-body text-sm sm:text-base text-brand font-semibold italic bg-brand-light/40 p-3 rounded-2xl border border-brand/20 w-full">
                {address}
              </p>
            ) : (
              <p className="font-body text-sm sm:text-base text-text-muted leading-relaxed">
                {address}
              </p>
            )}
          </div>
        </div>

        {/* Three Actions Row: Visit, Call, Google Maps */}
        <div className="pt-4 border-t border-text-primary/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Button
            variant="primary"
            size="sm"
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            icon={<Navigation className="w-3.5 h-3.5" />}
            className="w-full"
          >
            Visit Us
          </Button>

          <Button
            variant="secondary"
            size="sm"
            href={`tel:${phone.replace(/\s+/g, "")}`}
            icon={<Phone className="w-3.5 h-3.5" />}
            className="w-full"
          >
            Call Now
          </Button>

          <Button
            variant="outline"
            size="sm"
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            icon={<MapPin className="w-3.5 h-3.5" />}
            className="w-full"
          >
            Google Maps
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
