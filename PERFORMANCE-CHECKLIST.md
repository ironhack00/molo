# ⚡ Checklist de Optimización de Rendimiento

## 🎯 Core Web Vitals - Objetivos

| Métrica | Objetivo | Crítico |
|---------|----------|---------|
| **LCP** (Largest Contentful Paint) | < 2.5s | < 4s |
| **FID** (First Input Delay) | < 100ms | < 300ms |
| **CLS** (Cumulative Layout Shift) | < 0.1 | < 0.25 |
| **FCP** (First Contentful Paint) | < 1.8s | < 3s |
| **TTFB** (Time to First Byte) | < 600ms | < 1.5s |

---

## ✅ Optimizaciones Implementadas

### **1. Imágenes**
- [x] Formato WebP/AVIF automático (Next.js Image)
- [x] Lazy loading por defecto
- [x] Tamaños responsivos
- [x] Cache de 1 año
- [ ] ⚠️ **PENDIENTE**: Comprimir imágenes en `/public` y `/src/assets`

### **2. Fuentes**
- [x] Google Fonts optimizado con `display: swap`
- [x] Preload de fuentes críticas
- [x] Variable fonts (Poppins)
- [x] Subsets limitados (latin)

### **3. JavaScript**
- [x] Code splitting automático (Next.js)
- [x] Scripts de analytics con `afterInteractive`
- [x] React Strict Mode
- [x] Package imports optimizados (Framer Motion)
- [ ] ⚠️ **PENDIENTE**: Lazy load de componentes pesados

### **4. CSS**
- [x] Tailwind CSS con purge
- [x] CSS crítico inline (Next.js)
- [x] Animaciones con GPU (`transform`, `opacity`)
- [x] `will-change` solo cuando necesario

### **5. Network**
- [x] Compresión (Brotli/Gzip)
- [x] Preconnect a dominios externos
- [x] DNS Prefetch
- [x] HTTP/2 push automático (Vercel)
- [x] Cache headers configurados

### **6. Server**
- [x] Static Generation donde sea posible
- [x] ISR (Incremental Static Regeneration) disponible
- [ ] ⚠️ **PENDIENTE**: Edge Runtime para rutas críticas

---

## 🔧 Optimizaciones Adicionales Recomendadas

### **A. Lazy Loading de Componentes**

```tsx
// Usar dynamic import para componentes pesados
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
  loading: () => <div>Cargando...</div>,
  ssr: false, // Si no es crítico para SEO
});

// Componentes recomendados para lazy load:
// - Mapas (Google Maps, Mapbox)
// - Modales/Popups
// - Carruseles de imágenes
// - Videos (usar facade pattern)
// - Gráficos/Charts
```

### **B. Optimizar Framer Motion**

```tsx
// Usar LazyMotion para reducir bundle
import { LazyMotion, domAnimation, m } from 'framer-motion';

export function OptimizedComponent() {
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Contenido
      </m.div>
    </LazyMotion>
  );
}
```

### **C. Implementar Skeleton Loaders**

```tsx
// Molecule: SkeletonCard.tsx
export function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="h-48 bg-gray-700 rounded-lg mb-4"></div>
      <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-700 rounded w-1/2"></div>
    </div>
  );
}

// Uso:
<Suspense fallback={<SkeletonCard />}>
  <ServiceCard />
</Suspense>
```

### **D. Resource Hints**

```tsx
// Ya implementado en layout.tsx:
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="dns-prefetch" href="https://www.google-analytics.com" />

// Agregar si usas CDNs:
<link rel="preconnect" href="https://cdn.jsdelivr.net" />
```

### **E. Service Worker / PWA**

```javascript
// next.config.ts - Agregar next-pwa
const withPWA = require('next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
  register: true,
  skipWaiting: true,
});

module.exports = withPWA(nextConfig);
```

---

## 🎨 Optimización de Animaciones

### **Reglas de Oro:**

1. **Solo animar propiedades GPU-aceleradas:**
   - ✅ `transform` (translate, scale, rotate)
   - ✅ `opacity`
   - ❌ `width`, `height`, `margin`, `padding`

2. **Reducir animaciones en móviles:**
```tsx
const isMobile = window.innerWidth < 768;

<motion.div
  animate={{ 
    y: isMobile ? 0 : 50 // Sin animación en móvil
  }}
/>
```

3. **`will-change` con precaución:**
```css
/* Solo durante animación */
.animating {
  will-change: transform;
}

/* Remover después */
.animated {
  will-change: auto;
}
```

---

## 📊 Herramientas de Medición

### **1. Chrome DevTools**
```bash
# Abrir DevTools → Lighthouse
# Correr auditoría en:
- ✅ Performance
- ✅ Accessibility
- ✅ Best Practices
- ✅ SEO

# Performance Panel:
- Grabar 6 segundos de carga
- Buscar "Long Tasks" (> 50ms)
- Verificar Layout Shifts
```

