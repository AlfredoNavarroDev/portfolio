# Portfolio personal de Alfredo Navarro Tejeda — Diseño

## Objetivo

Página web personal, de una sola vista (one-page), que sirva como portafolio para compartir con clientes potenciales de freelance (Fiverr, Workana, Upwork) y reclutadores. Es el link que reemplaza "mándame mi CV" por "mira mi trabajo".

## Alcance

- Sitio 100% estático, sin backend, sin base de datos, sin formulario de contacto (contacto vía botones directos: email, WhatsApp, LinkedIn).
- Bilingüe: toggle ES/EN, mismo contenido en ambos idiomas.
- Cinco proyectos destacados: Guru Tech Store (tesis), TechStore, SmashZone, Cotizador, Ganamás — los mismos 5 que ya están en el CV, para mantener consistencia entre todo el material de búsqueda de empleo/freelance. (Corrección 2026-12-26: la primera versión de este spec había omitido Guru Tech Store por error.)
- Fuera de alcance: Coffee Vibes (no incluido, decisión explícita del usuario), CVProject/AOI (confidencial, nunca mencionar), FreeCell (no público todavía).

## Stack técnico

- **Next.js** (App Router), **TypeScript**, **Tailwind CSS**.
- Export estático (sin rutas dinámicas, sin API routes — no hacen falta).
- Deploy: **Vercel**, subdominio gratuito (ej. `alfredo-navarro-portfolio.vercel.app` o similar, a definir en el primer deploy).
- Repositorio nuevo en GitHub: `AlfredoNavarroDev/portfolio`.

## Estructura de contenido (una sola página, 4 secciones)

1. **Hero** — nombre completo, título profesional ("Desarrollador Backend / Full Stack Jr."), botón de scroll a "Proyectos", botones de contacto directo (email, WhatsApp, LinkedIn).
2. **Proyectos** — grid de cards, una por proyecto:
   - **Guru Tech Store** (proyecto de tesis, va primero): descripción (brief sección 4.1), stack (NestJS, Next.js, PostgreSQL, OpenAI). Sin link de demo ni de repo — código privado de una empresa real, repo dado de baja a propósito. En vez de link externo: nota "Proyecto privado (empresa real)" + botón "Pídeme una demo" que hace scroll/ancla a la sección Contacto. Nunca buscar ni enlazar ningún repo de guru-tech-store.
   - TechStore: descripción (ver `LINKEDIN_BRIEF.md` sección 4.4), stack (NestJS, Next.js, PostgreSQL, Stripe, Resend), link a demo en vivo (`https://tech-store-lemon-theta.vercel.app/`) y al repo (`github.com/AlfredoNavarroDev/TechStore`).
   - SmashZone: descripción (brief sección 4.2), stack (.NET 10, React, SQL Server, Culqi), link al repo (`github.com/AlfredoNavarroDev/smashzone`). Sin demo en vivo.
   - Cotizador: descripción (brief sección 4.5), stack (Spring Boot, Next.js, PostgreSQL, Docker), link al repo (`github.com/AlfredoNavarroDev/cotizaciones`). Sin demo en vivo.
   - Ganamás: descripción (brief sección 4.3), stack (NestJS, Next.js, PostgreSQL, Docker, GitHub Actions), link al repo (`github.com/AlfredoNavarroDev/ganamas`). Aclarar que ya no está desplegado (se retiró del hosting).
3. **Servicios** — lista de 5 servicios ofrecidos (versión traducida del draft ya aprobado para Fiverr/Workana):
   - Desarrollo de APIs REST y backends (NestJS, Spring Boot, .NET)
   - Integración de pagos en línea (Stripe, Culqi, Mercado Pago)
   - Paneles de administración y gestión de negocio
   - Corrección de bugs y mantenimiento de proyectos existentes
   - Landing pages y tiendas simples con Next.js
