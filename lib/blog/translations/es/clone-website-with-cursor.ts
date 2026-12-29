import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Cursor Copy: clonar un sitio web con un prompt",
  description:
    "Cursor copy / clonar un sitio web: pega una URL pública para un prompt de reconstrucción gratuito más captura opcional, guarda ambos en el repo y reconstruye una pantalla.",
  readingTime: "11 min",
  sections: [
    {
      heading:
        "TL;DR: ¿cómo clonar un sitio web con Cursor (cursor copy)?",
      paragraphs: [
        "**TL;DR —** **Cursor copy** / **clonar un sitio web con Cursor** significa reconstruir la UI desde un prompt estructurado, no un `git clone` de un repo. Pega una URL pública en [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool), elige **Rebuild** (o **Design**), establece el objetivo en **Cursor** y genera un brief URL-a-prompt gratuito más una **captura de pantalla de página completa opcional**. Guarda ambos en el repo, haz @-mention y reconstruye una pantalla con criterios de aceptación claros. Pedir a Cursor que «clone este sitio web» desde una URL suelta suele fallar: el agente rellena huecos con layouts genéricos. Si la imagen no está disponible, el **prompt de texto sigue funcionando**.",
        "Obtienes un prompt de texto listo para IA a partir de HTML público vía OpenAI, más una captura de pantalla de página completa opcional que puedes descargar. LinkToPrompt **no** envía la captura a OpenAI. Visión general de la marca: [¿Qué es LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Guía de UI multi-herramienta: [Prompt para clonar una web app](/blog/clone-web-app-ui-with-ai). Pasos de pegado en Lovable/Bolt/v0: [De sitio web a prompt para Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Entrega de landing: [Prompt de landing desde una URL](/blog/landing-page-prompt-from-url).",
      ],
    },
    {
      heading: "¿Qué obtienes de una URL pública para Cursor?",
      paragraphs: [
        "LinkToPrompt obtiene HTML público (con comprobaciones SSRF), extrae señales como título, meta/OG, encabezados, enlaces de navegación, botones, formularios, texto visible dentro de un presupuesto, alts de imágenes, colores y fuentes enlazadas, y pide a OpenAI que dé forma a un prompt pulido para tu modo y herramienta objetivo.",
        "Modos relevantes para clonar: **Rebuild this web app** para regiones, componentes y CTAs; **Copy the design** para colores, tipografía y pistas de espaciado; **Page as context** cuando quieres notas de investigación en lugar de un brief de reconstrucción; **Custom** cuando añades tu propio texto de objetivo.",
        "Límites honestos: la app solo lee HTML público y no ejecuta por completo páginas pesadas en JavaScript; no almacena URLs, prompts ni capturas en el servidor. Prefiere URLs de marketing o documentación donde la estructura aparece en el documento inicial. Tour del producto: [Cómo funciona](/how-it-works).",
      ],
      bullets: [
        "Prompt de texto: etiquetas, jerarquía y pistas de layout desde HTML público",
        "Captura de página completa opcional: compañera visual para espaciado y peso",
        "Herramienta objetivo en Cursor para que el encuadre encaje con agentes orientados a archivos",
        "Sin cuentas; la generación tiene límite de tasa por IP",
      ],
    },
    {
      heading:
        "¿Cuáles son los pasos de URL a un prompt de clonación para Cursor?",
      paragraphs: [
        "**1. Elige una pantalla.** Una sola página pública—hero de landing, precios o ajustes—, no un producto entero. Abre [/#tool](/#tool) y pega la URL.",
        "**2. Configura la generación.** Modo: Rebuild (estructura) o Design (tokens). Objetivo: **Cursor**. Mantén la captura opcional activada si planeas adjuntar una referencia visual en el chat del agente.",
        "**3. Edita el markdown.** Corrige nombres de producto, recorta pie de página/legal ruidoso, añade restricciones de stack («Next.js App Router, TypeScript, Tailwind») y lista **no-objetivos** (sin auth, solo datos mock). Guárdalo como algo tipo `references/page-spec.md` en tu repo.",
        "**4. Guarda la captura.** Descarga la imagen de página completa cuando aparezca (por ejemplo `references/page.png`). Si la captura falla, continúa con el prompt de texto y anota tú los huecos visuales.",
        "**5. Briefa a Cursor.** En Agent/Chat, haz @-mention del markdown (y de la imagen si tu configuración de Cursor acepta imágenes). Pide un plan corto que mapee regiones a archivos y luego implementa. Prioriza estructura primero, pulido después.",
      ],
      bullets: [
        "Una URL de referencia por primera sesión de Cursor",
        "Markdown editado en git, no un pegado único que desaparece",
        "No-objetivos y stack explícitos en el mismo mensaje que la spec",
        "Comprobaciones de aceptación ligadas a cadenas del prompt y al layout de la captura",
      ],
    },
    {
      heading:
        "¿Cómo briefar a Cursor para que el clon se mantenga en carril?",
      paragraphs: [
        "Nombra **límites de archivos** al inicio: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`. Pega o adjunta con @ la sección rebuild de LinkToPrompt como `reference spec` en bloque de código. Indica a Cursor que el markdown es normativo para **etiquetas y orden de secciones**; la captura (si va adjunta) es normativa para **espaciado, alineación y peso visual**—y prohíbe inventar testimonios, métricas o precios que no estén en el texto.",
        "Pide un plan antes de diffs grandes: lista componentes, props para bandas con datos y fixtures mock que coincidan con las cadenas de referencia. Luego aprueba la implementación. Los seguimientos deben ser quirúrgicos («ajusta el H1 a la cadena en `page-spec.md`») en lugar de «rehaz la página».",
        "Mantén los artefactos de referencia en el repo para que sesiones posteriores puedan @-mention los mismos archivos. LinkToPrompt no guarda historial de generaciones por ti—git es la pista de auditoría.",
        "Estructura de conversión de landing: [Prompt de landing desde una URL](/blog/landing-page-prompt-from-url) y [prompts para reconstruir landing](/blog/rebuild-landing-page-prompt). Disciplina de spec: [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "¿Cuándo usar modo Rebuild vs Design en Cursor?",
      paragraphs: [
        "Usa **Rebuild** cuando necesites regiones de componentes y copy de CTA. Usa **Design** cuando el primer pase se ve estructuralmente bien pero colores, roles tipográficos o espaciado no encajan—luego pega un bloque corto de tokens en el mismo hilo de Cursor. Muchos equipos fusionan ambas exportaciones en un `page-spec.md` antes de pedir código.",
        "Si sobre todo necesitas notas de investigación para ChatGPT o Claude en lugar de un plan de archivos, usa modo Context y [Generador de prompt desde sitio web](/blog/website-to-prompt-chatgpt-claude)—luego lleva conclusiones de vuelta a Cursor como restricciones.",
        "¿Siguiente paso archivos App Router? Ver [Prompt de conversión HTML a Next.js](/blog/url-to-nextjs-prompt).",
      ],
    },
    {
      heading:
        "¿Qué revisar antes de dar por terminado el clon en Cursor?",
      paragraphs: [
        "Compara la **arquitectura de información**: mismas etiquetas de nav principal, mismo orden de secciones, mismos niveles de encabezado que el prompt limpio. Luego comprueba jerarquía visual frente a la captura en un ancho de escritorio que hayas nombrado en el brief.",
        "Elimina copy de negocio inventado—estadísticas, premios o testimonios falsos. Confirma tú el comportamiento responsive; los agentes suelen entregar layouts desktop-first.",
        "Más flujos en el [Blog](/blog), o vuelve a [LinkToPrompt](https://www.linktoprompt.com/en) cuando cambie la página de referencia en vivo y necesites una exportación nueva. Capturas gratuitas: [Miniatura y captura de homepage](/blog/full-page-website-screenshot-free).",
      ],
    },
  ],
  faq: [
    {
      question:
        "¿Cómo clono un sitio web con Cursor (vs clonar un repo git)?",
      answer:
        "Clonar un sitio web en Cursor significa reconstruir una página pública desde un prompt estructurado, no ejecutar git clone. Genera un brief URL-a-prompt (y captura opcional) con LinkToPrompt, guárdalo en tu repo, haz @-mention y pide a Cursor que implemente una pantalla con criterios de aceptación claros.",
    },
    {
      question:
        '¿Qué significan «cursor copy» o un prompt de clonación de sitio web?',
      answer:
        "Es un brief markdown congelado y listo para IA (más captura de página completa opcional) que describe etiquetas, secciones y layout de una página pública para que Cursor pueda copiar/reconstruir la pantalla sin adivinar desde una URL suelta.",
    },
    {
      question: "¿Puede Cursor abrir la URL en vivo en lugar de LinkToPrompt?",
      answer:
        "Puedes pegar una URL en el chat, pero Cursor sigue necesitando una descripción fiable de la página. LinkToPrompt convierte una URL pública en un brief markdown editable (y captura opcional) que puedes versionar en git y @-mention de forma consistente.",
    },
    {
      question:
        "¿Tiene que funcionar la captura para el flujo de trabajo en Cursor?",
      answer:
        "No. LinkToPrompt genera el prompt de texto aunque la captura no esté disponible. Adjunta la imagen cuando la tengas; si no, continúa con texto y anota tú los huecos visuales.",
    },
    {
      question:
        "¿Qué modo de LinkToPrompt debo usar para clonar en Cursor?",
      answer:
        "Usa Rebuild para estructura y CTAs; Design para tokens y jerarquía visual. Muchos equipos ejecutan ambos y fusionan las secciones en un archivo de referencia antes de promptear a Cursor.",
    },
    {
      question: "¿Funcionará en una SPA muy dependiente de JavaScript?",
      answer:
        "LinkToPrompt lee HTML público y no ejecuta por completo el JavaScript de la página, así que las SPAs pueden extraerse con poca señal. Prefiere una URL estática de marketing o docs, o añade regiones faltantes manualmente antes de briefar a Cursor.",
    },
    {
      question: "¿Es legal clonar el diseño de otro sitio en Cursor?",
      answer:
        "Usar una página pública como spec de aprendizaje o prototipo es habitual, pero copyright, marca registrada y trade dress siguen aplicando. Reconstruye con tu propia marca salvo que tengas permiso para reutilizar diseños o activos distintivos.",
    },
    {
      question:
        "¿LinkToPrompt da prompt y captura para Cursor?",
      answer:
        "Sí. Obtienes un prompt de texto listo para IA desde HTML público y una captura de página completa opcional para descargar. Si la captura no está disponible, el prompt de texto sigue funcionando para flujos @-mention en Cursor.",
    },
  ],
};

export default translation;