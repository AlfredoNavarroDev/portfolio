import type { Dictionary, Locale } from "./types";

const es: Dictionary = {
  meta: {
    title: "Alfredo Navarro Tejeda, Desarrollador Backend / Full Stack Jr.",
    description:
      "Portafolio de Alfredo Navarro Tejeda: proyectos reales en NestJS, Next.js, TypeScript y PostgreSQL. Disponible para freelance y prácticas profesionales.",
  },
  languageToggle: {
    es: "ES",
    en: "EN",
  },
  hero: {
    name: "Alfredo Navarro Tejeda",
    subtitle:
      "Desarrollador Backend / Full Stack Jr. especializado en NestJS, Next.js, TypeScript y PostgreSQL.",
    ctaProjects: "Ver proyectos",
  },
  projectsSection: {
    heading: "Proyectos",
    demoLabel: "Ver demo",
    repoLabel: "Ver código",
    requestDemoLabel: "Pídeme una demo",
    privateLabel: "Proyecto privado (empresa real)",
  },
  projects: [
    {
      slug: "guru-tech-store",
      name: "Guru Tech Store",
      description:
        "Sistema web para los empleados de una tienda de tecnología con varias sedes: controla las ventas, las reparaciones y el stock de cada local, e incluye un asistente de chat interno para consultar datos del negocio. Cada persona (dueño, administrador, vendedor, técnico y abastecedor) ve solo lo que le corresponde. Lideré y planifiqué el proyecto, de dos integrantes, y desarrollé el sistema; mi compañero apoyó en el código y sobre todo en la documentación.",
      stack: ["NestJS", "Next.js", "PostgreSQL", "OpenAI"],
      images: [],
      isPrivate: true,
    },
    {
      slug: "coffee-vibes",
      name: "Coffee Vibes",
      description:
        "Tienda en línea para una cafetería: catálogo, direcciones, pedidos, pagos con Mercado Pago (modo prueba) y panel de administración. Desarrollé todo el backend en Spring Boot; el frontend viene de un proyecto en equipo y lo adapté. Tiene CI con GitHub Actions y demo en línea.",
      stack: ["Spring Boot", "Java", "PostgreSQL", "Next.js", "Mercado Pago", "GitHub Actions"],
      images: [
        { src: "/images/projects/coffee-vibes/1-catalogo.png", alt: "Catálogo de Coffee Vibes" },
        { src: "/images/projects/coffee-vibes/2-producto.png", alt: "Detalle de un producto en Coffee Vibes" },
        { src: "/images/projects/coffee-vibes/3-checkout.png", alt: "Confirmación de pedido en Coffee Vibes" },
        { src: "/images/projects/coffee-vibes/4-pedido.png", alt: "Seguimiento de un pedido en Coffee Vibes" },
      ],
      demoUrl: "https://coffee-vibes-spring-boot.vercel.app",
      repoUrl: "https://github.com/AlfredoNavarroDev/coffee-vibes-spring-boot",
    },
    {
      slug: "techstore",
      name: "TechStore",
      description:
        "Tienda web completa: el cliente busca productos, arma su carrito y paga con tarjeta; el pedido se entrega por delivery. El stock se reserva 15 minutos mientras el cliente compra, para no vender dos veces lo mismo. Envía notificaciones por correo con Resend: confirmación de pedido, aviso cuando sale a reparto y cuando se entrega, y recuperación de contraseña. Incluye panel de administración con control de acceso por roles (cliente, administrador, gestor de inventario, repartidor).",
      stack: ["NestJS", "Next.js", "PostgreSQL", "Stripe", "Resend"],
      images: [
        { src: "/images/projects/techstore/01-catalogo.png", alt: "Catálogo de productos de TechStore" },
        { src: "/images/projects/techstore/02-producto.png", alt: "Página de detalle de un producto en TechStore" },
        { src: "/images/projects/techstore/03-carrito.png", alt: "Carrito de compras de TechStore" },
      ],
      demoUrl: "https://tech-store-lemon-theta.vercel.app/",
      repoUrl: "https://github.com/AlfredoNavarroDev/TechStore",
    },
    {
      slug: "smashzone",
      name: "SmashZone",
      description:
        "Sistema para reservar salas y paquetes, controlar inventario y sesiones, y cobrar en línea. Trabajamos 4 personas. Coordiné al equipo, armé la base del proyecto y gran parte del servidor (catálogo, reservas, pagos y reportes), integré los pagos con Culqi, escribí la documentación y revisé y aprobé los cambios del resto del equipo en GitHub.",
      stack: [".NET 10", "React", "SQL Server", "Culqi"],
      images: [
        { src: "/images/projects/smashzone/01-hero.png", alt: "Página de inicio de SmashZone" },
        { src: "/images/projects/smashzone/02-camaras.png", alt: "Listado de salas disponibles en SmashZone" },
        { src: "/images/projects/smashzone/03-paquetes.png", alt: "Paquetes de destrucción disponibles en SmashZone" },
      ],
      repoUrl: "https://github.com/AlfredoNavarroDev/smashzone",
    },
    {
      slug: "cotizaciones",
      name: "Cotizador",
      description:
        "Arma presupuestos por fases, calcula IGV y total, registra adelantos y saldo pendiente, y genera el PDF para el cliente.",
      stack: ["Spring Boot", "Next.js", "PostgreSQL", "Docker"],
      images: [
        { src: "/images/projects/cotizaciones/01-listado.png", alt: "Listado de cotizaciones" },
        { src: "/images/projects/cotizaciones/02-detalle-cotizacion.png", alt: "Detalle de una cotización con fases, pagos y saldo" },
        { src: "/images/projects/cotizaciones/03-nueva-cotizacion.png", alt: "Formulario para crear una nueva cotización" },
        { src: "/images/projects/cotizaciones/04-pdf.png", alt: "PDF de propuesta generado automáticamente para el cliente" },
      ],
      repoUrl: "https://github.com/AlfredoNavarroDev/cotizaciones",
    },
    {
      slug: "ganamas",
      name: "Ganamás",
      description:
        "Mi hermana anotaba sus ventas y compras en un cuaderno. Hice una app para el celular donde registra una venta en segundos y, cada semana, ve cuánto ganó, cuál fue su mejor día y qué producto deja más ganancia, y recibe un aviso cuando se acaba el stock. La usó durante un tiempo y la retiré del servidor porque el hosting empezó a tener costo.",
      stack: ["NestJS", "Next.js", "PostgreSQL", "Docker", "GitHub Actions"],
      images: [
        { src: "/images/projects/ganamas/01-registro-venta.png", alt: "Formulario de registro de una venta" },
        { src: "/images/projects/ganamas/02-resumen.png", alt: "Resumen mensual de ingresos y ganancia" },
        { src: "/images/projects/ganamas/03-productos.png", alt: "Listado de productos con stock" },
      ],
      repoUrl: "https://github.com/AlfredoNavarroDev/ganamas",
    },
  ],
  servicesSection: {
    heading: "Servicios",
    items: [
      "Desarrollo de APIs REST y backends (NestJS, Spring Boot, .NET)",
      "Integración de pagos en línea (Stripe, Culqi, Mercado Pago)",
      "Paneles de administración y gestión de negocio, con accesos según cada persona de tu equipo",
      "Corrección de bugs y mantenimiento de proyectos existentes",
      "Landing pages y tiendas simples con Next.js",
    ],
  },
  contactSection: {
    heading: "Contacto",
    emailLabel: "alfredont1088@gmail.com",
    whatsappLabel: "WhatsApp",
    linkedinLabel: "LinkedIn",
  },
};

