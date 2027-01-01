import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Clona un sitio web con Base44 (+ captura)",
  description:
    "Clona un sitio con Base44: pega una URL pública en LinkToPrompt para un prompt listo para Base44 más captura de página completa opcional, luego reconstruye en el chat de IA de Base44. Gratis, sin inicio de sesión.",
  readingTime: "11 min",
  sections: [
    {
      heading: "TL;DR: URL pública → prompt de Base44 + captura opcional",
      paragraphs: [
        "**Respuesta breve:** Para **clonar un sitio web con Base44**, pega cualquier URL pública en [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), copia el prompt de texto listo para IA y la captura de página completa opcional, luego pega ese brief en [Base44](https://base44.com/) e itera en el chat de IA. Gratis, sin inicio de sesión en LinkToPrompt. Si la captura falla, **el prompt de texto sigue funcionando**.",
        "**Base44** es una plataforma sin código con IA para crear sitios web, apps y agentes de IA: describes lo que quieres en lenguaje natural y Base44 genera diseño, maquetación, páginas y funcionalidad, con hosting integrado para publicar en una URL en vivo. LinkToPrompt congela lo que muestra una página de referencia **pública** para que Base44 no adivine con una simple línea de «clona este sitio».",
        "¿Prefieres Lovable, Bolt o v0? Consulta [Clonar un sitio web con Lovable](/blog/clone-website-with-lovable), [Clonar un sitio web con Bolt.new](/blog/clone-website-with-bolt) o la comparación [Sitio web a prompt de Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Agentes IDE: [Clonar un sitio web con Cursor](/blog/clone-website-with-cursor).",
      ],
    },
    {
      heading: "¿Para qué sirve Base44 en este flujo?",
      paragraphs: [
        "El constructor de sitios de Base44 está pensado para la creación en chat: describe el negocio, las páginas y el tono; genera un sitio funcional; luego remodela secciones, textos, colores y formularios en conversación. La documentación oficial también describe empezar desde un prompt, modo plan, un frame de Figma o una URL existente que poseas.",
        "Para una página de **competidor o referencia** que no controlas, no confíes solo en Base44 para inventar etiquetas precisas a mitad del chat. Genera primero un brief de LinkToPrompt desde el HTML público y luego pega ese markdown congelado en Base44 para que el orden de secciones y los verbos de CTA sigan anclados.",
        "Publica cuando esté listo en el hosting de Base44 (incluida una dirección `.base44.app` gratuita en su plataforma). Dominios personalizados y detalles del plan están en la documentación de Base44—verifícalo allí antes de prometer una función concreta del plan.",
      ],
      bullets: [
        "Prompts en lenguaje natural → shells de sitio completos en Base44",
        "Itera diseño, textos y formularios en chat de IA",
        "LinkToPrompt aporta el brief de referencia anclado",
        "Captura de página completa opcional para peso visual",
      ],
    },
    {
      heading: "Copyright y marcas: reconstruye patrones, no activos de marca",
      paragraphs: [
        "Usa un sitio de referencia para **aprender maquetación y arquitectura de información**—orden de secciones, jerarquía, patrones de interacción—para tu propio producto o para aprender. No publiques logotipos, marcas, ilustraciones propietarias ni afirmaciones de marketing literales de otra empresa como si fueran tuyas.",
        "En la práctica: sustituye nombres de marca y CTAs de producto por tus textos; deja fuera activos de terceros en producción; usa datos simulados en lugar de rastrear contenido privado o autenticado. LinkToPrompt solo lee **HTML público** y no concede derechos para reutilizar el sitio de referencia.",
        "Respeta los términos de Base44 y los del sitio de referencia. Reconstruye para aprender o para sitios que poseas; no trates este flujo como permiso para copiar a un competidor píxel a píxel.",
      ],
      bullets: [
        "Reconstruye maquetación e IA para tu proyecto o aprendizaje",
        "Sustituye tu branding, textos e imágenes antes de publicar",
        "Evita páginas con paywall, solo login o no públicas",
        "Una URL pública por primer pase en Base44",
      ],
    },
    {
      heading: "Paso a paso: pegar URL → prompt (+ captura) → Base44",
      paragraphs: [
        "**1. Elige una pantalla pública.** Elige una página de marketing, de documentación o una landing simple donde títulos y CTAs aparezcan en el HTML inicial. Los shells muy renderizados en cliente pueden extraerse con poco contenido porque LinkToPrompt no ejecuta por completo el JavaScript de la página.",
        "**2. Genera en LinkToPrompt.** Abre [/#tool](/#tool). Modo: **Reconstruir esta aplicación web** para regiones y CTAs, o **Copiar el diseño** para colores y tipografía. Destino: **Generic**, **ChatGPT** o **Claude** (todos producen briefs listos para pegar que Base44 puede seguir). Mantén la captura opcional activada si planeas adjuntar una imagen.",
        "**3. Edita el markdown.** Corrige nombres de producto, recorta líneas ruidosas de pie/legal, añade restricciones («una sola página de marketing», «solo formulario de contacto simulado») y lista **no objetivos** (sin auth, sin pagos en vivo). Guarda el brief en un lugar duradero.",
        "**4. Guarda la captura cuando aparezca.** Descarga la imagen de página completa. Si la captura falla, continúa con el prompt de texto—la generación del prompt no depende de la captura.",
        "**5. Brief a Base44.** En Base44, empieza desde un prompt (o continúa el chat de un proyecto existente). Pega el markdown limpio. Si la sesión acepta imágenes, adjunta la captura en el mismo turno. Pide a Base44 que reconstruya **una pantalla** que coincida con el orden de secciones y las etiquetas de CTA del brief, luego itera en chat para pulir.",
      ],
      bullets: [
        "Markdown editado supera un pegado único de chat que no puedes reutilizar",
        "No objetivos explícitos evitan backends y flujos de pago sorpresa",
        "Comprobaciones de aceptación ligadas a cadenas del prompt",
        "Captura opcional; el texto es el entregable principal",
      ],
    },
    {
      heading: "Brief para copiar y pegar que Base44 puede seguir",
      paragraphs: [
        "Pega este bloque después de tu exportación limpia de LinkToPrompt (o fusiona la exportación bajo «Especificación de referencia»). Ajusta los objetivos a tu producto.",
        "**Objetivo** — Reconstruir la pantalla de referencia única como demo de sitio web en Base44 con datos simulados para mi producto. Coincidir con el orden de secciones y las etiquetas de CTA principales de la especificación de referencia. No inventar precios, testimonios, valoraciones, métricas ni premios.",
        "**Especificación de referencia** — Pega aquí el markdown de Reconstruir (y opcionalmente Design token) de LinkToPrompt. Trátalo como normativo para etiquetas y jerarquía.",
        "**Referencia visual** — Si se adjunta una captura de página completa, úsala solo para espaciado, alineación y peso visual. Prefiere las cadenas de texto del markdown cuando discrepen de suposiciones OCR.",
        "**Notas Base44** — Construye primero una página multi-sección ligera; añade About/Contact u otras páginas solo cuando lo pida. Prefiere un formulario de contacto o lead solo si la referencia lo muestra. Mantén las etiquetas de navegación alineadas al brief.",
        "**No objetivos** — Sin autenticación, sin proveedores de pago en vivo, sin copiar logotipos de terceros ni marcas registradas en la UI.",
        "**Proceso** — (1) Esquematizar secciones, (2) implementar estructura y textos, (3) alinear espaciado a la captura si está presente, (4) parar y resumir desajustes frente a la lista de aceptación.",
        "**Lista de aceptación** — Etiquetas de nav principal coinciden con la spec; H1 del hero y CTA principal coinciden con la spec; recuento y orden de secciones coinciden; sin estadísticas ni testimonios inventados; solo branding propio.",
        "Para un esqueleto más largo, usa [Prompt para clonar app web: plantilla para copiar y pegar](/blog/web-app-clone-prompt-template). Para condiciones de parada, consulta [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Consejos para iterar en Base44 sin perder la referencia",
      paragraphs: [
        "Separa pasadas de **estructura** y de **visual**. Primero coincide títulos, CTAs y recuentos de tarjetas con el markdown; luego ajusta espaciado y color frente a la captura. Mezclar ambos en cada mensaje invita a reescribir maquetación que ya funciona.",
        "Mantén una única fuente de verdad: el archivo editado de LinkToPrompt. Cuando Base44 se desvíe, pega solo la sección desalineada y cita criterios de aceptación—«La etiqueta del CTA principal coincide con el prompt», «La rejilla de características son tres tarjetas, no cuatro».",
        "Base44 puede remodelar diseño, textos, secciones y formularios en chat tras el primer build. Usa esa fortaleza para pulir—no para redescubrir las etiquetas de la página de referencia.",
        "Límites honestos del producto: LinkToPrompt solo lee HTML público; no ejecuta por completo páginas pesadas en JavaScript; no almacena URLs, prompts ni capturas en el servidor; OpenAI procesa el contenido extraído para el prompt de texto; LinkToPrompt no envía capturas a OpenAI.",
      ],
      bullets: [
        "Una pantalla por generación cuando sea posible",
        "Plan → implementar → diffs de checklist",
        "Estructura primero, pulido después",
        "Verifica hechos del prompt antes de publicar textos",
      ],
    },
    {
      heading: "Flujos de trabajo relacionados",
      paragraphs: [
        "¿Comparas constructores en chat? Consulta [Convierte cualquier sitio en un prompt de Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt), [Clonar un sitio web con Lovable](/blog/clone-website-with-lovable) y [Clonar un sitio web con Bolt.new](/blog/clone-website-with-bolt).",
        "¿Necesitas límites de archivos App Router tras una vista previa de constructor? Consulta [URL de sitio web a prompt Next.js App Router](/blog/url-to-nextjs-prompt). ¿Prefieres un agente IDE? Consulta [Clonar un sitio web con Cursor](/blog/clone-website-with-cursor) o [Gemini / Google AI Studio](/blog/clone-website-with-gemini).",
        "Empieza de nuevo cuando quieras desde [la herramienta de la página principal](/#tool) o explora el [Blog](/blog) para más guías de sitio web a prompt.",
      ],
    },
  ],
  faq: [
    {
      question: "¿Cómo clono un sitio web con Base44 usando una URL?",
      answer:
        "Pega una URL pública en LinkToPrompt, elige Reconstruir o Copiar el diseño, copia el prompt Markdown (y captura de página completa opcional), pégalo en el prompt o chat de IA de Base44, luego itera sección por sección con respuestas tipo checklist.",
    },
    {
      question: "¿Puede Base44 empezar desde una URL existente por sí solo?",
      answer:
        "Base44 documenta un camino para empezar desde una URL existente que posees y refinarla. Para una página de referencia pública que no controlas, genera primero un brief de LinkToPrompt para que etiquetas y orden de secciones sigan anclados al pegar en Base44.",
    },
    {
      question: "¿Tiene que funcionar la captura?",
      answer:
        "No. LinkToPrompt genera el prompt de texto aunque la captura no esté disponible. Adjunta la imagen cuando la tengas; si no, continúa con texto y anota tú las lagunas visuales.",
    },
    {
      question: "¿Qué modo de LinkToPrompt debo usar para Base44?",
      answer:
        "Usa Reconstruir para estructura y CTAs; Diseño para tokens y jerarquía visual. Muchos flujos ejecutan ambos y fusionan las secciones antes de pegar en Base44.",
    },
    {
      question: "¿LinkToPrompt es gratis y necesito cuenta?",
      answer:
        "LinkToPrompt es gratis en el navegador sin inicio de sesión. No almacena URLs, prompts ni capturas en el servidor. Base44 tiene sus propios requisitos de cuenta y plan—consulta base44.com.",
    },
    {
      question: "¿Es esto lo mismo que copiar el branding de otro sitio?",
      answer:
        "No. Usa el flujo para reconstruir maquetación y estructura para tu proyecto o para aprender. Sustituye logotipos, marcas y activos de marca distintivos salvo que tengas permiso.",
    },
    {
      question: "¿Funcionará en una SPA muy cargada de JavaScript?",
      answer:
        "LinkToPrompt lee HTML público y no ejecuta por completo el JavaScript de la página, así que las SPAs pueden extraerse con poco contenido. Prefiere una URL de marketing o docs estática, o añade regiones faltantes manualmente antes de briefar Base44.",
    },
  ],
};

export default translation;