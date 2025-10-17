# 🔐 Configuración de Variables de Entorno

## Variables Requeridas

### 1. Resend (Email Service)

Para que el formulario de contacto funcione, necesitas configurar Resend:

```bash
# .env.local
RESEND_API_KEY=re_123456789_REPLACE_WITH_YOUR_KEY
```

**Pasos para obtener la API Key**:

1. Ve a [https://resend.com](https://resend.com)
2. Crea una cuenta o inicia sesión
3. Ve a **API Keys** en el dashboard
4. Click en **Create API Key**
5. Copia la key (comienza con `re_`)
6. Pégala en `.env.local`

### 2. Verificar Dominio en Resend

Para enviar emails desde tu dominio personalizado:

1. En Resend dashboard → **Domains**
2. Click **Add Domain**
3. Ingresa tu dominio (ej: `molokaih.com`)
4. Agrega los registros DNS que Resend te proporciona
5. Espera verificación (puede tomar hasta 48 horas)

Una vez verificado, actualiza el email de origen en:
```typescript
// src/app/api/contact/route.ts
from: "Molokaih Website <no-reply@molokaih.com>",
to: ["hello@molokaih.com"],
```

---

## Variables Opcionales

### Google Analytics

```bash
# .env.local
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Google Tag Manager

```bash
# .env.local
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
```

### Facebook Pixel

```bash
# .env.local
NEXT_PUBLIC_FB_PIXEL_ID=123456789012345
```

### Site URL (Producción)

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://molokaih.com
```

---

## Archivo Completo de Ejemplo

Crea `.env.local` en la raíz del proyecto:

```bash
# ============================================
# RESEND (REQUERIDO)
# ============================================
RESEND_API_KEY=re_your_api_key_here

# ============================================
# ANALYTICS (OPCIONAL)
# ============================================
# NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
# NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
# NEXT_PUBLIC_FB_PIXEL_ID=123456789012345

# ============================================
# SITE CONFIG
# ============================================
NEXT_PUBLIC_SITE_URL=https://molokaih.com
```

---

## Deploy en Vercel

1. Ve a tu proyecto en Vercel
2. Settings → Environment Variables
3. Agrega cada variable:
   - Name: `RESEND_API_KEY`
   - Value: tu API key
   - Environment: Production, Preview, Development

---

## Seguridad

### ✅ DO (Hacer)

- ✅ Usar `.env.local` para desarrollo (no se commitea)
- ✅ Variables sensibles sin `NEXT_PUBLIC_`
- ✅ Regenerar API keys si se exponen accidentalmente
- ✅ Usar diferentes keys para dev/production

### ❌ DON'T (No hacer)

- ❌ NUNCA commitear `.env.local` a Git
- ❌ No compartir API keys en Slack/Discord
- ❌ No usar `NEXT_PUBLIC_` para datos sensibles
- ❌ No reutilizar keys entre proyectos

---

## Testing Local

```bash
# 1. Crear .env.local
touch .env.local

# 2. Agregar RESEND_API_KEY
echo "RESEND_API_KEY=re_your_key" >> .env.local

# 3. Reiniciar servidor
npm run dev

# 4. Probar formulario en http://localhost:3000/contact
```

---

## Troubleshooting

### Error: "Missing RESEND_API_KEY"

```bash
# Verifica que exista .env.local
ls -la | grep .env

# Verifica que tenga la variable
cat .env.local

# Reinicia el servidor
npm run dev
```

### Error: "Unauthorized" de Resend

- Verifica que la API key sea correcta
- Asegúrate de que empiece con `re_`
- Regenera la key en Resend dashboard

### Emails no llegan

1. Verifica spam folder
2. Verifica dominio verificado en Resend
3. Revisa logs en Resend dashboard
4. Verifica el email `to` en `route.ts`

---

## Rate Limiting (Recomendado para Producción)

Para prevenir spam, implementa rate limiting con Upstash Redis:

```bash
npm install @upstash/ratelimit @upstash/redis
```

```typescript
// src/lib/ratelimit.ts
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(3, "1 h"), // 3 requests por hora
  analytics: true,
});
```

Variables de entorno:
```bash
UPSTASH_REDIS_REST_URL=https://...
UPSTASH_REDIS_REST_TOKEN=...
```

---

¿Necesitas ayuda? Revisa la [documentación de Resend](https://resend.com/docs)

