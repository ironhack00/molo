# 🎨 Control Centralizado de Estilos

Esta guía te muestra **cómo cambiar TODO el diseño del sitio desde un solo lugar**.

---

## 📍 **Archivo central: `/src/utils/classNames.ts`**

Este archivo contiene **TODAS** las constantes visuales del sitio. Cambiando aquí → cambias en TODO el sitio.

---

## 🎯 **Qué puedes cambiar centralizadamente:**

### **1️⃣ Tamaños de Texto** (`textSizes`)

```typescript
export const textSizes = {
  sectionTitle: "text-2xl sm:text-3xl md:text-4xl lg:text-5xl", // ← CAMBIA AQUÍ
  heroTitle: "text-4xl sm:text-5xl md:text-6xl lg:text-7xl",
  cardTitle: "text-lg sm:text-xl md:text-2xl ",
  cardText: "text-sm sm:text-base",
  // ... más
};
```

**Efecto:** Cambia TODOS los títulos de ese tipo en el sitio.

**Ejemplo:** Quieres títulos de cards más grandes

```typescript
cardTitle: "text-xl sm:text-2xl md:text-3xl lg:text-4xl", // ← Más grande
```

→ TODAS las cards del sitio (marketing, development, custom, automation) se agrandan ✅

---

### **2️⃣ Tamaños de Iconos/Logos** (`iconSizes`)

```typescript
export const iconSizes = {
  card: "w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32", // ← CAMBIA AQUÍ
  hero: "w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48",
  button: "w-5 h-5 sm:w-6 sm:h-6",
  navbar: "h-8 md:h-10",
  footer: "h-10 md:h-12",
  logoMain: "w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48",
};
```

**Efecto:** Cambia TODOS los iconos de ese tipo en el sitio.

**Ejemplo:** Quieres iconos de cards más pequeños

```typescript
card: "w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24", // ← Más pequeño
```

→ TODOS los iconos en cards (50+ iconos) se achican ✅

---

### **3️⃣ Colores** (`themeColors`, `themeBgColors`)

```typescript
export const themeColors = {
  primary: "text-primary", // ← Usa variable CSS
  teal: "text-[#00d4aa]", // ← Color directo
  marketing: "text-[#6c63ff]", // ← CAMBIA AQUÍ
  development: "text-[#007bff]",
  custom: "text-[#ff6b00]",
};
```

**Efecto:** Cambia el color en TODA la página correspondiente.

---

### **4️⃣ Pesos de Fuente** (`fontWeights`)

```typescript
export const fontWeights = {
  normal: "font-normal", // 400
  semibold: "font-semibold", // 600  ← CAMBIA AQUÍ
  bold: "font-bold", // 700
};
```

**Ejemplo de uso en componentes:**

```tsx
<Heading className={cn(fontWeights.semibold)}>Título</Heading>
```

---

### **5️⃣ Espaciados** (`sectionPadding`, `marginBottom`)

```typescript
export const sectionPadding = {
  y: "py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32", // ← CAMBIA AQUÍ
  x: "px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16",
};

export const marginBottom = {
  md: "mb-8 sm:mb-10 md:mb-12", // ← CAMBIA AQUÍ
  lg: "mb-12 sm:mb-16 md:mb-20",
};
```

**Efecto:** Cambia TODOS los espaciados de secciones.

---

### **6️⃣ Anchos Máximos** (`maxWidths`)

```typescript
export const maxWidths = {
  sm: "max-w-3xl mx-auto",
  lg: "max-w-7xl mx-auto", // ← CAMBIA AQUÍ
  xl: "max-w-[1800px] mx-auto",
};
```

**Efecto:** Cambia el ancho máximo de contenido en secciones.

---

### **7️⃣ Glassmorphism** (`glassmorphism`)

```typescript
export const glassmorphism = {
  light: "bg-white/5 backdrop-blur-md", // ← CAMBIA AQUÍ
  medium: "bg-white/10 backdrop-blur-lg",
  strong: "bg-white/20 backdrop-blur-xl",
};
```

**Efecto:** Cambia TODOS los efectos de blur/transparencia.

---

### **8️⃣ Border Radius** (`borderRadius`)

```typescript
export const borderRadius = {
  card: "rounded-2xl", // ← CAMBIA AQUÍ
  button: "rounded-full",
  input: "rounded-lg",
};
```

---

### **9️⃣ Variantes de Botones** (`buttonVariants`)

```typescript
export const buttonVariants = {
  primary:
    "bg-primary hover:bg-primary text-white hover:scale-105 shadow-[0_0_20px_rgba(37,217,216,0.5)]", // ← CAMBIA AQUÍ
  glass:
    "backdrop-blur-xl border border-white/20 hover:border-white/40 text-white hover:bg-white/5",
  marketing: "bg-[#6c63ff] hover:bg-[#6c63ff]/90 text-white hover:scale-105",
};
```

