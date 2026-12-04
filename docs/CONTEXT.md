# PERRO Website — Documentación Funcional

## 1. Estado actual del proyecto

**Última actualización:** 2026-12-04

### Features completadas
- Homepage sections rediseñadas completamente (Hero, Clients, Services, Strategy, Portfolio, Team, ContactSection)
- HeroSection con animación palabra por palabra con stagger, GIF de fondo, itálicas animadas con framer-motion (sin setTimeout)
- ClientsSection con grilla de logos, animaciones whileInView, subtítulo "nuestra huella", hover con border-radius animado, scale y shadow
- ServicesSection con datos hardcodeados (sin Sanity), cards con colores brand, box-shadow hover con framer-motion
- StrategySection con imagen de equipo, título grande, chips flotantes con parallax scroll (useScroll + useTransform)
- ContactSection en homepage: grid 2 columnas, headline con palabras animadas, chips outline con keywords, formulario funcional con inputs animados al hacer scroll
- Componente Chip reusable con variantes primary/outline (cva) y hover glow en outline (texto/borde accent-02 + shadow framer-motion)
- Componente FooterLogo extraído como Client Component para logo animado
- Footer convertido a Server Component
- Página de servicios (`/servicios`) con ServicesFullScreen — 4 secciones full-screen (100vh) con datos hardcodeados, títulos grandes (~250px), chips outline, descripción bottom-right en desktop
- Página "Nosotros" (`/nosotros`) con NosotrosContent + TeamCard — hero animado, grilla de 8 miembros con stagger, sección misión. Equipo hardcodeado (sin Sanity)
- Páginas legales: `/legal/terminos-y-condiciones` y `/legal/politicas-de-privacidad` — server components estáticos con título grande (clamp 2.5rem-6rem), subtítulos en H2 y párrafos `<p>` reales. Metadata SEO con buildMetadata. **El texto de términos es en realidad una Política de Privacidad (ver sección 8).**
- Página de portfolio (`/portfolio`, `/portfolio/[slug]`): ProjectCard con imagen por default y, en hover, `bgColor` + logo. Schema con `bgColor`, `logo`, `hoverImage`, `order` y `span`.
- Página de blog con listado + detalle por post (`/blog`, `/blog/[slug]`)
- Sanity Studio embebido en `/studio`
- Sitemap dinámico y robots.txt
- Draft mode y revalidación on-demand vía API routes
- Nav component con navegación principal: hamburger animado, menú mobile fullscreen con fade animation, scroll behavior con pill flotante glassmorphism
- Footer con sitemap, redes sociales, copyright dinámico
- Formulario de contacto funcional con Resend + rate limiting (`/contacto`)
- Botón CTA reutilizable con variantes (`components/ui/Button.tsx`) — arrow con animación diagonal hover (entra/sale por lados opuestos con overflow-hidden)
- Security headers (CSP, X-Frame-Options, etc.) en `next.config.ts`
- Componente AmbientBlob (`components/ui/AmbientBlob.tsx`) — glow animado que rebota con morph shape, configurable (color, tamaño, blur, velocidad)
- **AnimateInView** (`components/AnimateInView.tsx`) — wrapper genérico "use client" para animaciones scroll-triggered con framer-motion whileInView
- **Banner** (`components/ui/Banner.tsx`) — banner reutilizable Server Component con AnimateInView + Button cta. Props: title, buttonText, buttonHref
- **TeamCard** (`components/ui/TeamCard.tsx`) — card de miembro con props tipadas (BgClass, TextColorClass como union types), Image fill object-cover, animación con framer-motion variants
- **brand-white actualizado** de `#f5f5f0` a `#ffffff` en tailwind.config.ts
- **Refactor global**: `text-white` → `text-brand-white` en todos los componentes (Button, Nav, Footer, sections, etc.)
- **Refactor de nomenclatura**: `text-md` → `text-base`, `font-regular` → `font-normal`, `max-w-8xl` → `max-w-7xl` — alineado con Tailwind v3
- **Sistema page-theme revertido**: se creó y eliminó `lib/page-theme.tsx`, `lib/page-themes.ts`, `components/PageThemeSetter.tsx`. Se restauraron Nav, Footer, layout a su estado original. Decisión: Nav/Footer único en todo el sitio.
- **Button con 4 esquemas de color** via prop `colorScheme` (`default`, `primary`, `accent`, `dark`). Cada esquema define colores de container, texto, arrow y sus hovers. Implementado con CSS variables + Tailwind arbitrary values.
- **Nav con props custom**: `logoSrc`, `logoHoverSrc` (crossfade 300ms), `linkColor`, `linkHoverColor`, `buttonColorScheme`. Cada página renderiza su propio `<Nav />` con props independientes.
- **Nav renderizado por página**: se removió `<Header />` del layout `(site)`. Cada una de las 10 páginas importa y renderiza `<Nav />` directamente.
- **fontBody unificado**: ahora incluye todos los pesos 100-900 con itálicas (como fontDisplay). Ambos usan la misma familia Helvetica Neue completa.
- **TeamCard extendido**: `BgClass` incluye `"bg-brand-black"`, el rol soporta `\n` via `whitespace-pre-line`.
- **NosotrosContent con fondo blanco**: secciones con `bg-brand-white` y textos `text-brand-black` para contraste.
- **Página de detalle de portfolio (`/portfolio/[slug]`) rediseñada**: header con grid de 3 imágenes (main izquierda 2x2, dos apiladas derecha), descripción rich text con PortableText + link a sitio, sidebar de metadatos (Year, Country, Industry, Service), galería con GalleryGrid con animación stagger y span de 1-2 columnas. Todas las secciones envueltas en AnimateInView.
- **Blog rediseñado**: BlogHeader (hero animado con título "Blog." y subtítulo), BlogGrid (Server Component que fetchea posts con `tags: ["post"]` y renderiza grilla 3 columnas con col-span según relevance), BlogCard (3 variantes según relevance: 1=chica fondo sólido, 2=mediana 60/40 color+imagen, 3=grande destacada con imagen full-bleed + overlay gradient).
- **Chip variant "outline-dark"**: nueva variante con bordes/texto brand-black, hover brand-primary-main (púrpura). Glow color dinámico según variant (#885de3 para outline-dark, #c4f875 para outline).
- **ProjectCard con ArrowUpRight**: ícono ArrowUpRight en círculo con fondo blanco/texto negro, aparece en hover (opacity 0→1) en bottom-right de la card. Mismo patrón que BlogCard.
- **ServicesFullScreen: chipClass → chipVariant**: refactor de API, ahora recibe `chipVariant?: "outline" | "outline-dark"` en ServiceConfig. Chips de "Diseño" y "Producto" usan "outline-dark".
- **Schema Post: campo relevance**: nuevo campo `relevance` (number, initialValue 1) con opciones 1 (1 columna), 2 (2 columnas), 3 (3 columnas destacado). Incluido en `postsQuery` y en la interfaz `Post`.
- **ServicesSectionV2** creada para homepage (`/`): reemplaza ServicesSection.tsx. Mismos 4 servicios hardcodeados pero con grid layout simplificado — todos los cards con mismo ancho base `w-full md:w-[calc(40%-0.75rem)]` y grow uniforme `md:grow md:hover:grow-[16]`. Descripciones actualizadas. Parallax floating icons con useScroll + useTransform.
- **ServiceCard** (`components/ui/ServiceCard.tsx`): nuevo componente compartido por ServicesSection y ServicesSectionV2. Renderiza card con gradient hover, floating icons con parallax (useScroll + useTransform), y prop `noImageHoverScale` para controlar hover scale de la imagen desde afuera. Exporta tipo `Service`.
- **ContactForm unificado** (`components/forms/ContactForm.tsx`): componente reutilizable con prop `showCompany?: boolean` (default: true). Diseño dark de ContactSection (rounded-full, uppercase placeholders, hover glow, arrow animado). Animaciones framer-motion stagger. Envía a `/api/contact` → Resend. Reemplazó al ContactForm viejo (huérfano) y al formulario inline de ContactSection.
- **ContactSection simplificado** (`components/sections/ContactSection.tsx`): quitado formulario inline (~130 líneas). Importa y renderiza `<ContactForm showCompany={true} />`. Mantiene headline animado, chips keywords, grid 2 cols.
- **Sistema de landing pages de servicios**: directorio `components/landing/` con `LandingContactForm.tsx` ("use client", field types: text/email/textarea/select, envía a `/api/contact` con campo `service` y campos dinámicos) y `FloatingLogos.tsx` (logos flotantes con parallax para el hero de las landings). Archivos eliminados: `LandingHero.tsx`, `LandingDescription.tsx`, `LandingForm.tsx`.
- **API route `/api/contact` actualizada**: acepta campo `service` (string opcional) y campos dinámicos via `...rest`. Validación flexible: solo requiere `name` y `email`.
- **Email template actualizado** (`lib/email.ts`): `sendContactEmail` acepta `service?: string` y `fields?: Record<string, string>`. Subject: `Nuevo contacto [ServiceName] de Nombre`. Default `CONTACT_EMAIL_TO` cambiado a `queonda@perroagency.com`. `from` cambiado a `contacto@perroagency.com`.
- **Página `/performance-ads`**: landing de Performance Ads con hero (`FloatingLogos` + H1 "Menos humo. Más estrategia, tracking y pauta real"), Multi-plataformas (logos), Stats Cards (+$112M, E-commerce, Modelos SaaS), ClientsSection y Hero+Form. Imágenes en `public/multiplatform/` y `public/performance-ads-landing/icons/`.
- **Resend configurado**: dominio perroagency.com, from contacto@perroagency.com, default CONTACT_EMAIL_TO=queonda@perroagency.com.
- **Landing 3D interactiva para invitaciones vía NFC** (`/invite/[slug]`): card 3D renderizada con Three.js + React Three Fiber. Componente `InviteCard3D` con geometría extrude (esquinas redondeadas radius 80 + bevel, depth 1), textura generada en canvas 1024x1440 (gradiente negro #121216→#0a0a0d→#040405 + dos tintes radiales de acento alpha 0.08 + logo centrado máx 36% del ancho + guestName en 62% de altura), UVs de las tapas normalizadas (0–1) para textura completa, canto del extrude en negro sólido #0a0a0d y dorso con textura espejada horizontalmente (mirrorTexture, DoubleSide) en -(CARD_FRONT_Z+0.6). Iluminación simétrica frente/dorso: ambient 0.5 + 2 keys directional 1.25 + 2 fills 0.45 + luces de acento espejadas (A 0.3, B 0.25). Canvas transparente con blobs CSS detrás (blur 120px, mixBlendMode screen). Interacción drag con Pointer Events (yaw inicial 0.5 sin clamp, pitch clamp ±0.75, damping). Responsive vía ResizeObserver sobre el contenedor + `computeScale(aspect)`. DPR [1, 1.75], `touch-none`. Carga lazy vía `next/dynamic` con `ssr:false` + skeleton loading (code-splitting de three.js). Layout dedicado fuera de `(site)` (sin Nav/Footer), metadata robots noindex. `generateStaticParams` para SSG de slugs conocidos; slugs desconocidos caen a card default (robusto para tags NFC ya grabados). Datos hardcodeados en `lib/invitations.ts` (9 invitaciones: federicogilles, evelynkonig, pabloarevalo, sebastiankonig, emilianoelias, luzsaltalamachia, sebastianlugo, luciagallo, sergioruestes — cada una con `backImageUrl`/`backName`/`backRole` propios). Sin dependencia `@react-three/drei` (evitada por peso de bundle).
- **Invite cards: dorso custom por card (imagen + leyenda)**: el tipo `Invitation` ahora incluye `backImageUrl?`, `backName?`, `backRole?`. `InviteCard3D` dibuja en el dorso la foto del invitado en modo cover pre-espejada (flip horizontal para que se vea derecha desde atrás, el plano trasero es DoubleSide) + overlay sutil en la base + multiplicador negro 0.05, y debajo una leyenda (rol peso 100 abajo, nombre peso 500 arriba, soporta `\n` en el rol). El frente tiene una leyenda fija "{ edición 2026 }" debajo del guestName. Se eliminaron los campos por-card de escala/offset (`backImageScale`/`offsetX`/`offsetY`): el encuadre es común a todas las cards vía constantes `BACK_IMAGE_SCALE`, `BACK_IMAGE_OFFSET_X`, `BACK_IMAGE_OFFSET_Y`.
- **Fix de "el dorso no cargaba hasta hacer refresh" resuelto**: `canvasToTexture` setea `texture.needsUpdate = true` explícito; el material del dorso solo se monta cuando `backTexture` está lista con `key={backTexture.uuid}` (nace compilado con el map desde cero); `loadImage` reintenta hasta 3 veces; y si aun así falla, el `.catch` cae a fallback con textura gradiente default (el dorso nunca queda invisible).
- **Movimiento con giroscopio en móvil (hoy desactivado con `GYROSCOPE_TOGGLE_ENABLED = false`)**: nuevo `hooks/useDeviceOrientation.ts` ("use client") que mapea `gamma`/`beta` del sensor a yaw/pitch de la card. Solo actúa en dispositivos coarse pointer con permiso (iOS 13+ pide vía gesto de usuario con `DeviceOrientationEvent.requestPermission()`); en desktop queda `unsupported` y no interfiere con el drag. `InviteCard3D` integra el hook con `getPaused` mientras dura un drag y un toggle sobre la card para activar/desactivar el giro sin volver a pedir permiso ("Desactivar giroscopio" / "Activar giroscopio").
- **Páginas de error**: `app/not-found.tsx` (404, con `noindex`) y `app/error.tsx` (500). Texto centrado con `Nav` y botón para volver al inicio, sin Footer.
- **Redirects 301** en `next.config.ts` desde las rutas del sitio anterior (`/culture`, `/services`, `/contact`, `/terms`, `/blog/blogFeed/*`). Usan `statusCode: 301` porque `permanent: true` devuelve 308.
- **FloatingLogos reutilizable**: recibe `logos` por prop; sin prop usa los de devtools de `/brand-website`.
- **Video en el hero de la home**: `HeroBackdrop` usa `<video>` con `star-animation-2.1.mp4` (autoplay, muted, loop). El `<Image>` con el GIF anterior queda comentado para poder volver atrás.
- **Switch `showHeaderImages` en Project**: decide si el detalle muestra la grilla de 3 imágenes o arranca con el título. Los proyectos sin el campo se tratan como activados.
- **Imágenes y code blocks en Portable Text**: `components/common/portableTextComponents.tsx` define cómo renderizarlos. Se usa en blog (`PostBody`) y portfolio (descripción y secciones). Las imágenes de `blockContent` tienen campo `alt`.
- **Relevamiento SEO de páginas estáticas aplicado (2026-11-03)**: un solo H1 por página, jerarquía sin saltos, un solo `<main>`, palabras con espacios reales en los títulos animados, alts corregidos, `sizes` en imágenes, `next/image` en `/performance-ads`, `aria-label` en formularios, titles y descriptions propios, proyectos en el sitemap y schemas `WebSite`, `Service` y `BreadcrumbList`.
- **Evento `generate_lead` para GTM**: `lib/analytics.ts` (`trackLead()`) hace `dataLayer.push({ event: "generate_lead", form_location })` cuando `/api/contact` responde OK. Se llama desde `ContactForm` y `LandingContactForm`.
- **Insignia de Google Partners**: `components/ui/GooglePartnerBadge.tsx` (link a la ficha de partner + SVG oficial desde `www.gstatic.com`, agregado a `img-src` de la CSP). Se muestra en el Footer, debajo del contacto, y en `/performance-ads` al lado del formulario.
- **robots.txt estático**: `public/robots.txt` reemplaza a `app/robots.ts`. Permite todo el sitio a buscadores y bots de IA (con comentarios por proveedor) y declara el sitemap.
- **CSP ampliada para Google Ads / GA4 / GTM**: `next.config.ts` permite `*.googletagmanager.com`, `*.google-analytics.com`, `analytics.google.com` y `*.analytics.google.com`, `googleadservices.com`, `*.g.doubleclick.net`, `td.doubleclick.net`, `ad.doubleclick.net`, `www.google.com`, `www.google.com.ar`, `pagead2.googlesyndication.com` y `tagassistant.google.com` (modo vista previa de GTM).
- **Categorías del blog**: documento `category` en Sanity y campo `categories` (referencias) en `post`. Cargadas: Trendy, IA, Marketing 101 y Paid Media. `/blog` tiene un filtro de pills con scroll horizontal (`BlogCategoryFilter`); la selección se guarda en `?categoria=<slug>` y el filtrado es del lado del cliente, así la página sigue estática con ISR.
- **Emails con React Email**: templates en `emails/` con el layout `PerroLayout` (card con header y footer negros, cuerpo blanco, botón `primary-main`). El formulario de contacto manda un aviso interno (`ContactNotification`, con `replyTo` al contacto) y una confirmación automática al usuario (`ContactAutoReply`). Preview local con `pnpm email` (puerto 3001).
- **Envíos manuales desde Sanity**: posts, proyectos y el nuevo documento `newsletter` tienen la acción "Preparar email" (`sanity/actions/prepareEmailAction.tsx`). Llama a `/api/email/broadcast`, que renderiza `NewBlogPost`, `NewCaseStudy` o `Newsletter` y crea un **broadcast en borrador** en Resend. El envío se hace a mano desde Resend.
- **OG por página**: imagen general `public/og/og-website.png` y una por landing (`og-performance-ads.png`, `og-brand-website.png`). `buildMetadata` acepta `ogImage` y `ogImageAlt`. El detalle de portfolio usa su `hoverImage`.

### Features en progreso
- Ninguna por el momento

### Deuda técnica conocida
- Sin tests automatizados
- `pnpm lint` falla por 2 errores de hooks preexistentes (`FloatingLogos.tsx`, `StrategySection.tsx`) y da 1 warning en `GalleryGrid.tsx`
- Video del hero pesado (`star-animation-2.1.mp4`, 11,7 MB)
- `public/meta/og-graph-image.png` quedó sin uso
- `/api/email/broadcast` no autentica al usuario del Studio: solo valida el origen y limita la frecuencia. Como únicamente crea borradores, el peor caso es un borrador de más en Resend.
- No hay loading states / skeletons para las páginas que fetchan datos
- Rate limiting en memoria (no persiste entre reinicios del servidor/serverless)
- `PostCard` (`components/blog/PostCard.tsx`) sin uso — reemplazado por `BlogCard` en el rediseño del blog. Mantener por si se necesita en otra vista.

---

## 2. Stack técnico

| Dependencia | Versión | Propósito |
|---|---|---|
| next | ^16.2.6 | Framework React con App Router |
| react / react-dom | ^19.2.5 | UI library |
| sanity | ^5.26.0 | CMS headless |
| next-sanity | ^13.0.3 | Bridge Next.js ↔ Sanity |
| @sanity/client | ^7.22.0 | Cliente GROQ de Sanity |
| @sanity/image-url | ^2.1.1 | URL builder para imágenes de Sanity |
| @sanity/vision | ^5.26.0 | GROQ visualizer para el Studio |
| @sanity/code-input | ^7.1.1 | Syntax highlighting para code blocks en Portable Text |
| @sanity/preview-url-secret | ^4.0.6 | Manejo de secrets para draft mode |
| @portabletext/react | ^3.2.1 | Renderizado de Portable Text |
| framer-motion | ^12.40.0 | Animaciones |
| lucide-react | ^1.16.0 | Iconos SVG |
| tailwindcss | ^3.4.17 | CSS utility-first |
| @tailwindcss/typography | ^0.5.16 | Estilos tipográficos prosa |
| class-variance-authority | ^0.7.1 | Variantes de componentes |
| clsx | ^2.1.1 | Condicionales de clases |
| tailwind-merge | ^3.2.0 | Merge de clases Tailwind |
| resend | ^6.12.3 | Envío de emails (contacto) y broadcasts en borrador |
| react-email | ^6.11.16 | Componentes para los templates de `emails/` y CLI del preview (`pnpm email`) |
| @react-email/render | ^2.3.1 | Convierte los templates a HTML y texto plano |
| @sanity/ui | ^3.2.0 | `useToast` en la acción "Preparar email" del Studio |
| @sanity/icons | ^3.7.4 | Ícono de la acción "Preparar email" |
| @react-email/ui (dev) | ^6.11.16 | UI del preview server de React Email |
| three | ^0.186.0 | Three.js — motor 3D para rendering WebGL |
| @react-three/fiber | ^9.7.0 | React renderer para Three.js (React 19 compatible) |
| typescript | ^5.8.3 | Tipado estático |
| @types/three (dev) | ^0.186.0 | Tipados TypeScript para Three.js |

### Decisiones técnicas (ADRs)

- **Next.js App Router** sobre Pages Router — mejor soporte para React Server Components y layouts anidados.
- **Sanity como headless CMS** — el equipo necesita que el contenido sea fácilmente editable por no-devs.
- **Tailwind CSS** sin componentes de UI externos — mínimo peso, control total del diseño, consistencia con el brand.
- **pnpm** como package manager por velocidad y eficiencia de disco.
- **RSC (Server Components)** para todas las secciones que obtienen data de Sanity — menos JS enviado al cliente.
- **Security headers** implementados vía `next.config.ts` — CSP restrictivo con excepciones para Sanity (cdn, apicdn, *.sanity.io) y Vercel (vercel.live). Incluye `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.
- **Rate limiting en memoria** para el endpoint `/api/contact` — solución liviana (Map en memoria, sin dependencias externas). 5 requests por minuto por IP. Migrar a Vercel KV o Redis si el tráfico crece.
- **@sanity/code-input** registrado como plugin en `sanity.config.ts` — provee syntax highlighting para code blocks dentro del Portable Text del CMS.
- **Vision Tool condicional** — solo se habilita en `development` (`process.env.NODE_ENV === "development" ? [visionTool()] : []`) para evitar exposición de datos en producción.
- **`@react-three/fiber` v9** — se usó la v9 porque es la compatible con React 19 (v8 es para React 18).
- **Sin `@react-three/drei`** — decisión deliberada para minimizar el bundle de three.js en `/invite/[slug]`. Los helpers de drei (Text, Float, Environment, etc.) se reemplazaron por implementaciones propias: texto y textura de la card vía canvas 2D, geometría y materiales directos con Three.js, iluminación manual.
- **`next/dynamic` con `ssr:false`** para `InviteCard3D` — evita SSR de WebGL (no existe canvas en server) y code-splitea three.js a la ruta `/invite/[slug]` (verificado: ~bundle separado, no entra en el bundle principal). Loading skeleton mientras carga.
- **Escala de la card vía `computeScale(aspect)`** — el tamaño de la card se calcula en función del aspect ratio del contenedor (no del viewport) para que siempre entre completa en pantalla: 78% de la altura del plano visible (0.78 * planeHeight / CARD_H) y 86% del ancho. FOV fijo 35º, cámara a z=5.4.
- **Geometría de la card** — Shape 1600x2250 con esquinas redondeadas (`radius: 80`), ExtrudeGeometry con `depth: 1`, `bevelThickness: 10`, `bevelSize: 5`, `bevelSegments: 6`, `curveSegments: 32`, trasladada para centrarla en el origen. Las UVs de las tapas (grupo 0 del extrude) se normalizan dividiendo por CARD_W/CARD_H para que la textura del canvas se vea completa y centrada en el frente. Materiales: array `[capMaterial, sideMaterial]` — la tapa usa la textura (MeshStandardMaterial roughness 0.35, metalness 0.15) y el canto/bisel es negro sólido `#0a0a0d` (roughness 0.4, metalness 0.2).
- **Dorso de la card** — las dos tapas del ExtrudeGeometry tienen normal +z, por lo que el dorso del sólido queda "abierto". Desde atrás se ve un plano inscrito (`createBackGeometry`, ShapeGeometry de tamaño interior con radio de esquina reducido) ubicado en `z = -(CARD_FRONT_Z + 0.6)`, que usa la textura espejada horizontalmente (`mirrorTexture`) con `side: DoubleSide` para que el diseño (logo) se vea derecho visto desde atrás.
- **Slugs desconocidos caen a card default (sin 404)** — la página `/invite/[slug]` solo prerenderiza los slugs conocidos via `generateStaticParams`, pero si llega un slug no listado (ej: tag NFC ya grabado en el mundo real), renderiza la card con el logo/colores default en vez de devolver 404. Robustez intencional para el caso de uso físico NFC.
- **Encuadre del dorso unificado por constantes** — el posicionamiento/tamaño de la foto del dorso es común a todas las cards (`BACK_IMAGE_SCALE`, `BACK_IMAGE_OFFSET_X`, `BACK_IMAGE_OFFSET_Y` como defaults de `buildBackTextureWithImage`). Se descartaron los campos por-card `backImageScale`/`backImageOffsetX`/`backImageOffsetY` para lograr consistencia visual entre invitaciones: solo varía el asset (`backImageUrl`) y la leyenda (`backName`/`backRole`) por card.
- **Carga async de texturas del dorso robusta** — el fix de "el dorso no cargaba hasta hacer refresh" combina: (1) `canvasToTexture` setea `needsUpdate = true` explícito; (2) el `meshStandardMaterial` del dorso usa `key={backTexture.uuid}` y solo se monta cuando la textura ya está lista (evita el swap null→textura que no recompilaba el shader de forma confiable en la primera carga); (3) `loadImage` reintenta hasta 3 veces ante errores de red transitorios; (4) si todo falla, el `.catch` construye una textura gradiente default — el dorso nunca queda invisible.
- **Giroscopio como hook separado + permiso iOS + toggle manual** — `hooks/useDeviceOrientation.ts` aísla toda la lógica de DeviceOrientation (detección de soporte, estados, `requestPermission` para iOS 13+, suscripción del listener, mapeo y clamps). `InviteCard3D` lo consume con `getPaused` para pausar durante drags, pide permiso en el primer pointerdown si está "idle", y expone un toggle sobre la card para apagar/encender el giro sin reiterar el permiso. Se eligió hook separado (no lógica inline en el componente) para poder testear y reusar el comportamiento.
- **Landings independientes** — `/performance-ads` y `/brand-website` son destinos de tráfico: se llega por links y no van en el footer ni en el nav.
- **H1 de `/servicios` y H2 "Nuestro equipo" con `sr-only`** — se agregaron por jerarquía SEO sin cambiar el diseño. Si se decide mostrarlos, hay que ubicarlos en el layout.
- **`ContactSection` con prop `headingAs`** — es H2 en la home y H1 en `/contacto`, con el mismo diseño.
- **Emails con React Email (v6)** — los templates son componentes en `emails/` y se renderizan en el servidor con `@react-email/render`. Los paquetes `@react-email/components` y `@react-email/preview-server` están deprecados; en v6 todo sale de `react-email`.
- **Broadcasts siempre en borrador** — "Preparar email" nunca envía: crea el borrador en Resend para revisarlo y mandarlo desde ahí. Los envíos de blog, case study y newsletter son manuales a propósito.
- **La confirmación al usuario no repite su mensaje** — el form acepta cualquier email, así que repetir el texto permitiría usarlo para mandar spam a terceros. Solo usa el primer nombre (recortado a 40 caracteres).
- **Filtro del blog del lado del cliente** — se eligió sobre `searchParams` para no volver dinámica `/blog`. El slug activo se lee de la URL al montar y se escribe con `history.replaceState`.
- **Redirects de dominio fuera del código** — `perro.agency` → `www.perroagency.com` se resuelve en Vercel (Settings → Domains), no en `next.config.ts`.
- **robots.txt como archivo estático** — se usa el archivo entregado por SEO tal cual (`public/robots.txt`, con comentarios) en vez de generarlo con `app/robots.ts`.
- **Insignia de Google Partners servida por Google** — la imagen se carga desde `gstatic` y no se copia a `/public`, porque Google la renueva cada año.
- **301 de `perroagency.com` → `www` en Cloudflare** — opción elegida del documento de SEO: una Redirect Rule cubre http y https en un solo salto y también `robots.txt`. Hacerlo en `next.config.ts` no sirve, porque Vercel redirige el dominio antes de llegar a Next.

---

## 3. Arquitectura de componentes

```
components/
├── AnimateInView.tsx          — Generic "use client" wrapper para animaciones scroll-triggered con framer-motion.
│                                Props: { children, className?, as?: "section" | "div", delay?: number }
│                                Por defecto: opacity: 0, y:30 → opacity:1, y:0 con duration 0.6, viewport once amount:0.3
├── blog/
│   ├── PostCard.tsx           — [SIN USO] Card vieja para listado de posts. Reemplazada por BlogCard.
│   ├── PostBody.tsx           — Renderiza Portable Text del body de un post
│   ├── BlogCard.tsx           — "use client". Card de blog con 3 variantes según `relevance`.
│   │                            Props: { post: Post, index: number }
│   │                            relevance=1: fondo sólido del brandColorPairs rotado, título + excerpt + tags
│   │                            relevance=2: split 60/40 — 60% color de fondo con texto, 40% coverImage.
│   │                                         Muestra tags siempre (showTags true si relevance >= 2).
│   │                            relevance=3: imagen full-bleed con gradient overlay (black/80→black/20),
│   │                                         título brand-white, excerpt brand-white/70, tags con Chip outline.
│   │                            Altura dinámica según relevance: 3→min-h-[420px] md:min-h-[500px],
│   │                            2→min-h-[320px] md:min-h-[380px], 1→min-h-[280px] md:min-h-[340px].
│   │                            ArrowUpRight en círculo (bg-brand-white/text-brand-black) visible en hover.
│   │                            Tags: relevance 3 usa Chip variant "outline", relevance 2 usa "outline-dark".
│   ├── BlogGrid.tsx           — Server Component. Fetch de posts (tags:["post"]) y categorías (tags:["category"]).
│   │                            Si posts.length === 0 → return null. Delega en BlogFilteredGrid.
│   ├── BlogFilteredGrid.tsx   — "use client". Props: { posts: Post[], categories: Category[] }.
│   │                            Filtra por categoría, sincroniza `?categoria=<slug>` y conserva el índice
│   │                            original de cada post para que la card no cambie de color al filtrar.
│   │                            Grid md:grid-cols-3 con col-span según relevance. Estado vacío con texto.
│   └── BlogCategoryFilter.tsx — "use client". Props: { categories, active: string | null, onChange }.
│                                Pills rounded-full con borde (activa: bg-brand-white text-brand-black),
│                                opción "Todas", scroll horizontal sin scrollbar, fade a la derecha y botón
│                                redondo con flecha mientras haya más pills. Línea divisoria abajo.
├── forms/
│   └── ContactForm.tsx        — "use client". Formulario de contacto reutilizable.
│                                Props: { showCompany?: boolean } (default: true)
│                                Diseño dark: bg-brand-black, inputs rounded-full, uppercase placeholders,
│                                hover glow effect, arrow animado. Animaciones framer-motion stagger.
│                                Envía POST a `/api/contact` → Resend.
│                                Reemplazó al ContactForm viejo (huérfano) y al formulario inline de ContactSection.
├── invite/
│   └── InviteScene.tsx        — "use client". Punto de entrada para la landing de invitación.
│                                Props: { logoUrl?, backImageUrl?, backName?, backRole?,
│                                accentColorA?, accentColorB?, guestName? } (spread directo a InviteCard3D)
│                                Carga InviteCard3D con next/dynamic { ssr:false } + loading skeleton
│                                (card con animate-pulse que replica el aspect de la card real 512/720).
│                                Evita SSR de WebGL y code-splitea three.js a la ruta /invite/[slug].
├── InviteCard3D.tsx           — "use client". Card 3D interactiva para invitaciones.
│                                Props: { logoUrl? (default /brand/isologotipo-white.svg),
│                                backImageUrl?, backName?, backRole?, accentColorA? (default #885DE3),
│                                accentColorB? (default #C4F875), guestName? }
│                                Geometría: THREE.Shape 1600x2250 con esquinas redondeadas (radius 80) +
│                                ExtrudeGeometry (depth 1, bevelThickness 10, bevelSize 5, bevelSegments 6,
│                                curveSegments 32), centrada en el origen. UVs de las tapas normalizadas
│                                (divididas por CARD_W/CARD_H) para que la textura se vea completa en el frente.
│                                Materiales: array [capMaterial, sideMaterial] — tapa con map (MeshStandardMaterial
│                                roughness 0.35 metalness 0.15), canto/bisel en negro sólido #0a0a0d (roughness 0.4,
│                                metalness 0.2). Dorso: plano inscrito en z = -(CARD_FRONT_Z + 0.6) con la textura
│                                espejada horizontalmente y DoubleSide, para que el diseño se vea derecho desde atrás.
│                                El material del dorso solo se monta cuando backTexture está lista usando
│                                key={backTexture.uuid} (evita swap null→textura que no recompilaba el shader).
│                                Textura frente (canvas 1024x1440): gradiente vertical negro (#121216→#0a0a0d→#040405),
│                                dos tintes radiales de acento (alpha 0.08), logo/star/text "camp" en lockup
│                                centrado en 0.34H (o 0.5H sin guestName), guestName en mayúsculas
│                                (Helvetica Neue 600, 72px, alpha 0.92) centrado en 0.62H, y leyenda fija
│                                "{ edición 2026 }" (peso 300, 50px, alpha 0.7) en 0.6H.
│                                Textura dorso (buildBackTexture): sin url → gradiente default + caption;
│                                con url → buildBackTextureWithImage dibuja la foto en cover, pre-espejada
│                                (translate + scale(-1,1)) con encuadre común por constantes BACK_IMAGE_SCALE 0.58,
│                                BACK_IMAGE_OFFSET_X -0.1, BACK_IMAGE_OFFSET_Y -0.6, más gradiente overlay en la base
│                                y multiplicador negro 0.05. drawBackCaption dibuja la leyenda también pre-espejada,
│                                anclada al pie (BACK_CAPTION_BOTTOM_MARGIN 250): rol (peso 100, 50px, alpha 0.78,
│                                soporta \n) abajo y nombre (peso 500, 70px, alpha 0.95) arriba. loadImage reintenta
│                                hasta 3 veces; si falla, .catch cae a fallback gradiente (dorso nunca invisible).
│                                Iluminación simétrica frente/dorso: ambientLight 0.5 + 2 keys directional blancas
│                                + fills + luces de acento espejadas.
│                                Canvas: transparente (setClearColor alpha 0), dpr [1, 1.75],
│                                camera fov 35 a z=5.4. Blobs CSS detrás (blur 120px, mixBlendMode screen).
│                                Interacción: drag con Pointer Events (yaw inicial 0.5 sin clamp, pitch clamp ±0.75,
│                                damping en useFrame k = min(1, delta*6)). touch-none.
│                                Giroscopio: consume useDeviceOrientation({ targetRef: target,
│                                getPaused: () => drag.current.active, enabled: gyroEnabled });
│                                onPointerDown pide permiso si status "idle". Toggle sobre la card solo si
│                                status !== "unsupported": "listening" → "Desactivar giroscopio" (apaga sin
│                                re-pedir permiso) u "Activar giroscopio" (reactiva); "prompt" → "Activando…"
│                                (disabled); "denied" → "Giroscopio no permitido"; "idle" → botón que llama
│                                requestPermission.
│                                Responsive: ResizeObserver sobre contenedor + computeScale(aspect).
│                                Limpieza: dispose de geometry, back, backTexture, capMaterial y sideMaterial.
├── landing/
│   ├── FloatingLogos.tsx      — "use client". Logos flotantes con parallax (useScroll + useTransform). Props: { logos?: FloatingLogo[] }.
│   │                            Usa hasta 15 posiciones predefinidas. Default: logos de devtools.
│   └── LandingContactForm.tsx — "use client". Formulario dinámico para landing pages de servicios.
│                                     Props: { service: string, fields: FieldConfig[], successMessage?: string }
│                                     FieldConfig: { name: string, label: string, type: "text" | "email" | "textarea" | "select", options?: string[], required?: boolean }
│                                     Soporta field types: text, email, textarea, select.
│                                     Envía a `/api/contact` con campo `service` extra y campos dinámicos.
│                                     Mismo diseño dark que ContactForm.
├── portfolio/
│   ├── ProjectCard.tsx        — "use client". Card para grid de proyectos. Default: hoverImage. Hover: bgColor + logo + ArrowUpRight.
│   │                            Props: { project: Project, className?, index? }
│   │                            Sin hoverImage, color y logo quedan siempre visibles. Animación de entrada
│   │                            con framer-motion whileInView (stagger según index). Efecto grow via
│   │                            clases del padre (flex-[2] en hover).
│   │                            clases del padre (flex-[2] en hover).
│   │                            ArrowUpRight: círculo bg-brand-white text-brand-black en bottom-right, opacity 0→100
│   │                            en hover del grupo. Misma implementación que BlogCard.
│   └── GalleryGrid.tsx        — "use client". Grid de imágenes de galería para detalle de proyecto.
│                                Props: { images: GalleryImage[], projectTitle: string }
│                                Comportamiento: flex-wrap layout con gap-4. Si span = 1 → w-full md:w-[calc(50%-8px)],
│                                aspect-[4/3], md:min-h-[300px] (half width). Si span = 2 → w-full, aspect-[16/9],
│                                md:min-h-[500px] (full width). Animación con framer-motion containerVariants
│                                + itemVariants: staggerChildren 0.1s, hidden→visible con opacity+y.
├── layout/
│   ├── Header.tsx             — Header simplificado que solo renderiza `<Nav />`
│   ├── Nav.tsx                — "use client". Nav component con logo via Image (logoSrc default /brand/isologotipo-white.svg),
│                                links desktop con linkColor/linkHoverColor customizables, CTA + hamburger animado,
│                                menú mobile full overlay con Framer Motion AnimatePresence, scroll behavior (pill flotante),
│                                soporte logoHoverSrc para crossfade en hover.
│                                Props: { logoSrc?, logoHoverSrc?, linkColor?, linkHoverColor?, buttonColorScheme? }
│   ├── Footer.tsx             — Server Component. Sitemap, redes sociales, copyright, contacto e insignia de Google Partners. Renderiza `<FooterLogo />`
│                                Props: { logoSrc? }
│   └── FooterLogo.tsx         — "use client". Logo animado del Footer con framer-motion whileInView. Oculto en mobile
│                                Props: { logoSrc? } (default: "/miscelaneous/perro-logo-cut-white.svg")
├── ui/
│   ├── AmbientBlob.tsx        — [SIN USO] Glow animado que rebota con morph shape
│   ├── BackgroundBlob.tsx     — [SIN USO] Wrapper de AmbientBlob
│   ├── Banner.tsx             — Reusable banner (NO "use client"). Props: { title, buttonText, buttonHref: Route, variant?: "dark" | "white" }
│                                Renderiza: AnimateInView as="section" > div flex > h2 + Button variant="cta"
│                                Estilos dinámicos según variant. Variant "white": bg-brand-white, text-brand-black, button dark
│   ├── GooglePartnerBadge.tsx — Server Component. Props: { className? }. Link a la ficha de Google Partners con el SVG
│   │                            oficial (next/image `unoptimized`, h-20). Se usa en Footer y `/performance-ads`.
│   ├── Button.tsx             — "use client". Botón CTA reutilizable (Link de Next.js), 3 variantes: cta, primary, outline.
│                                Arrow con animación diagonal en hover. Variante cta acepta prop `colorScheme` con 4 esquemas:
│                                default (blanco), primary (púrpura), accent (verde lima), dark (negro).
│                                Colores via CSS variables + Tailwind arbitrary values.
│                                Tabla de esquemas:
│                                default:   bg #fff border #fff text #000 arrowBg #000 arrowText #fff
│                                           hoverBg #000 hoverText #fff hoverArrowText #000
│                                primary:   bg #885de3 border #885de3 text #fff arrowBg #fff arrowText #885de3
│                                           hoverBg #6b3fc9 hoverText #fff hoverArrowText #6b3fc9
│                                accent:    bg #c4f875 border #c4f875 text #0a0a0a arrowBg #0a0a0a arrowText #c4f875
│                                           hoverBg #a8e05a hoverText #0a0a0a hoverArrowText #a8e05a
│                                dark:      bg #0a0a0a border #0a0a0a text #fff arrowBg #fff arrowText #0a0a0a
│                                           hoverBg #1a1a1a hoverText #fff hoverArrowText #1a1a1a
│   ├── Chip.tsx               — "use client" con motion.span. Variantes primary / outline / outline-dark (cva).
│                                Variantes:
│                                - primary: bg-brand-primary-main text-black, py-1 px-8 md:py-3 md:px-24
│                                - outline: border-white text-brand-white, hover accent-02 (texto/borde) + glow shadow
│                                - outline-dark: border-brand-black text-brand-black, hover brand-primary-main (texto/borde) + glow shadow
│                                Glow color dinámico: outline-dark → #885de3, otro → #c4f875. text-[13px] md:text-base
│   ├── ServiceCard.tsx        — "use client". Card de servicio compartido por ServicesSection y ServicesSectionV2.
│                                Exporta tipo `Service` y componente `ServiceCard`.
│                                Props inline: { service: Service, className?, index?, noImageHoverScale? }
│                                Comportamiento: gradient hover (gradientFrom→gradientTo) con opacity, floating icons
│                                con parallax via useScroll + useTransform (y-distintos por index),
│                                imagen principal con hover scale controlable por prop `noImageHoverScale`.
│                                Altura fija md:h-[450px], rounded-3xl, overflow-hidden.
│   └── TeamCard.tsx           — "use client". Card de miembro con framer-motion cardVariants.
│                                BgClass incluye "bg-brand-black". Rol con whitespace-pre-line para \n.
│                                Props tipadas con union types: BgClass, TextColorClass
│                                rounded-3xl, Image fill object-cover (sin sizes)
├── sections/
│   ├── NosotrosContent.tsx    — "use client". Contiene todas las secciones animadas de /nosotros:
│   │                            - Hero con título "Un equipo. Una manada." (clamp 2.5rem-250px), bg-brand-white
│   │                            - Team grid 4 cols con 8 miembros hardcodeados y staggerChildren 0.08
│   │                            - Mission section con heading animado, texto brand-black sobre bg-brand-white
│   │                            Renderiza TeamCard para cada miembro
│   ├── HeroBackdrop.tsx       — "use client". Video de la estrella detrás del hero de la home (GIF anterior comentado).
│   ├── HeroSection.tsx        — "use client". Hero animado: palabras con stagger,
│                                itálicas con framer-motion delay. Sin data de Sanity.
│                                overflow-hidden removido, overflow-x-hidden en body
│   ├── ClientsSection.tsx     — "use client". Grilla de logos de clientes con animación whileInView stagger.
│                                13 clientes hardcodeados. Subtítulo "nuestra huella".
│                                Hover: border-radius animado, scale, shadow blanco
│   ├── ServicesSection.tsx    — [SIN USO] V1 reemplazada por ServicesSectionV2. Grid de 4 servicios con layout asimétrico via getServiceGridClasses (pares más grandes que impares). Sin prop noImageHoverScale.
│   ├── ServicesSectionV2.tsx  — "use client". V2 usada en homepage (`/`). Mismos 4 servicios hardcodeados con layout uniforme: todos los cards con mismo ancho base `w-full md:w-[calc(40%-0.75rem)]` y grow `md:grow md:hover:grow-[16]`. Pasa `noImageHoverScale={true}` a ServiceCard.
│   ├── ServicesFullScreen.tsx — "use client". 5 secciones full-screen (100vh) para /servicios.
│                                ServiceConfig tipado: union types ServiceBg/ServiceTextColor/ServiceDescColor +
│                                `chipVariant?: "outline" | "outline-dark"` (reemplaza anterior chipClass).
│                                Títulos: motion.h2, clamp(5rem,13vw,250px), font-display font-normal
│                                Chips: outline con Chip component, chipVariant personalizable por servicio.
│                                "Diseño" y "Producto" usan "outline-dark" (fondo blanco); el resto usa "outline".
│                                Descripción: bottom-right en desktop
│   ├── BlogHeader.tsx         — "use client". Hero animado para /blog. Sin props.
│                                Título "Blog." con clamp(2.5rem,12vw,250px), font-display font-light.
│                                Subtítulo: "Contenido editorial sobre branding..." en brand-white/70.
│                                Min-h: 60vh md:min-h-screen. Subtítulo absolute bottom-right en desktop.
│   ├── StrategySection.tsx    — "use client". Imagen de equipo + título grande + chips flotantes con parallax
│                                (useScroll + useTransform). Velocidad configurable por chip.
│   ├── ContactSection.tsx     — "use client". Grid 2 cols. Headline con palabras animadas + chips outline. Props: { headingAs?: "h1" | "h2" }.
│   │                            Importa y renderiza `<ContactForm showCompany={true} />`.
│   │                            Ya no tiene formulario inline (refactorizado a ContactForm).
│   ├── PortfolioGrid.tsx      — Server Component. Grid de proyectos con flex-wrap (no CSS Grid) para permitir
│                                grow effect. Fetch: sanityFetch(projectsQuery) con tags: ["project"].
│                                Lógica de clases responsive: 1 col en mobile, 2 columnas alternadas en md,
│                                3 columnas alternadas en lg. Cada card tiene w-[%] + grow + hover:grow que
│                                empuja a las cards hermanas.
└── common/
    ├── portableTextComponents.tsx — Renderers de imagen y codeBlock para <PortableText />. Usa las medidas de la ref de Sanity.
    ├── AnimatedText.tsx       — [SIN USO] Texto con animación (Framer Motion)
    └── TransitionWrapper.tsx  — [SIN USO] Wrapper de animaciones de página
```

### AnimateInView (`components/AnimateInView.tsx`)
Componente `"use client"` que abstrae la lógica de animación scroll-triggered de framer-motion.

**Props:**
| Prop | Tipo | Default | Descripción |
|---|---|---|---|
| children | ReactNode | — | Contenido a animar |
| className | string | undefined | Clases adicionales |
| as | "section" \| "div" | "div" | Elemento HTML a renderizar |
| delay | number | 0 | Delay de la animación |

**Comportamiento:** `initial: opacity 0, y:30` → `whileInView: opacity 1, y:0`, viewport `once: true, amount: 0.3`, transition `duration: 0.6, ease: "easeOut"`.

### Banner (`components/ui/Banner.tsx`)
Server Component (NO `"use client"`). Usa `AnimateInView` para la animación, manteniéndose como RSC.

**Props:** `{ title: string; buttonText: string; buttonHref: Route; variant?: "dark" | "white" }`

| Prop | Tipo | Default | Descripción |
|---|---|---|---|
| title | string | — | Texto del heading |
| buttonText | string | — | Texto del botón CTA |
| buttonHref | Route | — | Destino del botón |
| variant | "dark" \| "white" | "dark" | Esquema de colores del banner |

**Variant styles (`variantStyles`):**
| Variant | bg | text | button colorScheme |
|---|---|---|---|
| `dark` (default) | `bg-brand-black` | `text-brand-white` | `default` (blanco) |
| `white` | `bg-brand-white` | `text-brand-black` | `dark` (negro) |

**Estructura:** AnimateInView as="section" > flex container > h2 + Button variant="cta" con colorScheme según variant.

### TeamCard (`components/ui/TeamCard.tsx`)
Componente `"use client"` con props tipadas mediante union types.

```
type BgClass = "bg-brand-primary-main" | "bg-brand-accent-01" | "bg-brand-accent-02" | "bg-brand-white" | "bg-brand-black"
type TextColorClass = "text-brand-white" | "text-brand-black"

**Rol:** el `<p>` del rol usa `whitespace-pre-line` para renderizar saltos de línea con `\n`.
```

**Comportamiento:** motion.div con cardVariants (hidden → visible), Image fill object-cover, contenedor `aspect-[4/5]`.

### ServicesFullScreen (`components/sections/ServicesFullScreen.tsx`)
ServiceConfig tipado con union types:
```
type ServiceBg = "bg-brand-primary-main" | "bg-brand-accent-01" | "bg-brand-accent-02" | "bg-brand-white"
type ServiceTextColor = "text-brand-white" | "text-brand-black"
type ServiceDescColor = "text-brand-white" | "text-brand-white/80" | "text-brand-black" | "text-brand-black/70"
```

**Servicios:** Paid Media & SEO (bg-primary-main), Producto (bg-accent-01), Design (bg-accent-02), Social Content (bg-brand-white).

**Animación:** motion.section con sectionVariants (opacity), whileInView, viewport margin "-100px". Títulos motion.h2, chips staggered, descripción con delay.

### ContactForm (`components/forms/ContactForm.tsx`)
Componente `"use client"` de formulario de contacto reutilizable con diseño dark.

| Prop | Tipo | Default | Descripción |
|---|---|---|---|
| showCompany | boolean | true | Muestra el campo "Compañía" en el formulario |

**Campos del formulario:** Nombre, Compañía (condicional según `showCompany`), Correo, Mensaje.

**Diseño:** bg-brand-black, inputs con border-white rounded-full, uppercase placeholders, hover glow effect, arrow animado. Animaciones framer-motion stagger en los campos.

**Envío:** POST a `/api/contact` → Resend.

**Historial:** Reemplazó al ContactForm viejo (huérfano) y al formulario inline que estaba directamente en ContactSection (~130 líneas).

### LandingContactForm (`components/landing/LandingContactForm.tsx`)
Componente `"use client"` de formulario dinámico para landing pages de servicios.

| Prop | Tipo | Default | Descripción |
|---|---|---|---|
| service | string | — | Nombre del servicio (ej: "Performance Ads") |
| fields | FieldConfig[] | — | Configuración de campos del formulario |
| successMessage | string | — | Mensaje de éxito personalizado |

**FieldConfig:**
| Campo | Tipo | Descripción |
|---|---|---|
| name | string | Nombre del campo (clave en el envío) |
| label | string | Label visible |
| type | "text" \| "email" \| "textarea" \| "select" | Tipo de input |
| options | string[] | Opciones para type "select" |
| required | boolean | Si el campo es obligatorio |

**Envío:** POST a `/api/contact` con campo `service` extra y campos dinámicos del form. Mismo diseño dark que ContactForm.

### useDeviceOrientation (`hooks/useDeviceOrientation.ts`)
Hook `"use client"` que aísla toda la lógica de movimiento por giroscopio para la card 3D.

**Estados (`DeviceOrientationStatus`):** `unsupported` | `idle` | `prompt` | `listening` | `denied`

**Detección de soporte (`supported`):** requiere `DeviceOrientationEvent` existente y `matchMedia("(pointer: coarse)")`. Desktop → `unsupported` (no interfiere con el drag).

**Props (options):**
| Opción | Tipo | Default | Descripción |
|---|---|---|---|
| targetRef | MutableRefObject<{ yaw: number; pitch: number }> | — | Objeto donde escribe yaw/pitch cada evento sensor |
| getPaused | () => boolean | undefined | Si retorna `true`, ignora los eventos (se usa para pausar mientras dura un drag) |
| enabled | boolean | true | Si `false`, desuscribe el listener (toggle manual sin re-pedir permiso) |
| yawFactor | number | 0.02 | Multiplica `gamma` → yaw |
| pitchFactor | number | 0.02 | Multiplica `(beta - betaCenter)` → pitch |
| betaCenter | number | 90 | Centro de beta (90 = teléfono en vertical) |
| pitchMin / pitchMax | number | ±0.75 | Clamp del pitch resultante |

**Retorna:** `{ status, needsUserGesture, requestPermission }`

**Comportamiento:**
- `requestPermission()`: sin `needsUserGesture` pasa directo a `listening`; con iOS 13+ (`DeviceOrientationEvent.requestPermission` existe) va a `prompt`, llama el request nativo y resuelve `listening` | `denied`. Debe llamarse desde un gesto de usuario (requisito iOS).
- Listener `deviceorientation` suscrito solo cuando `status === "listening"` y `enabled`. Mapea `gamma` → yaw y `(beta - betaCenter)` → pitch con clamp; respeta `getPaused()`.
- Limpieza del listener en unmount / deshabilitación.

### Convenciones
- Componentes async cuando fetchan data de Sanity (Server Components)
- Solo se marca "use client" cuando es estrictamente necesario (eventos, hooks, framer-motion)
- Props tipadas con interfaces o union types inline
- Componentes nuevos (Banner) evitan "use client" delegando animaciones a AnimateInView

### Emails (`emails/`)

```
emails/
├── components/PerroLayout.tsx — Layout común: card de 600px con bordes redondeados sobre fondo gris claro.
│                                Header negro con logo (`public/email/logo-white.png`), cuerpo blanco y footer
│                                negro con logo, redes, links (sitio, contacto, privacidad) y legal.
│                                Prop `unsubscribe` agrega el link de baja que exige Resend en broadcasts.
│                                `EMAIL_ASSETS_URL` (lo setea `pnpm email`) toma el logo del dev server local.
│                                Exporta `PerroButton`, `colors`, `text`, `heading`, `eyebrow`, `SITE_URL`, `CONTENT_WIDTH`.
├── ContactNotification.tsx    — Aviso interno de contacto (campos con label en español). Transaccional.
├── ContactAutoReply.tsx       — Confirmación al usuario: saludo con el primer nombre + CTA al portfolio.
├── NewBlogPost.tsx            — Broadcast: portada, categorías, título, excerpt, "Leer la nota".
├── NewCaseStudy.tsx           — Broadcast: hoverImage, resumen, Industria/Servicio/Año, "Ver el proyecto".
└── Newsletter.tsx             — Broadcast: título, imagen, body en Portable Text (imágenes con URL resuelta) y CTA.
```

Cada template tiene `PreviewProps` para el preview (`pnpm email`). Las imágenes usan URLs absolutas de producción, así que el logo se ve recién con `public/email/` deployado.

**Envío:** `lib/email.ts` expone `sendContactEmail`, `sendContactAutoReply` y `createBroadcastDraft`. `/api/contact` manda el aviso interno y después la confirmación; si la confirmación falla, se loguea y la respuesta igual es OK.

---

## 4. Schemas de Sanity

### Project (`sanity/schemas/project.ts`)
| Campo | Tipo | Descripción |
|---|---|---|
| title | string | Requerido |
| slug | slug | source: title, requerido |
| client | string | Nombre del cliente |
| logo | image | Logo del cliente para la card |
| bgColor | string | Color de fondo sólido de la card en hover (ej: #885de3) |
| span | number | Columnas que ocupa en la grilla: 1, 2 o 3 |
| order | number | Orden de aparición en la grilla |
| hoverImage | image | Imagen que se ve por default en la card y se usa como OG del detalle |
| showHeaderImages | boolean | Default true. Si está apagado, oculta los 3 campos de header en el Studio y la grilla en el detalle |
| headerImage1 | image | Imagen principal del header (grid izquierda, ocupa 2x2) |
| headerImage2 | image | Segunda imagen del header (columna derecha, arriba) |
| headerImage3 | image | Tercera imagen del header (columna derecha, abajo) |
| description | blockContent | Descripción del proyecto (rich text) |
| year | string | Año del proyecto (ej: 2025) |
| country | string | País |
| industry | string | Industria |
| service | string | Servicio |
| link | url | URL del proyecto |
| gallery | array of image | Imágenes adicionales para la grilla del detalle. Cada imagen incluye campos: `span` (number, 1-2, cuántas columnas ocupa) y `alt` (string) |
| contentSections | array of object | Secciones extra después de la galería: `heading`, `text` (blockContent) y `gallery` |

**Preview:** `select: { title: "title", subtitle: "client", media: "logo" }`

### Post (`sanity/schemas/post.ts`)
| Campo | Tipo | Descripción |
|---|---|---|
| title | string | Requerido |
| slug | slug | source: title, requerido |
| author | string | Autor del post (texto plano) |
| publishedAt | datetime | Fecha de publicación |
| coverImage | image | Con hotspot |
| excerpt | text | Extracto/resumen |
| body | blockContent | Contenido rich text |
| categories | array of reference → category | Categorías para el filtro de `/blog` |
| tags | array of string | Tags |
| relevance | number | Determina tamaño de card en grilla. initialValue: 1. Options: 1 (1 columna), 2 (2 columnas), 3 (3 columnas / destacado) |
| seoTitle | string | Título para SEO |
| seoDescription | text | Descripción para SEO |

### Category (`sanity/schemas/category.ts`)
| Campo | Tipo | Descripción |
|---|---|---|
| title | string | Requerido |
| slug | slug | source: title, requerido. Se usa en `?categoria=` |
| order | number | Posición en el filtro (menor primero) |

Documentos cargados con IDs fijos: `category-trendy`, `category-ia`, `category-marketing-101`, `category-paid-media`.

### Newsletter (`sanity/schemas/newsletter.ts`)
| Campo | Tipo | Descripción |
|---|---|---|
| subject | string | Asunto, requerido |
| previewText | string | Texto de preview en la bandeja |
| heading | string | Título del email, requerido |
| coverImage | image | Imagen principal |
| body | blockContent | Contenido |
| cta | object | `label` + `url` del botón |

Solo se usa para armar broadcasts con "Preparar email"; no tiene página en el sitio.

### Block Content (`sanity/schemas/blockContent.ts`)
Tipo de bloque rich text con soporte para:
- Estilos: normal, h2, h3, h4, blockquote
- Decoradores: bold (strong), italic (em)
- Anotaciones: link con URL
- Imágenes embebidas (con hotspot y campo `alt`), renderizadas por `portableTextComponents`
- Code blocks (plugin `@sanity/code-input`)

### Queries GROQ existentes (`sanity/lib/queries.ts`)

| Query | GROQ | Uso |
|---|---|---|
| projectsQuery | `*[_type == "project"] \| order(order asc, title asc)` — solo campos: _id, _updatedAt, title, slug, client, logo, bgColor, order, span, hoverImage | Portfolio grid y sitemap |
| projectBySlugQuery | `*[_type == "project" && slug.current == $slug][0]` — campos de la card + showHeaderImages, headerImage1-3, description, year, country, industry, service, link, gallery[] y contentSections[] | Detalle de proyecto |
| postsQuery | `*[_type == "post"] \| order(publishedAt desc)` — campos: _id, title, slug, author, publishedAt, coverImage, excerpt, tags, relevance, `categories[]->{ _id, title, slug }` | Blog list (BlogGrid) |
| categoriesQuery | `*[_type == "category"] \| order(order asc, title asc)` — _id, title, slug | Filtro del blog |
| postBySlugQuery | `*[_type == "post" && slug.current == $slug][0]` — mismos campos + body, seoTitle, seoDescription | Detalle de post |

---

## 5. Variables de entorno

| Variable | Pública | Descripción | Dónde se usa |
|---|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | ✅ Pública | ID del proyecto en Sanity | `sanity.config.ts`, `sanity.cli.ts`, `sanity/lib/client.ts` |
| `NEXT_PUBLIC_SANITY_DATASET` | ✅ Pública | Nombre del dataset (ej: "production") | `sanity.config.ts`, `sanity.cli.ts`, `sanity/lib/client.ts` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | ✅ Pública | Versión de la API de Sanity | `sanity/lib/client.ts` |
| `SANITY_API_TOKEN` | ❌ Servidor | Token de API para write client y draft mode | `sanity/lib/client.ts` (writeClient), `app/api/draft/route.ts` |
| `SANITY_REVALIDATE_SECRET` | ❌ Servidor | Secret para webhook de revalidación on-demand | `app/api/revalidate/route.ts` |
| `NEXT_PUBLIC_VERCEL_ANALYTICS_ID` | ✅ Pública | ID de Vercel Analytics | - |
| `NEXT_PUBLIC_BASE_URL` | ✅ Pública | URL base del sitio para metadata/OG images | `lib/metadata.ts` |
| `RESEND_API_KEY` | ❌ Servidor | API key de Resend para envío de emails | `lib/email.ts` |
| `CONTACT_EMAIL_TO` | ❌ Servidor | Destino de mensajes del formulario de contacto | `lib/email.ts` (default: `queonda@perroagency.com`) |
| `RESEND_SEGMENT_ID` | ❌ Servidor | Segmento de Resend que recibe los broadcasts. Sin él, "Preparar email" devuelve error | `lib/email.ts` |
| `RESEND_BROADCAST_FROM` | ❌ Servidor | Remitente de los broadcasts (default: `PERRO <novedades@perroagency.com>`) | `lib/email.ts` |

Las variables locales van en `.env.local` (ignorado por git). `.env` se eliminó del repo. Referencia en `.env.example`.

---

## 6. Rutas del sitio

| Ruta | Tipo | Data | Archivo |
|---|---|---|---|
| `/` | Estática | HeroBackdrop + Hero → Services → Clients → Strategy → ContactSection | `app/(site)/page.tsx` |
| `/servicios` | Estática | H1 `sr-only` + ServicesFullScreen con servicios hardcodeados + schema Service. Sin Sanity. | `app/(site)/servicios/page.tsx` |
| `/nosotros` | Estática | NosotrosContent (hero, team grid, mission) + Banner. Equipo hardcodeado. | `app/(site)/nosotros/page.tsx` |
| `/portfolio` | Estática | PortfolioHeader + PortfolioGrid (fetch projects con tags: ["project"]) | `app/(site)/portfolio/page.tsx` |
| `/portfolio/[slug]` | Dinámica | Fetch project by slug con tags: ["project"]. Diseño completo: header con grid de 3 imágenes (main 2x2 izq + 2 apiladas der), título display-xl, descripción rich text con PortableText + link a sitio web, sidebar de metadata (Year, Country, Industry, Service), galería GalleryGrid con animación stagger (imágenes con span 1 o 2). Banner importado. Secciones envueltas en AnimateInView. | `app/(site)/portfolio/[slug]/page.tsx` |
| `/blog` | Estática (ISR) | Fetch de posts y categorías; filtro por `?categoria=<slug>` del lado del cliente | `app/(site)/blog/page.tsx` |
| `/blog/[slug]` | Dinámica | Fetch post by slug | `app/(site)/blog/[slug]/page.tsx` |
| `/contacto` | Estática | Formulario de contacto via `<ContactForm showCompany={true} />` + Resend + rate limiting | `app/(site)/contacto/page.tsx` |
| `/brand-website` | Estática | Landing de sitios web: hero con FloatingLogos, ClientsSection, pasos y formulario. Solo se llega por links. OG propia. | `app/(site)/brand-website/page.tsx` |
| `/performance-ads` | Estática | Landing de Performance Ads: hero con FloatingLogos, Multi-plataformas, Stats Cards, ClientsSection y formulario. Solo se llega por links. OG propia. | `app/(site)/performance-ads/page.tsx` |
| `/legal/terminos-y-condiciones` | Estática | Server component con H2 y párrafos. Sin "use client", sin fetch. | `app/(site)/legal/terminos-y-condiciones/page.tsx` |
| `/legal/politicas-de-privacidad` | Estática | Server component, misma estructura. Sin "use client", sin fetch. | `app/(site)/legal/politicas-de-privacidad/page.tsx` |
| `/studio` | Estática | Sanity Studio embebido. Acción "Preparar email" en post, project y newsletter | `app/studio/[[...tool]]/page.tsx` |
| `/api/email/broadcast` | API | POST `{ type, id }`: trae el documento publicado, renderiza el template y crea un broadcast en borrador en Resend | `app/api/email/broadcast/route.ts` |
| 404 / 500 | — | Páginas de error fuera del layout `(site)`: con Nav y sin Footer. | `app/not-found.tsx`, `app/error.tsx` |
| `/invite/[slug]` | Estática (SSG) | Landing 3D de invitación. `generateStaticParams` genera los slugs conocidos de `lib/invitations.ts` (9 invitaciones, cada una con `backImageUrl`/`backName`/`backRole`). Slugs desconocidos NO dan 404: caen a card default (robusto para tags NFC ya grabados). `generateMetadata` con robots noindex. Layout propio fuera de `(site)`: wrapper `fixed inset-0` sin Nav ni Footer. Renderiza `<InviteScene />` con las props de la invitación (incluido el dorso custom) → InviteCard3D (three.js via dynamic ssr:false). El dorso de la card muestra la foto del invitado en cover (encuadre común por constantes) + leyenda custom (nombre + rol), y el frente una leyenda fija "{ edición 2026 }". El giroscopio está desactivado (`GYROSCOPE_TOGGLE_ENABLED = false`); la card se mueve con drag. | `app/invite/[slug]/page.tsx`, `app/invite/layout.tsx` |

Cada página renderiza su propio `<Nav />` directamente (no hay Header en el layout). `Footer` se mantiene en el layout compartido.
Fetch calls usan `sanityFetch()` con revalidate: 60 y tags para ISR on-demand.

**Redirects 301 (`next.config.ts`):** `/culture` → `/nosotros`, `/services` → `/servicios`, `/contact` → `/contacto`, `/terms` → `/legal/politicas-de-privacidad`, cada `/blog/blogFeed/<slug>` a su post nuevo y cualquier otro `/blog/blogFeed/*` → `/blog`.

---

## 7. Design System tokens

### Colores (`tailwind.config.ts`)
```ts
brand: {
  black: "#0a0a0a",
  white: "#ffffff",           // Actualizado de "#f5f5f0" el 2026-05-25
  "primary-main": "#885de3",  // Púrpura
  "accent-01": "#de4a27",     // Rojo
  "accent-02": "#c4f875",     // Verde lima
}
```

**Nota:** Con brand-white = #ffffff, las clases `bg-white` y `bg-brand-white` son equivalentes. Se mantiene `text-brand-white` (no `text-white`) para consistencia.

### Tipografía
| Token | Font | Pesos | Uso |
|---|---|---|---|
| `font-display` | Helvetica Neue (local) | 100, 200, 300, 400, 500, 700, 800, 900 + itálicas | Headings display |
| `font-body` | Helvetica Neue (local) | 100-900 + itálicas (unificado con fontDisplay) | Texto corriente |
| `font-mono` | var(--font-mono) | — | Código |

### Tamaños de texto display
| Clase | Tamaño | Line-height |
|---|---|---|
| `text-display-xl` | `clamp(3rem, 8vw, 7rem)` | 1 |
| `text-display-lg` | `clamp(2rem, 5vw, 4rem)` | 1.1 |
| `text-display-md` | `clamp(1.5rem, 3vw, 2.5rem)` | 1.2 |

### Convenciones de clases
- Uso intensivo de `container mx-auto px-6` para layouts centrados
- Textos secundarios: `text-brand-white/60` o `text-brand-white/70`
- Bordes/separadores: `border-brand-white/10`
- Cards: `border border-brand-white/10 p-8 rounded-lg`
- Botones/link hover: `hover:text-brand-primary-main`

### Layout
- Header: `fixed top-0 left-0 right-0 z-50 bg-brand-black/80 backdrop-blur-md`
- Secciones de página: `py-24`
- Separación entre cards: `gap-8`
- Grids responsivos: `grid gap-8 md:grid-cols-2 lg:grid-cols-3`
- Sin sidebar — layouts de una sola columna con max-width controlado

---

## 8. Decisiones pendientes

- [x] **Formulario de contacto**: definido — Resend con ContactForm unificado (`components/forms/ContactForm.tsx`) + LandingContactForm para landings. API route `/api/contact` flexible con campo `service` y campos dinámicos.
- [x] **Mobile navigation**: implementar menú hamburguesa para < md breakpoint
- [x] **Font Display aplicado**: `app/layout.tsx` ahora incluye `fontDisplay.variable` en className del `<html>`
- [x] **Per-page theme system**: se creó y revertió completamente. Decisión final: Nav/Footer único, sin personalización por página.
- [x] **brand-white actualizado**: de `#f5f5f0` a `#ffffff`. `text-white` reemplazado por `text-brand-white` globalmente.
- [x] **Nomenclatura Tailwind**: `text-md` → `text-base`, `font-regular` → `font-normal`, `max-w-8xl` → `max-w-7xl`.
- [x] **Páginas legales**: subtítulos en H2 y párrafos reales. Sin "use client".
- [x] **Nav renderizado por página**: se removió `<Header />` del layout. Cada página importa su propio `<Nav />` con props independientes.
- [x] **Button color schemes**: 4 esquemas via prop `colorScheme` con CSS variables.
- [ ] **Blog comments**: ¿se habilita? ¿con qué servicio?
- [x] **SEO**: metadata por página con `buildMetadata`, OG propias y relevamiento de páginas estáticas aplicado.
- [ ] **Performance**: evaluar si conviene SSG + ISR o mantener SSR con revalidate
- [ ] **Analytics**: Vercel Analytics configurado pero sin verificar si se usa
- [x] **`servicesQuery` huérfana**: eliminada junto con los schemas `teamMember` y `service`.
- [x] **Schema `settings` faltante**: eliminado — la query `settingsQuery` también fue eliminada.
- [x] **reCAPTCHA key sin uso**: eliminada junto con `.env`.
- [ ] **Componentes sin uso**: `AnimatedText` y `TransitionWrapper` no se importan en ninguna página.
- [x] **`.env.example` desactualizado**: ya usa `SANITY_REVALIDATE_SECRET`.
- [ ] **Rate limiting en memoria**: no persiste entre reinicios y no escala horizontalmente.
- [x] **TeamCard sin `sizes`**: agregado, junto con ServiceCard, ProjectCard, BlogCard y Nav.
- [x] **Sanity features sin uso**: servicios y team migrados a hardcodeado. Schemas `teamMember` y `service` eliminados de Sanity.
- [ ] **Giroscopio: drag grande debería tomar el control y desactivar el giro automáticamente** — hoy, con el giro activo, el rango del sensor (~±100° de yaw) no permite ver el dorso de la card; hay que apagar el giro manualmente con el toggle y girar con drag libre. Ideal futuro: que un drag grande desactive el giro por sí solo.
- [ ] **Giroscopio: calibración en físico pendiente** — los factores/signos del mapeo gamma→yaw y (beta−betaCenter)→pitch (`yawFactor`, `pitchFactor`, `betaCenter`, clamps) están puestos con defaults razonables pero requieren calibración probando en dispositivos reales. Además el permiso de iOS solo se pide vía gesto real: si no hay HTTPS o el permiso fue ignorado/denegado antes, hay que probar en pestaña privada o limpiando los datos del sitio.
- [ ] **Texto de `/legal/terminos-y-condiciones`**: tiene el contenido de una Política de Privacidad. Lo tiene que redactar o revisar quien corresponda.
- [x] **`robots.txt` contradictorio en producción**: resuelto (2026-12-04). En Cloudflare se apagó "Bot Preference Sync" (AI Crawl Control → Preferences) y en "AI bot access" (Security → Settings → AI Crawler and Agent access policies) Search, Agents y Training quedaron en Allow. Verificado: sin `Disallow` ni `Content-Signal` y con sitemap. Si algún bot vuelve a aparecer bloqueado en AI Crawl Control → Security, revisar esas políticas.
- [x] **301 de `perroagency.com` (sin www)**: resuelto (2026-12-04) con una Redirect Rule en Cloudflare (`non-www a www`, dinámica, 301, conserva query string). Verificado: http y https redirigen a www en un solo salto, incluido `/robots.txt`.
- [ ] **Video del hero**: evaluar una versión más liviana (`star-animation-2.1.mp4` pesa 11,7 MB). La versión `2.0` era HEVC 10-bit, que Firefox no reproduce; falta confirmar el códec de la `2.1`.
- [ ] **Alts a confirmar**: `logo-gtags` figura como "Google Merchant Center" y el cliente como "United Texperience".
- [ ] **Lista de suscriptores**: crear el segmento en Resend y cargar `RESEND_SEGMENT_ID` en Vercel y `.env.local`. Todavía no hay formulario de suscripción en el sitio.
- [ ] **Asignar categorías a los posts existentes**: hoy ninguna nota tiene categoría.
- [ ] **Webhook de revalidación**: si está filtrado por tipo en Sanity, sumar `category`.
- [ ] **Probar "Preparar email" en el Studio** con el segmento cargado, y un envío real del formulario (aviso interno + confirmación).
- [ ] **`perro.agency`**: no resuelve DNS. Si tiene backlinks o tráfico, reactivarlo solo para redirigir a `www.perroagency.com`.

---

## 9. Historial de cambios relevantes

| Fecha | Cambio |
|---|---|
| 2026-05-22 | Creación del proyecto |
| 2026-05-22 | Documentación funcional inicial (PROJECT_DOC.md, luego renombrado a CONTEXT.md) |
| 2026-05-22 | Creación del agente `analyst` para mantenimiento de doc |
| 2026-05-22 | Auditoría de documentación: 7 discrepancias encontradas y corregidas |
| 2026-05-22 | Integración de Resend para formulario de contacto |
| 2026-05-22 | Creación de `components/ui/Button.tsx` y directorio `components/ui/` |
| 2026-05-22 | Security headers en `next.config.ts` y rate limiting en API de contacto |
| 2026-05-22 | Registro de plugin `codeInput` y Vision Tool condicional en `sanity.config.ts` |
| 2026-05-23 | Migración de Header + Navigation a nuevo Nav component con mobile menu |
| 2026-05-24 | Homepage rediseñada: Hero → Clients → Services → Strategy → PortfolioGrid → TeamSection |
| 2026-05-24 | Nuevos componentes: `ClientsSection.tsx`, `StrategySection.tsx`, `ui/Chip.tsx`, `layout/FooterLogo.tsx` |
| 2026-05-24 | `HeroSection.tsx` convertido a "use client": animación palabra por palabra con stagger |
| 2026-05-24 | `ServicesSection.tsx` convertido a "use client" con datos hardcodeados (sin Sanity) |
| 2026-05-24 | `Footer.tsx` convertido a Server Component — parte animada extraída a `FooterLogo.tsx` |
| 2026-05-24 | `lib/fonts.ts`: pesos thin(100), ultralight(200), light(300) agregados a fontDisplay |
| 2026-05-24 | Fixes varios: shadowColor, rAF loop → useScroll+useTransform, Chip cva, etc. |
| 2026-05-24 | Font Display aplicado en layout.tsx |
| 2026-05-24 | ContactSection creada: grid 2 cols con headline animado, chips outline, formulario funcional |
| 2026-05-24 | Chip outline: hover con border/text accent-02 + glow shadow via framer-motion |
| 2026-05-24 | HeroSection: overflow-hidden removido, overflow-x-hidden en body |
| 2026-05-24 | AmbientBlob + BackgroundBlob: componente de glow animado con morph shape (sin uso) |
| 2026-05-24 | ClientsSection: hover con border-radius animado, scale y shadow blanco |
| 2026-05-24 | Button: arrow animado con desplazamiento diagonal + contenedor con translate-x bounce |
| **2026-05-25** | **brand-white cambiado de `#f5f5f0` a `#ffffff`; `text-white` → `text-brand-white` globalmente** |
| **2026-05-25** | **Nuevos componentes: `AnimateInView`, `Banner`, `TeamCard`, `NosotrosContent`, `ServicesFullScreen`** |
| **2026-05-25** | **Páginas legales: `/legal/terminos-y-condiciones` y `/legal/politicas-de-privacidad`** |
| **2026-05-25** | **`/servicios` rediseñado con ServicesFullScreen (datos hardcodeados, sin Sanity)** |
| **2026-05-25** | **`/nosotros` migrado a hardcodeado — nuevo NosotrosContent + TeamCard** |
| **2026-05-25** | **Per-page theme system creado y revertido — Nav/Footer único en todo el sitio** |
| **2026-05-25** | **Refactor global: `text-md`→`text-base`, `font-regular`→`font-normal`, `max-w-8xl`→`max-w-7xl`** |
| **2026-05-25** | **Union types en TeamCardProps y ServiceConfig** |
| **2026-05-25** | **Button con 4 esquemas de color (`default`, `primary`, `accent`, `dark`) via prop `colorScheme` + CSS variables** |
| **2026-05-25** | **Nav con props custom: `logoSrc`, `logoHoverSrc`, `linkColor`, `linkHoverColor`, `buttonColorScheme`** |
| **2026-05-25** | **Nav renderizado directamente en cada página (Header removido del layout)** |
| **2026-05-25** | **fontBody unificado con todos los pesos 100-900 (igual que fontDisplay)** |
| **2026-05-25** | **TeamCard: BgClass extendido con `bg-brand-black`, rol con `whitespace-pre-line`** |
| **2026-05-25** | **FooterLogo y Footer con nueva prop `logoSrc`** |
| **2026-05-28** | **Portfolio rediseñado: schema project.ts simplificado (logo, gradientFrom/To, hoverImage, order); ProjectCard reescrito "use client" con gradient, logo centrado, hoverImage; PortfolioGrid migrado de grid a flex-wrap con grow effect; CaseStudyBody eliminado; [slug] simplificado (solo título + cliente). Queries simplificadas y ordenadas por order asc, title asc.** |
| **2026-05-28** | **Schemas `teamMember` y `service` eliminados de Sanity. `TeamSection.tsx` eliminado (homepage sin team grid). Equipo migrado a hardcode dentro de `NosotrosContent.tsx` con fotos locales `/team/`. Queries `teamMembersQuery`, `servicesQuery`, `settingsQuery` eliminadas. `Post.author` cambiado de reference a `string`. Interfaces `TeamMember` y `Service` eliminadas de types. Nota de `settingsQuery` eliminada de doc.** |
| **2026-05-30** | **Schema Project extendido**: 10 nuevos campos agregados — headerImage1-3 (image), description (blockContent), year, country, industry, service (string), link (url), gallery (array de image con campos span: 1-2 y alt). Types actualizados: nueva interfaz `GalleryImage`, Project extendido con todos los campos. `projectBySlugQuery` expandido con los nuevos campos + gallery alt resuelto. |
| **2026-05-30** | **Portfolio [slug] rediseñado**: página de detalle con grid de 3 imágenes en header (main 2x2 izq + 2 stack der), PortableText + link a sitio, sidebar de metadatos (Year, Country, Industry, Service), GalleryGrid con stagger animation y span 1/2. Todas las secciones envueltas en AnimateInView. Nuevo componente `GalleryGrid.tsx` (client component con framer-motion stagger, span-based sizing). |
| **2026-05-30** | **Banner extendido**: nueva prop `variant` (`"dark"` | `"white"`) con estilos dinámicos. `variantStyles` mapea cada variante a bg, text y button colorScheme. `dark` (default): bg-brand-black, text-brand-white, button default. `white`: bg-brand-white, text-brand-black, button dark. |
| **2026-06-01** | **Blog rediseñado**: nuevos componentes BlogHeader (hero animado), BlogGrid (Server Component, fetch posts con relevance), BlogCard (3 variantes según relevance 1/2/3 con ArrowUpRight hover). PostCard.tsx queda sin uso. |
| **2026-06-01** | **Chip variant "outline-dark"**: nueva variante con border/text brand-black, hover brand-primary-main + glow #885de3. |
| **2026-06-01** | **ProjectCard con ArrowUpRight**: ícono en círculo visible en hover (bottom-right). Misma implementación que BlogCard. |
| **2026-06-01** | **ServicesFullScreen: chipClass → chipVariant**: ServiceConfig ahora usa `chipVariant?: "outline" | "outline-dark"`. Chips de "Diseño" y "Producto" usan "outline-dark". |
| **2026-06-01** | **Schema Post: campo relevance**: nuevo campo number con opciones 1/2/3. Incluido en postsQuery y Post interface. |
| **2026-06-09** | **ServicesSectionV2 creada**: reemplaza ServicesSection.tsx en homepage. Layout simplificado con grow uniforme entre cards. ServiceCard extraído a `components/ui/ServiceCard.tsx` con nueva prop `noImageHoverScale`. ServicesSection.tsx (V1) queda sin uso. |
| **2026-07-24** | **ContactForm unificado** (`components/forms/ContactForm.tsx`): componente reutilizable con prop `showCompany`, diseño dark, animaciones stagger, envía a `/api/contact` → Resend. Reemplazó ContactForm viejo y formulario inline de ContactSection. |
| **2026-07-24** | **ContactSection simplificado**: quitado formulario inline (~130 líneas), ahora importa `<ContactForm showCompany={true} />`. |
| **2026-07-24** | **Sistema de landing pages**: nuevo directorio `components/landing/` con `PerformanceContactForm.tsx` (field types: text/email/textarea/select, campo `service` dinámico). Eliminados: `LandingHero.tsx`, `LandingDescription.tsx`, `LandingForm.tsx`. |
| **2026-07-24** | **API route `/api/contact` actualizada**: acepta campo `service` (opcional) y campos dinámicos via `...rest`. Validación flexible: solo `name` y `email` requeridos. |
| **2026-07-24** | **Email template actualizado** (`lib/email.ts`): subject con nombre de servicio, campos dinámicos en HTML. Default CONTACT_EMAIL_TO cambiado a `queonda@perroagency.com`. From cambiado a `contacto@perroagency.com`. |
| **2026-07-24** | **Página `/performance-ads`**: landing page Performance Ads con Multi-plataformas, Stats Cards (3), ClientsSection, Hero+Form. |
| **2026-07-24** | **Resend configurado**: dominio perroagency.com, from contacto@perroagency.com, CONTACT_EMAIL_TO=queonda@perroagency.com. |
| **2026-09-16** | **Landing 3D interactiva para invitaciones vía NFC (`/invite/[slug]`)**: nuevo componente `InviteCard3D` (Three.js + @react-three/fiber v9) — geometría extrude con bevel, textura en canvas (gradiente + logo + guestName + borde acento), overlay holográfico con ShaderMaterial custom (fresnel + hue shift + uTime), iluminación con 2 luces de acento, drag con damping, responsive con ResizeObserver. `InviteScene` carga la card con `next/dynamic` `ssr:false` + skeleton (code-splitting de three.js). `lib/invitations.ts` con tipo `Invitation` + 3 invitaciones hardcodeadas + `getInvitation(slug)`. Layout `app/invite/layout.tsx` fuera de `(site)` con robots noindex y wrapper `fixed inset-0`. Página con `generateStaticParams` (SSG) y caída a card default para slugs desconocidos. Dependencias nuevas: `three` ^0.186.0, `@react-three/fiber` ^9.7.0, `@types/three` ^0.186.0. Sin @react-three/drei (decisión de bundle). Verificado: build OK (ruta prerenderizada ● SSG), tsc sin errores, HTTP 200 para slug conocido y desconocido. Nota: `pnpm lint` falla por 2 errores preexistentes (FloatingLogos.tsx, StrategySection.tsx). |
| **2026-09-16** | **Efecto holograma/stencil eliminado de la card 3D**: fuera el ShaderMaterial custom (fresnel + hsv2rgb + uTime), buildMaskTexture/uniforms uMask-uRepeat-uMaskScale-uOpacity, el plano de foil superpuesto y el AdditiveBlending; eliminadas las props `hologramMaskUrl`/`hologramRepeat`/`hologramGap`/`hologramOpacity` de `Invitation`, `SceneProps`, `InviteSceneProps` y page. La card pasa a: props solo `logoUrl`/`accentColorA`/`accentColorB`/`guestName`; textura negra (#121216→#0a0a0d→#040405, tintes alpha 0.08, sin borde interior, logo 36% centrado); UVs de tapas normalizadas + canto negro #0a0a0d; dorso abierto con plano espejado (mirrorTexture, DoubleSide); iluminación simétrica (keys 1.25, fills 0.45, acentos A 0.3 / B 0.25); slug `demo` sin guestName. `public/holo-test.svg` eliminado (sin referencias). |
| **2026-09-16** | **Se evaluó agregar rotación por giroscopio (DeviceOrientation) a la card 3D de /invite; se descartó**: la activación por permiso (requestPermission) falló silenciosamente en celulares reales (iOS Safari y Chrome móvil) pese a múltiples estrategias (pointerdown/click, deviceorientation / deviceorientationabsolute), por lo que se revirtió todo y la card queda solo con interacción drag. |
| **2026-09-24** | **Invite cards: dorso custom por card (imagen + leyenda)** — `Invitation` gana `backImageUrl?`/`backName?`/`backRole?`; `lib/invitations.ts` pasa de 3 ejemplos a 7 invitaciones reales del equipo (federicogilles, sebastiankonig, emilianoelias, luzsaltalamachia, sebastianlugo, luciagallo, sergioruestes). `InviteCard3D` dibuja en el dorso la foto del invitado en cover pre-espejada (flip horizontal, el plano trasero DoubleSide se ve espejado de atrás) + overlay base + multiplicador negro 0.05, y la leyenda nombre/rol también pre-espejada anclada al pie (rol peso 100 con soporte `\n`, nombre peso 500). Frente: leyenda fija "{ edición 2026 }" (peso 300, 50px, alpha 0.7) debajo del guestName. Encuadre unificado por constantes `BACK_IMAGE_SCALE`/`BACK_IMAGE_OFFSET_X`/`BACK_IMAGE_OFFSET_Y`; eliminados los campos por-card de escala/offset del tipo y del plumbing (page/InviteScene/InviteCard3D). |
| **2026-09-24** | **Fix "el dorso no cargaba hasta hacer refresh"** — `canvasToTexture` setea `texture.needsUpdate = true` explícito; el material del dorso solo se monta con `key={backTexture.uuid}` cuando la textura ya está lista (nace compilado con el map, evitando el swap null→textura que no recompilaba el shader); `loadImage` reintenta hasta 3 veces; el `.catch` cae a fallback con gradiente default (el dorso nunca queda invisible). |
| **2026-09-24** | **Movimiento con giroscopio en móvil** — nuevo `hooks/useDeviceOrientation.ts` ("use client"): detecta soporte (solo coarse pointer con DeviceOrientationEvent; desktop → `unsupported`, no interfiere con drag), estados `unsupported|idle|prompt|listening|denied`, `requestPermission()` para iOS 13+ vía gesto de usuario, suscripción del listener solo en `listening`+`enabled`, mapeo `gamma`→yaw y `(beta−betaCenter)`→pitch con clamp y `getPaused()`. `InviteCard3D` lo integra con `targetRef`/`getPaused: () => drag.current.active`/`enabled: gyroEnabled`, pide permiso en el primer pointerdown si "idle", y muestra toggle sobre la card (Desactivar/Activar giroscopio, Activando…, Giroscopio no permitido) solo si `status !== "unsupported"`. Limitaciones conocidas: el rango del sensor no permite ver el dorso con el giro activo (falta drag-grande que desactive el giro) y el mapeo requiere calibración en físico. |
| **2026-10-21** | **Páginas de error y redirects**: `app/not-found.tsx`, `app/error.tsx` y redirects 301 desde las rutas del sitio anterior, armados con el sitemap viejo del historial de git. |
| **2026-10-21** | **`/performance-ads` con hero de FloatingLogos**: el componente recibe `logos` por prop. El título "Escalamos el ROAS…" pasa de H1 a H2. |
| **2026-10-21** | **Hero de la home con video**: `HeroBackdrop` reemplaza el GIF por `<video>` y deja el `<Image>` comentado. |
| **2026-10-21** | **ProjectCard invertida**: imagen por default; color y logo en hover. |
| **2026-10-21** | **Switch `showHeaderImages` en Project** y fix del título duplicado en el detalle de portfolio. |
| **2026-10-23** | **Fix de imágenes en Portable Text**: nuevo `portableTextComponents`, aplicado a blog y portfolio. Campo `alt` en las imágenes de `blockContent`. |
| **2026-11-03** | **Relevamiento SEO aplicado en páginas estáticas**: encabezados, alts, `sizes`, `aria-label`, titles y descriptions, `og:type` y `og:locale`, proyectos en el sitemap, schemas `WebSite`, `Service` y `BreadcrumbList`, legales con H2 y Portfolio y Blog en el footer. |
| **2026-11-03** | **Imágenes OG nuevas en `public/og/`**: general y una por landing. `buildMetadata` suma `ogImageAlt`; el detalle de portfolio usa `hoverImage` como OG. |
| **2026-11-20** | **Evento `generate_lead`**: `lib/analytics.ts` empuja el evento al `dataLayer` cuando el formulario se envía bien. |
| **2026-11-22** | **CSP ampliada para Google Ads, GA4 y GTM** en `next.config.ts` (incluye `analytics.google.com`, que bloqueaba hits de GA4). |
| **2026-11-24** | **Categorías del blog**: schema `category`, campo `categories` en `post`, 4 categorías cargadas y filtro en `/blog`. |
| **2026-11-24** | **Emails con React Email**: aviso interno y confirmación automática del formulario, templates de newsletter, blogpost y case study, schema `newsletter` y acción "Preparar email" que crea broadcasts en borrador en Resend. |
| **2026-12-04** | **Insignia de Google Partners** en el Footer y en `/performance-ads`; `www.gstatic.com` agregado a `img-src`. |
| **2026-12-04** | **robots.txt estático** (`public/robots.txt`) reemplaza a `app/robots.ts`. Pendientes en Cloudflare: apagar el bloque "Managed content" y crear el 301 de `perroagency.com` a `www`. |
| **2026-12-04** | **Cloudflare ajustado**: Bot Preference Sync apagado, políticas de AI bot access en Allow y Redirect Rule 301 de `perroagency.com` a `www`. Robots y redirect verificados en producción. |