const en: Dictionary = {
  meta: {
    title: "Alfredo Navarro Tejeda, Backend / Full Stack Jr. Developer",
    description:
      "Alfredo Navarro Tejeda's portfolio: real projects built with NestJS, Next.js, TypeScript and PostgreSQL. Available for freelance work and internships.",
  },
  languageToggle: {
    es: "ES",
    en: "EN",
  },
  hero: {
    name: "Alfredo Navarro Tejeda",
    subtitle:
      "Backend / Full Stack Jr. Developer specialized in NestJS, Next.js, TypeScript and PostgreSQL.",
    ctaProjects: "View projects",
  },
  projectsSection: {
    heading: "Projects",
    demoLabel: "View demo",
    repoLabel: "View code",
    requestDemoLabel: "Request a demo",
    privateLabel: "Private project (real company)",
  },
  projects: [
    {
      slug: "guru-tech-store",
      name: "Guru Tech Store",
      description:
        "Web system for the staff of a multi-branch tech store: manages sales, repairs and stock per location, and includes an internal chat assistant to query business data. Each role (owner, admin, salesperson, technician, supplier) sees only what applies to them. I led and planned this two-person project and developed the system; my teammate helped with the code and mostly with the documentation.",
      stack: ["NestJS", "Next.js", "PostgreSQL", "OpenAI"],
      images: [],
      isPrivate: true,
    },
    {
      slug: "coffee-vibes",
      name: "Coffee Vibes",
      description:
        "Online store for a coffee shop: catalog, addresses, orders, Mercado Pago payments (test mode) and an admin panel. I built the whole Spring Boot backend; the frontend comes from a team project and I adapted it. It has CI with GitHub Actions and a live demo.",
      stack: ["Spring Boot", "Java", "PostgreSQL", "Next.js", "Mercado Pago", "GitHub Actions"],
      images: [
        { src: "/images/projects/coffee-vibes/1-catalogo.png", alt: "Coffee Vibes catalog" },
        { src: "/images/projects/coffee-vibes/2-producto.png", alt: "Coffee Vibes product detail" },
        { src: "/images/projects/coffee-vibes/3-checkout.png", alt: "Coffee Vibes order confirmation" },
        { src: "/images/projects/coffee-vibes/4-pedido.png", alt: "Coffee Vibes order tracking" },
      ],
      demoUrl: "https://coffee-vibes-spring-boot.vercel.app",
      repoUrl: "https://github.com/AlfredoNavarroDev/coffee-vibes-spring-boot",
    },
    {
      slug: "techstore",
      name: "TechStore",
      description:
        "Full online store: customers browse products, build a cart and pay by card; orders are delivered. Stock is held for 15 minutes during checkout so the same item never sells twice. Sends email notifications via Resend: order confirmation, out-for-delivery and delivered alerts, and password recovery. Includes an admin panel with role-based access (customer, admin, inventory manager, delivery).",
      stack: ["NestJS", "Next.js", "PostgreSQL", "Stripe", "Resend"],
      images: [
        { src: "/images/projects/techstore/01-catalogo.png", alt: "TechStore product catalog" },
        { src: "/images/projects/techstore/02-producto.png", alt: "TechStore product detail page" },
        { src: "/images/projects/techstore/03-carrito.png", alt: "TechStore shopping cart" },
      ],
      demoUrl: "https://tech-store-lemon-theta.vercel.app/",
      repoUrl: "https://github.com/AlfredoNavarroDev/TechStore",
    },
    {
      slug: "smashzone",
      name: "SmashZone",
      description:
        "Booking system for rooms and packages, with inventory and session control plus online payments. Built with a 4-person team. I coordinated the team, set up the project foundation and most of the backend (catalog, bookings, payments and reports), integrated Culqi payments, wrote the documentation, and reviewed and approved the rest of the team's changes on GitHub.",
      stack: [".NET 10", "React", "SQL Server", "Culqi"],
      images: [
        { src: "/images/projects/smashzone/01-hero.png", alt: "SmashZone homepage" },
        { src: "/images/projects/smashzone/02-camaras.png", alt: "SmashZone available rooms list" },
        { src: "/images/projects/smashzone/03-paquetes.png", alt: "SmashZone destruction packages" },
      ],
      repoUrl: "https://github.com/AlfredoNavarroDev/smashzone",
    },
    {
      slug: "cotizaciones",
      name: "Cotizador",
      description:
        "Builds project quotes by phase, calculates tax and totals, tracks advance payments and remaining balance, and generates a client-ready PDF.",
      stack: ["Spring Boot", "Next.js", "PostgreSQL", "Docker"],
      images: [
        { src: "/images/projects/cotizaciones/01-listado.png", alt: "Quotes list" },
        { src: "/images/projects/cotizaciones/02-detalle-cotizacion.png", alt: "Quote detail with phases, payments and balance" },
        { src: "/images/projects/cotizaciones/03-nueva-cotizacion.png", alt: "Form to create a new quote" },
        { src: "/images/projects/cotizaciones/04-pdf.png", alt: "Auto-generated client proposal PDF" },
      ],
      repoUrl: "https://github.com/AlfredoNavarroDev/cotizaciones",
    },
    {
      slug: "ganamas",
      name: "Ganamás",
      description:
        "My sister used to track her sales and purchases in a notebook. I built a mobile app where she logs a sale in seconds and, every week, sees how much she earned, her best day, and which product is most profitable, plus a low-stock alert. She used it for a while; I took it down from hosting once it started costing money.",
      stack: ["NestJS", "Next.js", "PostgreSQL", "Docker", "GitHub Actions"],
      images: [
        { src: "/images/projects/ganamas/01-registro-venta.png", alt: "Sale registration form" },
        { src: "/images/projects/ganamas/02-resumen.png", alt: "Monthly income and profit summary" },
        { src: "/images/projects/ganamas/03-productos.png", alt: "Product list with stock levels" },
      ],
      repoUrl: "https://github.com/AlfredoNavarroDev/ganamas",
    },
  ],
  servicesSection: {
    heading: "Services",
    items: [
      "REST API and backend development (NestJS, Spring Boot, .NET)",
      "Online payment integration (Stripe, Culqi, Mercado Pago)",
      "Business management dashboards, with access levels for each person on your team",
      "Bug fixes and maintenance for existing projects",
      "Landing pages and simple stores built with Next.js",
    ],
  },
  contactSection: {
    heading: "Contact",
    emailLabel: "alfredont1088@gmail.com",
    whatsappLabel: "WhatsApp",
    linkedinLabel: "LinkedIn",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { es, en };
