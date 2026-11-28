# Guía para Claude Code - Fluideka Academy

**⚠️ IMPORTANTE: Lee este archivo COMPLETO al inicio de cada sesión**

# CLAUDE.md
## Proyecto

SmartChatix

## Objetivo

Rediseñar completamente la web.

## 🚨 ARQUITECTURA DEL DASHBOARD UNIFICADO

**IMPORTANTE:** Estamos en proceso de **MIGRACIÓN** hacia un dashboard unificado.

### Estado Actual (2026-08-14)

**Dashboard ACTIVO (usar este):**
- **Ruta:** `/dashboard` → `/src/app/dashboard/page.tsx`
- **Componentes:** `/src/components/dashboard/*`
- **Usuarios:** Admin, Instructor, Student (TODOS usan la misma ruta)
- **Diferenciación:** Por permisos y módulos cargados según rol

**Dashboards LEGACY (NO tocar, solo migrar desde aquí):**
- `/admin` → `/src/app/admin/page.tsx` ⚠️ En desuso
- `/instructor` → `/src/app/instructor/page.tsx` ⚠️ En desuso
- `/aula-virtual` → Para estudiantes ⚠️ En desuso

### Regla de Trabajo

**SIEMPRE editar en:**
- `/src/app/dashboard/page.tsx` (página principal)
- `/src/components/dashboard/*` (secciones modulares)

**NUNCA editar:**
- `/src/app/admin/page.tsx` (excepto para copiar código durante migración)

### Ejemplo de Migración

Si el usuario reporta un problema en el dashboard:
1. ✅ Revisar `/src/app/dashboard/page.tsx` y componentes
2. ❌ NO editar `/src/app/admin/page.tsx`
3. Si el componente está en legacy, migrarlo a `/src/components/dashboard/`

## 🔴 REGLA DE COMUNICACIÓN

**SIEMPRE después de cada modificación de código:**

1. **Confirmar qué se hizo** - Explicar brevemente los cambios realizados
2. **Mostrar el resultado** - Decir qué archivos se modificaron y qué líneas
3. **Dar señales de vida** - Indicar que el cambio está completo y listo

**Ejemplo:**
```
✅ Cambios aplicados en src/app/admin/page.tsx:
- Línea 532: Título cambiado de "Dashboard" a "Bienvenido, Administrador"
- Líneas 759-777: Eliminados badges de porcentaje
- Líneas 799-808: Eliminado texto "vs mes anterior"

Listo para probar. Haz Ctrl+Shift+R en el navegador.
```

**NUNCA dejar al usuario sin respuesta después de ejecutar cambios.**

## Nunca hacer

- No utilizar lenguaje técnico.
- No vender IA.
- No vender herramientas.
- No hablar de automatización como protagonista.

## Siempre hacer

- Hablar de personas.
- Hablar de transformación.
- Hablar de productividad.
- Hablar de aprendizaje.
- Hablar de evolución.

## Filosofía

La inteligencia artificial es un medio.

La persona es el centro.

## Objetivo de cada página

Responder una pregunta del usuario.

No mostrar todas las funcionalidades.

## Diseño

Minimalista.

Elegante.

Mucho espacio en blanco.

Tipografía moderna.

Mucho aire.

No utilizar iconografía tecnológica excesiva.

Evitar robots, cerebros digitales, circuitos, hologramas, etc.

Mostrar personas reales trabajando.

## Prioridad

La emoción antes que la tecnología.

## CTA

Trabaja mejor para vivir mejor.

## Servidor de Desarrollo

### ⚡ Comando Principal (SIEMPRE USAR ESTE)
```bash
./dev.sh
```

Este script:
- Mata TODOS los procesos Node/Next.js zombies
- Libera los puertos 3000-3010
- Verifica que el puerto 3000 esté disponible
- Inicia el servidor SIEMPRE en puerto 3000

### Limpiar cache + reiniciar
```bash
./dev.sh clean
```

