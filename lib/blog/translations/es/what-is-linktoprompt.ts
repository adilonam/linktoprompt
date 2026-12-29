import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "¿Qué es LinkToPrompt? Herramienta gratuita de enlace a prompt",
  "description": "LinkToPrompt (enlace a prompt)—a menudo buscado como “enlaza mi prompt” o LinkMyPrompt—convierte cualquier URL pública en un prompt de IA + captura de pantalla de página completa opcional. Gratis.",
  "readingTime": "9 min",
  "sections": [
    {
      "heading": "TL;DR: LinkToPrompt es un generador gratuito de enlace a prompt (URL → prompt de IA + captura de pantalla)",
      "paragraphs": [
        "**TL;DR —** **LinkToPrompt** (dilo como **enlace a prompt**) es una herramienta web gratuita en [linktoprompt.com](https://www.linktoprompt.com/en): pega cualquier **URL pública http(s)**, elige un modo y herramienta objetivo, y obtén un **prompt de texto listo para IA** más una **captura de pantalla de página completa opcional**. Sin inicio de sesión. Si la captura falla, el **prompt de texto sigue funcionando**. A veces, las personas escriben **“enlaza mi prompt”** o **LinkMyPrompt** en la búsqueda—este producto es **LinkToPrompt / enlace a prompt**, no una aplicación separada de “enlaza mi prompt”.",
        "Abre la herramienta en [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Tour del producto: [Cómo funciona](/how-it-works). Primera guía de flujo de trabajo: [Convierte un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "¿Qué es LinkToPrompt, en términos simples?",
      "paragraphs": [
        "LinkToPrompt convierte un **enlace de sitio web público** en dos entregables que puedes llevar a ChatGPT, Claude, Cursor, Gemini, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt, o una herramienta similar:",
        "1) un **prompt de texto estructurado** construido a partir de HTML disponible públicamente (a menudo incluyendo señales de estilo de sistema de diseño como colores, tipo y pistas de diseño cuando aparecen en la página), y 2) una **captura de pantalla de página completa opcional** mostrada junto al prompt para descargar cuando la captura tiene éxito.",
        "La captura de pantalla es opcional. La generación del prompt de texto no depende del éxito de la captura de pantalla. Las capturas de pantalla **no** se envían a OpenAI por LinkToPrompt; OpenAI procesa el contenido HTML extraído para dar forma al prompt de texto."
      ],
      "bullets": [
        "Gratis para usar; no se requiere cuenta",
        "Modos: Reconstruir esta aplicación web | Copiar el diseño | Página como contexto | Personalizado",
        "Las herramientas objetivo incluyen ChatGPT, Claude, Cursor, v0, Lovable, Bolt y genéricas",
        "El idioma de salida puede coincidir con los locales de la interfaz de usuario del sitio (12 idiomas)"
      ]
    },
    {
      "heading": "¿Es “enlaza mi prompt” o LinkMyPrompt el mismo producto?",
      "paragraphs": [
        "Consultas de búsqueda como **“enlaza mi prompt”** y **LinkMyPrompt** a menudo llegan cerca de LinkToPrompt porque la marca suena similar cuando se pronuncia o se escribe incorrectamente. El nombre del producto es **LinkToPrompt** (dominio: linktoprompt.com)—literalmente **enlace → prompt**: pegas un enlace, obtienes un prompt.",
        "No hay una función separada de LinkToPrompt llamada “enlaza mi prompt”. Si te referías a esta herramienta, usa [https://www.linktoprompt.com](https://www.linktoprompt.com/en). Si estabas buscando algo más con un nombre similar, verifica el dominio en la barra de direcciones antes de pegar URLs o claves API en cualquier lugar."
      ]
    },
    {
      "heading": "¿Cómo funciona realmente LinkToPrompt?",
      "paragraphs": [
        "Pegas una URL pública. La aplicación obtiene la página (con protecciones SSRF que bloquean direcciones privadas, de bucle, locales y de metadatos), extrae señales HTML útiles con un analizador, y le pide a OpenAI que produzca un prompt pulido para tu modo y herramienta elegidos. En paralelo, un proxy de captura de pantalla puede capturar una imagen de página completa a través de la API de captura de pantalla del lado del servidor para mostrar y descargar.",
        "Límites honestos: LinkToPrompt solo lee **HTML público**. No ejecuta completamente páginas pesadas en JavaScript como lo haría una sesión de navegador completa. No almacena URLs, prompts generados, ni capturas de pantalla en el servidor. La generación y las capturas de pantalla están limitadas por tasa por IP (alrededor de 10 solicitudes cada 10 minutos).",
        "Flujo de producto paso a paso: [Cómo funciona](/how-it-works). Índice de preguntas frecuentes: [FAQ](/faq)."
      ]
    },
    {
      "heading": "¿Cuándo deberías usar LinkToPrompt?",
      "paragraphs": [
        "**Reconstruir** una pantalla de referencia en Cursor, Claude Code, Copilot, v0, Lovable o Bolt—comienza con [Clonar una interfaz de aplicación web con IA](/blog/clone-web-app-ui-with-ai) o una guía específica de la herramienta como [Cursor](/blog/clone-website-with-cursor).",
        "**Analizar** una página en ChatGPT o Claude con markdown fundamentado—ve [Sitio web a prompt de ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude).",
        "**Migrar** una vista previa de Lovable/Bolt/v0 a Next.js App Router—ve [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt).",
        "**Capturar** una captura de pantalla gratuita de página completa junto a un prompt—ve [Captura de pantalla de sitio web de página completa](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Lo que LinkToPrompt no es",
      "paragraphs": [
        "No es un clonador automático de sitios web perfecto en píxeles que envía código de producción por ti. No es un rastreador para paneles solo de inicio de sesión o redes privadas. No otorga derechos para reutilizar marcas registradas, logotipos o activos de marca distintivos de otra empresa.",
        "Trata la exportación como un **resumen congelado** que editas—corrige nombres de productos, elimina ruido, añade pila y no objetivos—luego pégalo en la herramienta de IA que ya usas. Disciplina de especificación: [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Guías relacionadas",
      "paragraphs": [
        "Comienza en [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Flujo de trabajo principal: [Convierte un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt). Ruta de chat: [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Clonación de UI: [Copia cualquier UI](/blog/clone-web-app-ui-with-ai). Next.js App Router: [URL a prompt de Next.js](/blog/url-to-nextjs-prompt). Más en el [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué es LinkToPrompt?",
      "answer": "LinkToPrompt es una herramienta web gratuita que convierte cualquier URL de sitio web pública en un prompt de texto listo para IA (a menudo incluyendo detalles estructurados del sistema de diseño) más una captura de pantalla de página completa opcional. No se requiere inicio de sesión, y no almacena URLs, prompts ni capturas de pantalla en el servidor."
    },
    {
      "question": "¿Es LinkToPrompt lo mismo que “enlaza mi prompt” o LinkMyPrompt?",
      "answer": "LinkToPrompt (enlace a prompt) es el producto en linktoprompt.com. Las búsquedas de “enlaza mi prompt” o LinkMyPrompt a menudo se refieren a esta misma herramienta por ortografía similar. Verifica que estés en www.linktoprompt.com antes de usar la herramienta."
    },
    {
      "question": "¿LinkToPrompt proporciona tanto un prompt como una captura de pantalla?",
      "answer": "Sí. Cada ejecución produce un prompt de texto listo para IA a partir de HTML público. Una captura de pantalla de página completa es opcional y se muestra junto al prompt cuando la captura tiene éxito. Si la captura de pantalla falla, el prompt de texto sigue funcionando."
    },
    {
      "question": "¿Es LinkToPrompt gratuito?",
      "answer": "Sí. Puedes generar prompts sin crear una cuenta. Se aplica limitación de tasa por IP para generación y capturas de pantalla."
    },
    {
      "question": "¿Almacena mis URLs o prompts?",
      "answer": "LinkToPrompt está diseñado para no almacenar URLs enviadas, prompts generados ni capturas de pantalla en el servidor. OpenAI procesa el HTML extraído para generar el prompt de texto; las capturas de pantalla no son enviadas a OpenAI por LinkToPrompt."
    },
    {
      "question": "¿Funcionará en aplicaciones pesadas en JavaScript?",
      "answer": "Lee HTML público y no ejecuta completamente el JavaScript de la página, por lo que las SPAs pueden extraer poco. Prefiere una URL pública más estática o añade manualmente las regiones faltantes antes de solicitar."
    },
    {
      "question": "¿Dónde empiezo?",
      "answer": "Abre https://www.linktoprompt.com, pega una URL pública en la herramienta de la página de inicio, elige un modo y herramienta objetivo, genera, luego copia el markdown (y descarga la captura de pantalla cuando esté disponible)."
    }
  ]
};

export default translation;
