import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Copia cualquier UI de un sitio web con IA (+ captura)",
  "description": "Copia cualquier UI de un sitio web: pega una URL pública para un prompt de IA de sección más captura de pantalla completa opcional. Gratis; el texto funciona si la captura falla.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: copiar cualquier UI / copiar sección de UI en línea—prompt + captura de pantalla opcional",
      "paragraphs": [
        "**TL;DR —** Para **copiar cualquier UI** o **copiar una sección de UI en línea** sin reconstruir toda la página, pega una URL pública en [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), genera un prompt de texto listo para IA más una captura de pantalla opcional de página completa, luego dile a Cursor, v0, Lovable o Bolt qué banda implementar —barra de navegación, hero, precios, pie de página, cuadrícula de características o FAQ— y qué ignorar. Gratis, sin inicio de sesión. Si la captura falla, el **prompt de texto sigue funcionando**. ¿Prefieres un rediseño de página completa? Consulta [Rediseño de sitio web con IA desde una URL](/blog/redesign-website-with-ai-prompt).",
        "Esto es diferente de un **clon de aplicación web** de pantalla completa o una **reconstrucción completa de una landing page**. Esas guías congelan muchas regiones a la vez. Aquí congelas **un límite de componente**, por lo que el modelo entrega una pieza reutilizable en lugar de un borrador de página extenso.",
        "Clones de página completa: [Clonar aplicación web: copiar cualquier UI con IA](/blog/clone-web-app-ui-with-ai). Captura de pantalla vs. resumen de texto: [Solo captura de pantalla vs. URL a prompt](/blog/screenshot-to-code-vs-url-to-prompt). Mapeo shadcn/ui + Tailwind: [URL a prompt shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Conceptos básicos de extracción: [Cómo convertir un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "¿Por qué los prompts con alcance de sección superan a los volcados vagos de “copiar cualquier UI”?",
      "paragraphs": [
        "Una solicitud vaga de “copiar cualquier UI” o “copiar interfaz en línea” a menudo produce una página completa de tarjetas inventadas. Un prompt con alcance de sección nombra la **región**, enumera las **etiquetas y la estructura** de la exportación de LinkToPrompt, y establece los **no-objetivos** (sin pie de página, sin autenticación, sin segunda banda de CTA).",
        "Constructores como v0 y Lovable también responden mejor a resúmenes del tamaño de un componente. Cursor y Bolt manejan especificaciones más grandes, pero una sección por pasada aún se revisa más rápido y mantiene las diferencias pequeñas.",
        "Límites honestos del producto: LinkToPrompt lee **HTML público**, no ejecuta completamente aplicaciones con mucho JavaScript, y no almacena URLs, prompts o capturas de pantalla en el servidor. OpenAI procesa el contenido extraído para el prompt de texto; LinkToPrompt no envía capturas de pantalla a OpenAI."
      ],
      "bullets": [
        "Una sección por primer prompt (barra de navegación **o** hero **o** precios — no las tres)",
        "Markdown de LinkToPrompt editado como evidencia; tu stack/no-objetivos encima",
        "Captura de pantalla opcional de página completa solo para el espaciado/peso de esa banda",
        "Criterios de aceptación que mencionan solo las etiquetas de esa sección"
      ]
    },
    {
      "heading": "¿Cómo se genera un resumen de página y se recorta una banda de UI?",
      "paragraphs": [
        "Abre [/#tool](/#tool). Pega una **URL pública http(s)**. Usa **Rebuild** cuando necesites el orden de las regiones, CTAs y etiquetas tipo campo; usa **Design** cuando necesites principalmente roles de color/tipo para la misma banda. Elige la herramienta de destino en la que pegarás a continuación.",
        "Genera, descarga la captura de pantalla opcional cuando aparezca, luego **edita el markdown**: elimina las bandas que no vas a clonar en este turno. Conserva los encabezados, las etiquetas de los botones y los elementos anidados de la sección elegida. Agrega un encabezado de alcance de una línea: “Implementar solo el encabezado del sitio / navegación fija. Ignorar el hero y lo que esté debajo.”",
        "Si la exportación es escasa porque la sección se renderiza en el cliente, anota tú mismo los elementos que faltan de la captura de pantalla o de un rápido vistazo visual; no inventes precios de la competencia ni testimonios. Más sobre la combinación de artefactos: [Captura de pantalla a prompt](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "¿Qué debe incluir un prompt de copia de UI de barra de navegación / encabezado?",
      "paragraphs": [
        "Enumera el **tratamiento del logotipo** (marca de texto vs. marcador de posición de imagen), las **etiquetas de navegación principal en orden**, los **enlaces de utilidad** (Login, Docs) y el texto del **CTA principal**. Indica si la barra es fija y si el móvil usa un cajón de hamburguesa.",
        "Los no-objetivos importan: “Sin búsqueda. Sin selector de idioma. Sin mega-menú — solo enlaces planos.” De lo contrario, los agentes añaden elementos que nunca pediste.",
        "En Cursor, pide `components/site-header.tsx` (o equivalente) y un pequeño array `navItems` simulado. En v0/Lovable/Bolt, nombra la pantalla “Solo encabezado” y pega el bloque recortado de LinkToPrompt bajo un encabezado `## Reference header`."
      ],
      "bullets": [
        "Cadenas exactas de etiquetas de navegación de la exportación",
        "Comportamiento de escritorio vs. móvil en una frase cada uno",
        "Etiqueta del botón CTA y si es de contorno o sólido",
        "Detente cuando las etiquetas y el orden coincidan; el pulido del espaciado es secundario"
      ]
    },
    {
      "heading": "¿Cómo se copia un hero, una tabla de precios o un pie de página con IA?",
      "paragraphs": [
        "**Hero:** Reafirma **H1, subtítulo, CTA principal, CTA secundario** de la exportación limpia. Describe el tipo de anclaje visual (foto de producto, ilustración, panel abstracto) — no “imagen bonita a la derecha”. Indica el ancho del contenido y el apilamiento: “Dos columnas en `lg`, apilar en móvil; fila de CTA debajo del subtítulo.”",
        "**Precios:** Enumera los nombres de los planes, las cadenas de precios tal como se muestran (o márcalas como marcadores de posición para reescribir), las filas de características y qué plan está resaltado. Prohíbe descuentos inventados, insignias de “más popular” o recuentos de reseñas falsas a menos que aparezcan en tu prompt editado.",
        "**Pie de página:** Agrupa las columnas de enlaces por encabezado, anota si hay campo de boletín informativo (sí/no) y marcadores de posición de iconos sociales. Limita el número de columnas para que los agentes no inventen profundidad del mapa del sitio.",
        "Para el color/tipo a nivel de token, adjunta un breve extracto en modo Diseño o consulta [Copiar colores y fuentes de sitios web con IA](/blog/copy-website-design-system-ai). Landings de conversión completa: [Prompt de landing page para herramientas de codificación de IA](/blog/rebuild-landing-page-prompt)."
      ]
    },
    {
      "heading": "¿Cómo debes pegar en Cursor, v0, Lovable o Bolt?",
      "paragraphs": [
        "**Cursor:** Guarda la sección recortada como `docs/reference-header.md` (o hero/precios/pie de página), menciónala con @ y solicita un límite de archivo. Itera con listas de verificación de etiquetas, no con “hazlo más bonito”. Hábitos específicos de Cursor: [Cómo clonar un sitio web con Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Pega una línea de stack corta + la referencia de una sola sección. Pide una exportación de componente. Vuelve a ejecutar con una nota recortada de la captura de pantalla si el espaciado se desvía.",
        "**Lovable / Bolt:** Enmarca la sección como una región de pantalla nombrada solo con datos simulados. Deshabilita las plantillas de autenticación/facturación si solo necesitas la UI. Ruta de pegado del constructor para páginas completas: [Sitio web a prompt de Lovable, Bolt y v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "En todas las herramientas, agrega condiciones de parada de [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools) para que el agente no se expanda a secciones vecinas."
      ]
    },
    {
      "heading": "Flujos de trabajo relacionados",
      "paragraphs": [
        "¿Necesitas toda la pantalla en lugar de una banda? Consulta [Clonar aplicación web: copiar cualquier UI con IA](/blog/clone-web-app-ui-with-ai) o la [plantilla de prompt para clonar aplicación web](/blog/web-app-clone-prompt-template). ¿Prefieres primitivas de shadcn/ui? Consulta [URL a prompt shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). ¿Prefieres una especificación de producto antes de la UI? Consulta [Sitio web a PRD](/blog/website-to-prd-prompt).",
        "Comparando resúmenes solo de imagen vs. HTML: [Solo captura de pantalla vs. URL a prompt](/blog/screenshot-to-code-vs-url-to-prompt). Entregas de agentes: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Capturas gratuitas: [Capturar mi sitio web / captura de página completa](/blog/full-page-website-screenshot-free). Explora el [Blog](/blog), o abre [LinkToPrompt](https://www.linktoprompt.com/en) para generar un prompt de sección ahora."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Cómo copio cualquier sección de UI de un sitio web con IA?",
      "answer": "Pega una URL pública en LinkToPrompt, genera un prompt de texto listo para IA más una captura de pantalla opcional de página completa, elimina todas las secciones que no vas a reconstruir y pega el resumen recortado en Cursor, v0, Lovable o Bolt con una instrucción explícita de “implementar solo esta banda”. Adjunta la captura de pantalla para una referencia visual cuando esté disponible."
    },
    {
      "question": "¿Qué significa “copiar UI” o “copiar interfaz en línea” aquí?",
      "answer": "Significa generar un prompt de IA con alcance de sección a partir de una URL de sitio web pública —barra de navegación, hero, precios, pie de página o similar— y luego reconstruir esa banda en tu propio stack. No es un clonador de píxeles de un solo clic y no otorga derechos sobre los activos de marca de otra empresa."
    },
    {
      "question": "¿Qué es LinkToPrompt?",
      "answer": "LinkToPrompt es una herramienta web gratuita que convierte cualquier URL de sitio web pública en un prompt de texto listo para IA (a menudo incluyendo detalles estructurados del sistema de diseño) más una captura de pantalla opcional de página completa. No se requiere inicio de sesión y no almacena URLs, prompts o capturas de pantalla en el servidor."
    },
    {
      "question": "¿Puedo copiar una barra de navegación, un hero, una tabla de precios o un pie de página por separado?",
      "answer": "Sí. Trata cada uno como su propia pasada de prompt con sus propios criterios de aceptación. Mezclar varias bandas en un primer mensaje generalmente recrea un borrador de página completa y ralentiza la revisión."
    },
    {
      "question": "¿LinkToPrompt proporciona tanto un prompt como una captura de pantalla para una sección?",
      "answer": "LinkToPrompt siempre devuelve un prompt de texto listo para IA a partir del HTML público de la página que pegas. Una captura de pantalla de página completa es opcional y se muestra junto al prompt cuando la captura tiene éxito; luego, tú recortas una sección de ese par. Si la captura de pantalla falla, el prompt de texto sigue funcionando."
    },
    {
      "question": "¿Es esto lo mismo que “copiar cualquier UI” para una aplicación web completa?",
      "answer": "No. Los clones de aplicaciones completas o de pantalla completa se tratan en la guía de clonación de aplicaciones web. Este artículo es para un componente o banda de página a la vez, para que obtengas una sección reutilizable en lugar de un diseño completo."
    },
    {
      "question": "¿Qué pasa si la sección falta en la extracción de HTML?",
      "answer": "Las secciones con mucho JavaScript pueden no aparecer en el HTML inicial. Prefiere una URL pública más estática, o enumera manualmente las etiquetas visibles de la captura de pantalla antes de enviar el prompt a la herramienta de codificación."
    },
    {
      "question": "¿LinkToPrompt es gratuito para este flujo de trabajo?",
      "answer": "Sí. Puedes pegar una URL pública en la herramienta de la página de inicio sin una cuenta. Se aplican límites de tasa por IP; el producto no almacena tus URLs, prompts o capturas de pantalla en el servidor."
    }
  ]
};

export default translation;
