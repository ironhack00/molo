"use client";

import Image from "next/image";

interface FeatureImageProps {
  src: string;
  alt: string;
}

/**
 * Atom: FeatureImage (Wrapper conveniente)
 * Imagen con marco transparente y blur
 */
export function FeatureImage({ src, alt }: FeatureImageProps) {
  return (
    <div className="relative w-full aspect-[4/3] flex items-center justify-center">
      <div className="relative w-full h-full">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{
            filter: 'drop-shadow(0 0 25px rgba(37, 217, 216, 0.6)) drop-shadow(0 0 50px rgba(37, 217, 216, 0.4)) drop-shadow(0 0 80px rgba(37, 217, 216, 0.2)) drop-shadow(0 6px 25px rgba(0, 0, 0, 0.6))'
          }}
        />
      </div>
    </div>
  );
}

