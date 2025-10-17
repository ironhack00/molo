"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Heading } from "../atoms/Heading";
import { Paragraph } from "../atoms/Paragraph";
import { FeatureImage } from "../atoms/FeatureImage";
import { DoubleFeatureImage } from "../atoms/DoubleFeatureImage";
import { cn, textSizes } from "@/utils/classNames";

interface WhyChooseCarouselProps {
  items: Array<{
    id: string;
    title: string;
    description: string;
    image: string | string[];
    imageAlt: string | string[];
    icon?: string;
  }>;
}

/**
 * Molecule: WhyChooseCarousel
 * Carrusel para mobile de la sección "Why Choose Us"
 * Con soporte para gestos de swipe
 */
export function WhyChooseCarousel({ items }: WhyChooseCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const goToPrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const currentItem = items[currentIndex];

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <div className="w-full px-4 py-8">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = Math.abs(offset.x) * velocity.x;

            if (swipe < -10000) {
              goToNext();
            } else if (swipe > 10000) {
              goToPrevious();
            }
          }}
          className="cursor-grab active:cursor-grabbing"
        >
          {/* Imagen */}
          <div className="w-full mb-6 pointer-events-none">
            {Array.isArray(currentItem.image) && Array.isArray(currentItem.imageAlt) ? (
              <DoubleFeatureImage 
                images={[currentItem.image[0], currentItem.image[1]]} 
                alts={[currentItem.imageAlt[0], currentItem.imageAlt[1]]} 
              />
            ) : (
              <FeatureImage 
                src={typeof currentItem.image === 'string' ? currentItem.image : currentItem.image[0]} 
                alt={typeof currentItem.imageAlt === 'string' ? currentItem.imageAlt : currentItem.imageAlt[0]} 
              />
            )}
          </div>

          {/* Contenido */}
          <div className="mb-6">
            <div className="flex flex-col space-y-4 text-center">
              {/* Título sin icono */}
              <Heading level="h3" className={cn("text-white", textSizes.cardTitle)}>
                {currentItem.title}
              </Heading>
              {/* Descripción */}
              <Paragraph size="lg" className={cn("text-white/80 leading-relaxed", textSizes.cardText)}>
                {currentItem.description}
              </Paragraph>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Indicadores */}
      <div className="flex justify-center space-x-2 mt-6">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-primary scale-125' 
                : 'bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Ir al slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

