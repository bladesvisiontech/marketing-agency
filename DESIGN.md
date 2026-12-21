# Inmotion — Sistema de diseño

Guía para construir cualquier página nueva con el mismo lenguaje del sitio. La referencia
de experiencia fue flowty.co (estructura, ritmo, movimiento). Todo el contenido, las imágenes
y la marca son de Inmotion: **nunca** se copian textos, fotos ni logos de la referencia.

El copy vive en `src/messages/es.json` (fuente de verdad) y `src/messages/en.json`
(traducción, pendiente de revisión). Ningún componente trae texto propio.

---

## 1. Principios

1. **Oscuro, grande y quieto.** Fondo casi negro, titulares enormes en peso regular, mucho aire.
   La jerarquía sale del tamaño, nunca del grosor.
2. **Una luz que atraviesa todo.** Un haz diagonal azul → violeta (con un toque verde) fijo
   detrás de la página (`Beam`). Las tarjetas claras lo interrumpen.
3. **Todo entra en movimiento.** Cada titular sube palabra por palabra; cada bloque aparece con
   un leve desplazamiento; las cifras ruedan. Nada parpadea ni rebota.
4. **Interfaz en vez de fotos genéricas.** Donde la referencia muestra su app, aquí van maquetas
   de interfaz hechas en código (`Visual`) o fotos generadas con el mismo tono.
5. **Un solo acento.** El verde Inmotion (`--accent`) es para la acción principal, el estado
   "en vivo" y los detalles; nunca para bloques grandes de texto.

---

## 2. Tokens (`src/app/globals.css`)

### Color
| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#0a0a0b` | Fondo de página |
| `--surface` | `#17191d` | Tarjetas, botones oscuros, campos |
| `--surface-2` | `#1f2228` | Tarjeta sobre tarjeta, fila destacada |
| `--fg` | `#ceced7` | Texto principal (no blanco puro) |
| `--fg-strong` | `#ffffff` | Hover de enlaces y titulares activos |
| `--muted` | `#676a79` | Texto secundario, eyebrows, segunda mitad de titulares de dos tonos |
| `--dim` | `#454850` | Números grandes de fondo, ítems inactivos |
| `--line` / `--line-strong` | blanco 12 % / 24 % | Divisores de 1 px |
| `--light` | `#ceced7` | Tarjeta clara (texto `--ink`) |
| `--ink` | `#0a0a0b` | Texto sobre superficies claras |
| `--accent` | `#97c121` | Verde Inmotion: CTA principal, play, puntos de estado |
| `--beam-blue` / `--beam-violet` | `#1b4fd8` / `#5b4a8c` | Haz de fondo y tarjetas `Visual` |

