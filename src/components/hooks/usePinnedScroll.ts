"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Registrar plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Hook: usePinnedScroll
 * Crea efecto donde la sección se queda fija mientras cambias contenido al hacer scroll
 * (desactivado en mobile)
 * 
 * @param itemsCount - Número de items que cambiarán
 * @returns { containerRef, currentIndex } - Ref del contenedor y índice actual
 */
export function usePinnedScroll(itemsCount: number) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!containerRef.current || typeof window === "undefined") return;
    
    // Desactivar en mobile (< 768px)
    const isMobile = window.innerWidth < 768;
    if (isMobile) return;

    const container = containerRef.current;

    // Crear animación con ScrollTrigger
    const scrollTrigger = ScrollTrigger.create({
      trigger: container,
      pin: true, // Fija la sección
      start: "top top",
      end: `+=${window.innerHeight * (itemsCount * 0.8)}`, // Más espacio por item
      scrub: 1.2, // Más suave y controlado
      anticipatePin: 1,
      snap: {
        snapTo: 1 / (itemsCount - 1), // Snap a cada item
        duration: 0.5, // Duración de la animación del snap
        ease: "power2.inOut" // Curva suave
      },
      onUpdate: (self) => {
        // Calcula qué item mostrar basado en el progreso con mejor distribución
        const progress = self.progress;
        const exactIndex = progress * (itemsCount - 1);
        const index = Math.round(exactIndex); // Redondea para evitar saltos
        setCurrentIndex(Math.min(index, itemsCount - 1));
      },
    });

    // Cleanup
    return () => {
      scrollTrigger.kill();
    };
  }, [itemsCount]);

  return { containerRef, currentIndex };
}