Este comando limpia:
- `.next/` (cache de Next.js)
- `node_modules/.cache/`
- `.turbo/` (si existe)
- Todos los procesos
- Y luego inicia limpio en puerto 3000

### ⚠️ NO USAR MÁS estos comandos:
```bash
# ❌ EVITAR
npm run dev

# ❌ EVITAR
pkill -9 -f "next dev"

# ✅ USAR SIEMPRE
./dev.sh
```

### Verificar que el servidor funciona

```bash
curl -I http://localhost:3000 2>&1 | grep HTTP
```
Debe retornar: `HTTP/1.1 200 OK`

### URLs del proyecto

- **Local**: http://localhost:3000
- **Red**: http://192.168.18.49:3000
- **Login**: http://localhost:3000/login
- **Admin**: http://localhost:3000/admin
- **Instructor**: http://localhost:3000/instructor

### Metodología de desarrollo

**Cuando hagas cambios en el código:**

1. **NO reiniciar el servidor** - Next.js hace hot reload automático
2. **Para forzar recompilación**: `touch archivo.tsx`
3. **Solo si hay problemas**: `./dev.sh clean`

**El usuario debe hacer hard refresh en el navegador:**
- Windows/Linux: `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`
- O abrir DevTools (F12) → Network → Marcar "Disable cache"

## Assets

- **Logo:** `/public/images/logo_fluideka.jpeg`
  - Usado en el Header con Next.js Image component
  - Dimensiones en código: width={120} height={40}

## Header - Menús Segmentados por Audiencia

**Estrategia:** El proyecto tiene 2 audiencias diferentes:
- **B2B (Servicios)**: Colegios/instituciones → Aulas Virtuales
- **B2C (Cursos)**: Profesionales → Cursos de IA

**Componente unificado:** `/src/components/layout/Header.tsx`

### Configuración por tipo de página

#### 1. Páginas de CURSOS (B2C)
```tsx
import Header from '@/components/layout/Header';

<Header showCursos={true} showServicios={false} courses={courses} />
```
**Menú muestra:** Inicio, Cursos (dropdown), Nosotros, Contacto

**Ejemplos:**
- `/src/app/page.tsx` (index)
- `/src/app/cursos/[slug]/page.tsx`

#### 2. Páginas de SERVICIOS (B2B)
```tsx
import Header from '@/components/layout/Header';

<Header showCursos={false} showServicios={true} />
// O simplemente:
<Header />  // Por defecto muestra Servicios
```
**Menú muestra:** Inicio, Servicios (dropdown), Nosotros, Contacto

**Ejemplos:**
- `/src/app/servicios/aulas-virtuales/page.tsx`

#### 3. Páginas mixtas (si es necesario)
```tsx
<Header showCursos={true} showServicios={true} courses={courses} />
```

### Props disponibles

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `showCursos` | boolean | `false` | Muestra menú dropdown de Cursos |
| `showServicios` | boolean | `true` | Muestra menú dropdown de Servicios |
| `courses` | array | `[]` | Lista de cursos para el dropdown (requerido si showCursos=true) |

### Obtener lista de cursos

```tsx
const [courses, setCourses] = React.useState<any[]>([]);

React.useEffect(() => {
  fetch('/api/public/courses')
    .then(res => res.json())
    .then(data => setCourses(data.courses || []))
    .catch(err => console.error('Error fetching courses:', err));
}, []);
```

### ⚠️ Importante

- **NO crear headers embebidos** - Siempre usar el componente Header
- **Segmentar audiencias** - No mostrar Cursos en páginas B2B y viceversa
- **Un solo archivo** - Todos los cambios en `/src/components/layout/Header.tsx`

## Comandos útiles

- Lint: `npm run lint` (si está configurado)
- Build: `npm run build`
- Typecheck: Verificar en package.json si existe

## ⚠️ CRÍTICO: Antes de hacer Git Push

**SIEMPRE ejecutar ANTES de commit:**

```bash
npm run build
```

