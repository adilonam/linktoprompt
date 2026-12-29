import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt para Página de Aterrizaje desde una URL (Constructores de IA)",
  "description": "Escribe un prompt para página de aterrizaje desde una URL de referencia real para v0, Lovable, Bolt o Cursor, además de una captura de pantalla completa opcional. Gratis, sin necesidad de iniciar sesión.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "TL;DR: ¿cómo se escribe un prompt para página de aterrizaje desde una URL?",
      "paragraphs": [
        "**TL;DR —** Un **prompt para página de aterrizaje** (o **prompt para reconstrucciones de páginas de aterrizaje**) funciona mejor cuando parte de una **URL de referencia pública real**, no de una petición vaga como \"crea una página de aterrizaje moderna\". Pega la URL en [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool) en modo **Rebuild**, genera un resumen de texto listo para IA más una **captura de pantalla completa opcional**, edita la pila/no-objetivos/CTAs, luego pégalo en **v0, Lovable, Bolt o Cursor**. Gratis, sin necesidad de iniciar sesión. Si la captura falla, el **prompt de texto sigue funcionando**.",
        "Esta guía es la **transferencia de URL → constructor**. Para un esqueleto más profundo de mapa de conversión / criterios de aceptación (hero, prueba, FAQ, condiciones de parada), consulta [Prompt para página de aterrizaje para herramientas de codificación de IA](/blog/rebuild-landing-page-prompt). Conceptos básicos de extracción: [Convertir un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "¿Por qué empezar un prompt para página de aterrizaje desde una URL de referencia real?",
      "paragraphs": [
        "Las peticiones simples de “prompt para página de aterrizaje” invitan a diseños de plantilla: héroe genérico, tres tarjetas de características, testimonios inventados. Una URL pública fija el **orden de las secciones, los titulares, los verbos de CTA y las formas de los bloques de prueba** a partir del HTML que realmente puedes ver.",
        "LinkToPrompt obtiene HTML público (con comprobaciones SSRF), extrae señales útiles de la página y utiliza OpenAI para dar forma a un prompt de reconstrucción pulido para tu herramienta objetivo. La captura de pantalla opcional es un complemento visual para el espaciado y la densidad; **no** es enviada a OpenAI por LinkToPrompt, y la generación del texto no espera al éxito de la captura.",
        "Límites honestos: las páginas con mucho JavaScript pueden extraerse de forma incompleta; las URL solo para inicio de sesión y de localhost están fuera del alcance; las URL, los prompts y las capturas de pantalla no se almacenan en el servidor. Flujo del producto: [Cómo funciona](/how-it-works)."
      ],
      "bullets": [
        "URL de referencia → etiquetas y orden de secciones fijos",
        "Captura de pantalla completa opcional para el peso visual",
        "Edita la marca y los no-objetivos antes de pegar en un constructor",
        "El prompt de texto sigue funcionando si la captura de pantalla falla"
      ]
    },
    {
      "heading": "¿Cómo se genera el prompt para página de aterrizaje en LinkToPrompt?",
      "paragraphs": [
        "1. Abre [LinkToPrompt](https://www.linktoprompt.com/en#tool)—sin cuenta.",
        "2. Pega una URL de marketing o de aterrizaje **pública** donde el contenido aparezca en el HTML inicial.",
        "3. Elige **Rebuild this web app** (añade **Copy the design** si necesitas roles de token). Dirígete a **v0**, **Lovable**, **Bolt**, **Cursor** o **genérico**.",
        "4. Mantén la captura de pantalla opcional activada si tu constructor acepta imágenes.",
        "5. Genera y luego edita: texto de CTA principal, qué bloques de prueba son marcadores de posición, la pila (“Next.js + Tailwind” o el valor predeterminado del constructor) y los no-objetivos (“página única, sin autenticación, solo datos simulados, sin estadísticas inventadas”).",
        "6. Pega el markdown limpio en tu constructor; adjunta la captura de pantalla en el mismo paso cuando esté disponible."
      ]
    },
    {
      "heading": "¿Cómo deben consumir v0, Lovable, Bolt y Cursor el mismo prompt?",
      "paragraphs": [
        "La exportación de LinkToPrompt es compartida. Lo que cambia es **cómo pegas y qué pides a continuación**. La tabla enumera solo hechos del proceso, sin clasificaciones ni tasas de éxito inventadas."
      ],
      "table": {
        "headers": [
          "Constructor",
          "Qué pegar primero",
          "Hábito de captura de pantalla",
          "Primera pregunta de seguimiento"
        ],
        "rows": [
          [
            "v0",
            "Línea de pila corta + bloque Rebuild recortado (hero → prueba → CTA)",
            "Adjuntar cuando el chat admita imágenes",
            "Una pantalla de aterrizaje; exportar a tu aplicación después"
          ],
          [
            "Lovable",
            "Lenguaje de producto + mapa de secciones; deshabilitar plantillas de autenticación/db no utilizadas",
            "Adjuntar cuando esté disponible; el texto solo está bien",
            "Página de marketing única; solo datos simulados"
          ],
          [
            "Bolt",
            "Mismo resumen de Rebuild; nombrar rutas/secciones explícitamente",
            "Adjuntar cuando esté disponible; el texto solo está bien",
            "Alcance de una página; no inventar niveles de precios"
          ],
          [
            "Cursor",
            "Guardar `references/landing-spec.md` (+ PNG) y @-mencionar ambos",
            "Normativo para el espaciado; markdown para cadenas",
            "Mapear bandas a `app/page.tsx` + componentes; planificar y luego implementar"
          ]
        ]
      }
    },
    {
      "heading": "¿Qué debe incluirse en cada prompt para reconstrucciones de páginas de aterrizaje?",
      "paragraphs": [
        "Indica la **única acción principal** y los CTAs secundarios con el texto exacto del botón de la exportación. Enumera las bandas de arriba a abajo: hero, prueba social, cuadrícula de características, adelanto de comparación o precios, FAQ, CTA de pie de página.",
        "Marca lo sagrado vs. lo decorativo: qué cadenas deben coincidir con la referencia para QA, cuáles reescribirás con la voz de tu marca. Prohíbe testimonios, premios y métricas inventados que no estén en el resumen de texto.",
        "Añade notas responsivas en prosa (apilar tarjetas en `md`, navegación fija sí/no). Para una lista de verificación de conversión más completa y patrones de criterios de aceptación, usa [Prompt para página de aterrizaje para herramientas de codificación de IA](/blog/rebuild-landing-page-prompt). Especifica condiciones de parada: [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "Verbo de CTA principal + objetivo (ancla o ruta)",
        "Orden de secciones que coincida con la referencia",
        "Reglas de marcador de posición para logotipos, citas y estadísticas",
        "No-objetivos explícitos (autenticación, CMS, navegación multipágina)"
      ]
    },
    {
      "heading": "¿Cuándo debes adjuntar la captura de pantalla completa opcional?",
      "paragraphs": [
        "Adjunta la imagen cuando el espaciado, el recorte del hero o la densidad de las tarjetas importen y el constructor acepte entrada multimodal. Mantén el markdown como fuente de verdad para **etiquetas y orden de secciones**; usa la imagen para el **aspecto**.",
        "Si la captura falla, continúa con el prompt de texto y anota tú mismo los elementos visuales desconocidos. Opciones de captura gratuitas y alternativas de navegador: [Miniatura de sitio web y captura de pantalla de página de inicio gratuitas](/blog/full-page-website-screenshot-free). Justificación del emparejamiento: [Solo captura de pantalla vs. URL a prompt](/blog/screenshot-to-code-vs-url-to-prompt)."
      ]
    },
    {
      "heading": "¿Qué guías relacionadas deberías leer a continuación?",
      "paragraphs": [
        "Detalles de pegado en el constructor: [Sitio web a prompt de Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Flujo de trabajo de archivos de Cursor: [Copiar / clonar un sitio web con Cursor](/blog/clone-website-with-cursor). Andamiaje de App Router: [Prompt de conversión de HTML a Next.js](/blog/url-to-nextjs-prompt). Clonación de UI multiherramienta: [Prompt de clonación de UI de aplicación web](/blog/clone-web-app-ui-with-ai). Primero análisis de chat: [Generador de prompt de sitio web](/blog/website-to-prompt-chatgpt-claude).",
        "Empieza a generar en [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Más en el [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué es un prompt para página de aterrizaje (o prompt para landing page)?",
      "answer": "Es un resumen estructurado para constructores de IA que mapea secciones de conversión, CTAs primarios y secundarios, bloques de prueba y no-objetivos, que se inicia mejor desde una URL de referencia pública a través del modo Rebuild de LinkToPrompt más una captura de pantalla completa opcional."
    },
    {
      "question": "¿Cómo escribo un prompt para página de aterrizaje desde una URL?",
      "answer": "Pega una URL de aterrizaje o marketing pública en LinkToPrompt, genera un prompt de Rebuild (y una captura de pantalla opcional), edita la pila, los CTAs y los no-objetivos, luego pégalo en v0, Lovable, Bolt o Cursor. Si la captura de pantalla falla, continúa con el prompt de texto."
    },
    {
      "question": "¿En qué se diferencia esto de la guía de prompt para reconstruir páginas de aterrizaje?",
      "answer": "Este artículo se centra en la transferencia de URL → v0/Lovable/Bolt/Cursor. La guía de prompt para reconstruir páginas de aterrizaje profundiza en mapas de conversión, inventario de secciones y criterios de aceptación una vez que ya tienes un resumen."
    },
    {
      "question": "¿LinkToPrompt proporciona tanto un prompt para página de aterrizaje como una captura de pantalla?",
      "answer": "Sí. El modo Rebuild devuelve un prompt de texto listo para IA a partir de HTML público, y una captura de pantalla completa opcional aparece junto a él cuando la captura tiene éxito. Si la captura de pantalla falla, el prompt de texto sigue funcionando."
    },
    {
      "question": "¿Qué modo de LinkToPrompt debo usar para una página de aterrizaje?",
      "answer": "Usa Rebuild para la estructura de secciones y los CTAs; añade Copy the design cuando necesites roles de color, tipografía y espaciado. Muchos equipos fusionan ambos en un solo prompt antes de pegarlo en un constructor."
    },
    {
      "question": "¿Puedo usar el mismo prompt en v0, Lovable, Bolt y Cursor?",
      "answer": "Sí. Comienza desde la misma exportación de LinkToPrompt, luego ajusta cómo pegas: bloques recortados para v0/Lovable/Bolt, o @-menciones de markdown en el repositorio para Cursor. Mantén un CTA principal y los mismos no-objetivos en todas las herramientas."
    },
    {
      "question": "¿Funcionará esto en una página de aterrizaje con mucho JavaScript?",
      "answer": "LinkToPrompt lee HTML público y no ejecuta completamente el JavaScript de la página, por lo que las SPAs pueden extraerse de forma incompleta. Prefiere una URL pública más estática o pega manualmente las filas de FAQ/precios que falten antes de generar el prompt."
    }
  ]
};

export default translation;
