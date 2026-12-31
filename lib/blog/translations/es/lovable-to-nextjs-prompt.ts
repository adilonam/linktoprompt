import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de conversión de Lovable.dev a Next.js",
  "description": "Prompt de conversión de Lovable.dev a Next.js desde una URL pública de vista previa: Markdown listo para IA + captura de página completa opcional, luego andamiaje App Router en Cursor.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Respuesta breve: prompt de conversión de Lovable.dev a Next.js desde una URL pública",
      "paragraphs": [
        "**Respuesta breve:** Un **prompt de conversión de Lovable.dev a Next.js** (misma idea para un **prompt de conversión de Lovable a Next.js**, o Bolt/v0) empieza pegando la **URL pública de vista previa desplegada** en [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)). Obtienes Markdown listo para IA que describe la página visible, más una **captura de pantalla de página completa opcional**. Pega ese briefing en Cursor, Claude Code u otro agente y pide un andamiaje de **Next.js App Router** + Tailwind.",
        "No es un exportador del código fuente de Lovable/Bolt/v0. LinkToPrompt lee **HTML público**, construye un briefing estructurado y deja la generación de código a tu agente. Si la captura no está disponible, el **prompt de texto sigue funcionando**. Sibling Bolt: [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt).",
        "En la otra dirección—alimentar una URL de competidor o marketing en Lovable/Bolt/v0—está en [Sitio web a prompt de Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Para hábitos de archivos en Cursor, consulta [Prompt de clonación con Cursor](/blog/clone-website-with-cursor). ¿Prefieres el chat de Gemini o AI Studio en lugar de un agente del IDE? Consulta [Clonar un sitio web con Gemini](/blog/clone-website-with-gemini). Disciplina de especificación tras la exportación: [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools). ¿Modernizar primero tu sitio en vivo? Consulta [Rediseña tu sitio web con IA](/blog/redesign-website-with-ai-prompt). Para un esqueleto reutilizable, consulta [Prompt de clonación de aplicación web: plantilla para copiar y pegar](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Cuándo ayuda este flujo de trabajo",
      "paragraphs": [
        "Los equipos suelen prototipar en Lovable, Bolt o v0 y luego quieren un **repositorio que posean**: rutas del App Router, componentes compartidos, CI y control de despliegue en Vercel u otro sitio. Los botones de exportación y las opciones de «descargar código» varían según el constructor y el plan; un **prompt con forma de página congelado** sigue ayudando incluso cuando ya tienes algunos archivos generados.",
        "Usa este camino cuando te importe **coincidir con la vista previa en vivo**—orden de secciones, etiquetas, CTAs y pistas de diseño—dentro de un código Next.js nuevo o existente. Omítelo si solo necesitas una demo puntual que permanezca dentro del constructor."
      ],
      "bullets": [
        "Tienes una URL pública de vista previa de Lovable/Bolt/v0",
        "Quieres Next.js App Router + Tailwind como pila objetivo",
        "Editarás el prompt antes de pedir a un agente que escriba archivos",
        "Aceptas que backends, auth y lógica JS oculta quedan fuera de alcance"
      ]
    },
    {
      "heading": "Paso a paso: de la URL desplegada al andamiaje Next.js",
      "paragraphs": [
        "**1. Publica o abre la vista previa.** Usa una URL pública http(s) donde el texto importante aparezca sin inicio de sesión. Los espacios de trabajo privados y localhost quedan fuera del alcance de LinkToPrompt.",
        "**2. Genera el prompt.** Abre [/#tool](/#tool), pega la URL, elige **Reconstruir esta aplicación web**, pon la herramienta objetivo en **Cursor** (o **generic**), y deja activada la captura opcional si planeas adjuntar una imagen. Genera y revisa el markdown por copy del hero ausente, etiquetas de navegación incorrectas o pies ruidosos.",
        "**3. Edita para Next.js.** Antepón un bloque de pila corto: «Next.js App Router, TypeScript, Tailwind CSS. Crea `app/page.tsx` y componentes enfocados bajo `components/`. Solo datos simulados; sin auth; sin APIs en vivo.» Mantén nombres de componente funcionales (`Hero`, `PricingCard`) y enumera los no objetivos explícitamente.",
        "**4. Genera el andamiaje en tu agente.** En Cursor o Claude Code, crea o abre un repositorio vacío de Next.js App Router. Pega el prompt limpiado (y adjunta la captura cuando la herramienta acepte imágenes). Pide primero un plan: rutas, componentes y fixtures simulados—luego la implementación.",
        "**5. Itera con diffs.** Compara etiquetas de navegación y verbos de CTA con el prompt. Responde con desajustes de checklist («La cuadrícula de funciones son tres tarjetas, no cuatro») en lugar de «acércalo más». Estructura primero; pulido visual después frente a la captura."
      ],
      "bullets": [
        "Una pantalla o landing por primer pase",
        "Markdown editado en el repositorio (por ejemplo `reference/lovable-preview.md`)",
        "Captura opcional; el prompt de texto es obligatorio",
        "Criterios de aceptación antes de pasadas de pulido"
      ]
    },
    {
      "heading": "Estructura de prompt de ejemplo (tras LinkToPrompt)",
      "paragraphs": [
        "Tras generar y recortar la exportación, busca un briefing que tu agente pueda @-mencionar como un solo archivo. Una forma práctica:"
      ],
      "bullets": [
        "Objetivo: Reconstruir esta vista previa pública como Next.js App Router + Tailwind; solo datos simulados",
        "Pila: TypeScript, directorio app/, server components por defecto, client solo donde haga falta",
        "No objetivos: auth, pagos, APIs reales, CMS, animación pixel-perfect",
        "Referencia: pega las secciones de reconstrucción de LinkToPrompt (nav, hero, bandas, CTAs, footer)",
        "Tokens: colores primario/secundario y familias tipográficas si aparecen; si no, anota desconocidos",
        "Aceptación: el orden de secciones coincide; las cadenas del H1 y del CTA principal coinciden; sin estadísticas inventadas"
      ]
    },
    {
      "heading": "Mantener componentes y Tailwind razonables",
      "paragraphs": [
        "Pide al agente **mapear regiones a componentes** antes de volcar un único `page.tsx` enorme. Header, hero, cuadrícula de funciones, precios, FAQ y footer merecen cada uno un archivo. Botones y tarjetas compartidos van en `components/ui` o similar.",
        "Prefiere **Tailwind de utilidad** que refleje pistas de espaciado del prompt y la captura antes que inventar un segundo sistema de diseño. Si necesitas tokens extraídos con más cuidado, ejecuta el modo Design en la misma URL y pega solo el bloque de color/tipo—consulta [Copia el sistema de diseño de un sitio web con IA](/blog/copy-website-design-system-ai).",
        "Cuando el constructor usó diseños de tarjeta genéricos, nombra props desde las cadenas de referencia (`title`, `description`, `ctaLabel`) para que las clases Tailwind sigan ligadas a contenido real, no latín placeholder que luego olvides sustituir."
      ]
    },
    {
      "heading": "Límites honestos",
      "paragraphs": [
        "LinkToPrompt describe la **página pública visible**. **No** exporta el código fuente del proyecto Lovable/Bolt/v0, server actions, esquemas de base de datos ni configuración propietaria del constructor. **No** ejecuta por completo shells pesados en JavaScript; las SPAs pueden extraerse con poco contenido—prefiere una URL de marketing o docs, o añade regiones faltantes a mano.",
        "La captura de página completa opcional es solo anclaje visual. Las capturas **no** se envían a OpenAI por LinkToPrompt; OpenAI procesa el contenido HTML extraído para el prompt de texto. LinkToPrompt no almacena URLs, prompts ni capturas en el servidor.",
        "Siguen aplicando derechos de autor, marcas y trade dress. Reconstruye con tu propia identidad de producto salvo que tengas derechos sobre la UI y el copy de referencia."
      ]
    },
    {
      "heading": "Flujos relacionados",
      "paragraphs": [
        "Empieza la conversión desde [la herramienta de la página de inicio](/#tool). Para pasos de pegado orientados al constructor, consulta [Prompt de Lovable, Bolt y v0 desde cualquier sitio web](/blog/website-to-lovable-bolt-v0-prompt). Para clonación de UI multi-herramienta, consulta [Prompt de clonación de aplicación web: copia cualquier UI con IA](/blog/clone-web-app-ui-with-ai).",
        "Rutas con agentes: [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Disciplina de especificación: [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools). Desglose de estructura: [Cómo hacer ingeniería inversa de un sitio web con IA](/blog/reverse-engineer-website-with-ai). Explora el [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué es un prompt de conversión de Lovable.dev a Next.js?",
      "answer": "Es un briefing en Markdown listo para IA de una página de vista previa pública de Lovable (o Bolt/v0)—generado pegando la URL en vivo en LinkToPrompt—más una captura de página completa opcional. Pegas ese briefing en Cursor u otro agente y pides generar Next.js App Router + Tailwind. No es una descarga del código fuente privado del constructor."
    },
    {
      "question": "¿Cómo obtengo un prompt de conversión de Lovable a Next.js?",
      "answer": "Publica o abre la URL de vista previa pública, pégala en LinkToPrompt en modo Rebuild, descarga o copia el Markdown, antepone una línea de pila Next.js App Router + TypeScript + Tailwind, luego pega en Cursor (o Claude Code) y pide un plan antes de los archivos."
    },
    {
      "question": "¿Puede LinkToPrompt exportar mi código fuente de Lovable o Bolt?",
      "answer": "No. Obtiene HTML público y genera un prompt de texto listo para IA (más una captura de página completa opcional). Tu agente de codificación usa ese briefing para generar Next.js—no recibe los archivos privados del proyecto del constructor."
    },
    {
      "question": "¿Tiene que funcionar la captura para convertir a Next.js?",
      "answer": "No. El prompt de texto se genera por sí solo. Adjunta la captura de página completa cuando esté disponible para espaciado y peso visual; si la captura falla, continúa con el markdown y anota tú las brechas visuales."
    },
    {
      "question": "¿Qué modo de LinkToPrompt debo usar?",
      "answer": "Usa Rebuild para estructura de secciones, CTAs y regiones de componentes orientadas a Next.js. Usa Design cuando sobre todo necesites colores, tipo y espaciado. Muchas conversiones ejecutan Rebuild primero y luego pegan un extracto corto de Design para tokens."
    },
    {
      "question": "¿Esto recreará auth, bases de datos o rutas API de Lovable?",
      "answer": "No. El prompt describe lo visible en la página pública. Enumera no objetivos (sin auth, solo datos simulados) para que el agente no invente medio backend. Conecta datos reales en una pasada posterior."
    },
    {
      "question": "¿Funciona también con vistas previas de Bolt.new y v0?",
      "answer": "Sí. Cualquier URL de vista previa pública se puede pegar igual. Indica Next.js App Router como pila objetivo en el prompt editado sin importar qué constructor alojó la vista previa."
    }
  ]
};

export default translation;
