# ⚡ Guía Completa de Performance y Optimización

## 📋 Índice

1. [Core Web Vitals](#core-web-vitals)
2. [Optimizaciones Implementadas](#optimizaciones-implementadas)
3. [React Performance Patterns](#react-performance-patterns)
4. [Image Optimization](#image-optimization)
5. [Bundle Optimization](#bundle-optimization)
6. [Framer Motion Optimization](#framer-motion-optimization)
7. [Monitoreo y Debugging](#monitoreo-y-debugging)

---

## 🎯 Core Web Vitals

### Métricas Objetivo

| Métrica | Objetivo | Crítico | Descripción |
|---------|----------|---------|-------------|
| **LCP** | < 2.5s | < 4s | Largest Contentful Paint - Velocidad de carga del contenido principal |
| **FID** | < 100ms | < 300ms | First Input Delay - Capacidad de respuesta a la interacción |
| **CLS** | < 0.1 | < 0.25 | Cumulative Layout Shift - Estabilidad visual |
| **FCP** | < 1.8s | < 3s | First Contentful Paint - Primera renderización |
| **TTFB** | < 600ms | < 1.5s | Time to First Byte - Tiempo de respuesta del servidor |

### ¿Qué Significan?

#### LCP (Largest Contentful Paint)
**Qué mide**: Tiempo hasta que el contenido principal (imagen hero, título) esté visible.

**Cómo optimizar**:
```tsx
// ✅ Hero image con priority
<Image
  src="/hero.jpg"
  alt="Hero"
  priority  // ← Carga inmediata, no lazy
  width={1920}
  height={1080}
/>

// ✅ Preload de recursos críticos
<link rel="preload" href="/hero-video.mp4" as="video" />

// ✅ Fuentes con display: swap (ya implementado)
const poppins = Poppins({
  display: 'swap',  // ← Evita bloqueo
});
```

#### FID (First Input Delay)
**Qué mide**: Tiempo hasta que el usuario puede interactuar (click, scroll).

**Cómo optimizar**:
```tsx
// ✅ Scripts no bloqueantes
<Script 
  src="analytics.js" 
  strategy="afterInteractive"  // ← No bloquea
/>

// ✅ Debounce en inputs
const handleSearch = useMemo(
  () => debounce((query) => {
    // Búsqueda pesada
  }, 300),
  []
);

// ✅ Lazy load de componentes pesados
const HeavyChart = dynamic(() => import('./Chart'), {
  ssr: false,
});
```

#### CLS (Cumulative Layout Shift)
**Qué mide**: Cuánto "salta" el contenido durante la carga.

**Cómo optimizar**:
```tsx
// ❌ MAL: Sin dimensiones → layout shift
<img src="/image.jpg" />

// ✅ BIEN: Dimensiones fijas
<Image
  src="/image.jpg"
  width={800}
  height={600}  // ← Reserva espacio
  alt="..."
/>

// ✅ Reservar espacio para contenido dinámico
<div className="min-h-[300px]">
  {loading ? <Skeleton /> : <Content />}
</div>

// ✅ Skeleton loaders
<SkeletonCard /> // ← Mismo tamaño que el contenido final
```

---

## ✅ Optimizaciones Implementadas

### 1. Next.js Configuration

```typescript
// next.config.ts
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],  // ⚡ Formatos modernos
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96],
  },
  compress: true,  // ⚡ Compresión Brotli/Gzip
  poweredByHeader: false,
  
  // ⚡ Optimización de imports
  experimental: {
    optimizePackageImports: ['framer-motion', '@tabler/icons-react'],
  },
  
  // ⚡ Headers de seguridad y cache
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|png|webp|avif)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};
```

### 2. Font Optimization

```tsx
// app/layout.tsx
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],           // ⚡ Solo caracteres necesarios
  weight: ['300', '400', '600'],  // ⚡ Solo weights usados
  display: 'swap',              // ⚡ Evita FOIT (Flash of Invisible Text)
  preload: true,                // ⚡ Preload en server
  variable: '--font-poppins',
});
```

**Impacto**: Reduce bundle de fuentes de ~500KB a ~150KB.

### 3. Script Loading Strategy

```tsx
// components/atoms/Analytics.tsx
import Script from 'next/script';

export function Analytics() {
  return (
    <Script
      src="https://www.googletagmanager.com/gtag/js"
      strategy="afterInteractive"  // ⚡ No bloquea renderizado
    />
  );
}
```

### 4. Image Optimization

```tsx
// ✅ Uso correcto de next/image
<Image
  src="/image.jpg"
  alt="Descripción SEO"
  width={800}
  height={600}
  loading="lazy"           // ⚡ Lazy loading automático
  placeholder="blur"       // ⚡ Blur placeholder (mejor UX)
  quality={85}             // ⚡ Balance calidad/tamaño
  sizes="(max-width: 768px) 100vw, 50vw"  // ⚡ Responsive
/>

// ⚡ Priority solo para hero images
<Image
  src="/hero.jpg"
  priority  // ← Solo para imágenes above-the-fold
  ...
/>
```

---

## ⚛️ React Performance Patterns

### 1. useMemo: Memoizar Cálculos

**Cuándo usar**:
- Filtrado/mapeo de arrays (> 50 items)
- Cálculos costosos (loops, regex, transformaciones)
- Valores derivados que se usan en múltiples lugares

```tsx
// ❌ Sin optimizar
export function PortfolioSection() {
  const [filter, setFilter] = useState("All");
  
  // 🐌 Se ejecuta en CADA render (incluso clicks no relacionados)
  const filtered = portfolio.filter(item => item.category === filter);
  const sortedData = filtered.sort((a, b) => b.date - a.date);
  
  return ...
}

// ✅ Con useMemo
export function PortfolioSection() {
  const [filter, setFilter] = useState("All");
  
  // ⚡ Solo se ejecuta cuando cambia filter
  const processedData = useMemo(() => {
    const filtered = portfolio.filter(item => item.category === filter);
    return filtered.sort((a, b) => b.date - a.date);
  }, [filter]);
  
  return ...
}
```

**Regla**: Si un cálculo toma > 5ms, usa `useMemo`.

### 2. useCallback: Memoizar Funciones

**Cuándo usar**:
- Funciones pasadas como props a componentes hijos
- Dependencias de useEffect
- Event handlers en listas

```tsx
// ❌ Sin optimizar
export function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);
  
  return (
    <>
      {faqs.map((faq, i) => (
        <AccordionItem
          key={faq.id}
          // 🐌 Nueva función en cada render
          onClick={() => setActiveIndex(i === activeIndex ? null : i)}
        />
      ))}
    </>
  );
}

// ✅ Con useCallback
export function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);
  
  const handleToggle = useCallback((index: number) => {
    setActiveIndex(prev => prev === index ? null : index);
  }, []); // ← Sin dependencias, nunca cambia
  
  return (
    <>
      {faqs.map((faq, i) => (
        <AccordionItem
          key={faq.id}
          onClick={() => handleToggle(i)}  // ⚡ Misma función
        />
      ))}
    </>
  );
}
```

### 3. React.memo: Prevenir Re-renders

**Cuándo usar**:
- Componentes que se renderizan muchas veces
- Componentes con animaciones costosas
- Listas de items

```tsx
// Componente con animaciones pesadas
export const TeamCard = React.memo(function TeamCard({ member }: TeamCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      // ... muchas animaciones
    >
      ...
    </motion.div>
  );
});

// ⚡ Solo re-renderiza si member cambia (shallow comparison)
```

**Con comparador custom**:
```tsx
export const ExpensiveComponent = React.memo(
  function ExpensiveComponent({ data }: Props) {
    return ...
  },
  (prevProps, nextProps) => {
    // true = NO renderizar, false = renderizar
    return prevProps.data.id === nextProps.data.id;
  }
);
```

### 4. Lazy Loading de Componentes

```tsx
import dynamic from 'next/dynamic';

// ⚡ Cargar solo cuando se necesita
const HeavyModal = dynamic(() => import('./HeavyModal'), {
  loading: () => <div>Cargando...</div>,
  ssr: false,  // No renderizar en servidor
});

const SwiperCarousel = dynamic(() => import('./Swiper'), {
  loading: () => <SkeletonCarousel />,
});

export function HomePage() {
  const [showModal, setShowModal] = useState(false);
  
  return (
    <>
      <button onClick={() => setShowModal(true)}>Abrir</button>
      {showModal && <HeavyModal />}  {/* ⚡ Solo carga al abrir */}
    </>
  );
}
```

**Componentes ideales para lazy load**:
- Modals/Drawers
- Charts/Gráficos
- Mapas (Google Maps, Mapbox)
- Carruseles (Swiper)
- Videos (players pesados)
- Comentarios/Chat

### 5. Evitar Re-renders Innecesarios

```tsx
// ❌ MAL: Objeto inline causa re-renders
<Component style={{ margin: 10 }} />  // ← Nuevo objeto cada vez

// ✅ BIEN: Usar constante
const MARGIN_STYLE = { margin: 10 };
<Component style={MARGIN_STYLE} />

// ❌ MAL: Array inline
<Component items={[1, 2, 3]} />  // ← Nuevo array cada vez

// ✅ BIEN: Constante fuera
const ITEMS = [1, 2, 3];
<Component items={ITEMS} />
```

---

## 🖼️ Image Optimization

### 1. Formato y Compresión

```bash
# Convertir a WebP (80% reducción de tamaño)
npx @squoosh/cli --webp auto *.jpg

# Convertir a AVIF (90% reducción)
npx @squoosh/cli --avif auto *.jpg
```

**Herramientas recomendadas**:
- [Squoosh.app](https://squoosh.app) - Compresión en línea
- [TinyPNG](https://tinypng.com) - PNG optimization
- [ImageOptim](https://imageoptim.com) - Mac app

### 2. Responsive Images

```tsx
// ⚡ Sizes adaptativos
<Image
  src="/image.jpg"
  sizes="(max-width: 640px) 100vw, 
         (max-width: 1024px) 50vw, 
         33vw"
  // Next.js generará automáticamente:
  // - image-640w.jpg para móviles
  // - image-750w.jpg para tablets
  // - image-1080w.jpg para desktop
/>
```

### 3. Lazy Loading Estratégico

```tsx
// ✅ Priority solo para above-the-fold
<Image priority />  // Hero image

// ✅ Lazy para todo lo demás (default)
<Image />  // loading="lazy" por defecto

// ✅ Eager para critical content
<Image loading="eager" />
```

### 4. Blur Placeholder

```tsx
// Opción 1: Placeholder automático (requiere imagen local)
import heroImage from '/public/hero.jpg';

<Image
  src={heroImage}
  placeholder="blur"  // ⚡ Blur generado automáticamente
/>

// Opción 2: BlurDataURL custom
<Image
  src="/remote-image.jpg"
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRg..."
/>
```

---

## 📦 Bundle Optimization

### 1. Analizar el Bundle

```bash
# Instalar analyzer
npm install --save-dev @next/bundle-analyzer

# Agregar a next.config.ts
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer(nextConfig);

# Ejecutar análisis
ANALYZE=true npm run build
```

**Objetivos**:
- First Load JS: < 130 KB
- Shared chunks: Maximizar código compartido
- Vendor chunks: Separar librerías de código app

### 2. Tree Shaking

```tsx
// ❌ MAL: Importa TODO lodash (70KB)
import _ from 'lodash';
_.debounce(fn, 300);

// ✅ BIEN: Solo importa debounce (2KB)
import debounce from 'lodash/debounce';
debounce(fn, 300);

// ❌ MAL: Importa TODO @tabler/icons-react
import { IconHome } from '@tabler/icons-react';

// ✅ BIEN: Import específico (ya optimizado en next.config)
import { IconHome } from '@tabler/icons-react';
```

### 3. Code Splitting Automático

Next.js hace code splitting automático por ruta:

```
app/
├── page.tsx           → bundle: page-[hash].js
├── marketing/
│   └── page.tsx       → bundle: marketing-[hash].js
└── development/
    └── page.tsx       → bundle: development-[hash].js
```

**Cada ruta solo carga su bundle**. ⚡

### 4. Optimize Package Imports

```typescript
// next.config.ts
experimental: {
  optimizePackageImports: [
    'framer-motion',        // ⚡ Tree shake Framer Motion
    '@tabler/icons-react',  // ⚡ Solo íconos usados
  ],
}
```

---

## 🎬 Framer Motion Optimization

### 1. LazyMotion - Reducir Bundle

```tsx
// ❌ SIN LazyMotion (bundle: 50KB)
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
/>

// ✅ CON LazyMotion (bundle: 10KB)
import { LazyMotion, domAnimation, m } from 'framer-motion';

<LazyMotion features={domAnimation}>
  <m.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  />
</LazyMotion>
```

**Wrap todo el app**:
```tsx
// app/layout.tsx
import { LazyMotion, domAnimation } from 'framer-motion';

export default function Layout({ children }) {
  return (
    <LazyMotion features={domAnimation}>
      {children}
    </LazyMotion>
  );
}
```

### 2. Animar Solo Propiedades GPU

```tsx
// ❌ MAL: Propiedades CPU (causan reflow)
<motion.div
  animate={{
    width: 300,       // ❌ Reflow
    height: 200,      // ❌ Reflow
    marginTop: 50,    // ❌ Reflow
  }}
/>

// ✅ BIEN: Propiedades GPU (60fps)
<motion.div
  animate={{
    x: 100,           // ✅ transform: translateX
    scale: 1.2,       // ✅ transform: scale
    opacity: 0.5,     // ✅ opacity
  }}
/>
```

**Propiedades GPU-accelerated**:
- `x`, `y` (transform: translate)
- `scale`, `scaleX`, `scaleY`
- `rotate`, `rotateX`, `rotateY`
- `opacity`

### 3. Reduce Animaciones en Móviles

```tsx
import { useMediaQuery } from '@/hooks/useMediaQuery';

export function Component() {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isMobile = useMediaQuery('(max-width: 768px)');
  
  return (
    <motion.div
      animate={prefersReducedMotion || isMobile ? {} : {
        y: [0, -20, 0],  // ⚡ Sin animación en móvil
      }}
    />
  );
}
```

### 4. useInView para Lazy Animations

```tsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export function Section() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });  // ⚡ Solo anima una vez
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}  // ⚡ Solo cuando es visible
    />
  );
}
```

---

## 📊 Monitoreo y Debugging

### 1. Chrome DevTools - Performance

```bash
# Pasos:
1. Abrir DevTools (F12)
2. Tab "Performance"
3. Click en "Record" (●)
4. Navegar/interactuar 5-10 segundos
5. Stop recording
6. Analizar:
   - Long Tasks (> 50ms) en rojo
   - Layout Shifts en morado
   - JavaScript execution en amarillo
```

**Qué buscar**:
- ❌ **Long Tasks** > 50ms → Bloquean UI
- ❌ **Layout Shifts** → CLS alto
- ❌ **Recalculate Style** frecuente → CSS ineficiente

### 2. Lighthouse

```bash
# En Chrome DevTools:
1. Tab "Lighthouse"
2. Seleccionar "Performance"
3. Click "Analyze page load"

# Objetivos:
- Performance: > 90
- Accessibility: > 90
- Best Practices: 100
- SEO: 100
```

### 3. React DevTools Profiler

```bash
# Instalación:
https://chrome.google.com/webstore/detail/react-developer-tools

# Uso:
1. Abrir DevTools → Tab "Profiler"
2. Click "Record"
3. Interactuar con la app
4. Stop
5. Ver flamegraph:
   - Componentes en amarillo/rojo → Re-renders costosos
   - Buscar re-renders innecesarios
```

### 4. Web Vitals en Producción

```tsx
// app/layout.tsx
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';

export default function Layout({ children }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsights />  {/* ⚡ Mide Web Vitals reales */}
        <Analytics />
      </body>
    </html>
  );
}
```

### 5. Bundle Analyzer

```bash
# Ver qué paquetes están inflando el bundle
ANALYZE=true npm run build

# Buscar:
- Paquetes > 50KB → Candidatos para lazy load
- Duplicados → Versiones múltiples de la misma lib
- Código no usado → Tree shaking incompleto
```

---

## 📋 Checklist de Performance

### Pre-Deploy

- [ ] Lighthouse Score > 90 (Desktop y Mobile)
- [ ] Core Web Vitals en verde (Search Console)
- [ ] Bundle size < 150KB (First Load JS)
- [ ] Todas las imágenes comprimidas (< 100KB)
- [ ] useMemo/useCallback en listas grandes
- [ ] React.memo en componentes pesados
- [ ] Lazy loading de componentes no críticos
- [ ] Font display: swap
- [ ] Scripts con strategy: afterInteractive

### Post-Deploy

- [ ] Monitorear Web Vitals en producción (Vercel Analytics)
- [ ] Verificar bundle con analyzer
- [ ] Test en 3G throttled (DevTools)
- [ ] Test en móvil real
- [ ] Verificar Cache headers
- [ ] Monitorear errores (Sentry/Vercel)

---

## 🎯 Objetivos Finales

### Core Web Vitals

```
LCP:  < 2.0s   ✅
FID:  < 50ms   ✅
CLS:  < 0.05   ✅
```

### Lighthouse Scores

```
Performance:     95+  ✅
Accessibility:   95+  ✅
Best Practices: 100   ✅
SEO:            100   ✅
```

### Bundle Size

```
First Load JS:   < 120 KB  ✅
Page Bundles:    < 50 KB   ✅
Shared Chunks:   Maximized ✅
```

---

## 🚀 Recursos Adicionales

- [Web.dev - Core Web Vitals](https://web.dev/vitals/)
- [Next.js Performance Docs](https://nextjs.org/docs/app/building-your-application/optimizing)
- [React Performance](https://react.dev/learn/render-and-commit)
- [Framer Motion Performance](https://www.framer.com/motion/guide-reduce-bundle-size/)
- [Chrome DevTools Performance](https://developer.chrome.com/docs/devtools/performance/)

---

**¡Performance es UX! Un sitio rápido es un sitio exitoso. ⚡**

