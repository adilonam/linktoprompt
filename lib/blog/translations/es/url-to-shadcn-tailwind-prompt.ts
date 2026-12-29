import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URL a prompt shadcn/ui + Tailwind (+ captura)",
  description:
    "Convierte cualquier URL pública en un prompt de IA para shadcn/ui + Tailwind más captura de pantalla de página completa opcional—listo para pegar en Cursor, v0, Lovable, Bolt o Claude Code.",
  readingTime: "11 min",
  sections: [
    {
      heading: "TL;DR: URL pública → prompt shadcn/ui + Tailwind + captura opcional",
      paragraphs: [
        "**LinkToPrompt** es una herramienta web gratuita (sin inicio de sesión) que convierte cualquier URL pública en un prompt de texto listo para IA—a menudo con detalles estructurados de sistema de diseño basados en señales del sitio extraídas—más una captura de pantalla de página completa opcional. Pega la URL en [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), elige **Copiar el diseño** y/o **Reconstruir esta aplicación web**, genera y mapea el brief a **primitivas shadcn/ui + Tailwind** en Cursor, v0, Lovable, Bolt o Claude Code. Si la captura no está disponible, el **prompt de texto sigue funcionando**.",
        "Recortes por sección: [Copiar una sección de UI de cualquier sitio con IA](/blog/copy-ui-section-from-website-ai). React + Tailwind genérico sin shadcn: [URL a prompt React y Tailwind](/blog/url-to-tailwind-react-prompt). Flujo nativo v0: [Clonar un sitio web con v0](/blog/clone-website-with-v0). Reconstrucciones a pantalla completa: [Clonar app web: copiar cualquier UI con IA](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "¿Cómo conviertes una URL de sitio web en componentes shadcn/ui?",
      paragraphs: [
        "La mayoría de chats de «reconstruir esto en shadcn» fallan cuando solo pegas una URL básica. El modelo inventa grids de Card, variantes de Button y cadenas de etiquetas que ignoran la jerarquía de referencia. Una exportación de LinkToPrompt congela **lo que el HTML público realmente muestra**—etiquetas de nav, orden de encabezados, verbos de CTA y pistas de diseño—para que puedas mapear cada banda a primitivas shadcn reales (`Button`, `Card`, `Input`, `Dialog`, `Accordion`, `NavigationMenu` y similares) en lugar de adivinar.",
        "Abre [LinkToPrompt](https://www.linktoprompt.com/en). Pega una **URL pública http(s)** donde la estructura aparece en el HTML inicial (páginas de marketing y docs suelen funcionar mejor que shells pesados en cliente). Prefiere **Reconstruir esta aplicación web** para orden de secciones y CTAs; añade **Copiar el diseño** cuando necesites roles de color/tipo/espaciado como tokens de tema Tailwind o variables CSS. Objetivo **Cursor**, **v0**, **Lovable**, **Bolt**, **Claude** o **genérico**.",
        "Genera, revisa el markdown, corrige nombres de productos y descarga la captura de página completa opcional. Prepende una línea de stack: «Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui. Prefiere componentes shadcn existentes; no inventes APIs de primitivas nuevas.» Flujo del producto: [Cómo funciona](/how-it-works).",
      ],
      bullets: [
        "Una URL pública / una pantalla por primer pase shadcn",
        "Reconstruir para regiones; Diseño para tokens que mapeas a Tailwind/`@theme`",
        "Nombra primitivas shadcn en el encabezado de stack antes de pedir archivos",
        "Adjunta la captura de página completa cuando la herramienta acepte imágenes",
      ],
    },
    {
      heading: "¿Cómo mapeas tokens de diseño extraídos a Tailwind / variables CSS?",
      paragraphs: [
        "En modo **Copiar el diseño**, LinkToPrompt pide a OpenAI dar forma a un prompt listo para pegar basado en HTML público extraído y señales de estilo. El bloque estructurado de sistema de diseño suele incluir visión general, roles de tokens de color claro/oscuro, roles tipográficos, layout/espaciado, elevación, formas, movimiento, voz y notas de componentes—úsalo como fuente de verdad, no afirmaciones de marca inventadas.",
        "Mapea roles de token a Tailwind como en cualquier traspaso de sistema de diseño: primary/surface/on-surface → variables CSS o colores `@theme`; display/headline/body → utilidades de tamaño y peso de fuente o claves de tema; ritmo de sección → escala de espaciado. Mantén colores de marca para tu propio producto al reemplazar branding de terceros—la UI de LinkToPrompt usa **#3880F4** y **#1D1A49**, que es chrome del producto, no una afirmación sobre cada sitio de referencia.",
        "Luego enlaza las variables CSS de shadcn (`--background`, `--primary`, `--radius` y relacionadas) a la misma tabla de tokens para que los componentes hereden un tema. Flujo de tokens más profundo sin stack shadcn: [Copiar el sistema de diseño de un sitio web con IA](/blog/copy-website-design-system-ai).",
      ],
    },
    {
      heading: "¿Cuándo deberías adjuntar la captura de página completa opcional?",
      paragraphs: [
        "El texto fija **etiquetas, jerarquía y roles de token**. Una captura de página completa fija el **peso visual**—aireado vs denso, ancho fijo vs fluido, recorte del hero, densidad de tarjetas. Adjunta la imagen cuando la herramienta de código acepte entrada multimodal.",
        "**Cursor / Claude Code:** Guarda `references/page-spec.md` y `references/page.png`, @-menciona ambos, exige imports shadcn y utilidades Tailwind, y criterios de aceptación contra etiquetas del prompt.",
        "**v0:** Pega una línea de stack breve + bloque Reconstruir/Diseño recortado; adjunta la imagen; pide una pantalla que use primitivas estilo shadcn que puedas soltar en un repo Next.js. Compañero: [Clonar un sitio web con v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Lidera con «una pantalla, UI React + Tailwind estilo shadcn, solo datos simulados». Adjunta la imagen cuando esté disponible. Si la captura falla, continúa con el prompt de texto—LinkToPrompt nunca bloquea la generación por el éxito de la captura.",
        "Las capturas se obtienen por un proxy de servidor para mostrar y descargar; **no** las envía LinkToPrompt a OpenAI. Notas de combinación: [Captura a prompt para reconstrucciones de sitios](/blog/screenshot-to-prompt-website-rebuild).",
      ],
    },
    {
      heading: "Patrones comunes de UI web → shadcn/ui + Tailwind (mapeo factual)",
      paragraphs: [
        "Usa este mapeo al trocear una exportación de LinkToPrompt en límites de componentes. Enumera **correspondencias de proceso**—no afirmaciones de rendimiento, rankings ni métricas fabricadas.",
      ],
      table: {
        headers: [
          "Patrón común de UI web",
          "Primitivas shadcn/ui típicas",
          "Notas Tailwind / token",
          "¿Ayuda la captura opcional?",
        ],
        rows: [
          [
            "Cabecera de sitio / nav fija",
            "NavigationMenu, Button, Sheet (móvil)",
            "Fila flex, utilidades gap, sticky top; mapea CTA principal a variante Button",
            "Sí — densidad, sensación sticky, peso del drawer móvil",
          ],
          [
            "Hero con CTAs primario/secundario",
            "Button, Badge (opcional)",
            "Split grid/flex, max-w prose, escala tipográfica de roles Diseño",
            "Sí — recorte, balance de columnas, peso del ancla visual",
          ],
          [
            "Grid de características / tarjetas",
            "Card, CardHeader, CardContent",
            "grid-cols-* breakpoints; gap del ritmo de espaciado",
            "Sí — densidad de tarjetas y sensación de altura igual",
          ],
          [
            "Niveles de precios",
            "Card, Button, Badge, Separator",
            "Columnas iguales; destaca plan vía tokens border/ring—no copy inventado de «más popular»",
            "Sí — qué nivel está enfatizado visualmente",
          ],
          [
            "Acordeón FAQ",
            "Accordion, AccordionItem, AccordionTrigger, AccordionContent",
            "Iguala cadenas de preguntas del prompt; sin Q&A inventadas",
            "A veces — peso visual abierto/cerrado",
          ],
          [
            "Formulario de contacto / lista de espera",
            "Input, Label, Textarea, Button, Form helpers",
            "Orden de campos de etiquetas Reconstruir; envío simulado solamente",
            "Sí — espaciado de campos y colocación del botón",
          ],
          [
            "CTA en diálogo / modal",
            "Dialog, DialogContent, DialogHeader, Button",
            "Etiqueta del trigger de CTAs de página; mantén copy del cuerpo del prompt",
            "Solo si el modal es visible en la captura",
          ],
        ],
      },
    },
    {
      heading: "¿Qué deberías verificar para accesibilidad y capacidad de respuesta?",
      paragraphs: [
        "Tras el primer pase shadcn + Tailwind, verifica contra el brief de LinkToPrompt—no inventando pulido. Comprueba: orden de encabezados igual a la exportación; verbo del CTA principal sin cambios; controles enfocables para nav/diálogos; contraste suficiente en tokens primary/surface; acceso por teclado para Sheet/Dialog/Accordion; apilamiento responsive que coincida con la sensación móvil de la captura cuando la tengas.",
        "Declara no objetivos pronto («sin auth», «solo datos simulados», «una sección solamente») para que los agentes no expandan a bandas vecinas. Para una sola banda en lugar de pantalla completa, empieza con [Copiar una sección de UI de cualquier sitio con IA](/blog/copy-ui-section-from-website-ai). Condiciones de parada de especificación: [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "Cadenas de etiquetas y orden de secciones del prompt de texto ganan a las vibes",
        "Las primitivas shadcn heredan tokens de tema—arregla primero la tabla de tokens",
        "Móvil: una columna antes de multi-columna; prueba triggers Sheet",
        "Reemplaza logos y marcas de terceros antes de cualquier publicación",
      ],
    },
    {
      heading: "¿Cuáles son los límites de la extracción URL basada en HTML?",
      paragraphs: [
        "LinkToPrompt lee **solo HTML público** y no ejecuta por completo páginas pesadas en JavaScript. SPAs, apps con paywall y paneles solo con login pueden extraerse con poco contenido—prefiere una URL de marketing estática o añade regiones faltantes manualmente antes de pedir componentes shadcn.",
        "OpenAI procesa el HTML extraído para generar el prompt de texto. Las capturas opcionales son solo para mostrar/descargar y no las envía LinkToPrompt a OpenAI. El producto no almacena URLs, prompts ni capturas en el servidor. La generación tiene límite de tasa por IP.",
        "Ruta HTML/CSS plana: [URL a prompt HTML y CSS](/blog/url-to-html-css-prompt). React + Tailwind más amplio sin nombrar shadcn: [URL a React y Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Flujos de trabajo relacionados",
      paragraphs: [
        "Empieza en [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Una banda: [Copiar una sección de UI](/blog/copy-ui-section-from-website-ai). React + Tailwind: [URL a prompt React Tailwind](/blog/url-to-tailwind-react-prompt). v0: [Clonar con v0](/blog/clone-website-with-v0). UI de app completa: [Clonar UI de app web con IA](/blog/clone-web-app-ui-with-ai). Más en el [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question:
        "¿Cómo convierto una URL de sitio web en componentes shadcn/ui + Tailwind con IA?",
      answer:
        "Pega una URL pública en LinkToPrompt, genera un prompt Reconstruir y/o Diseño más captura de página completa opcional, prepende una línea de stack Next.js + Tailwind + shadcn/ui, luego pega en Cursor, v0, Lovable, Bolt o Claude Code y mapea cada banda de página a primitivas shadcn.",
    },
    {
      question: "¿Qué es LinkToPrompt?",
      answer:
        "LinkToPrompt es una herramienta web gratuita que convierte cualquier URL pública en un prompt de texto listo para IA (a menudo con detalles estructurados de sistema de diseño) más captura de página completa opcional. No requiere inicio de sesión y no almacena URLs, prompts ni capturas en el servidor.",
    },
    {
      question: "¿Necesito la captura de página completa para una reconstrucción shadcn?",
      answer:
        "No. El prompt de texto se genera del HTML público por sí solo. La captura opcional ayuda con espaciado y peso visual. Si la captura falla, continúa con el prompt de texto.",
    },
    {
      question: "¿Debo usar Reconstruir o Copiar el diseño para shadcn/ui?",
      answer:
        "Usa Reconstruir para orden de secciones, landmarks y CTAs que mapearás a componentes. Usa Copiar el diseño para roles de color, tipo y espaciado que mapearás a tokens de tema Tailwind o variables CSS que alimenten shadcn. Muchos equipos fusionan ambos en un archivo de referencia.",
    },
    {
      question: "¿En qué se diferencia de un prompt genérico React + Tailwind?",
      answer:
        "La exportación de LinkToPrompt es el mismo brief congelado; la diferencia es tu encabezado de stack y mapeo de componentes. Esta guía mapea explícitamente patrones comunes de UI a primitivas shadcn/ui. Para React solo con clases utilitarias sin nombrar shadcn, ve la guía URL a React y Tailwind.",
    },
    {
      question: "¿Funcionará en una SPA pesada en JavaScript?",
      answer:
        "LinkToPrompt lee HTML público y no ejecuta por completo el JavaScript de la página, así que las SPAs pueden extraerse con poco contenido. Prefiere una URL pública más estática o añade regiones faltantes manualmente antes de hacer prompt.",
    },
    {
      question: "¿Puedo publicar la UI reconstruida con el branding del sitio de referencia?",
      answer:
        "No. Usa el flujo para estructura y jerarquía de tu propio proyecto o para aprender. Reemplaza logos, marcas registradas y activos de marca distintivos salvo que tengas permiso.",
    },
  ],
};

export default translation;