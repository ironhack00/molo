"use client";

interface VideoBackgroundProps {
  src: string;
  poster?: string;
  /** Color overlay para teñir el video */
  colorOverlay?: string;
}

/**
 * Atom: VideoBackground
 * Video de fondo para hero section con opción de color overlay
 */
export function VideoBackground({ src, poster, colorOverlay }: VideoBackgroundProps) {
  // Filtros CSS basados en el color overlay
  const getVideoFilter = () => {
    if (!colorOverlay) return {};
    
    const color = colorOverlay.toLowerCase();
    
    // Transformar video turquesa a color específico de cada página
    if (color === '#ff6b00') {
      // Naranja (Custom/Software Development)
      return {
        filter: 'saturate(1.5) contrast(1.15) brightness(1.05) hue-rotate(155deg)',
      };
    } else if (color === '#6c63ff') {
      // Violeta (Marketing)
      return {
        filter: 'saturate(1.4) contrast(1.1) brightness(0.95) hue-rotate(90deg)',
      };
    } else if (color === '#007bff') {
      // Azul (Development)
      return {
        filter: 'saturate(1.3) contrast(1.1) brightness(1.0) hue-rotate(30deg)',
      };
    } else if (color === '#00d4aa') {
      // Turquesa/Teal (Automation) - mantener original con ajustes mínimos
      return {
        filter: 'saturate(1.2) contrast(1.05) brightness(1.0)',
      };
    }
    
    return {};
  };

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={poster}
        className="absolute w-full h-full object-cover"
        style={getVideoFilter()}
      >
        <source src={src} type="video/mp4" />
      </video>
      {/* Overlay oscuro base - más sutil */}
      <div className="absolute inset-0 bg-black/40" />
      {/* Overlay de color - muy sutil para mantener claridad */}
      {colorOverlay && (
        <div 
          className="absolute inset-0 mix-blend-soft-light"
          style={{ backgroundColor: colorOverlay, opacity: 0.2 }}
        />
      )}
    </div>
  );
}

