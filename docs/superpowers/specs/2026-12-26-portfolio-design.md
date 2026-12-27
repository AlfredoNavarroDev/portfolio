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

## Idioma / i18n

Sin librería de i18n externa (next-intl, etc. serían overkill para 4 secciones). Un objeto de diccionario simple (`es` / `en`) + un toggle de estado en el cliente que cambia el idioma mostrado. Todo el contenido (proyectos, servicios, hero) existe en ambos idiomas, traducido a partir del contenido ya aprobado en español.

## Diseño visual

Minimalista / editorial: mucho espacio en blanco, tipografía con contraste fuerte (un display font + uno de texto), paleta sobria (1-2 colores de acento sobre neutros), sin gradientes pesados ni sombras decorativas. Se sigue la guía de diseño de interfaces (`frontend-design` / `web-design-guidelines`) al implementar.

## Animación e interacción

Revisado con `emil-design-eng` (filosofía de design engineering de Emil Kowalski). Reglas concretas, no solo "MOTION_INTENSITY: 5" abstracto:

- **Entrada de las cards de Proyectos**: fade + `translateY(8-12px)`, stagger de 30-80ms entre cards, disparado por `IntersectionObserver` (o `whileInView` de Motion) con `{ once: true }` — nunca `window.addEventListener('scroll')`.
- **Botones de contacto (email, WhatsApp, LinkedIn) y CTAs**: `transform: scale(0.97)` en `:active`, transición solo sobre `transform`/`opacity`, 150-200ms, `ease-out`. Son las acciones de conversión de la página — deben sentirse respondidas al toque.
- **Toggle de idioma ES/EN**: crossfade de texto (~150-200ms, `ease-out`), nunca swap instantáneo. Cuidado con el largo distinto del texto en cada idioma — reservar espacio o animar altura para evitar salto brusco de layout.
- **Hover en cards de proyecto**: elevación sutil de sombra, pero SOLO detrás de `@media (hover: hover) and (pointer: fine)` — evita hover "pegado" en celular/touch.
- **`prefers-reduced-motion`**: bajo esa preferencia, cero animación de movimiento (nada de `translateY` ni stagger) — solo transición de opacidad si acaso. Explícito acá, no asumido solo porque `design-taste-frontend` ya lo menciona en general.
- Duración máxima de cualquier animación de UI: 300ms (excepto el scroll suave al hacer clic en "Ver proyectos" desde el hero, que puede ser más largo al ser una transición de navegación, no una micro-interacción).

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
