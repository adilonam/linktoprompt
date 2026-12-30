import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt para clonar un sitio web con Claude Artifacts (+ captura)",
  "description": "Prompt para clonar un sitio web para Claude Artifacts: pega una URL pública en LinkToPrompt para obtener texto de IA y una captura de pantalla completa opcional.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: ¿qué es un prompt para clonar un sitio web para Claude Artifacts?",
      "paragraphs": [
        "**TL;DR —** Un **prompt para clonar un sitio web** (o **prompt para clonar una página**) es un briefing estructurado que fija el orden de secciones, los CTAs y las señales de diseño de una página pública para que una herramienta de IA pueda reconstruir **una pantalla** para tu producto. Para **Claude Artifacts**, pega una URL pública en [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), genera un prompt de texto listo para IA más una **captura de pantalla completa opcional**, edita pila/no objetivos y pégalo en un chat de Claude que pueda abrir un Artifact. Gratis, sin inicio de sesión. Si la captura falla, **el prompt de texto sigue funcionando**.",
        "Esta guía es la **transferencia URL → Claude Artifacts**. Los agentes de repo que editan archivos in situ son distintos: [Claude Code](/blog/clone-website-with-claude-code), [Cursor](/blog/clone-website-with-cursor). Un esqueleto reutilizable para rellenar (no específico de Artifacts): [Plantilla de prompt para clonar aplicación web](/blog/web-app-clone-prompt-template). Pegado en constructores para v0/Lovable/Bolt: [Sitio web a Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "¿Por qué un prompt de clonación congelado supera a «clona este sitio web» en Claude?",
      "paragraphs": [
        "Una petición simple de «clona este sitio web» más una URL a menudo hace que Claude adivine etiquetas, invente tarjetas o espere una navegación que quizá no devuelva el HTML que esperabas. Un **prompt de clonación** de LinkToPrompt fija lo que muestra realmente el **HTML público**—etiquetas de navegación, orden de encabezados, verbos de botones—para que el Artifact pueda coincidir con la estructura en lugar de inventar una landing genérica.",
        "LinkToPrompt obtiene HTML público (con comprobaciones SSRF), da forma a un briefing listo para IA con OpenAI y puede mostrar una captura de pantalla completa opcional junto al texto. La captura es **para ti**, para adjuntarla en Claude cuando el chat acepte imágenes; LinkToPrompt **no** envía capturas a OpenAI. La generación del prompt no espera al éxito de la captura.",
        "Límites honestos: las SPA con mucho JavaScript pueden extraerse de forma incompleta; las URL solo de login y localhost están fuera de alcance; las URL, prompts y capturas no se almacenan en el servidor. Flujo del producto: [Cómo funciona](/how-it-works)."
      ],
      "bullets": [
        "Markdown editado = fuente de verdad para etiquetas y orden de secciones",
        "Captura de pantalla completa opcional = espaciado y peso visual",
        "Una pantalla pública por primera pasada de Artifact",
        "El prompt de texto sigue funcionando si la captura falla"
      ]
    },
    {
      "heading": "¿Cómo generas un prompt para clonar un sitio web en LinkToPrompt?",
      "paragraphs": [
        "1. Abre [LinkToPrompt](https://www.linktoprompt.com/en#tool)—sin cuenta.",
        "2. Pega una URL http(s) **pública** donde la estructura aparezca en el HTML inicial (páginas de marketing y documentación suelen funcionar mejor que shells muy dependientes del cliente).",
        "3. Elige **Rebuild this web app** para regiones y CTAs; añade **Copy the design** cuando necesites roles de color/tipo/espaciado. Objetivo **Claude** o **generic**.",
        "4. Mantén la captura opcional activada si planeas adjuntar una imagen en Claude.",
        "5. Genera y edita: nombre del producto, verbos del CTA principal, pila («React de un solo archivo + Tailwind para un Artifact» o tu pila Artifact preferida) y no objetivos («sin auth, solo datos simulados, sin estadísticas o testimonios inventados»).",
        "6. Copia el markdown limpio. Descarga la captura cuando aparezca."
      ]
    },
    {
      "heading": "¿Cómo debes pegar el prompt de clonación en Claude Artifacts?",
      "paragraphs": [
        "Inicia un chat de Claude que pueda crear un **Artifact** (panel de vista previa interactivo). Pon **instrucciones primero**, luego el markdown de LinkToPrompt bajo un encabezado claro como `## Reference spec`. Pide a Claude que abra un solo Artifact para **una pantalla**—no una app multi-ruta en la primera pasada.",
        "Cuando el chat acepte imágenes, adjunta la captura de pantalla completa en el **mismo turno** que la primera petición de construcción. Indica a Claude: el markdown manda en cadenas y orden de secciones; la imagen manda en espaciado y peso visual. Si falta la imagen, continúa con texto y anota tú mismo las incógnitas visuales.",
        "Los seguimientos deben ser quirúrgicos—«coincide con la cadena H1 de la especificación», «ajusta el hueco del hero para que coincida con la captura»—no «rehaz toda la página». Cuando superes Artifacts y necesites un repo, lleva el mismo briefing a [Cursor](/blog/clone-website-with-cursor) o [Claude Code](/blog/clone-website-with-claude-code)."
      ],
      "bullets": [
        "Instrucciones + no objetivos encima de la exportación pegada",
        "Un Artifact = una pantalla (o una banda principal)",
        "Adjunta captura cuando esté disponible; no bloquees por ella",
        "Comprobaciones de aceptación ligadas a etiquetas del prompt"
      ]
    },
    {
      "heading": "¿Qué debe incluir cada prompt para clonar un sitio web (checklist listo para copiar)?",
      "paragraphs": [
        "**Objetivo** — Una frase: qué pantalla reconstruyes y por qué (ejemplo: reconstruir la página pública de precios como demo estática Artifact con datos simulados para mi producto).",
        "**Páginas / secciones (en orden)** — Lista numerada de la exportación limpia de LinkToPrompt: etiquetas de header/nav; hero (titular, subcopy, CTAs); cada banda de contenido; columnas de footer que importen.",
        "**Diseño y pila** — Viewport objetivo, ancho de contenido y la pila compatible con Artifact que quieres (por ejemplo un componente React único con clases Tailwind). Nombra los no objetivos junto a ellos.",
        "**Tokens de diseño** — Roles hex primario/accento, roles tipográficos, notas de radio de Design mode o tu marca—no morados inventados por defecto.",
        "**Restricciones** — Coincidir orden de secciones y etiquetas de CTA de este briefing; no inventar precios, testimonios, valoraciones ni métricas; solo tu branding; termina con tres a cinco casillas de aceptación.",
        "¿Necesitas un esqueleto más largo con encabezados de interacciones? Usa [Plantilla de prompt para clonar aplicación web](/blog/web-app-clone-prompt-template). Condiciones de parada: [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "¿Cómo se comparan Claude Artifacts con v0, Lovable, Bolt y Cursor?",
      "paragraphs": [
        "El **prompt para clonar un sitio web** de LinkToPrompt es compartido. Cambia **dónde pegas y qué pides después**. La tabla enumera solo hechos de proceso—sin rankings ni tasas de éxito inventadas."
      ],
      "table": {
        "headers": [
          "Herramienta",
          "Qué pegar primero",
          "Hábito de captura",
          "Primera petición de seguimiento"
        ],
        "rows": [
          [
            "Claude Artifacts",
            "Pila + no objetivos + bloque Rebuild recortado; pide un Artifact",
            "Adjuntar cuando el chat admita imágenes",
            "Una pantalla; pulir etiquetas antes de ampliar alcance"
          ],
          [
            "v0",
            "Línea de pila corta + bandas recortadas (hero → prueba → CTA)",
            "Adjuntar cuando esté disponible",
            "Una pantalla de landing; exportar a tu app después"
          ],
          [
            "Lovable / Bolt",
            "Lenguaje de producto + mapa de secciones; desactiva plantillas auth/db no usadas",
            "Adjuntar cuando esté disponible; solo texto también vale",
            "Página de marketing única; solo datos simulados"
          ],
          [
            "Cursor",
            "Guarda `references/page-spec.md` (+ PNG) y @-menciona ambos",
            "Normativo para espaciado; markdown para cadenas",
            "Mapea bandas a archivos; planifica e implementa"
          ]
        ]
      }
    },
    {
      "heading": "¿Qué guías relacionadas deberías leer después?",
      "paragraphs": [
        "Claude en terminal/repo: [Clonar un sitio web con Claude Code](/blog/clone-website-with-claude-code). Análisis en chat sin Artifact: [Sitio web a prompt para ChatGPT y Claude](/blog/website-to-prompt-chatgpt-claude). Clon de UI multi-herramienta: [Clonar aplicación web: copia cualquier UI con IA](/blog/clone-web-app-ui-with-ai). Solo una banda: [Copiar cualquier UI](/blog/copy-ui-section-from-website-ai).",
        "Empieza a generar en [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Más en el [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué es un prompt para clonar un sitio web (o prompt para clonar una página)?",
      "answer": "Es un briefing estructurado—normalmente iniciado desde una URL pública vía LinkToPrompt—que fija orden de secciones, CTAs y señales de diseño para que una herramienta de IA reconstruya una pantalla para tu producto. Para Claude Artifacts, pegas ese briefing en un chat de Claude y pides una vista previa de un solo Artifact."
    },
    {
      "question": "¿Cómo hago un prompt de clonación para Claude Artifacts?",
      "answer": "Pega una URL pública en LinkToPrompt, genera un prompt Rebuild (y Design opcional) más una captura de pantalla completa opcional, edita pila y no objetivos, luego pégalo en un chat de Claude que pueda abrir un Artifact. Adjunta la captura cuando el chat acepte imágenes. Si la captura falla, continúa con el prompt de texto."
    },
    {
      "question": "¿Es lo mismo que Claude Code o la plantilla de clonación de aplicación web?",
      "answer": "No. Esta guía es la ruta de pegado URL → Claude Artifacts. Claude Code edita archivos en un repo. La plantilla de prompt para clonar aplicación web es un esqueleto reutilizable para rellenar que puedes usar en varias herramientas, incluidos Artifacts."
    },
    {
      "question": "¿LinkToPrompt da tanto un prompt de clonación como una captura?",
      "answer": "Sí. Cada ejecución produce un prompt de texto listo para IA desde HTML público. Una captura de pantalla completa es opcional y se muestra junto al prompt cuando la captura tiene éxito. Si la captura falla, el prompt de texto de clonación sigue funcionando."
    },
    {
      "question": "¿Puedo usar el mismo prompt para clonar un sitio web en v0, Lovable, Bolt y Cursor?",
      "answer": "Sí. Parte de la misma exportación de LinkToPrompt y ajusta cómo pegas: un Artifact para Claude, bloques recortados para v0/Lovable/Bolt, o menciones @ de markdown en repo para Cursor. Mantén los mismos no objetivos en todas las herramientas."
    },
    {
      "question": "¿Funcionará en un sitio web con mucho JavaScript?",
      "answer": "LinkToPrompt lee HTML público y no ejecuta completamente el JavaScript de la página, así que las SPA pueden extraerse de forma incompleta. Prefiere una URL pública más estática o pega manualmente las etiquetas que falten antes de pedir a Claude Artifacts."
    },
    {
      "question": "¿Está bien publicar el branding de otro sitio a partir del prompt de clonación?",
      "answer": "No. Usa el flujo para reconstruir diseño y estructura para tu propio proyecto o para aprender. Sustituye logotipos, marcas y activos de marca distintivos salvo que tengas permiso."
    }
  ]
};

export default translation;