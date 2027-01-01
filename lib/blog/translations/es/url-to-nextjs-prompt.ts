import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de conversión de HTML a Next.js (desde cualquier URL)",
  "description": "Prompt de conversión de HTML a Next.js desde cualquier URL pública: briefing de App Router (layout.tsx, page.tsx, Server vs Client) más captura de pantalla completa opcional. Gratis.",
  "readingTime": "13 min",
  "sections": [
    {
      "heading": "TL;DR: ¿qué es un aviso de conversión de HTML a Next.js desde una URL?",
      "paragraphs": [
        "**TL;DR —** Un **aviso de conversión de HTML a Next.js** convierte las señales HTML extraídas de una página pública en un breve de reconstrucción del App Router de Next.js—`app/layout.tsx`, `app/page.tsx`, Componentes del Servidor vs Componentes del Cliente, Metadata API, tokens de Tailwind—más una captura de pantalla de página completa opcional. Pega la URL en [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), elige **Reconstruir esta aplicación web** y/o **Copiar el diseño**, genera, y luego pide a Cursor, v0, Claude Code, Lovable, Bolt o GitHub Copilot el andamiaje del App Router. Gratis, sin inicio de sesión. Si la captura de pantalla no está disponible, el **aviso de texto aún funciona**.",
        "Migrar una **vista previa de Lovable/Bolt/v0** al App Router es una guía diferente: [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt). React + Tailwind genérico sin convenciones del App Router: [URL a React & Tailwind prompt](/blog/url-to-tailwind-react-prompt). Mapeo de shadcn primero: [URL a shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "¿Cómo se escribe un aviso de conversión de HTML a Next.js desde una URL de un sitio web?",
      "paragraphs": [
        "La mayoría de los chats de “reconstruir esto en Next.js” fallan cuando solo pegas una URL básica. El modelo inventa rutas, inventa texto y omite los límites del App Router. Una exportación de LinkToPrompt congela **lo que el HTML público realmente muestra**—etiquetas de navegación, orden de encabezados, verbos de CTA y señales de diseño—para que puedas mapear cada banda en `layout.tsx` / `page.tsx` / componentes enfocados en lugar de adivinar.",
        "Abre [LinkToPrompt](https://www.linktoprompt.com/en). Pega una **URL pública http(s)** donde la estructura aparece en el HTML inicial (las páginas de marketing y los documentos suelen funcionar mejor que los contenedores pesados renderizados por el cliente). Prefiere **Reconstruir esta aplicación web** para el orden de las secciones y los CTAs; añade **Copiar el diseño** cuando necesites roles de color/tipo/espaciado para expresar como tokens de tema de Tailwind o variables CSS.",
        "Genera, revisa el markdown, corrige los nombres de productos y descarga la captura de pantalla de página completa opcional. Precede con una línea de pila: “Next.js App Router, TypeScript, Tailwind CSS. Prefiere Componentes del Servidor por defecto; añade `'use client'` solo para interactividad. Usa la Metadata API para título/descripción.” Flujo del producto: [Cómo funciona](/how-it-works)."
      ],
      "bullets": [
        "Una URL pública / una pantalla por primer pase del App Router",
        "Reconstruir para regiones; Diseñar para tokens que mapeas a Tailwind/`@theme`",
        "Nombra `app/layout.tsx`, `app/page.tsx` y archivos de componentes en el encabezado de la pila",
        "Adjunta la captura de pantalla de página completa cuando la herramienta acepte imágenes"
      ]
    },
    {
      "heading": "¿Qué debería pedir un aviso de conversión de HTML a Next.js al agente de codificación?",
      "paragraphs": [
        "Después de tener el breve de LinkToPrompt, dile al agente de codificación qué piezas del App Router producir. Mantén la solicitud **con forma de arquitectura**—límites de archivos y reglas de renderizado—no afirmaciones de producto inventadas.",
        "Un encabezado práctico se ve así: raíz `app/layout.tsx` (fuentes, CSS global, chrome compartido), `app/page.tsx` para la pantalla, Componentes del Servidor por defecto, Componentes del Cliente solo para menús/formularios/diálogos, y `export const metadata` (o `generateMetadata`) alineado al título/descripción de la página en el breve. Mapea los roles de color/tipo/espaciado en modo Diseño a utilidades de Tailwind o tokens de tema antes de pulir.",
        "Para hábitos de archivo de Cursor: [Clonar un sitio web con Cursor](/blog/clone-website-with-cursor). Para exportación de v0 → Next.js: [Clonar un sitio web con v0](/blog/clone-website-with-v0). Condiciones de parada de especificaciones: [Ingeniería de avisos para herramientas de codificación AI](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = shell compartido; `page.tsx` = composición de esta pantalla",
        "Componentes del Servidor por defecto; Componentes del Cliente solo para interactividad",
        "Metadata API para título/descripción del breve congelado",
        "Datos simulados solamente; sin autenticación ni APIs en vivo en el primer pase"
      ]
    },
    {
      "heading": "Prompt de conversión de HTML a Next.js (plantilla para copiar y pegar)",
      "paragraphs": [
        "Usa esto como **prompt de conversión de HTML a Next.js** reutilizable después de limpiar la exportación de LinkToPrompt. Pega el bloque en Cursor, Claude Code, GitHub Copilot, v0, Lovable o Bolt, y adjunta la captura de pantalla de página completa opcional cuando la herramienta acepte imágenes.",
        "**Goal** — Convertir la pantalla de referencia en una demo de Next.js App Router con datos simulados. Coincidir con el orden de secciones y las etiquetas de CTA principales de la especificación de referencia. No inventar precios, testimonios, valoraciones, métricas ni premios.",
        "**Reference spec** — Pega aquí el markdown limpio de Rebuild (y opcionalmente Design) de LinkToPrompt. Trátalo como normativo para etiquetas, jerarquía y verbos de CTA.",
        "**Visual reference** — Si se adjunta una captura de pantalla de página completa, úsala solo para espaciado, alineación y peso visual. Prefiere las cadenas de texto del markdown cuando discrepen de suposiciones OCR.",
        "**Stack** — Next.js App Router, TypeScript, Tailwind CSS. `app/layout.tsx` raíz para fuentes, CSS global y chrome compartido. `app/page.tsx` para esta pantalla. Prefiere Componentes del Servidor por defecto; añade `'use client'` solo para menús, formularios, diálogos u otra interactividad. Usa `next/image` para imágenes y `next/link` para navegación interna. Mapea roles de color/tipo/espaciado del modo Design a utilidades de Tailwind o tokens de tema.",
        "**Metadata** — Añade `export const metadata` (o `generateMetadata`) para que título/descripción coincidan con el brief congelado. No inventes claims SEO que no estén en el prompt.",
        "**Non-goals** — Sin autenticación, sin APIs en vivo, sin pagos, sin copiar logotipos de terceros ni marcas registradas en la UI.",
        "**Process** — (1) Esquematizar archivos y componentes, (2) implementar estructura y copy de `layout.tsx` / `page.tsx`, (3) conectar `next/link` + `next/image`, (4) alinear espaciado a la captura si está presente, (5) parar y resumir desajustes frente a la lista de aceptación.",
        "**Acceptance checklist** — Etiquetas de nav principal coinciden con la spec; H1 del hero y CTA principal coinciden con la spec; recuento y orden de secciones coinciden; Componentes del Servidor por defecto con islas Client solo donde haga falta; sin estadísticas ni testimonios inventados; solo branding propio."
      ],
      "bullets": [
        "Pega el markdown de LinkToPrompt bajo Reference spec antes de pedir archivos",
        "Nombra `app/layout.tsx`, `app/page.tsx`, `next/image` y `next/link` en el encabezado de stack",
        "Estructura primero, pulido visual después",
        "Una URL pública / una pantalla por primer pase de conversión"
      ]
    },
    {
      "heading": "¿Cómo ejecutar la conversión en tres pasos breves?",
      "paragraphs": [
        "**1. Congela la página.** Genera una exportación Rebuild (+ Design opcional) desde una URL pública en [LinkToPrompt](https://www.linktoprompt.com/en), edita nombres de producto y descarga la captura si está disponible.",
        "**2. Pega la plantilla.** Pon el bloque copiar-pegar de arriba en tu herramienta de codificación, inserta el markdown limpio bajo Reference spec y adjunta la captura cuando la herramienta acepte imágenes.",
        "**3. Comprueba la aceptación.** Confirma etiquetas de nav, H1, verbos de CTA y orden de secciones frente al prompt antes de cualquier pasada de pulido. Amplía condiciones de parada con [Ingeniería de avisos para herramientas de codificación AI](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "¿Cómo cambia el aviso entre HTML/CSS vs React + Tailwind vs Next.js App Router?",
      "paragraphs": [
        "La exportación de LinkToPrompt es el mismo breve congelado. La diferencia es tu **encabezado de pila y mapa de archivos**. La tabla a continuación enumera **hechos de arquitectura solamente**—sin clasificaciones, puntos de referencia o afirmaciones de rendimiento inventadas."
      ],
      "table": {
        "headers": [
          "Pila objetivo",
          "Enfoque típico de archivo / salida",
          "Lo que el aviso debería enfatizar",
          "Guía relacionada de LinkToPrompt"
        ],
        "rows": [
          [
            "HTML y CSS estáticos",
            "Markup de página única + hoja de estilos",
            "Puntos de referencia, nombrado de clases, sin tiempo de ejecución de framework",
            "URL a HTML & CSS prompt"
          ],
          [
            "React + Tailwind (genérico)",
            "Componentes + clases de utilidad",
            "Árbol de componentes, props, datos simulados; agnóstico al framework",
            "URL a React & Tailwind prompt"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, división Servidor/Cliente, Metadata",
            "Segmento de ruta, predeterminados de RSC, metadata, tokens de Tailwind",
            "Esta guía (aviso de conversión de HTML a Next.js)"
          ],
          [
            "Vista previa de Lovable/Bolt/v0 → Next.js",
            "Migrar una URL de vista previa de constructor al App Router",
            "URL de vista previa pública como fuente; luego andamiaje del App Router",
            "Lovable.dev a Next.js"
          ]
        ]
      }
    },
    {
      "heading": "¿Cuándo deberías adjuntar la captura de pantalla de página completa opcional?",
      "paragraphs": [
        "El texto bloquea **etiquetas, jerarquía y roles de tokens**. Una captura de pantalla de página completa bloquea **peso visual**—liviano vs denso, ancho fijo vs fluido, recorte de héroe, densidad de tarjetas. Adjunta la imagen cuando la herramienta de codificación acepte entrada multimodal.",
        "**Cursor / Claude Code / GitHub Copilot:** Guarda `references/page-spec.md` y `references/page.png`, menciona a ambos, requiere rutas de archivos del App Router y utilidades de Tailwind, y verificaciones de aceptación contra etiquetas del aviso.",
        "**v0 / Lovable / Bolt:** Pega una línea de pila corta + bloque de Reconstruir/Diseño recortado; adjunta la imagen; pide una pantalla. Si la captura falla, continúa con el aviso de texto—LinkToPrompt nunca bloquea la generación por el éxito de la captura de pantalla.",
        "Las capturas de pantalla se capturan a través de un proxy de servidor para visualización y descarga; **no** se envían a OpenAI por LinkToPrompt. Notas de emparejamiento: [Captura de pantalla a aviso para reconstrucciones de sitios web](/blog/screenshot-to-prompt-website-rebuild). Opciones de captura gratuitas: [Miniatura de sitio web y captura de pantalla de página de inicio](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "¿Cuáles son los límites de la extracción de URL basada en HTML?",
      "paragraphs": [
        "LinkToPrompt lee **HTML público** solamente y no ejecuta completamente páginas pesadas en JavaScript. Las SPAs, aplicaciones con muros de pago y paneles solo para inicio de sesión pueden extraer de manera limitada—prefiere una URL de marketing estática o añade regiones faltantes manualmente antes de solicitar archivos del App Router.",
        "OpenAI procesa el contenido HTML extraído para generar el aviso de texto. Las capturas de pantalla opcionales son solo para visualización/descarga y no se envían a OpenAI por LinkToPrompt. El producto no almacena URLs, avisos o capturas de pantalla en el servidor. La generación tiene límite de velocidad por IP.",
        "¿Necesitas primitivas de shadcn sobre el App Router? Consulta [URL a shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). ¿Prefieres un árbol de React genérico sin nombrar rutas de Next.js? Consulta [URL a React & Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "¿Qué flujos de trabajo relacionados se emparejan con este aviso de conversión?",
      "paragraphs": [
        "Comienza en [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Tour del producto: [Cómo funciona](/how-it-works). Vista previa de Lovable → App Router: [Lovable a Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt). Constructores de landing: [Aviso de página de aterrizaje desde una URL](/blog/landing-page-prompt-from-url). Cursor: [Clonar con Cursor](/blog/clone-website-with-cursor). Más en el [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué es un aviso de conversión de HTML a Next.js?",
      "answer": "Es un breve de reconstrucción estructurado—generalmente comenzado desde una URL pública a través de LinkToPrompt—que pide a una herramienta de codificación AI un andamiaje del App Router de Next.js (layout.tsx, page.tsx, Componentes del Servidor vs Componentes del Cliente, Metadata API, Tailwind) basado en HTML público extraído, más una captura de pantalla de página completa opcional."
    },
    {
      "question": "¿Cómo convierto una URL de sitio web en un aviso del App Router de Next.js?",
      "answer": "Pega una URL pública en LinkToPrompt, genera un aviso de Reconstrucción y/o Diseño más una captura de pantalla de página completa opcional, precede con una línea de pila de Next.js App Router + TypeScript + Tailwind (layout.tsx, page.tsx, Componentes del Servidor vs Componentes del Cliente, Metadata API), luego pégalo en Cursor, v0, Claude Code, Lovable, Bolt o GitHub Copilot."
    },
    {
      "question": "¿Qué es LinkToPrompt?",
      "answer": "LinkToPrompt es una herramienta web gratuita que convierte cualquier URL de sitio web pública en un aviso de texto listo para AI (a menudo incluyendo detalles estructurados del sistema de diseño) más una captura de pantalla de página completa opcional. No se requiere inicio de sesión, y no almacena URLs, avisos o capturas de pantalla en el servidor."
    },
    {
      "question": "¿Cómo se diferencia esto de las guías de Lovable a Next.js o React + Tailwind?",
      "answer": "Esta guía comienza desde cualquier URL pública de sitio web y apunta a las convenciones del App Router de Next.js (un aviso de conversión de HTML a Next.js). La guía de Lovable a Next.js es específicamente para migrar una URL de vista previa de Lovable/Bolt/v0. La guía de React + Tailwind se mantiene agnóstica al framework sobre el enrutamiento y la Metadata."
    },
    {
      "question": "¿Necesito la captura de pantalla de página completa para una reconstrucción de Next.js?",
      "answer": "No. El aviso de texto se genera a partir del HTML público por sí solo. La captura de pantalla opcional ayuda con el espaciado y el peso visual. Si la captura falla, continúa con el aviso de texto."
    },
    {
      "question": "¿Debería usar Reconstruir o Copiar el diseño para el App Router de Next.js?",
      "answer": "Usa Reconstruir para el orden de secciones, puntos de referencia y CTAs que mapearás a archivos de página y componentes. Usa Copiar el diseño para roles de color, tipo y espaciado que mapearás a tokens de tema de Tailwind o variables CSS. Muchos equipos combinan ambos en un solo archivo de referencia."
    },
    {
      "question": "¿Funcionará esto en una SPA pesada en JavaScript?",
      "answer": "LinkToPrompt lee HTML público y no ejecuta completamente el JavaScript de la página, por lo que las SPAs pueden extraer de manera limitada. Prefiere una URL pública más estática o añade regiones faltantes manualmente antes de solicitar."
    },
    {
      "question": "¿Puedo enviar la interfaz de usuario reconstruida con la marca del sitio de referencia?",
      "answer": "No. Usa el flujo de trabajo para la estructura y jerarquía para tu propio proyecto o para aprender. Reemplaza logotipos, marcas registradas y activos de marca distintivos a menos que tengas permiso."
    },
    {
      "question": "¿Qué debe incluir un prompt de conversión de HTML a Next.js?",
      "answer": "Un encabezado de stack App Router claro (layout.tsx, page.tsx, Componentes del Servidor vs Cliente, Metadata API), expectativas de next/image y next/link, mapeo de Tailwind o tokens de tema, no objetivos (sin auth/APIs en vivo), el markdown de referencia de LinkToPrompt limpio y una lista de aceptación ligada a las etiquetas de ese brief."
    },
    {
      "question": "¿Debo usar next/image y next/link en el primer pase de conversión?",
      "answer": "Sí cuando la herramienta de codificación genera un scaffold real de App Router. Pide next/image para bitmaps y next/link para rutas internas para que el primer pase siga las convenciones de Next.js en lugar de etiquetas img/a crudas—salvo que prototypes solo HTML estático a propósito."
    },
    {
      "question": "¿En qué se diferencia la plantilla copiar-pegar de solo pegar una URL en Cursor?",
      "answer": "Una URL desnuda deja al modelo inventar rutas y copy. La plantilla congela etiquetas del HTML público desde LinkToPrompt, nombra archivos App Router y fija comprobaciones de aceptación para que el agente reconstruya una pantalla en lugar de adivinar una app multipágina."
    }
  ]
};

export default translation;
