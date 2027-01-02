import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt Lovable, Bolt y v0 desde cualquier sitio web",
  "description": "Convierta cualquier sitio web público en un mensaje de reconstrucción de Lovable, Bolt.new o v0, además de una captura de pantalla opcional de página completa, y luego péguelo en el creador. Gratis, sin iniciar sesión.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: URL del sitio web → prompt para Lovable / Bolt.new / v0 + captura de pantalla",
      "paragraphs": [
        "**TL;DR —** Un **prompt de sitio web a Lovable**, **Bolt.new** o **v0** comienza igual: pega una URL pública en [LinkToPrompt](https://www.linktoprompt.com/) (o [la herramienta en la página principal](/#tool)), elige **Reconstruir** (o **Diseñar**), selecciona la herramienta destino y copia el markdown listo para IA más una **captura de pantalla opcional de página completa**. Úsalo para landings, shells de apps, dashboards o páginas de tienda. Una petición de “clonar esta landing page SaaS” en una línea deja a los constructores adivinando; un brief congelado de **sitio web a prompt** fija lo que el HTML público realmente muestra. Si la imagen no está disponible, el **prompt de texto sigue funcionando**.",
        "Mantén activada la captura de pantalla opcional de página completa y descárgala para adjuntarla junto al texto cuando el constructor acepte imágenes — o captura con herramientas del navegador como en [captura de pantalla completa gratis de mi sitio web](/blog/full-page-website-screenshot-free).",
        "¿Prefieres una entrega de diseño o wireframe en Figma en lugar de un constructor de código? Consulta [URL de sitio web a prompt para Figma](/blog/website-to-figma-prompt). Guía más amplia multi-herramienta para UI: [Clonar una UI de app web con IA](/blog/clone-web-app-ui-with-ai). Entrega URL enfocada en landing: [Prompt para landing page desde URL](/blog/landing-page-prompt-from-url).",
        "¿Conviertes una vista previa existente de Lovable, Bolt o v0 en un repositorio Next.js App Router? Usa la guía dedicada [Lovable.dev a Next.js con prompt](/blog/lovable-to-nextjs-prompt), no este artículo de pegar en constructores.",
        "Análisis específicos por herramienta: [Clonar un sitio web con Bolt.new](/blog/clone-website-with-bolt); [Clonar un sitio web con Lovable](/blog/clone-website-with-lovable); [Clonar un sitio web con v0](/blog/clone-website-with-v0). Producto primero: [Sitio web a PRD](/blog/website-to-prd-prompt). Páginas de tienda: [Reconstruir una tienda online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Una banda: [Copiar una sección UI](/blog/copy-ui-section-from-website-ai). Ruta Cursor: [Clonar un sitio web con Cursor](/blog/clone-website-with-cursor). Más en el [Blog](/blog)."
      ]
    },
    {
      "heading": "Paso 1: Generar el prompt (y captura opcional)",
      "paragraphs": [
        "Abre [/#tool](/#tool). Pega una **URL pública http(s)** donde el texto y el diseño importantes aparezcan en el HTML inicial — las páginas de marketing y documentación suelen funcionar mejor que shells muy renderizados en cliente.",
        "Elige el modo **Reconstruir esta app web** cuando quieras estructura, regiones y CTAs. Elige **Copiar el diseño** cuando necesites principalmente colores, tipografía y espaciado. Configura la herramienta destino a **Lovable**, **Bolt** o **v0** para que el texto de marco coincida con ese constructor. Deja activada la captura opcional si planeas adjuntar una referencia visual.",
        "Genera y luego revisa el markdown: corrige nombres de productos, elimina ruido legal o de pie de página, y añade una línea de stack si hace falta (“React + Tailwind,” “mantener diseño desktop-first”). Descarga la captura cuando aparezca. Si la imagen falla, el **prompt de texto sigue funcionando** — la generación no depende de la captura."
      ],
      "bullets": [
        "Una URL pública de referencia por primer intento",
        "Herramienta destino configurada a Lovable, Bolt o v0 antes de generar",
        "Editar el markdown antes de pegar en un constructor",
        "Captura opcional; el prompt de texto es el entregable principal"
      ]
    },
    {
      "heading": "Paso 2: Qué pegar en Lovable",
      "paragraphs": [
        "En el chat de Lovable, pega la **exportación editada de LinkToPrompt** como primer mensaje. Comienza con un objetivo en una línea: “Reconstruir esta pantalla única como demo con datos simulados; sin autenticación.” Luego pega el bloque completo de markdown.",
        "Si Lovable acepta imágenes en tu sesión, adjunta la captura de pantalla de página completa descargada en el **mismo** turno. Indícale: usa el texto para cadenas exactas y orden de secciones; usa la imagen para espaciado y peso visual; no inventes precios, testimonios o métricas que no estén en el prompt.",
        "Limita la primera petición: una landing page o una pantalla de app. Pide a Lovable que liste las secciones que construirá antes de escribir código, luego confirma. Sigue con diferencias (“El H1 del Hero debe coincidir con la cadena del prompt,” “La cuadrícula de características son tres tarjetas, no cuatro”) en lugar de “hazlo más parecido.”"
      ]
    },
    {
      "heading": "Paso 3: Qué pegar en Bolt",
      "paragraphs": [
        "Bolt funciona bien cuando el prompt se lee como un **brief de producto**: nombre de pantalla, objetivo de usuario, campos y acciones principales. Mantén el cuerpo de reconstrucción de LinkToPrompt, luego antepón dos líneas cortas: el stack que quieres y no objetivos explícitos (sin pagos, sin APIs en vivo, solo filas simuladas).",
        "Pega el prompt limpio en el chat del constructor de Bolt. Adjunta la captura cuando la UI permita imágenes; de lo contrario, copia dos notas visuales de la captura en viñetas (sensación de ancho de contenido, densidad de tarjetas, recorte del hero).",
        "Después de la primera generación, compara etiquetas de navegación y verbos de CTA con el prompt. Responde con una lista de verificación de desaciertos en lugar de una reescritura completa. Para pulir tokens de diseño, genera un extracto corto en modo Diseño desde la misma URL y pega solo la sección de tokens — consulta [Copiar el sistema de diseño de un sitio web con IA](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Paso 4: Qué pegar en v0",
      "paragraphs": [
        "v0 suele destacar en prompts de tamaño componente. Recorta la exportación de LinkToPrompt a las bandas que te interesen primero — hero, cuadrícula de características, tira de precios — en lugar de volcar un dump largo de varias páginas en un solo mensaje.",
        "Coloca tokens de diseño cerca de la parte superior (hex de color primario si está, familia tipográfica, radio de borde). Pega en v0, adjunta la captura si está disponible y pide una sola página React o grupo de componentes que coincida con el orden de secciones en el texto.",
        "Trata a v0 como un acelerador de layout: exporta el código a tu repositorio, luego corrige localmente los espacios responsivos y accesibilidad. Itera con capturas locales más el prompt original — no pidas a v0 que “abra” la URL en vivo del competidor en medio del hilo."
      ]
    },
    {
      "heading": "Ejemplo de estructura de prompt que siguen los constructores",
      "paragraphs": [
        "Antes de pegar en Lovable, Bolt o v0, da forma a la exportación de LinkToPrompt en un brief corto que el constructor pueda ejecutar. Un esqueleto confiable es este:"
      ],
      "bullets": [
        "Objetivo: una frase (“Reconstruir esta pantalla única de marketing como demo con datos simulados”)",
        "Stack: React + Tailwind (o el que use el constructor por defecto), sin autenticación, sin APIs en vivo",
        "No objetivos: pagos, administración, navegación multipágina más allá de lo que lista el prompt",
        "Referencia: el markdown limpio de LinkToPrompt (secciones, CTAs, etiquetas)",
        "Visual: adjuntar la captura opcional de página completa cuando la UI acepte imágenes",
        "Aceptación: H1 coincide, verbos de CTA coinciden, orden de secciones coincide, no estadísticas inventadas"
      ]
    },
    {
      "heading": "Consejos para iterar sin perder la referencia",
      "paragraphs": [
        "Mantén el markdown limpio en un archivo (`reference.md`) para que cada seguimiento cite la misma fuente de verdad. Cuando el constructor se desvíe, pega solo la sección que no coincide — no todo el documento otra vez — y cita criterios de aceptación: “La etiqueta del CTA principal coincide con el prompt,” “La barra lateral tiene cinco ítems listados en la sección de reconstrucción.”",
        "Separa pases de **estructura** de pases **visuales**. Primero iguala encabezados, CTAs y cantidad de tarjetas; luego ajusta espaciado y color con la captura. Mezclar ambos en cada mensaje invita al modelo a reescribir un layout que ya funciona.",
        "Límites honestos: LinkToPrompt lee HTML público y no ejecuta completamente apps con mucho JavaScript; no almacena tus URLs, prompts o capturas en el servidor; OpenAI procesa el contenido extraído para el prompt de texto, y LinkToPrompt no envía capturas a OpenAI. Para una lista general de ingeniería tras pegar, usa [Ingeniería de prompts para herramientas de codificación IA](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "Una pantalla por generación cuando sea posible",
        "Primero estructura, luego pulido",
        "Respuestas con lista de verificación mejor que “mejóralo” vago",
        "Verifica hechos del prompt antes de entregar copia"
      ]
    },
    {
      "heading": "Flujos de trabajo relacionados",
      "paragraphs": [
        "Rutas dedicadas por constructor: [Clonar un sitio web con Bolt.new](/blog/clone-website-with-bolt), [Clonar un sitio web con Lovable](/blog/clone-website-with-lovable), [Clonar un sitio web con v0](/blog/clone-website-with-v0), [Clonar un sitio web con Base44](/blog/clone-website-with-base44). ¿Construyendo una tienda o cuadrícula de productos? Consulta [Reconstruir una tienda online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). ¿Construyendo en un agente local? Consulta [Cómo clonar un sitio web con Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent), o [Gemini / Google AI Studio](/blog/clone-website-with-gemini). ¿Exportando una app Lovable/Bolt/v0 a Next.js App Router? Consulta [Lovable.dev a Next.js: flujo de trabajo con prompt IA](/blog/lovable-to-nextjs-prompt).",
        "Ruta Figma / wireframe: [URL de sitio web a prompt para Figma](/blog/website-to-figma-prompt). Clon UI multi-herramienta: [Copiar cualquier UI con IA](/blog/clone-web-app-ui-with-ai). Esqueleto reutilizable: [Plantilla de prompt para clonar app web](/blog/web-app-clone-prompt-template). Lista de verificación de especificaciones: [Ingeniería de prompts para herramientas de codificación IA](/blog/prompt-engineering-ai-coding-tools). Capturas gratuitas: [Captura de pantalla completa de sitio web](/blog/full-page-website-screenshot-free). Navega el [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Puede LinkToPrompt generar un prompt para constructor IA Bolt.new o Lovable desde un sitio web?",
      "answer": "Sí. Pega una URL pública, configura la herramienta destino a Lovable, Bolt o v0, y copia el markdown listo para IA (más una captura opcional de página completa). El mismo texto limpio se puede pegar en cualquiera de los tres constructores."
    },
    {
      "question": "¿Es este un prompt para constructor IA de tienda Bolt.new / Lovable?",
      "answer": "Puede serlo. Usa el modo Reconstruir en una URL pública de tienda, colección o producto, luego pega en Bolt o Lovable con productos simulados y sin checkout en vivo. Para una lista de verificación enfocada en tiendas, consulta la guía de tienda online enlazada en este artículo."
    },
    {
      "question": "¿Necesito la captura para Lovable, Bolt o v0?",
      "answer": "No. El prompt de texto se genera por sí solo. La captura de pantalla completa es un anclaje visual opcional. Si la captura no está disponible, continúa con el prompt de texto y anota cualquier desconocido visual tú mismo."
    },
    {
      "question": "¿Cómo convierto una app Lovable.dev en un prompt para conversión a Next.js?",
      "answer": "Ese flujo está en la guía Lovable.dev a Next.js con prompt: genera un brief de Reconstruir desde la URL pública de vista previa, luego pégalo en Cursor (u otro agente) y pide un scaffold App Router. Este artículo cubre pegar en Lovable, Bolt o v0, no la ruta de exportación Next.js."
    },
    {
      "question": "¿Debo usar modo Reconstruir o Diseñar para estas herramientas?",
      "answer": "Usa Reconstruir cuando quieras estructura de secciones, CTAs y regiones de componentes. Usa Diseñar cuando necesites principalmente colores, tipografía y espaciado. Muchos flujos usan Reconstruir primero, luego pegan un extracto corto en modo Diseño para tokens."
    },
    {
      "question": "¿Lovable, Bolt o v0 obtendrán el sitio web en vivo por mí?",
      "answer": "No confíes en eso. Pega el markdown de LinkToPrompt (y adjunta la captura cuando puedas) para que el constructor tenga un brief congelado con forma de página en lugar de una URL sola."
    },
    {
      "question": "¿Puedo usar este flujo para una página de tienda o escaparate?",
      "answer": "Sí, para un listado público único de producto, colección o landing de tienda donde el texto aparezca en el HTML. Limita el primer intento a una pantalla, usa productos y precios simulados del prompt, y omite el checkout en vivo. Consulta la guía dedicada para tiendas Bolt y Lovable."
    },
    {
      "question": "¿Es esto lo mismo que clonar un competidor pixel-perfect?",
      "answer": "No. El flujo ofrece ayuda para especificar la reconstrucción con tu propia identidad de producto. Los derechos de autor, marcas y trade dress siguen aplicando a diseños distintivos. Usa referencias para aprendizaje y prototipado salvo que tengas permiso."
    },
    {
      "question": "¿Qué pasa si Bolt.new o Lovable inventan testimonios o métricas?",
      "answer": "Responde con una lista de verificación: elimina cualquier estadística, premio o cita que no esté en el texto de LinkToPrompt. Prefiere “coincidir con las cadenas del prompt” en lugar de “hazlo más persuasivo.”"
    }
  ]
};

export default translation;
