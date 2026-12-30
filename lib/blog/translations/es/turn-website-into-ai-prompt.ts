import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Convierte un sitio web en prompt de IA + captura de página completa",
  "description": "Pega cualquier URL pública para convertir un sitio web en un prompt de IA más una captura de pantalla completa opcional. Herramienta gratuita enlace a prompt—sin inicio de sesión; el texto funciona si la captura falla.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: convierte cualquier sitio web en un prompt de IA (+ captura de pantalla completa opcional)",
      "paragraphs": [
        "**TL;DR —** Para **convertir cualquier sitio web en un prompt de IA**, pega una URL pública en [LinkToPrompt](https://www.linktoprompt.com/) (o [la herramienta de la página de inicio](/#tool)), elige un modo y una herramienta de destino, y obtén un markdown estructurado listo para IA más una **captura de pantalla completa opcional**. Gratis, sin inicio de sesión. Si la captura falla, el **prompt de texto sigue funcionando**. Usa la exportación en ChatGPT, Claude, Cursor, Bolt, Lovable, v0 y herramientas similares. ¿Eres nuevo en la marca? Consulta [¿Qué es LinkToPrompt?](/blog/what-is-linktoprompt). Ruta de pegado para chat: [Sitio web a prompt para ChatGPT y Claude](/blog/website-to-prompt-chatgpt-claude).",
        "Cuando quieres que un modelo de IA entienda una página web, el instinto suele ser pegar una captura de pantalla o copiar manualmente el texto visible. Las capturas de pantalla pierden estructura: los encabezados, las etiquetas de los botones y los campos de formulario se convierten en píxeles sobre los que el modelo tiene que adivinar. Copiar y pegar desde el navegador te da fragmentos sin jerarquía y a menudo incluye elementos de navegación que no te interesan. Prefiere primero el texto de URL a prompt; compara los enfoques en [Solo captura de pantalla vs URL a prompt](/blog/screenshot-to-code-vs-url-to-prompt).",
        "Rutas de pegado para constructores: [Sitio web a prompt de Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Ruta de agente local: [Clonar un sitio web con Cursor](/blog/clone-website-with-cursor). Reconstrucción de UI con múltiples herramientas: [Clon de aplicación web: copia cualquier UI con IA](/blog/clone-web-app-ui-with-ai). Entrega a Figma / wireframe: [URL de sitio web a prompt de Figma](/blog/website-to-figma-prompt).",
        "Tres guías más reutilizan la misma exportación: [Clonar un sitio web con Bolt.new](/blog/clone-website-with-bolt); [Clonar un sitio web con v0](/blog/clone-website-with-v0); [Modo agente de GitHub Copilot](/blog/clone-website-with-github-copilot). ¿Moviendo una vista previa de constructor a App Router? Consulta [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt). Lista de verificación de especificaciones: [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools). Emparejamiento visual: [Captura de pantalla a prompt](/blog/screenshot-to-prompt-website-rebuild). Explora más en el [Blog](/blog)."
      ]
    },
    {
      "heading": "¿Qué lee LinkToPrompt y qué omite?",
      "paragraphs": [
        "LinkToPrompt obtiene **HTML disponible públicamente** a través de HTTP. Analiza la estructura del documento (encabezados, párrafos, enlaces, imágenes con texto alternativo y metaetiquetas comunes) y resume las señales de diseño como colores primarios y familias de fuentes cuando aparecen en CSS o estilos en línea.",
        "No ejecuta JavaScript como lo hace un navegador completo. Las aplicaciones de una sola página que renderizan casi todo en el lado del cliente pueden devolver contenido escaso. Las páginas de pago, los paneles de control solo para iniciar sesión y las URL de localhost están fuera de su alcance. El servicio tampoco almacena tus URL o prompts generados; cada ejecución es efímera desde la perspectiva de tu sesión.",
        "Conocer esos límites de antemano ahorra tiempo. Si el texto extraído parece vacío, abre la misma URL en una ventana privada sin iniciar sesión. Si aún es escaso, complementa el prompt con tus propias notas o una URL de marketing estática en lugar de un shell de aplicación autenticado."
      ],
      "bullets": [
        "Funciona bien: sitios de marketing, blogs, documentación, páginas de destino simples",
        "Resultados mixtos: aplicaciones con renderizado pesado en el cliente; prueba una URL pública de página de destino o documentación",
        "No aplica: páginas que requieren autenticación o respuestas no HTML"
      ]
    },
    {
      "heading": "¿Cómo conviertes una URL en un prompt de clonación utilizable?",
      "paragraphs": [
        "Empieza con el **objetivo**, no con la URL. Reconstruir todo el producto necesita el modo Rebuild y un objetivo orientado a la codificación como Cursor. Explicar la página a ChatGPT para un resumen de ventas necesita el modo Context. Copiar la apariencia necesita el modo Design. La herramienta adapta los encabezados de sección y las instrucciones en la salida para esa intención.",
        "Pega la URL y genera. Escanea el markdown en busca de texto principal faltante, etiquetas de navegación incorrectas o enlaces de pie de página duplicados. Edita esas líneas directamente en la salida antes de enviarlas; pequeñas correcciones son mejores que un mensaje de seguimiento vago al modelo.",
        "Añade restricciones en un bloque corto al principio de tu mensaje: pila tecnológica, \"no inventes precios\", puntos de interrupción responsivos o requisitos de accesibilidad. La página extraída te da **lo que** existe; tus restricciones le dicen **cómo** debe usarlo el modelo.",
        "Para herramientas de codificación, combina el prompt generado con una nota de repositorio o framework (\"Next.js App Router, Tailwind\"). Para herramientas de chat, pide al modelo que confirme las suposiciones antes de redactar. Si estás clonando patrones de UI, lee [Cómo clonar la UI de una aplicación web con IA](/blog/clone-web-app-ui-with-ai) para obtener frases específicas de la herramienta."
      ]
    },
    {
      "heading": "¿Qué modo y herramienta de destino deberías elegir?",
      "paragraphs": [
        "**Rebuild** enfatiza las regiones de diseño, los límites de los componentes y los elementos interactivos para que un agente pueda recrear una interfaz funcional. **Design** destaca los tokens (colores, escala tipográfica, espaciado) y la jerarquía visual para el trabajo de sistemas de diseño; consulta [Copiar el sistema de diseño de un sitio web con IA](/blog/copy-website-design-system-ai). **Context** aplana la página en una narrativa legible adecuada para análisis, resúmenes o preguntas de producto en ChatGPT y Claude, cubierto con más detalle en [Sitio web a prompt para ChatGPT y Claude](/blog/website-to-prompt-chatgpt-claude). **Custom** te permite dirigir con tu propia línea de instrucción.",
        "Los preajustes de la herramienta de destino ajustan el tono: los prompts de Cursor mencionan archivos y componentes; v0, Lovable y Bolt se inclinan hacia la generación de UI; genérico se mantiene neutral. Aún puedes editar el texto final; el preajuste es un punto de partida, no una jaula. Para pasos de pegado específicos del constructor, consulta [Cómo convertir cualquier sitio web en un prompt para Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Rebuild → nueva base de código o paridad de características a partir de una página de referencia",
        "Design → guía de estilo o tema de Tailwind a partir de un sitio existente",
        "Context → investigación, crítica o reescritura de contenido a partir de una copia en vivo",
        "Custom → trabajos ocasionales (esquema de auditoría de accesibilidad, análisis de la competencia)"
      ]
    },
    {
      "heading": "¿Qué controles de calidad deberías ejecutar antes de enviar?",
      "paragraphs": [
        "Verifica **cadenas críticas**: nombre del producto, precios, avisos legales y redacción de CTA. La extracción puede omitir texto dentro de imágenes o elementos `canvas`; reemplázalos manualmente.",
        "Reduce el ruido: los mega-menús y las barras laterales repetitivas de los blogs añaden tokens sin valor. Elimina secciones adicionales o pide al modelo que ignore la navegación/pie de página en tu preámbulo.",
        "Verifica **enlaces y activos**: anota qué imágenes son importantes para la fidelidad de la marca frente a las decorativas de stock. Si las fuentes son incorrectas, añade una línea con el nombre correcto de Google Fonts o del kit de Adobe.",
        "Si la página es una landing page que planeas recrear, combina este flujo de trabajo con [Cómo escribir un prompt para reconstruir una landing page](/blog/rebuild-landing-page-prompt) para que tu estructura y elementos de conversión permanezcan explícitos."
      ]
    },
    {
      "heading": "¿Cuándo deberías regenerar versus editar manualmente?",
      "paragraphs": [
        "Regenera cuando cambies de modo o herramienta de destino; eso reescribe los párrafos de encuadre al principio del prompt. Edita manualmente cuando la estructura sea correcta pero algunos hechos estén mal; eso es más rápido y mantiene límites de sección estables que el modelo ya vio.",
        "Para el diseño iterativo en un agente de codificación, guarda el prompt limpio como un archivo en tu repositorio (por ejemplo, `reference-page.md`) y compara las ediciones entre iteraciones. Los agentes manejan mejor el contexto de los archivos que las pegadas repetidas en el chat.",
        "La calidad del prompt sigue siendo importante después de la extracción. Usa la lista de verificación en [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools) para añadir criterios de aceptación, límites de archivos y pasos de prueba para que el modelo no se desvíe.",
        "Convertir un sitio web en un prompt no es magia, es una copia estructurada con intención. LinkToPrompt maneja el tedioso paso de obtener y analizar honestamente; tú proporcionas el juicio, las restricciones y la siguiente acción que quieres que la IA realice."
      ]
    },
    {
      "heading": "Más guías",
      "paragraphs": [
        "¿Necesitas un esqueleto reutilizable después de la extracción? Consulta [Prompt de clonación de aplicación web: una plantilla de copiar y pegar](/blog/web-app-clone-prompt-template). ¿Prefieres un resumen de especificaciones de producto? Consulta [Sitio web a PRD: prompt de especificaciones de producto para constructores de IA](/blog/website-to-prd-prompt). ¿Prefieres un análisis de estructura antes de codificar? Consulta [Cómo hacer ingeniería inversa de un sitio web con IA](/blog/reverse-engineer-website-with-ai). ¿Convirtiendo una vista previa de Lovable/Bolt/v0 a Next.js? Consulta [Lovable.dev a Next.js: flujo de trabajo de prompt de IA](/blog/lovable-to-nextjs-prompt). ¿Modernizando tu propio sitio? Consulta [Rediseña tu sitio web con IA](/blog/redesign-website-with-ai-prompt). ¿Reconstruyendo una página de tienda? Consulta [Reconstruir una tienda en línea con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). ¿Solo una banda de UI? Consulta [Copia cualquier UI de un sitio web](/blog/copy-ui-section-from-website-ai). ¿Comparando resúmenes solo de imagen vs HTML? Consulta [Solo captura de pantalla vs URL a prompt](/blog/screenshot-to-code-vs-url-to-prompt). Wireframes de Figma: [URL de sitio web a prompt de Figma](/blog/website-to-figma-prompt).",
        "Entregas de agente: [Bolt.new](/blog/clone-website-with-bolt), [Lovable](/blog/clone-website-with-lovable), [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini / Google AI Studio](/blog/clone-website-with-gemini), [copiar cualquier UI](/blog/clone-web-app-ui-with-ai). Capturas gratuitas: [Captura de pantalla de mi sitio web](/blog/full-page-website-screenshot-free). Disciplina de especificaciones: [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools). Explora el índice completo del [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Cómo convierto un sitio web en un prompt de IA?",
      "answer": "Pega una URL pública en LinkToPrompt, elige un modo y una herramienta de destino, luego copia el markdown estructurado. Ese paso de sitio web a prompt / enlace a prompt produce encabezados, CTAs, señales de diseño y de texto, además de una captura de pantalla completa opcional junto al texto. Gratis, sin inicio de sesión."
    },
    {
      "question": "¿Qué es un generador de sitio web a prompt o de enlace a prompt?",
      "answer": "Pegas la URL de una página pública, LinkToPrompt obtiene el HTML y genera un markdown listo para IA (y una captura de pantalla completa opcional). Luego pegas ese resumen \"congelado\" en ChatGPT, Claude, Cursor u otra herramienta en lugar de esperar que el modelo pueda navegar por el enlace en vivo."
    },
    {
      "question": "¿LinkToPrompt proporciona un prompt de clonación y una captura de pantalla?",
      "answer": "Sí. Cada ejecución produce un prompt de texto listo para IA a partir de HTML público. Una captura de pantalla completa es opcional y se muestra junto al prompt cuando la captura tiene éxito. Si la captura de pantalla falla, el prompt de texto de clonación sigue funcionando."
    },
    {
      "question": "¿Puede LinkToPrompt acceder a páginas detrás de un inicio de sesión?",
      "answer": "No. Solo recupera HTML público. Si el contenido aparece solo después de iniciar sesión, exporta lo que necesites manualmente o usa una URL de staging pública."
    },
    {
      "question": "¿Ejecuta JavaScript en la página?",
      "answer": "No. Analiza la respuesta HTML inicial. Los sitios renderizados en el cliente pueden necesitar una URL pública diferente o notas adicionales de tu parte."
    },
    {
      "question": "¿Se guardan mis URL en sus servidores?",
      "answer": "LinkToPrompt está diseñado para no almacenar las URL enviadas ni el texto del prompt generado para su posterior recuperación. Trata las salidas como cualquier borrador sensible y guárdalas donde prefieras."
    },
    {
      "question": "¿Qué modo debería usar primero?",
      "answer": "Usa Context para explorar páginas desconocidas, Design para la extracción visual y Rebuild cuando quieras una estructura similar a la de un código. Puedes cambiar de modo y comparar las salidas."
    },
    {
      "question": "¿Puedo usar el prompt comercialmente?",
      "answer": "El prompt describe el contenido público de un sitio de terceros. Respeta las marcas comerciales, los derechos de autor y los términos de uso del sitio al que haces referencia; LinkToPrompt no otorga derechos para copiar ese sitio."
    },
    {
      "question": "¿Qué es LinkToPrompt?",
      "answer": "LinkToPrompt es una herramienta web gratuita que convierte cualquier URL de sitio web público en un prompt de texto listo para IA más una captura de pantalla completa opcional. No se requiere inicio de sesión y no almacena URL, prompts o capturas de pantalla en el servidor."
    }
  ]
};

export default translation;
