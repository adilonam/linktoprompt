import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Captura de pantalla única vs URL a aviso para reconstrucciones de IA",
  "description": "Captura de pantalla única vs URL a aviso para reconstrucciones de sitios de IA: lo que cada uno captura, cuándo combinarlos y cómo LinkToPrompt congela HTML público en un resumen de texto.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "TL;DR: las reconstrucciones solo con captura de pantalla adivinan etiquetas; URL a aviso congela el texto",
      "paragraphs": [
        "**TL;DR —** Una solicitud de **captura de pantalla única** “captura de pantalla a código” hace que el modelo OCR los píxeles e invente la estructura. Una exportación de **URL a aviso** de [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)) congela HTML público en un resumen de texto listo para IA—títulos, CTAs, orden de secciones—más una **captura de pantalla de página completa opcional**. Gratis, sin inicio de sesión. Si la captura falla, el **aviso de texto sigue funcionando**. Combina ambos cuando puedas; no trates ninguno como una licencia para copiar los activos de otra marca.",
        "Esta guía compara los dos enfoques de manera honesta—sin clasificaciones, puntos de referencia o tasas de éxito inventadas. Para el flujo de trabajo de combinación, consulta [Captura de pantalla a aviso](/blog/screenshot-to-prompt-website-rebuild). Para los conceptos básicos de extracción, consulta [Convierte un sitio web en un aviso de IA](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "¿Qué le pide una reconstrucción solo con captura de pantalla al modelo que haga?",
      "paragraphs": [
        "En un camino solo con captura de pantalla, adjuntas una imagen (captura de página completa, banda recortada o captura de pantalla de teléfono) y pides a Cursor, v0, Lovable, Bolt, ChatGPT o Claude que reconstruyan la interfaz de usuario. Los modelos de visión pueden inferir la densidad del diseño, el peso del color y la jerarquía aproximada.",
        "Aún así, **adivinan** etiquetas exactas de botones, orden de navegación, nombres de campos de formulario y cadenas de precios cuando el OCR es difuso o el texto es pequeño. Los modelos a menudo inventan conteos de tarjetas, insignias y testimonios que nunca estuvieron en la página. Ese es el principal modo de falla de captura de pantalla a código sin una fuente de verdad textual."
      ],
      "bullets": [
        "Fuerte en peso visual, sensación de espaciado y composición general",
        "Débil en cadenas exactas, orden de hitos y elementos de lista repetidos",
        "Fácil de sobreajustar el cromo decorativo que el producto no necesita",
        "Sin restricciones de pila integradas a menos que las escribas tú mismo"
      ]
    },
    {
      "heading": "¿Qué captura una exportación de URL a aviso en su lugar?",
      "paragraphs": [
        "LinkToPrompt obtiene **HTML público** (con verificaciones SSRF), extrae señales útiles de la página y utiliza OpenAI para dar forma a un aviso de texto pulido para tu modo (reconstrucción, diseño, contexto o personalizado) y herramienta objetivo. La exportación es evidencia de lo que el documento realmente expone—no una sesión de navegador en vivo.",
        "Opcionalmente, la misma ejecución puede mostrar una **captura de pantalla de página completa** junto al aviso para descargar. LinkToPrompt **no** envía esa imagen a OpenAI; solo el contenido extraído alimenta el aviso de texto. Las capturas de pantalla son opcionales; la generación del texto no espera el éxito de la captura.",
        "Límites honestos: las aplicaciones pesadas en JavaScript pueden extraer poco; las URL solo de inicio de sesión y localhost están fuera de alcance; las URL, avisos y capturas de pantalla no se almacenan del lado del servidor. Flujo del producto: [Cómo funciona](/how-it-works)."
      ],
      "bullets": [
        "Fuerte en etiquetas, jerarquía de encabezados, CTAs y orden de secciones a partir de HTML público",
        "Más débil por sí sola en espaciado fino, contraste y densidad visual",
        "Markdown editable que puedes recortar antes de pegar en un agente",
        "Captura de pantalla opcional como compañero visual—no una dependencia requerida"
      ]
    },
    {
      "heading": "Captura de pantalla única vs URL a aviso: hechos lado a lado",
      "paragraphs": [
        "Usa la tabla como una lista de verificación de arquitectura—no como una hoja de puntuación. Elige en función de lo que tu página de referencia expone en HTML público y si tu herramienta de IA acepta imágenes en la misma ejecución."
      ],
      "table": {
        "headers": [
          "Pregunta",
          "Captura de pantalla única",
          "URL a aviso (texto de LinkToPrompt)",
          "Ambos juntos"
        ],
        "rows": [
          [
            "Fuente de verdad para el texto",
            "OCR / adivinanza del modelo",
            "Cadenas de HTML público extraídas",
            "El texto gana para cadenas; la imagen para apariencia"
          ],
          [
            "Fuente de verdad para la sensación del diseño",
            "Píxeles",
            "Señales de diseño en markdown (a menudo incompletas)",
            "Imagen para densidad; texto para regiones"
          ],
          [
            "Funciona si la captura de imagen falla",
            "No—la imagen es la entrada",
            "Sí—el aviso de texto sigue funcionando",
            "Retrocede a solo texto"
          ],
          [
            "Mejor primera solicitud",
            "“Coincide con esta imagen; solo datos simulados”",
            "“Sigue este markdown; solo datos simulados”",
            "“Cadenas del markdown; espaciado de la imagen”"
          ],
          [
            "Riesgo típico",
            "Etiquetas inventadas y estadísticas falsas",
            "Regiones faltantes renderizadas por JS",
            "Sobrecarga de ambos artefactos a la vez"
          ]
        ]
      }
    },
    {
      "heading": "¿Cuándo deberías preferir URL a aviso primero?",
      "paragraphs": [
        "Prefiere URL a aviso cuando el **texto de marketing y la estructura de la página aparecen en el HTML inicial**—documentos, páginas de destino, sitios de marketing simples. Quieres etiquetas de navegación congeladas, orden de H1/H2 y verbos de CTA antes de cualquier pulido visual.",
        "También prefieres esto cuando tu agente de codificación es **primero texto** (muchos agentes de IDE funcionan mejor con un archivo markdown de repositorio que puedes mencionar con @). Guarda la exportación limpia como `reference/page.md`, añade pila y objetivos no deseados, luego itera con listas de verificación de etiquetas en lugar de “hacerlo más cercano”.",
        "Transferencias específicas de pila: [URL a Next.js App Router](/blog/url-to-nextjs-prompt), [URL a React & Tailwind](/blog/url-to-tailwind-react-prompt), [URL a HTML & CSS](/blog/url-to-html-css-prompt), [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "¿Cuándo es suficiente una captura de pantalla—o mejor como el artefacto principal?",
      "paragraphs": [
        "Comienza con una captura de pantalla cuando el HTML público es escaso pero la **página de marketing renderizada aún pinta un diseño claro** que puedes ver en una captura de página completa. Toma nota de las cadenas faltantes tú mismo antes de hacer la solicitud—no inventes precios de competidores o testimonios.",
        "Las capturas de pantalla también ayudan después de un sólido resumen de texto cuando el espaciado, la densidad de tarjetas o el recorte del héroe aún se ven mal. Eso es combinación, no solo captura de pantalla: mantén el markdown como la fuente de verdad de las cadenas. Opciones de captura gratis: [Captura de pantalla de página completa del sitio web](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "¿Cómo ejecutas el flujo de trabajo híbrido honesto?",
      "paragraphs": [
        "1. Pega una URL pública http(s) en [LinkToPrompt](https://www.linktoprompt.com/en). Elige **Reconstruir** (o **Diseñar** para tokens). Mantén la captura de pantalla opcional si planeas adjuntar una imagen.",
        "2. Edita el markdown: corrige nombres de productos, elimina el cromo ruidoso, añade pila (“Next.js App Router, TypeScript, Tailwind”) y objetivos no deseados (“sin autenticación, solo datos simulados, sin estadísticas inventadas”).",
        "3. Descarga la captura de pantalla cuando aparezca. En la misma ejecución del agente, pega el texto y adjunta la imagen. Di explícitamente: texto para cadenas y orden de secciones; imagen para espaciado y peso visual.",
        "4. Acepta una pantalla o una banda de UI por primera vez. Solicitudes con alcance de sección: [Copia cualquier sección de UI](/blog/copy-ui-section-from-website-ai). Disciplina de especificación: [Ingeniería de avisos para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Guías relacionadas",
      "paragraphs": [
        "Comienza en [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Profundización en la combinación: [Captura de pantalla a aviso](/blog/screenshot-to-prompt-website-rebuild). Extracción: [Convierte un sitio web en un aviso de IA](/blog/turn-website-into-ai-prompt). Resumen de la marca: [¿Qué es LinkToPrompt?](/blog/what-is-linktoprompt). Más en el [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Es mejor captura de pantalla a código que URL a aviso?",
      "answer": "Ninguno es universalmente mejor. La captura de pantalla única es más fuerte en sensación visual y más débil en etiquetas exactas. URL a aviso congela cadenas y estructura de HTML público. Muchas reconstrucciones funcionan mejor cuando combinas ambos y dejas que el texto gane para el contenido."
    },
    {
      "question": "¿LinkToPrompt requiere una captura de pantalla para el aviso de texto?",
      "answer": "No. El aviso de texto listo para IA se genera a partir de HTML público de manera independiente. Una captura de pantalla de página completa es opcional. Si la captura falla, el aviso de texto sigue funcionando."
    },
    {
      "question": "¿LinkToPrompt envía capturas de pantalla a OpenAI?",
      "answer": "No. OpenAI procesa el contenido de la página extraído para generar el aviso de texto. Las capturas de pantalla se capturan a través de un proxy de servidor separado para visualización y descarga y no se envían a OpenAI por LinkToPrompt."
    },
    {
      "question": "¿Cuándo debo usar solo captura de pantalla?",
      "answer": "Cuando solo tienes una imagen, o cuando el HTML público es demasiado escaso para extraer una estructura útil pero la página renderizada sigue siendo clara visualmente. Enumera manualmente las etiquetas críticas antes de hacer la solicitud para que el modelo no las invente."
    },
    {
      "question": "¿Qué es URL a aviso con LinkToPrompt?",
      "answer": "Pegas una URL pública; LinkToPrompt obtiene HTML público y produce un aviso de texto listo para IA (a menudo incluyendo señales de estilo de sistema de diseño cuando están presentes), más una captura de pantalla de página completa opcional. Gratis, sin inicio de sesión, y no almacena URLs, avisos o capturas de pantalla del lado del servidor."
    },
    {
      "question": "¿Puedo reconstruir un producto completo a partir de una captura de pantalla o un aviso?",
      "answer": "Trata la primera pasada como una pantalla o una banda de UI. Los productos completos necesitan múltiples referencias, tus propios activos de marca y objetivos no deseados explícitos. LinkToPrompt no concede derechos para copiar las marcas registradas o la marca distintiva de otra empresa."
    }
  ]
};

export default translation;
