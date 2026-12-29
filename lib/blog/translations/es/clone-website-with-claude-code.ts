import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Cómo clonar un sitio web con Claude Code (+ captura de pantalla)",
  "description": "Cómo clonar un sitio web con Claude Code: pega una URL pública para obtener un prompt de IA + captura de pantalla de página completa opcional, guarda ambos en el repo y reconstruye una pantalla.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "TL;DR: cómo clonar un sitio web con Claude Code (URL → prompt + captura)",
      "paragraphs": [
        "**TL;DR —** Para **clonar un sitio web con Claude Code**, pega una **URL pública http(s)** en [LinkToPrompt](https://www.linktoprompt.com/) / [la herramienta de la página de inicio](/#tool), elige **Rebuild** (o **Design**), define el objetivo **Claude** o **Generic**, y genera un prompt de texto listo para IA más una **captura de pantalla de página completa opcional**. Guarda ambos en el repo, informa a Claude Code con rutas de archivo y no objetivos, y luego reconstruye una pantalla para tu propio producto. Pedirle a Claude Code que “clone este sitio web” desde una URL desnuda a menudo se estanca: el agente puede no obtener la página en vivo como esperas, o inventar diseño y textos. Si la imagen no está disponible, **el prompt de texto sigue funcionando**. LinkToPrompt **no** envía las capturas a OpenAI.",
        "Un camino más claro es **URL → prompt estructurado (+ captura de página completa opcional) → Claude Code**, para que el modelo reciba etiquetas fijas, orden de secciones y señales visuales antes de editar tu repo. Visión general de la marca: [¿Qué es LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Esta guía es para **Claude Code**. Para menciones @ de archivos en Cursor, consulta [Cómo clonar un sitio web con Cursor](/blog/clone-website-with-cursor). Para el modo agente de GitHub Copilot, consulta [Cómo clonar un sitio web con GitHub Copilot](/blog/clone-website-with-github-copilot). Para Windsurf Cascade o Replit Agent, consulta [Clonar un sitio web con Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Para un briefing de stack React + Tailwind, consulta [URL de sitio web a código React y Tailwind](/blog/url-to-tailwind-react-prompt). Para un esqueleto reutilizable, consulta [Prompt de clonación de aplicación web: plantilla para copiar y pegar](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Copyright y alcance: reconstruir el diseño, no los activos de marca",
      "paragraphs": [
        "Trata la referencia como **inspiración para la estructura**—orden de secciones, jerarquía y patrones de interacción—para tu propio producto. No publiques los logotipos, marcas, ilustraciones propietarias ni afirmaciones de marketing literales de otra empresa como si fueran tuyos.",
        "En la práctica: sustituye nombres de marca y textos de CTA del producto por los tuyos; mantén activos de terceros fuera de producción; y usa datos simulados en lugar de extraer contenido privado o autenticado. LinkToPrompt solo lee **HTML público** y no otorga derechos para reutilizar el sitio de referencia.",
        "Si estás aprendiendo sistemas de diseño, reconstruye una pantalla a la vez y documenta lo que cambiaste. Ese hábito también evita que los agentes entren en modo “clon pixel-perfect” cuando solo necesitabas una composición inicial."
      ],
      "bullets": [
        "Reconstruir diseño y arquitectura de información para tu proyecto",
        "Sustituir tu branding, textos e imágenes antes de publicar",
        "Omitir páginas con paywall, solo login o no públicas",
        "Una URL pública por primera pasada del agente"
      ]
    },
    {
      "heading": "Paso a paso: URL a prompt + captura para Claude Code",
      "paragraphs": [
        "**1. Elige una pantalla pública.** Elige una página de marketing, de documentación o una landing simple donde los encabezados y CTAs aparezcan en el HTML inicial. Los shells muy renderizados en el cliente pueden extraerse de forma escasa porque LinkToPrompt no ejecuta completamente el JavaScript de la página.",
        "**2. Genera en LinkToPrompt.** Abre [/#tool](/#tool). Modo: **Rebuild this web app** para regiones y CTAs, o **Copy the design** para colores y tipografía. Objetivo: **Claude** o **Generic**. Mantén la captura opcional activada si planeas adjuntar una imagen en Claude Code.",
        "**3. Edita el markdown.** Corrige nombres de producto, recorta líneas ruidosas de pie/legal, añade restricciones de stack (“Next.js App Router, TypeScript, Tailwind”) y lista **no objetivos** (sin auth, solo datos simulados). Guarda como `references/page-spec.md` en tu repo.",
        "**4. Guarda la captura cuando aparezca.** Descarga la imagen de página completa (por ejemplo `references/page.png`). Si la captura falla, continúa con el prompt de texto y anota tú mismo las incógnitas visuales—la generación del prompt no depende de la captura.",
        "**5. Informa a Claude Code.** Adjunta o pega el markdown (y la imagen cuando la herramienta acepte imágenes). Pide un plan breve que mapee regiones a archivos y luego implementa. Estructura primero, pulido después."
      ],
      "bullets": [
        "Markdown editado en git supera un pegado único en el chat",
        "No objetivos explícitos evitan backends sorpresa",
        "Comprobaciones de aceptación ligadas a cadenas del prompt",
        "Captura opcional; el texto es la entrega principal"
      ]
    },
    {
      "heading": "Plantilla de prompt para copiar y pegar en Claude Code",
      "paragraphs": [
        "Pega este bloque después de tu exportación limpia de LinkToPrompt (o fusiona la exportación bajo el encabezado “Reference spec”). Ajusta rutas y stack a tu repo.",
        "**Objetivo** — Reconstruir la única pantalla de referencia como demo estática con datos simulados para mi producto. Coincidir con el orden de secciones y las etiquetas del CTA principal de la especificación de referencia. No inventar precios, testimonios, valoraciones, métricas ni premios.",
        "**Especificación de referencia** — Pega aquí el markdown de LinkToPrompt Rebuild (y Design token opcional). Trátalo como normativo para etiquetas y jerarquía.",
        "**Referencia visual** — Si `references/page.png` está adjunta, úsala solo para espaciado, alineación y peso visual. Prefiere las cadenas de texto del markdown cuando discrepen de suposiciones OCR.",
        "**Archivos a crear o actualizar** — Lista rutas concretas (ejemplo: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`). Prefiere componentes pequeños por banda visual.",
        "**Stack** — Indica framework, lenguaje, estilos y gestor de paquetes. Ejemplo: Next.js App Router, TypeScript, Tailwind CSS, pnpm.",
        "**No objetivos** — Sin autenticación, sin APIs en vivo, sin pagos, sin copiar logotipos de terceros ni marcas registradas en la UI.",
        "**Proceso** — (1) Esbozar componentes y props, (2) implementar estructura y textos, (3) alinear espaciado con la captura si está presente, (4) detenerse y resumir desajustes frente a la lista de aceptación.",
        "**Lista de aceptación** — Las etiquetas de navegación principal coinciden con la spec; el H1 del hero y el CTA principal coinciden con la spec; el número y orden de secciones coinciden; sin estadísticas ni testimonios inventados; solo branding propio.",
        "Para un esqueleto más largo con encabezados de tokens e interacciones, usa [Prompt de clonación de aplicación web: plantilla para copiar y pegar](/blog/web-app-clone-prompt-template). Para condiciones de parada de ingeniería, consulta [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools). Para una línea de stack orientada a Tailwind, consulta [URL a prompt React y Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Claude Code: cómo informar al agente",
      "paragraphs": [
        "Abre tu proyecto en Claude Code. Prefiere poner `references/page-spec.md` (y `references/page.png` cuando esté disponible) en el repo para que puedas señalar rutas estables al agente en lugar de volver a pegar en cada turno.",
        "Empieza con un mensaje solo de plan: “Read `references/page-spec.md`. Propose files and component boundaries. Do not write code yet.” Confirma el plan y luego pide la implementación. Los seguimientos deben ser quirúrgicos—“match the H1 string in the spec,” “tighten the hero gap to match the screenshot”—no “redo the whole page.”",
        "Si tu configuración de Claude Code admite imágenes, adjunta la captura de página completa en el mismo turno que la primera solicitud de implementación. Indícale que el markdown gana para los textos; la imagen gana para espaciado y peso visual.",
        "El objetivo **Claude** de LinkToPrompt orienta el encuadre hacia instrucciones amigables para el chat; aún puedes editar la exportación. Objetivo **Generic** si quieres redacción neutra. En cualquier caso, tus líneas de stack y no objetivos en la plantilla importan más que la etiqueta del preset.",
        "¿Mover después una vista previa de builder a App Router? Consulta [Lovable.dev a Next.js: flujo de trabajo con prompt de IA](/blog/lovable-to-nextjs-prompt). ¿Prefieres modo agente Copilot en VS Code o GitHub? Consulta [Clonar un sitio web con GitHub Copilot](/blog/clone-website-with-github-copilot)."
      ]
    },
    {
      "heading": "Lista de verificación antes de dar por terminada la reconstrucción",
      "paragraphs": [
        "Compara primero la **arquitectura de información**: mismas etiquetas de navegación principal, mismo orden de secciones, mismos niveles de encabezado que en el prompt limpiado. Luego revisa la jerarquía visual frente a la captura en un ancho de escritorio que nombraste en el briefing.",
        "Elimina textos de negocio inventados—estadísticas, premios o testimonios falsos. El HTML público es tu fuente permitida para cadenas de referencia a menos que las sustituyas por la voz de tu propio producto.",
        "Confirma que no estás publicando activos de marca de terceros. Cambia logotipos y nombres registrados antes de cualquier despliegue público.",
        "Límites honestos del producto que conviene recordar: LinkToPrompt solo lee HTML público; no ejecuta completamente páginas pesadas en JavaScript; no almacena URLs, prompts ni capturas en el servidor; OpenAI procesa el contenido extraído para el prompt de texto; LinkToPrompt no envía capturas a OpenAI. Para entender por qué texto y captura combinan bien, consulta [Captura de pantalla a prompt para reconstrucciones de sitios](/blog/screenshot-to-prompt-website-rebuild). Explora más flujos en el [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Puede Claude Code simplemente abrir la URL en vivo?",
      "answer": "Puedes pegar una URL en el chat, pero los agentes aún necesitan una descripción fiable de la página. LinkToPrompt convierte una URL pública en un briefing markdown editado (y captura opcional) que puedes versionar en git y reutilizar entre sesiones."
    },
    {
      "question": "¿Tiene que funcionar la captura de pantalla?",
      "answer": "No. LinkToPrompt genera el prompt de texto aunque la captura no esté disponible. Adjunta la imagen cuando la tengas; si no, continúa con el texto y anota tú mismo las lagunas visuales."
    },
    {
      "question": "¿Qué modo de LinkToPrompt debo usar con Claude Code?",
      "answer": "Usa Rebuild para estructura y CTAs; Design para tokens y jerarquía visual. Muchos equipos ejecutan ambos y fusionan las secciones en un archivo de referencia antes de solicitar a Claude Code."
    },
    {
      "question": "¿Funcionará en una SPA muy cargada de JavaScript?",
      "answer": "LinkToPrompt lee HTML público y no ejecuta completamente el JavaScript de la página, por lo que las SPA pueden extraerse de forma escasa. Prefiere una URL de marketing o documentación más estática, o añade manualmente las regiones faltantes antes de informar al agente."
    },
    {
      "question": "¿Está bien copiar el branding de otro sitio?",
      "answer": "No. Usa el flujo para reconstruir diseño y estructura para tu propio proyecto o para aprender. Sustituye logotipos, marcas y activos de marca distintivos por los tuyos a menos que tengas permiso."
    },
    {
      "question": "¿Cómo clono un sitio web con Claude Code?",
      "answer": "Pega una URL pública en LinkToPrompt, genera un prompt Rebuild (o Design) más captura de página completa opcional, guarda ambos en tu repo y luego informa a Claude Code con stack, rutas de archivo, no objetivos y comprobaciones de aceptación. Reconstruye el diseño para tu propio producto—no publiques branding de terceros."
    }
  ]
};

export default translation;