4. **Contacto** — botones directos: email (`alfredont1088@gmail.com`), WhatsApp (`+51 943 391 168`, link `wa.me/51943391168`), LinkedIn (`https://www.linkedin.com/in/alfredo-navarro-tejeda/`). Decisión explícita del usuario: sí exponer el número de WhatsApp aquí (distinto de la regla de "no teléfono" que aplica solo al perfil de LinkedIn).

## Imágenes de proyectos

Capturas reales ya tomadas y guardadas en `public/images/projects/<slug>/` (ver convención de nombres abajo). Guru Tech Store no lleva foto (confidencial). Cada proyecto tiene 3 capturas; la card usa la primera como imagen principal, las otras 2 quedan disponibles para una galería/lightbox si se implementa (no obligatorio para la v1).

- `techstore/01-catalogo.png`, `02-producto.png`, `03-carrito.png` — capturadas del sitio en vivo, sesión de visitante (sin cuenta logueada).
- `smashzone/01-hero.png`, `02-camaras.png`, `03-paquetes.png` — capturadas localmente (Docker + SQL Server + .NET + Vite), datos del seed real del proyecto.
- `cotizaciones/01-listado.png`, `02-detalle-cotizacion.png`, `03-nueva-cotizacion.png`, `04-pdf.png` — capturadas localmente (Docker Compose), datos de ejemplo ya existentes en la BD (cliente ficticio "Marta Quispe Huamán"). La 4ta (`04-pdf.png`, agregada 2026-12-27) muestra el PDF detallado generado por el propio sistema — el diferencial real del proyecto (brief: "genera el PDF para el cliente").
- `ganamas/01-registro-venta.png`, `02-resumen.png`, `03-productos.png` — capturadas localmente (Docker, DB Neon del propio repo), datos del seed demo del proyecto. **Importante:** la pantalla de inicio (`/`) de Ganamás tiene un mensaje personal de Alfredo a su hermana — nunca capturar ni mostrar esa vista en el portafolio.

## Idioma / i18n

Sin librería de i18n externa (next-intl, etc. serían overkill para 4 secciones). Un objeto de diccionario simple (`es` / `en`) + un toggle de estado en el cliente que cambia el idioma mostrado. Todo el contenido (proyectos, servicios, hero) existe en ambos idiomas, traducido a partir del contenido ya aprobado en español.

## Diseño visual

Minimalista / editorial: mucho espacio en blanco, tipografía con contraste fuerte (un display font + uno de texto), paleta sobria (1-2 colores de acento sobre neutros), sin gradientes pesados ni sombras decorativas. Se sigue la guía de diseño de interfaces (`frontend-design` / `web-design-guidelines`) al implementar.

## Animación e interacción

Revisado con `emil-design-eng`, `find-animation-opportunities`, `ui-ux-pro-max` y, para la implementación en sí, el stack de skills `gsap-*` (instalado 2026-12-26 vía `npx skills add https://github.com/greensock/gsap-skills`, escaneo de seguridad limpio). Motor de animación: **GSAP únicamente** — nunca mezclar con Framer Motion/Motion en el mismo árbol (regla de `design-taste-frontend`). Todo lo trivial se queda en CSS puro, sin JS.

**Con GSAP (los únicos 2 momentos que lo justifican):**
- **Entrada del Hero, una sola vez al cargar**: `gsap.timeline()` vía `useGSAP` (hook de `@gsap/react`), secuencia nombre → título → CTAs, ~0.5-0.6s total, `ease-out`. Frecuencia "rara/primera vez" — el único lugar donde se permite gastar presupuesto de deleite.
- **Entrada de las cards de Proyectos al hacer scroll**: `ScrollTrigger.batch()` (alternativa recomendada por la propia skill de ScrollTrigger a `IntersectionObserver`), fade + `translateY(8-12px)`, stagger ~0.04s entre cards, `once: true`. Nunca `window.addEventListener('scroll')`. `gsap.registerPlugin(ScrollTrigger)` una sola vez; todo dentro de `useGSAP` con `scope` y cleanup automático; nunca ejecutar GSAP/ScrollTrigger durante SSR (solo cliente, coherente con export estático).

