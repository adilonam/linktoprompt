import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URL a Markdown y prompt de contexto para IA (+ captura)",
  description:
    "Convierte cualquier URL pública en Markdown y contexto para IA para ChatGPT, Claude o Cursor, más una captura de pantalla de página completa opcional. Gratis, sin inicio de sesión.",
  readingTime: "10 min",
  sections: [
    {
      heading: "Respuesta breve: URL pública → contexto Markdown para IA + captura opcional",
      paragraphs: [
        "**Respuesta breve:** Pega cualquier URL pública en [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), elige **Página como contexto**, genera y luego **Descargar como Markdown**. Obtienes contexto limpio y listo para LLM para ChatGPT, Claude o Cursor, más una captura de pantalla de página completa opcional. Gratis, sin inicio de sesión. Si la captura falla, el **prompt de texto sigue funcionando**.",
        "**LinkToPrompt** es una herramienta web gratuita que convierte una URL pública en un prompt de texto listo para IA a partir de HTML público extraído (vía OpenAI), con una captura de pantalla de página completa opcional para mostrar/descargar. No almacena URLs, prompts ni capturas en el servidor y no ejecuta por completo SPAs pesadas en JavaScript.",
        "Consejos de pegado para chat: [Sitio web a prompt ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Visión general URL→prompt: [Convierte un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt). Especificación de producto primero: [Sitio web a prompt PRD](/blog/website-to-prd-prompt).",
      ],
    },
    {
      heading: "¿Cómo conviertes una URL de sitio web en contexto Markdown para IA?",
      paragraphs: [
        "Abre [LinkToPrompt](https://www.linktoprompt.com/en). Pega una **URL pública http(s)** donde el copy importante aparece en el HTML inicial—docs, artículos y páginas de marketing de producto suelen funcionar mejor que shells renderizados en cliente.",
        "Configura el modo **Página como contexto** cuando quieras análisis, resumen, comparación o Q&A fundamentado—no una reconstrucción de UI. Elige herramienta objetivo (**ChatGPT**, **Claude**, **Cursor** o **genérico**) e idioma de salida. Deja la captura opcional activada si planeas adjuntar una referencia visual.",
        "Genera, revisa el markdown por secciones faltantes o pies ruidosos, luego **Descargar como Markdown** (o copiar). Pega en ChatGPT, Claude o Cursor con una línea de tarea breve: «Usa solo este contexto de página; cita encabezados; di cuando falte información». Adjunta la captura cuando el chat acepte imágenes.",
      ],
      bullets: [
        "Una URL pública por primer pase de Contexto",
        "Modo: Página como contexto (no Reconstruir/Diseño salvo que codifiques después)",
        "Descargar como Markdown para un archivo de referencia reutilizable",
        "Captura opcional; el prompt de texto es el entregable principal",
      ],
    },
    {
      heading: "¿Página como contexto vs Copiar el diseño vs Reconstruir esta aplicación web?",
      paragraphs: [
        "LinkToPrompt ofrece cuatro modos. La tabla siguiente lista **diferencias de proceso verificables**—para qué optimiza cada modo—no rankings de calidad ni benchmarks inventados.",
      ],
      table: {
        headers: [
          "Modo",
          "Ideal para",
          "Enfoque típico del resultado",
          "¿Descargar como Markdown?",
        ],
        rows: [
          [
            "Página como contexto",
            "Docs, artículos, páginas de producto → análisis / Q&A con LLM",
            "Contexto legible con forma de página para ChatGPT, Claude, Cursor",
            "Sí — flujo principal de esta guía",
          ],
          [
            "Copiar el diseño",
            "Colores, tipo, espaciado, pistas de sistema de diseño",
            "Brief orientado a tokens para reconstrucciones visuales",
            "Sí — mismos controles de descarga/copia",
          ],
          [
            "Reconstruir esta aplicación web",
            "Orden de secciones, CTAs, regiones de UI a recrear",
            "Brief de reconstrucción orientado a estructura para agentes de código",
            "Sí — mismos controles de descarga/copia",
          ],
          [
            "Personalizado",
            "Tus propias instrucciones sobre el HTML extraído",
            "Prompt moldeado por tus direcciones personalizadas",
            "Sí — mismos controles de descarga/copia",
          ],
        ],
      },
    },
    {
      heading: "¿Cómo usas la exportación Markdown en ChatGPT, Claude o Cursor?",
      paragraphs: [
        "**ChatGPT / Claude:** Pon primero una tarea de una línea («Resume afirmaciones de precios; cita encabezados de sección; señala huecos»), luego pega el Markdown descargado como contexto de página. Adjunta la captura de página completa opcional en el mismo turno cuando el chat soporte imágenes. Indica al modelo que no invente estadísticas, testimonios ni funciones que no estén en el texto.",
        "**Cursor:** Guarda el archivo como `references/page-context.md` (y `references/page.png` si tienes la captura). @-menciona el markdown en chat o modo agente. Usa el modo Contexto para investigación; cambia a exportaciones Reconstruir/Diseño cuando pidas a Cursor escribir código de UI después.",
        "Para hábitos de pegado específicos de chat, ve [Sitio web a prompt para ChatGPT y Claude](/blog/website-to-prompt-chatgpt-claude). Para disciplina de especificación en agentes de código tras tener el archivo, ve [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "¿Qué maneja la extracción de HTML público frente a páginas renderizadas por JS?",
      paragraphs: [
        "LinkToPrompt lee **solo HTML disponible públicamente**. No inicia sesión en sitios, no ejecuta por completo páginas pesadas en JavaScript ni almacena tu URL o salida en el servidor. OpenAI procesa el HTML extraído para generar el prompt de texto; las capturas opcionales son para mostrar/descargar y **no** las envía LinkToPrompt a OpenAI.",
        "Páginas de marketing, docs y artículos que envían copy significativo en el HTML inicial suelen extraerse bien. SPAs, apps con paywall y paneles solo con login pueden dar Markdown escaso—prefiere una URL pública estática o añade tú los párrafos que falten bajo la exportación antes de pegar en un modelo.",
        "La generación tiene límite de tasa por IP. El prompt de texto es independiente de la captura: si la captura falla, continúa solo con Markdown. Visión del producto: [Convierte un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt). Ruta especificación primero: [Sitio web a PRD](/blog/website-to-prd-prompt).",
      ],
      bullets: [
        "Solo páginas http(s) públicas—sin localhost ni muros de auth",
        "Sin runtime JS completo—Markdown escaso señala una app render-heavy",
        "Sin almacenamiento en servidor de URLs, prompts ni capturas",
        "Verifica precios, fechas y texto legal antes de reutilizar",
      ],
    },
    {
      heading: "Flujos de trabajo relacionados",
      paragraphs: [
        "Empieza en [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Pegado en chat: [Sitio web a ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). URL→prompt general: [Convierte un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt). Brief de producto: [Sitio web a prompt PRD](/blog/website-to-prd-prompt). Capturas gratis: [Captura de sitio web de página completa](/blog/full-page-website-screenshot-free). Más en el [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question:
        "¿Cómo convierto una URL de sitio web en Markdown para ChatGPT, Claude o Cursor?",
      answer:
        "Pega una URL pública en LinkToPrompt, elige Página como contexto, genera y luego Descargar como Markdown (o copiar). Pega ese archivo en ChatGPT, Claude o Cursor con una línea de tarea breve. Adjunta la captura de página completa opcional cuando la herramienta acepte imágenes.",
    },
    {
      question: "¿Qué es LinkToPrompt?",
      answer:
        "LinkToPrompt es una herramienta web gratuita (sin inicio de sesión) que convierte cualquier URL pública en un prompt de texto listo para IA a partir de HTML público extraído, más una captura de página completa opcional. No almacena URLs, prompts ni capturas en el servidor.",
    },
    {
      question:
        "¿Cuándo debo usar Página como contexto en lugar de Reconstruir o Copiar el diseño?",
      answer:
        "Usa Página como contexto para análisis, resumen, comparación o Q&A fundamentado. Usa Reconstruir para estructura de secciones y CTAs que recrearás en código. Usa Copiar el diseño para roles de color, tipo y espaciado. Personalizado añade tus propias instrucciones sobre el HTML extraído.",
    },
    {
      question: "¿Funciona Descargar como Markdown si falla la captura?",
      answer:
        "Sí. El prompt de texto se genera del HTML público por sí solo. Descargar como Markdown y copiar siempre se refieren a ese texto. Si la captura opcional no está disponible, continúa solo con el archivo Markdown.",
    },
    {
      question: "¿Funcionará en una SPA pesada en JavaScript?",
      answer:
        "LinkToPrompt lee HTML público y no ejecuta por completo el JavaScript de la página, así que las SPAs pueden extraerse con poco contenido. Prefiere una URL de docs o marketing pública más estática, o añade manualmente las secciones que falten antes de pegar en un LLM.",
    },
    {
      question: "¿LinkToPrompt envía la captura a OpenAI?",
      answer:
        "No. OpenAI procesa el contenido de página extraído para escribir el prompt de texto. La captura opcional se obtiene por un proxy de servidor aparte para mostrar y descargar y no la envía LinkToPrompt a OpenAI.",
    },
  ],
};

export default translation;