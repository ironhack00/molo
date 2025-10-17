"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heading } from "../atoms/Heading";
import { Paragraph } from "../atoms/Paragraph";
import { DiagonalGradient } from "../atoms/DiagonalGradient";
import { ServiceButton } from "../atoms/ServiceButton";
import { cn } from "@/utils/classNames";
import Image from "next/image";

interface ServicesCarouselProps {
  items: Array<{
    id: string;
    title: string;
    description: string;
    bgColor: string;
    image: string;
    imageAlt: string;
    index: number;
  }>;
}

/**
 * Molecule: ServicesCarousel
 * Carrusel para mobile de la sección "Services"
 * Con soporte para gestos de swipe
 */
export function ServicesCarousel({ items }: ServicesCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Mapear IDs a URLs (igual que en ServicesSection)
  const getServiceUrl = (id: string) => {
    switch (id) {
      case 'webDev': return '/development';
      case 'design': return '/development-software';
      case 'marketing': return '/marketing';
      case 'automation': return '/automation';
      default: return '/';
    }
  };

  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const goToPrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const currentItem = items[currentIndex];
  const isHexColor = currentItem.bgColor.startsWith('#');
  const serviceUrl = getServiceUrl(currentItem.id);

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
          <div
            style={{
              backgroundColor: isHexColor ? currentItem.bgColor : undefined,
            }}
            className={cn(
              !isHexColor && currentItem.bgColor,
              "relative rounded-3xl w-full",
              "flex flex-col items-center",
              "p-6 sm:p-8",
              "overflow-hidden shadow-2xl"
            )}
          >
            {/* Gradiente diagonal de fondo */}
            <DiagonalGradient 
              id={`carousel-gradient-${currentItem.index}`}
              direction="bottom-left-to-top-right"
              color="rgba(0,0,0,1)"
              intensity={0.6}
            />

            {/* Número identificador */}
            <div className="absolute top-4 right-4 z-0">
              <span className="text-[80px] sm:text-[120px] font-bold text-white/5 leading-none select-none">
                {String(currentItem.index + 1).padStart(2, '0')}
              </span>
            </div>

            {/* Contenido */}
            <div className="relative z-10 w-full mb-6">
              <div className="text-white pointer-events-none">
                <Heading 
                  level="h3" 
                  className="text-2xl sm:text-3xl mb-4 font-bold text-center text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
                >
                  {currentItem.title}
                </Heading>
              </div>
              <Paragraph 
                size="md" 
                className="text-white/90 text-sm sm:text-base leading-relaxed text-center mb-6 pointer-events-none"
              >
                {currentItem.description}
              </Paragraph>

              {/* Botón Descubrir más */}
              <div className="relative mt-6 flex justify-center pointer-events-auto">
                <ServiceButton href={serviceUrl} bgColor={currentItem.bgColor} size="sm" />
              </div>

              {/* Imagen */}
              <div className="relative w-full h-[300px] rounded-2xl overflow-hidden shadow-2xl mt-6 pointer-events-none">
                <Image
                  src={currentItem.image}
                  alt={currentItem.imageAlt}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                  priority={currentItem.index === 0}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Indicadores (bolitas) */}
      <div className="flex justify-center items-center gap-2 mt-6">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-300",
              index === currentIndex 
                ? "bg-white scale-125" 
                : "bg-white/40 hover:bg-white/60"
            )}
            aria-label={`Ir a la imagen ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

