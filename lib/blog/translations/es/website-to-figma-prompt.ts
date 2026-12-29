import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "URL de sitio web a prompt de Figma: especificación de UI + captura de pantalla (gratis)",
  "description": "Convierte cualquier URL de sitio web público en un prompt estructurado de Figma Make y diseño de UI, además de una captura de pantalla de página completa, gratis, sin necesidad de iniciar sesión, listo para pegar en Figma.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: URL pública → prompt de UI listo para Figma + captura de pantalla de página completa",
      "paragraphs": [
        "**LinkToPrompt** es una herramienta web gratuita que convierte cualquier URL de sitio web público en un prompt de sistema de diseño estructurado, además de una captura de pantalla de página completa opcional, listo para pegar en Figma Make, Figma AI o un flujo de trabajo de wireframe de UI. Pega la URL en [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), elige **Copiar el diseño** y/o **Reconstruir esta aplicación web**, genera, luego pega el markdown y adjunta la captura de pantalla en Figma. No se requiere inicio de sesión; si la captura de pantalla no está disponible, el **prompt de texto sigue funcionando**.",
        "¿Necesitas tokens sin una entrega a Figma? Consulta [Copiar el sistema de diseño de un sitio web con IA](/blog/copy-website-design-system-ai). ¿Solo una sección? Consulta [Copiar una sección de UI de cualquier sitio web con IA](/blog/copy-ui-section-from-website-ai). Reconstrucciones completas de aplicaciones: [Clonar aplicación web: copiar cualquier UI con IA](/blog/clone-web-app-ui-with-ai). Conceptos básicos de emparejamiento visual: [Captura de pantalla a prompt para reconstrucciones de sitios web](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "¿Cómo se convierte la URL de un sitio web en un prompt de Figma?",
      "paragraphs": [
        "La mayoría de las sesiones de Figma AI / Make fallan cuando solo pegas una URL simple o una captura de pantalla recortada. El modelo inventa el diseño, inventa etiquetas y se desvía de la jerarquía de referencia. Una exportación de LinkToPrompt congela **lo que realmente muestra el HTML público** (etiquetas de navegación, orden de encabezados, verbos de CTA y señales del sistema de diseño), de modo que Figma tiene un resumen tipificado en lugar de una suposición.",
        "Abre [LinkToPrompt](https://www.linktoprompt.com/en). Pega una **URL pública http(s)** donde la estructura aparezca en el HTML inicial (las páginas de marketing y los documentos suelen funcionar mejor que los shells pesados renderizados por el cliente). Prefiere **Copiar el diseño** cuando quieras una visión general, tokens de color claro/oscuro, tipografía, diseño y componentes; añade **Reconstruir** cuando también necesites el orden de las secciones y los CTA para un wireframe o un marco de alta fidelidad.",
        "Genera, revisa el markdown, corrige los nombres de los productos y descarga la captura de pantalla de página completa opcional. Pega ambos en Figma Make / Figma AI con un objetivo de una línea (\"wireframe de esta pantalla de marketing; mantén las cadenas de etiquetas; sin estadísticas inventadas\"). Flujo de producto de principio a fin: [Cómo funciona](/how-it-works)."
      ],
      "bullets": [
        "Una URL pública / una pantalla por cada primera pasada de Figma",
        "Modo de diseño para tokens; Reconstruir para regiones y CTA",
        "Edita el markdown antes de pegarlo en Figma",
        "Adjunta la captura de pantalla de página completa cuando Figma acepte imágenes"
      ]
    },
    {
      "heading": "¿Qué detalles del sistema de diseño extrae LinkToPrompt?",
      "paragraphs": [
        "En el modo **Copiar el diseño**, LinkToPrompt le pide a OpenAI que cree un prompt listo para pegar, basado en el HTML público extraído y las señales de estilo. El bloque estructurado del sistema de diseño comúnmente incluye:"
      ],
      "bullets": [
        "Visión general — personalidad de la marca, audiencia y señales de estilo de diseño",
        "Colores — roles de tokens claros y oscuros (primario, superficies, sobre-superficie, contorno y relacionados)",
        "Tipografía — roles de display/encabezado/cuerpo/etiqueta con notas de familia, tamaño, peso y altura de línea",
        "Diseño y espaciado — sensación del contenedor, márgenes, ritmo de sección",
        "Elevación, formas, movimiento y voz — sombras, radios, lenguaje de microinteracciones, patrones de etiquetas de acción",
        "Componentes — navegación, hero, botones, entradas, tarjetas, formularios, pie de página y similares con notas de estilo concretas"
      ]
    },
    {
      "heading": "¿Por qué emparejar una captura de pantalla de página completa con un prompt de texto en Figma?",
      "paragraphs": [
        "El texto bloquea **etiquetas, jerarquía y roles de tokens**. Una captura de pantalla de página completa bloquea el **peso visual** (aireado vs. denso, ancho fijo vs. fluido, recorte de hero, densidad de tarjeta). Las herramientas de Figma Make / AI que aceptan imágenes usan ambos mejor que cualquiera por sí solo.",
        "LinkToPrompt captura la captura de pantalla opcional a través de un proxy de servidor para visualización y descarga. Las capturas de pantalla **no** son enviadas a OpenAI por LinkToPrompt. La generación de prompts no depende del éxito de la captura; si la imagen falla, continúa con el resumen de texto y anota tú mismo las incógnitas visuales.",
        "Notas de emparejamiento más profundas: [Captura de pantalla a prompt para reconstrucciones de sitios web](/blog/screenshot-to-prompt-website-rebuild). Contexto de captura gratuito: [Captura de pantalla de sitio web de página completa](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Inspección manual vs. solo captura de pantalla vs. LinkToPrompt",
      "paragraphs": [
        "Utiliza esta comparación de flujos de trabajo al elegir cómo informar a Figma Make, Figma AI o un agente de wireframe. Las características a continuación son diferencias de proceso verificables, no afirmaciones de rendimiento."
      ],
      "table": {
        "headers": [
          "Característica",
          "Inspección manual",
          "Solo captura de pantalla",
          "LinkToPrompt (prompt de URL + captura de pantalla de página completa)"
        ],
        "rows": [
          [
            "Fuente de etiquetas y jerarquía",
            "Notas escritas a mano de DevTools / observación visual",
            "El modelo debe realizar OCR o adivinar a partir de píxeles",
            "Markdown estructurado a partir de HTML público"
          ],
          [
            "Tokens del sistema de diseño",
            "Muestreo manual de color/fuente",
            "Inferido de píxeles comprimidos",
            "Visión general estructurada, colores claros/oscuros, tipo, diseño, componentes"
          ],
          [
            "Fundamentación visual",
            "Capturas de pantalla personales opcionales",
            "Solo imagen",
            "Captura de pantalla de página completa opcional junto al prompt de texto"
          ],
          [
            "Cuentas / almacenamiento",
            "Las herramientas que uses",
            "Las herramientas que uses",
            "Gratis, sin inicio de sesión; URLs/prompts/capturas de pantalla no se almacenan en el servidor"
          ],
          [
            "Si la captura falla",
            "N/A",
            "No queda ningún resumen",
            "El prompt de texto sigue funcionando por sí solo"
          ]
        ]
      }
    },
    {
      "heading": "Flujo de trabajo paso a paso: URL a Figma Make / herramienta de diseño de IA",
      "paragraphs": [
        "**1. Elige una pantalla pública.** Prefiere una URL de landing, precios o documentos donde los encabezados y los CTA aparezcan sin necesidad de iniciar sesión.",
        "**2. Genera en LinkToPrompt.** Abre [/#tool](/#tool) o [la página de inicio de la aplicación](https://www.linktoprompt.com/en). Modo: **Copiar el diseño** (tokens) y/o **Reconstruir** (regiones). Objetivo: **genérico**, **ChatGPT** o **Claude**, luego adapta la línea de la pila para Figma. Mantén la captura de pantalla opcional habilitada.",
        "**3. Edita en un resumen de Figma.** Antepón: “Figma Make / Figma AI: crea un wireframe y luego un marco de alta fidelidad. Haz coincidir las cadenas de etiquetas del prompt. Utiliza el bloque del sistema de diseño para colores, tipo y espaciado. No inventes testimonios, métricas o premios.” Descarga la captura de pantalla cuando aparezca.",
        "**4. Pega en Figma.** Adjunta la imagen cuando la sesión acepte imágenes. Pide esquema → wireframe → marco con estilo. Itera con listas de verificación (“H1 coincide”, “verbo CTA principal sin cambios”, “roles de tokens del bloque de Diseño”) en lugar de “hazlo más bonito”.",
        "**5. Reemplaza la marca de terceros** antes de cualquier entrega al cliente o compartición pública. Utiliza la referencia para la estructura y jerarquía de tu propio producto a menos que tengas permiso para reutilizar activos distintivos."
      ]
    },
    {
      "heading": "¿Cuáles son los límites de la extracción de URL basada en HTML?",
      "paragraphs": [
        "LinkToPrompt solo lee **HTML público** y no ejecuta completamente páginas con mucho JavaScript. Las SPA, las aplicaciones de pago y los paneles de control solo con inicio de sesión pueden extraerse de forma limitada; prefiere una URL de marketing estática o añade las regiones que falten manualmente antes de solicitar a Figma.",
        "OpenAI procesa el contenido HTML extraído para generar el prompt de texto. Las capturas de pantalla opcionales son solo para visualización/descarga y no son enviadas a OpenAI por LinkToPrompt. El producto no almacena URLs, prompts o capturas de pantalla en el servidor. La generación está limitada por IP.",
        "Para reconstrucciones de código en lugar de marcos de Figma, continúa con [Clonar una UI de aplicación web con IA](/blog/clone-web-app-ui-with-ai) o [Convertir un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt). Recortes de sección: [Copiar una sección de UI](/blog/copy-ui-section-from-website-ai). Profundidad solo de tokens: [Copiar sistema de diseño de sitio web](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Flujos de trabajo relacionados",
      "paragraphs": [
        "Comienza en [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Tokens de diseño: [Copiar colores y tokens de diseño de sitios web](/blog/copy-website-design-system-ai). Una banda: [Copiar una sección de UI de cualquier sitio web con IA](/blog/copy-ui-section-from-website-ai). Reconstrucción de aplicación: [Clonar / copiar cualquier UI de aplicación web](/blog/clone-web-app-ui-with-ai). Emparejamiento de capturas de pantalla: [Captura de pantalla a prompt](/blog/screenshot-to-prompt-website-rebuild). Más en el [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Cómo convierto la URL de un sitio web en un prompt de Figma Make o Figma AI?",
      "answer": "Pega una URL pública en LinkToPrompt, genera un prompt de Diseño y/o Reconstrucción más una captura de pantalla de página completa opcional, edita una breve línea de pila orientada a Figma, luego pega el markdown y adjunta la captura de pantalla en Figma Make o Figma AI."
    },
    {
      "question": "¿Qué es LinkToPrompt?",
      "answer": "LinkToPrompt es una herramienta web gratuita que convierte cualquier URL de sitio web público en un prompt de texto listo para IA (a menudo incluyendo detalles estructurados del sistema de diseño) más una captura de pantalla de página completa opcional. No se requiere inicio de sesión y no almacena URLs, prompts o capturas de pantalla en el servidor."
    },
    {
      "question": "¿Necesito la captura de pantalla de página completa para un flujo de trabajo de Figma?",
      "answer": "No. El prompt de texto se genera a partir de HTML público por sí solo. La captura de pantalla opcional ayuda con el espaciado y el peso visual en Figma. Si la captura falla, continúa con el prompt de texto."
    },
    {
      "question": "¿Qué detalles del sistema de diseño aparecen en el prompt?",
      "answer": "El modo de diseño comúnmente incluye una visión general, tokens de color claro/oscuro, tipografía, diseño/espaciado, elevación, formas, movimiento, voz y notas de componentes basadas en señales del sitio extraídas, no en afirmaciones o testimonios de productos inventados."
    },
    {
      "question": "¿Funcionará esto en una SPA con mucho JavaScript?",
      "answer": "LinkToPrompt lee HTML público y no ejecuta completamente el JavaScript de la página, por lo que las SPA pueden extraerse de forma limitada. Prefiere una URL pública más estática o añade las regiones que falten manualmente antes de solicitar a Figma."
    }
  ]
};

export default translation;