**Solo CSS, sin GSAP (trivial, no necesita JS):**
- **Botones de contacto (email, WhatsApp, LinkedIn), "Pídeme una demo" y CTAs**: `transform: scale(0.97)` en `:active`, transición solo sobre `transform`/`opacity`, 150-200ms, `ease-out`.
- **Hover en cards de proyecto**: elevación sutil de sombra, SOLO detrás de `@media (hover: hover) and (pointer: fine)`.
- **Hover en íconos de contacto**: shift de opacidad/color, 150ms `ease`, mismo gate de hover que arriba. Distinto momento del `:active` (hover=aviso, active=confirmación).
- **Toggle de idioma ES/EN**: crossfade de texto (~150-200ms, `ease-out`), nunca swap instantáneo; `min-height` reservado para evitar salto de layout por el largo distinto del texto en cada idioma.

**Transversal:**
- **`prefers-reduced-motion`**: cero animación de movimiento (nada de `translateY`, timeline ni stagger) bajo esa preferencia — solo opacidad si acaso.
- **Accesibilidad (de `ui-ux-pro-max`)**: foco visible (`focus:ring`) en todo elemento interactivo; touch targets mínimo 44×44px con 8px de espacio entre botones adyacentes (fila de contacto).
- Duración máxima de cualquier animación de UI: 300ms (excepto el scroll suave al hacer clic en "Ver proyectos", transición de navegación, no micro-interacción).

**Explícitamente descartado** (de las rondas de revisión con `design-taste-frontend-v1`, `gpt-taste`, `stitch-design-taste`, `find-animation-opportunities`): sin pin/scrub de ScrollTrigger, sin scroll horizontal, sin marquee, sin loops infinitos/perpetuos en ningún card o botón, sin parallax de fondo, sin magnetic buttons, sin bounce en el toggle de idioma.

## Fuera de alcance explícito

- No analytics, no CMS, no panel de administración de contenido (el contenido se edita directamente en el código).
- No formulario de contacto ni envío de correos (decisión explícita: solo botones directos).
- No testing automatizado más allá de verificación visual manual — es un sitio estático de contenido, no lógica de negocio.

## Skills a usar en la implementación

- **`design-taste-frontend`** (primaria): preset "Portfolio (Developer)" → `DESIGN_VARIANCE: 6, MOTION_INTENSITY: 5, VISUAL_DENSITY: 4`. Aplica su checklist anti-slop completo (sin em-dash, sin Inter por defecto, contraste de botones, hero dentro del viewport, etc.) antes de dar el sitio por terminado.
- **`minimalist-ui`**: fuente del lenguaje visual (paleta monocromática cálida, mezcla serif/sans, specs de cards/tags/botones) que alimenta el "brief inference" de `design-taste-frontend`.
- **`nextjs-seo`**: metadata por página, JSON-LD (`Person`, posiblemente `CreativeWork` por proyecto), sitemap, robots, y política de crawlers de IA (GEO) — mismo patrón ya aplicado con éxito en TechStore.
- `frontend-design` evaluada y descartada por redundante frente a `design-taste-frontend` para este caso.
- **`design-taste-frontend-v1`** evaluada y descartada explícitamente: baseline fijo (`DESIGN_VARIANCE 8, MOTION_INTENSITY 6`, sin preset "Portfolio (Developer)") y empuja "Perpetual Micro-Interactions" (loops infinitos en cada card) — contradice `emil-design-eng` (nunca animar lo que se ve 100+ veces/día sin propósito) y el tono profesional/minimalista buscado. `v2` (la que sí se usa) es la reescritura que corrigió justo este sesgo.

## Pendiente de confirmar durante la implementación

- Nombre exacto del subdominio de Vercel (se asigna automáticamente al primer deploy, basado en el nombre del repo `portfolio`).
