"use client";

import { useState } from "react";

interface PricingGlowButtonProps {
  children: React.ReactNode;
  accentColor: string;
}

/**
 * Molecule: PricingGlowButton
 * Botón con efecto de brillo para cards de pricing
 * Reutilizable con diferentes colores
 */
export function PricingGlowButton({ children, accentColor }: PricingGlowButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href="https://wa.me/14378714955"
      target="_blank"
      rel="noopener noreferrer"
      className="px-6 py-3 rounded-full text-base font-bold transition-all duration-300 backdrop-blur-xl bg-white/5 border-2 text-white cursor-pointer whitespace-nowrap w-full text-center block"
      style={
        isHovered
          ? {
              borderColor: accentColor,
              boxShadow: `0 0 20px ${accentColor}60, 0 0 40px ${accentColor}30`,
            }
          : { borderColor: "rgba(255, 255, 255, 0.2)" }
      }
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </a>
  );
}