### **2. WebPageTest**
```
https://www.webpagetest.org

Configuración recomendada:
- Location: Buenos Aires, Argentina
- Browser: Chrome
- Connection: 4G (móvil)
- Repeat View: Incluir

Métricas clave:
- First Byte Time
- Start Render
- Speed Index
- Total Blocking Time
```

### **3. Chrome UX Report**
```bash
# Ver métricas reales de usuarios:
https://web.dev/chrome-ux-report/

# O usar el API:
npm install -g crux
crux https://tudominio.com
```

---

## 🔍 Debug de Problemas Comunes

### **LCP Lento (> 2.5s)**

**Causas comunes:**
- Imagen hero sin prioridad
- Fuentes bloqueando renderizado
- JavaScript bloqueante

**Solución:**
```tsx
// Hero image con prioridad
<Image
  src="/hero.jpg"
  alt="Hero"
  priority // ← Importante!
  width={1920}
  height={1080}
/>

// Fuentes con display: swap (ya implementado)
// Scripts con defer/async (ya implementado)
```

### **CLS Alto (> 0.1)**

**Causas comunes:**
- Imágenes sin dimensiones
- Fuentes sin fallback
- Ads/embeds dinámicos

**Solución:**
```tsx
// Siempre especificar width/height
<Image
  src="/image.jpg"
  width={800}  // ← Previene shift
  height={600}
  alt="..."
/>

// Reservar espacio para contenido dinámico
<div className="min-h-[300px]">
  {/* Contenido cargado dinámicamente */}
</div>
```

### **FID Alto (> 100ms)**

**Causas comunes:**
- JavaScript bloqueante
- Event handlers pesados
- Tareas largas

**Solución:**
```tsx
// Debounce de inputs
import { debounce } from 'lodash';

const handleSearch = debounce((query) => {
  // Búsqueda pesada
}, 300);

// Lazy load de componentes no críticos
const Comments = dynamic(() => import('./Comments'), {
  ssr: false,
});
```

---

## 📱 Optimización Móvil

### **Checklist Móvil:**

- [ ] Viewport configurado correctamente
- [ ] Fuentes legibles (> 16px)
- [ ] Botones grandes (> 48x48px)
- [ ] Scrolling suave (sin jank)
- [ ] Reducciones animaciones con `prefers-reduced-motion`
- [ ] Imágenes responsive
- [ ] Touch targets espaciados

### **Media Queries de Rendimiento:**

```css
/* Reducir animaciones en móviles */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Adaptación a conexión lenta */
@media (prefers-reduced-data: reduce) {
  /* Cargar imágenes de menor calidad */
  /* Desactivar videos autoplay */
}
```

---

## 🚀 Bundle Analysis

### **Analizar el bundle:**

```bash
# Instalar analyzer
npm install --save-dev @next/bundle-analyzer

# next.config.ts
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer(nextConfig);

# Correr análisis
ANALYZE=true npm run build
```

### **Objetivos:**
- **First Load JS:** < 130 KB
- **Shared chunks:** Maximizar reutilización
- **Vendor chunks:** Separar y cachear

---

## 📈 Monitoreo Continuo

### **Real User Monitoring (RUM)**

**Implementar con Web Vitals:**

```tsx
// src/app/layout.tsx
import { sendToAnalytics } from './analytics';

export function reportWebVitals(metric: any) {
  // Enviar a analytics
  sendToAnalytics(metric);
}
```

### **Alertas:**

Configurar alertas cuando:
- LCP > 3s (70% de usuarios)
- FID > 200ms (70% de usuarios)
- CLS > 0.15 (70% de usuarios)

---

## ✅ Checklist Final Pre-Deploy

### **Rendimiento:**
- [ ] Lighthouse Score > 90 (Desktop)
- [ ] Lighthouse Score > 80 (Mobile)
- [ ] Core Web Vitals en verde
- [ ] Bundle size < 150 KB (First Load)
- [ ] Todas las imágenes comprimidas

### **SEO:**
- [ ] Metadatos completos
- [ ] Sitemap.xml accesible
- [ ] Robots.txt configurado
- [ ] JSON-LD implementado
- [ ] Open Graph verificado

### **Accesibilidad:**
- [ ] Contraste > 4.5:1
- [ ] Alt text en todas las imágenes
- [ ] Focus states visibles
- [ ] Keyboard navigation
- [ ] ARIA labels donde corresponda

### **Seguridad:**
- [ ] HTTPS habilitado
- [ ] Headers de seguridad configurados
- [ ] Variables sensibles en .env
- [ ] CSP configurado (opcional)

---

## 🎓 Recursos

- [Web.dev - Core Web Vitals](https://web.dev/vitals/)
- [Next.js Performance Docs](https://nextjs.org/docs/app/building-your-application/optimizing)
- [Chrome DevTools Performance](https://developer.chrome.com/docs/devtools/performance/)
- [WebPageTest Documentation](https://docs.webpagetest.org/)

---

**Meta: Top 5% de sitios web más rápidos 🚀**