En Tailwind: `bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `text-dim`, `bg-light`, `text-ink`,
`bg-accent`, `border-line`…

### Tipografía
Una sola familia: **Outfit** (Google Fonts, `next/font`), pesos 300/400/500. Titulares en 400
con tracking −2 %. Tamaños fluidos (`clamp`), definidos como clases:

| Clase | Escritorio (1440) | Uso |
|---|---|---|
| `t-mega` | ~190 px | Cifra gigante, marquesina, número de paso |
| `t-display` | ~128 px | H1 del home, statements, cierres del footer |
| `t-h1` | ~95 px | H1 de páginas internas, cierres |
| `t-h2` | ~72 px | Titular de sección |
| `t-h3` | ~48 px | Subsección, títulos de tarjeta grande, menú |
| `t-lead` | ~36 px | Párrafos editoriales grandes |
| `t-title` | ~28 px | Título de tarjeta, fila de lista, pregunta |
| `t-sub` | ~21 px | Bajada importante |
| `t-body` | ~16.5 px | Párrafo normal |
| `t-small` | ~13.5 px | Textos de tarjeta |
| `t-micro` | 12 px | Botones, etiquetas, números de índice |
| `eyebrow` | 12.75 px, `--muted` | Etiqueta sobre titulares. **Formato de marca: `( Texto )`** |

### Forma
- Radios: `--r-sm` 14 · `--r-md` 22 (tarjetas pequeñas) · `--r-lg` 30 (tarjetas, medios) · `--r-xl` 44.
- Botones e íconos: píldora completa (`9999px`), alto 44 px.
- Margen lateral: `--gutter` (16 → 26 px). Todo se alinea a ese borde.
- Espacio entre secciones: `py-[14vh]`. Entre tarjetas: `10px`.

### Movimiento
- Curva de marca: `--ease` = `cubic-bezier(0.625, 0.05, 0, 1)`; duraciones 0.3 s (color),
  0.6–0.7 s (forma), 1–1.2 s (entradas).
- GSAP: `power4.out` para entradas; `scrub` para lo que depende del scroll.
- Scroll suave: Lenis (`SmoothScroll`). Para parar/reanudar: `lenis()?.stop()` / `start()`.
- `prefers-reduced-motion`: todo aparece sin animación; no hay loader ni cursor.

---

## 3. Movimiento declarativo (sin escribir JS)

| Atributo / clase | Efecto |
|---|---|
| `<Split as="h2" text="…" />` | El titular sube palabra por palabra al entrar. `mutedUntil` / `mutedFrom` = dos tonos. `insert` = glifo en línea. |
| `data-reveal` (opcional `data-reveal="40"`, `data-delay="0.1"`) | Aparece con opacidad + desplazamiento vertical. |
| `<div className="rule" />` | Línea de 1 px que se dibuja de izquierda a derecha. |
| `data-zoom` | El medio se acerca (escala 0.86 → 1) mientras cruza la pantalla. |
| `data-cursor="Arrastra"` | El cursor crece y muestra el texto encima de ese elemento. |

---

## 4. Componentes (`src/components/site/`)

**Globales (en el layout):** `Beam` (haz fijo) · `Loader` (contador 0→100, solo 1.ª visita de la sesión)
· `PillNav` (píldora inferior: menú · símbolo · Hablemos, y panel con megamenú) · `Cursor`
· `WhatsAppPanel` (panel claro con QR; se abre con `openWhatsApp()`) · `FloatingAI` (chat
"Habla con Inmotion AI") · `CookieBanner` · `Footer` (cierre grande + QR + columnas + newsletter
+ palabra gigante).

**Bloques (`Blocks.tsx`):**
- `PageHero` — pantalla completa: titular gigante arriba a la izquierda; abajo, eyebrow + bajada +
  acciones (botón + QR + flecha) y un `aside` opcional a la derecha. `size="display"` (home) o `"h1"`.
- `Section` / `SectionHead` — sección estándar; encabezado con eyebrow, titular y texto lateral.
- `Statement` — titular display + párrafo, pantalla completa (manifiestos, problemas).
- `Stats` — cifras que ruedan (`Counter`) sobre una `rule`.
- `Steps` — pasos en tarjetas con número grande atenuado.
- `FeatureGrid` — tarjetas título + texto (`variant="lines"` para columnas con divisor).
- `ListRows` — lista grande numerada, una fila por ítem, con flecha si enlaza.
- `Closing` — titular centrado + CTA.

**Secciones (`Sections.tsx`):** `Modelos` (tres tarjetas, la primera clara) · `Faq` (marquesina
gigante + acordeón) · `ZoomMedia` (medio ancho con `data-zoom`).

**Interactivos:** `CapabilityTabs` (lista con barra de progreso de 6 s y visual que cambia) ·
`ExpandMedia` (miniatura en el titular que crece a pantalla completa, sección fija) ·
`DragCarousel` (arrastre con inercia) · `AudioDemo` (llamadas por industria, ES/EN, orbe,
transcripción) · `MiniPlayer` (15 s) · `Accordion` · `Counter` · `Marquee` · `ProjectFilter`.

**Tarjetas (`Cards.tsx`):** `ProjectCard` (video o maqueta + etiquetas) · `IndustryCard` ·
`TestimonialCard`.

**Visuales (`Visual.tsx`):** maquetas `call`, `crm`, `dashboard`, `flow`, `app`, `web`,
`roadmap`, `chat`, `calendar`, `code` sobre fondos `violet`, `blue`, `green` o `dark`. Con
`src` muestra una foto. `lib/visuals.ts` usa la foto si existe en `/public/images/...`.

**Botones:** `<Btn variant="primary|light|dark|ghost">` (la etiqueta rueda hacia arriba al pasar el
mouse). Íconos redondos: clase `icon-btn`. Enlaces de texto: `link-u` (subrayado que se dibuja).

---

## 5. Receta para una página interna nueva

1. Agrega el copy en `es.json` y `en.json` con la misma forma (`seo`, `hero`, bloques, `cierre`).
2. Si la ruta es nueva, agrégala en `src/lib/routes.ts` (segmento ES → EN). Las carpetas de
   `app/[locale]` usan el segmento en español; `proxy.ts` reescribe la versión en inglés.
3. Estructura base:
   ```tsx
   export async function generateMetadata({ params }) { … pageMeta(locale, p.seo, "/ruta") }
   <PageHero size="h1" eyebrow={p.hero.eyebrow} h1={p.hero.h1} sub={p.hero.sub} … />
   <ZoomMedia kind="…" tone="…" />            // opcional: medio grande
   <Section><SectionHead h2={…} /><ListRows | FeatureGrid | Steps … /></Section>
   <Footer locale={locale} m={m} qr={qr} lead={{ h2: p.cierre.h2, primary: … }} />
   ```
4. Ritmo: alterna una sección de texto grande (Statement / SectionHead) con una visual
   (ZoomMedia, Visual, carrusel). No pongas dos rejillas de tarjetas seguidas.
5. Los datos pendientes van entre `[corchetes]`: `<T>` los muestra con borde punteado (`.todo`).
6. Revisa en 1440 px y 390 px: sin scroll horizontal, la píldora y el botón de chat no tapan CTAs.

---

## 6. Accesibilidad

- Los titulares animados guardan el texto completo en `aria-label`.
- Panel de menú y panel de WhatsApp: `role="dialog"`, foco atrapado, `Esc` cierra.
- Reproductores: botón con etiqueta Escuchar/Pausa, barra con `aria-valuetext`,
  transcripción expandible con la frase activa resaltada.
- Contraste: texto `--fg` sobre `--bg` ≈ 13:1; `--muted` solo para texto secundario.