Este comando:
- Compila TypeScript con validación completa (strict mode)
- Detecta errores que development mode ignora
- Valida que el código funcione en producción
- Previene errores en el deploy

**Si el build falla:**
1. Leer el error de TypeScript
2. Corregir el código
3. Volver a ejecutar `npm run build`
4. Solo cuando pase exitosamente ✓, hacer commit y push

**NUNCA hacer push sin verificar el build de producción.**

## 🔒 CRÍTICO: Seguridad en pagos, login y datos sensibles

**Contexto:** En sept. 2026 se encontraron y corrigieron bugs críticos en `/api/payment/charge` (Culqi) y `/api/payment/paypal/capture` — ambos endpoints confiaban en datos que mandaba el navegador (monto, moneda, estado de "pago exitoso", flag `demo_mode`) sin verificarlos contra una fuente de verdad del servidor. Resultado: cualquiera podía inscribirse gratis en cualquier curso, o resetear la contraseña de un alumno real, con una sola petición desde la consola del navegador — sin tocar Culqi ni PayPal para nada.

**Regla:** cada vez que se toque código de pagos, login/autenticación, tokens, creación de usuarios, inscripciones, o cualquier endpoint que reciba dinero o contraseñas:

1. **Preguntarse explícitamente:** *"¿qué pasa si alguien manda esta petición directo (sin pasar por el frontend), cambiando los valores del body?"* — cualquier campo que decide dinero, éxito de pago, rol o permisos debe verificarse en el servidor, nunca confiar en lo que dice el cliente.
2. **Nunca aceptar como verdad:** montos, monedas, flags tipo `demo_mode`/`test_mode`, ni "el pago fue exitoso" — todo eso se valida contra la base de datos (precio real del curso) o contra una llamada servidor-a-servidor real a la pasarela de pago (Culqi/PayPal), nunca contra lo que mande el body del request.
3. **`npm run build` no es suficiente.** Valida que el código compile y funcione, no que sea seguro. Son chequeos distintos.
4. **Periódicamente**, y siempre que el usuario pregunte algo como *"¿qué tan seguros estamos?"*, hacer una revisión real (leer el código como atacante, probar peticiones directas con curl/consola del navegador si el usuario lo autoriza) en vez de solo confirmar que "el candadito HTTPS está puesto".
5. Antes de dar por cerrado un fix de seguridad, si es posible, **reproducir el fallo primero** (probarlo en vivo con autorización del dueño del sitio) y confirmar después que el fix lo bloquea — no basta con leer el código y asumir que ya funciona.

## ⚠️ Fórmula de precio USD de PayPal duplicada en 3 lugares (comprar-grabado)

**Dónde:** `src/app/comprar-grabado/page.tsx` — la fórmula `curso.priceGrabadoUsd || (curso.priceGrabado / 3.80)` aparece copiada en **3 sitios**:
1. `amount` del primer `PayPalButton` (~línea 792-806) — el monto real que se le cobra al alumno.
2. `amount` del segundo `PayPalButton` (~línea 1235-1249) — mismo cobro real, duplicado.
3. `getPayPalUsdAmount()` (~línea 65-72) — **no cobra nada**, solo se usa después del pago para reportarle el monto correcto en USD al evento `Purchase` del Pixel de Facebook (PayPal siempre cobra en USD aunque la página muestre soles, así que no se puede usar `getPrice()`/`currency` ahí).

**Por qué sigue así:** se detectó la duplicación pero el sitio está en producción y esta parte toca pagos reales — se decidió NO refactorizar a una función única por ahora para no arriesgar el flujo de pago que ya funciona bien.

**Regla:** si en algún momento cambia cómo se calcula el precio en USD (el tipo de cambio fijo `3.80`, o la lógica de `priceGrabadoUsd`), hay que actualizar **los 3 lugares a la vez**. Si vas a tocar uno de los tres por otra razón, aprovecha para avisar al usuario de los otros dos.