**Efecto:** Cambia TODOS los botones de ese tipo.

---

### **🔟 Line Heights** (`lineHeights`)

```typescript
export const lineHeights = {
  tight: "leading-tight", // ← CAMBIA AQUÍ
  relaxed: "leading-relaxed",
};
```

---

## 🚀 **Fuentes por Heading Level (CONFIGURADO)**

### **Sistema actual (centralizado en `/src/app/globals.css`):**

| Nivel             | Fuente         | Peso            |
| ----------------- | -------------- | --------------- |
| **H1**            | League Spartan | Semi Bold (600) |
| **H2, H3**        | Poppins        | Semi Bold (600) |
| **H4, H5, H6**    | Poppins        | Regular (400)   |
| **Body/Párrafos** | Poppins        | Regular (400)   |

### **Cómo cambiar las fuentes:**

#### **1. Cambiar la fuente de H1:**

```css
/* /src/app/globals.css - línea 38 */
h1 {
  font-family: var(--font-league-spartan); /* ← Cambia aquí */
  font-weight: 600; /* ← O cambia el peso */
}
```

#### **2. Cambiar la fuente de H2/H3:**

```css
/* /src/app/globals.css - línea 43 */
h2,
h3 {
  font-family: var(--font-poppins); /* ← Cambia aquí */
  font-weight: 600; /* ← O cambia el peso */
}
```

#### **3. Importar nueva fuente:**

```tsx
/* /src/app/layout.tsx - línea 2 */
import {
  Poppins,
  League_Spartan,
  Inter,
} from "next/font/google"; /* ← Agrega aquí */

const inter = Inter({
  weight: ["400", "600", "700"],
  variable: "--font-inter",
  subsets: ["latin"],
});
```

**Luego agrégala al body:**

```tsx
<body className={`${poppins.variable} ${leagueSpartan.variable} ${inter.variable} ...`}>
```

---

### **Fuentes disponibles de Google Fonts:**

- `Inter` - Moderna y legible
- `Montserrat` - Bold y impactante
- `Roboto` - Clásica y profesional
- `Work_Sans` - Geométrica y limpia
- `Plus_Jakarta_Sans` - Suave y moderna
- `DM_Sans` - Minimalista

---

## 📊 **Ejemplo práctico:**

### **Quieres hacer TODOS los iconos más grandes:**

```typescript
// /src/utils/classNames.ts
export const iconSizes = {
  card: "w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36", // ← MÁS GRANDE
};
```

**Resultado:**

- ✅ Marketing services (3 iconos)
- ✅ Development services (4 iconos)
- ✅ Custom services (4 iconos)
- ✅ Custom benefits (3 iconos)
- ✅ Automation services (4 iconos)
- ✅ Development why (3 iconos)
- ✅ Custom why (3 iconos)
- ✅ Marketing why (3 iconos)

**Total:** ~30 iconos cambiados en 1 línea! 🎯

---

## 🎨 **Todas las constantes disponibles:**

| Constante        | Qué controla            | Archivos afectados |
| ---------------- | ----------------------- | ------------------ |
| `textSizes`      | Tamaños de texto        | 15+ organismos     |
| `iconSizes`      | Tamaños de iconos       | 10+ organismos     |
| `themeColors`    | Colores de texto        | TODO el sitio      |
| `themeBgColors`  | Colores de fondo        | TODO el sitio      |
| `buttonVariants` | Estilos de botones      | TODO el sitio      |
| `glassmorphism`  | Efectos blur            | TODO el sitio      |
| `sectionPadding` | Espaciados de secciones | TODO el sitio      |
| `maxWidths`      | Anchos máximos          | TODO el sitio      |
| `marginBottom`   | Márgenes inferiores     | TODO el sitio      |
| `fontWeights`    | Pesos de fuente         | TODO el sitio      |
| `lineHeights`    | Alturas de línea        | TODO el sitio      |
| `borderRadius`   | Bordes redondeados      | TODO el sitio      |

---

## ✅ **Beneficios del sistema:**

1. **1 línea → TODO el sitio** cambia
2. **Sin bugs** - No olvidas ningún lugar
3. **Consistencia** garantizada
4. **Desarrollo rápido** - Prueba variantes en segundos
5. **Mantenible** - Escalable a 100+ páginas

---

## 💡 **Tips:**

- **Siempre usa las constantes** en nuevos componentes
- **No hardcodees tamaños** directamente
- **Testea cambios** en dev antes de producción
- **Documenta nuevas constantes** si agregas más

---

🎯 **Todo centralizado, todo bajo control.**
