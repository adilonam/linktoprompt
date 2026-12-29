import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Reconstruir una tienda en línea con Bolt o Lovable (prompt desde URL + captura)",
  description:
    "Convierte cualquier tienda pública o página de producto en un prompt de IA para Bolt.new o Lovable como constructor de tiendas, más una captura de página completa opcional—luego reconstruye con datos de catálogo simulados.",
  readingTime: "12 min",
  sections: [
    {
      heading:
        "Respuesta breve: URL de tienda → prompt Bolt/Lovable + captura",
      paragraphs: [
        "Para reconstruir una **tienda en línea** o una página de e-commerce con **Bolt.new** o **Lovable**, pega una URL pública de producto, colección o escaparate en [LinkToPrompt](https://www.linktoprompt.com/) (o [la herramienta de la página de inicio](/#tool)). Obtienes un **prompt de texto** listo para IA que congela etiquetas, orden de secciones y señales de tarjetas de producto, más una **captura de página completa opcional**. Pega ambos en Bolt o Lovable como tu brief de constructor de tiendas—no confíes en un chat vago de “clona esta tienda”.",
        "LinkToPrompt lee solo **HTML público** y no ejecuta por completo escaparates pesados en JavaScript. Si la captura no está disponible, el **prompt de texto sigue funcionando**. Esta guía es para una **sola pantalla de tienda** (inicio, colección o ficha de producto)—no un backend de pagos completo.",
        "Para los pasos generales de pegado en Lovable/Bolt/v0 en cualquier sitio, consulta [Convierte cualquier sitio web en un prompt para Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Para la estructura de conversión de landing page, consulta [Prompt para reconstruir landing pages](/blog/rebuild-landing-page-prompt). Para condiciones de parada, consulta [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Qué debe capturar un prompt de reconstrucción de tienda",
      paragraphs: [
        "Los escaparates fallan en constructores de IA cuando el modelo inventa un layout genérico de “tres tarjetas de producto + testimonios falsos”. Un buen brief de tienda nombra las **regiones** que realmente viste: barra de anuncios, cabecera/nav, hero o banner de categoría, rejilla de productos (columnas y campos de tarjeta), UI de filtros/ordenación si existe, franja de confianza, enlaces del pie y CTAs principales (“Añadir al carrito”, “Ver colección”).",
        "Las tarjetas de producto suelen necesitar: título, precio (o rango), alt de imagen o nota de marcador de posición, texto de badge (“Rebaja”, “Nuevo”) y acciones secundarias. Las PDP necesitan: galería, descripción, título, precio, selectores de variantes (talla/color) solo como etiquetas, control de cantidad, botón principal de compra y pestañas bajo el pliegue (descripción, envío, reseñas) con reglas honestas de “copia de reseña simulada”.",
        "Indica **no objetivos** al principio: sin pasarela de pago real, sin sincronización de inventario, sin admin, solo SKUs simulados. Eso evita que Bolt y Lovable monten medio commerce platform que no pediste.",
      ],
      bullets: [
        "Una URL pública por primera pasada (inicio, PLP o PDP—no todo el catálogo)",
        "Productos y precios simulados tomados solo del texto del prompt",
        "No objetivos explícitos: APIs de checkout, impuestos, calculadoras de envío",
        "Sin valoraciones, recuentos de reseñas o claims de “bestseller” inventados",
      ],
    },
    {
      heading: "Paso a paso: LinkToPrompt → Bolt o Lovable",
      paragraphs: [
        "**1. Elige una URL de tienda pública.** Prefiere un escaparate de marketing, página de colección o de producto donde títulos y precios aparezcan en el HTML inicial. Carritos solo con login y checkouts SPA pesados suelen extraer poco—consulta [Cómo funciona](/how-it-works).",
        "**2. Genera en LinkToPrompt.** Abre [/#tool](/#tool), pega la URL, elige **Rebuild this web app**, pon la herramienta objetivo en **Bolt** o **Lovable** y deja activada la captura opcional si piensas adjuntar una imagen. Genera, luego edita: corrige nombres de marca, recorta ruido legal/del pie y lista las filas de productos simulados que te importan.",
        "**3. Descarga la captura.** Cuando la captura tenga éxito, guarda la imagen de página completa junto a tu markdown. Las capturas **no** se envían a OpenAI por LinkToPrompt; OpenAI solo procesa el HTML extraído para el prompt de texto. Si falla la captura, continúa solo con texto.",
        "**4. Pega en Bolt o Lovable.** Empieza con un objetivo de una línea (“Reconstruye esta página de colección como tienda demo con datos simulados; sin checkout”). Pega el markdown limpio. Adjunta la captura en el mismo turno cuando el constructor acepte imágenes. Pide un plan corto de secciones antes del código.",
        "**5. Itera con listas de comprobación.** Compara etiquetas de nav, orden de campos de tarjeta y verbos de CTA con el prompt. Responde solo con desajustes—“la rejilla es de 3 columnas no 4”, “la cadena de precio debe coincidir con el prompt”—no “hazlo más premium”.",
      ],
      bullets: [
        "Herramienta objetivo en Bolt o Lovable antes de generar",
        "El markdown editado es la fuente de verdad, no la URL del competidor en mitad del chat",
        "Captura opcional; el prompt de texto es obligatorio",
        "Una pantalla hasta que la estructura coincida, luego pulido visual",
      ],
    },
    {
      heading:
        "Estructura de prompt de ejemplo (constructor de tiendas Bolt.new / Lovable)",
      paragraphs: [
        "Da forma a la exportación de LinkToPrompt en un brief que los constructores puedan ejecutar. Usa este esqueleto cuando la gente busque un **bolt.new lovable ai shop builder prompt**:",
      ],
      bullets: [
        "Objetivo: Reconstruir esta única pantalla de escaparate/colección/producto como tienda demo",
        "Stack: React + Tailwind (o el predeterminado del constructor); solo datos simulados; sin auth; sin proveedor de pago",
        "No objetivos: inventario en vivo, Stripe/PayPal, emails de pedido, admin multi-tienda",
        "Referencia: pega el markdown de rebuild de LinkToPrompt limpio bajo “Page structure”",
        "Catálogo: lista N productos simulados con título, precio, descripción corta del prompt",
        "Visual: adjunta la captura de página completa opcional; el texto gana en etiquetas, la imagen en espaciado",
        "Aceptación: el orden de secciones coincide; los campos de tarjeta coinciden; sin testimonios, valoraciones o premios inventados",
      ],
    },
    {
      heading: "Bolt vs Lovable para demos de escaparate",
      paragraphs: [
        "**Bolt** suele responder bien cuando el prompt lee como un brief de producto: nombre de pantalla, trabajo del usuario (“explorar colección y abrir un producto”), campos y acciones principales. Antepón stack y no objetivos, luego el cuerpo de LinkToPrompt. Tras la primera generación, compara nav y cadenas de precio con el prompt.",
        "**Lovable** funciona de forma similar en chat: pega primero la exportación editada, adjunta la captura cuando sea posible y prohíbe inventar prueba social. Acota bien—un inicio de tienda o una PDP—antes de pedir cajones de carrito o UI de checkout en varios pasos.",
        "Si luego quieres la vista previa en un repo Next.js App Router propio, usa [Lovable.dev a Next.js: flujo de trabajo con prompt de IA](/blog/lovable-to-nextjs-prompt). Para Cursor o Copilot en lugar de un constructor alojado, consulta [Clonar un sitio web con Cursor](/blog/clone-website-with-cursor) y [Clonar un sitio web con GitHub Copilot](/blog/clone-website-with-github-copilot).",
      ],
    },
    {
      heading: "Límites honestos para páginas de e-commerce",
      paragraphs: [
        "Muchas tiendas modernas hidratan las rejillas de producto en JavaScript. LinkToPrompt puede devolver un shell fino aunque la captura se vea completa. Cuando pase, conserva la captura para el layout y pega manualmente títulos/precios visibles en el prompt antes de enviarlo a Bolt o Lovable.",
        "LinkToPrompt no almacena URLs, prompts ni capturas en el servidor. Trata la exportación como borrador: sustituye el branding del competidor por el tuyo antes de algo orientado al cliente. Copyright, marca registrada y trade dress siguen aplicando a diseños y activos distintivos de tienda.",
        "Nunca pidas al modelo que invente métricas de conversión, puntuaciones de reseña o badges de escasez que no estuvieran en el texto de la página pública. Para alternativas gratuitas de captura, consulta [Captura de sitio web de página completa gratis desde cualquier URL](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "Flujos de trabajo relacionados",
      paragraphs: [
        "Ruta general de pegado en constructores: [Convierte cualquier sitio web en un prompt para Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Clonación de UI entre herramientas: [Clonar una UI de aplicación web con IA](/blog/clone-web-app-ui-with-ai). Básicos de URL: [Convierte un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt).",
        "Lista de comprobación de especificación: [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools). Esqueleto reutilizable: [Plantilla de prompt para clonar aplicación web](/blog/web-app-clone-prompt-template). Explora el [Blog](/blog), o abre [LinkToPrompt](https://www.linktoprompt.com/) para generar tu prompt de tienda ahora.",
      ],
    },
  ],
  faq: [
    {
      question:
        "¿Puede LinkToPrompt crear un prompt de constructor de tiendas Bolt.new o Lovable desde una URL de tienda?",
      answer:
        "Sí. Pega una URL pública de tienda, colección o producto, elige Rebuild, pon el objetivo en Bolt o Lovable y copia el markdown listo para IA. Una captura de página completa opcional puede ir junto al prompt para anclaje visual.",
    },
    {
      question:
        "¿Necesito la captura para reconstruir un escaparate en Bolt o Lovable?",
      answer:
        "No. El prompt de texto se genera de forma independiente. Usa la captura cuando la captura tenga éxito y el constructor acepte imágenes; si falla, continúa con el prompt de texto y anota tú mismo los huecos visuales.",
    },
    {
      question: "¿Esto reconstruirá todo mi backend de e-commerce?",
      answer:
        "No. Acota la primera pasada a una pantalla visible con datos de catálogo simulados. Pagos reales, inventario, impuestos y sistemas de pedidos quedan fuera del alcance de un brief de UI URL-a-prompt.",
    },
    {
      question:
        "¿Qué pasa si la rejilla de productos está vacía en el prompt extraído?",
      answer:
        "Muchas tiendas renderizan productos con JavaScript del lado del cliente. Prefiere una URL donde los títulos aparezcan en el HTML inicial, o pega manualmente las filas de producto visibles en el prompt antes de enviarlo a Bolt o Lovable.",
    },
    {
      question: "¿Está bien clonar el diseño de la tienda de un competidor?",
      answer:
        "Usa páginas públicas como referencia de aprendizaje o prototipado, luego reconstruye con tu propio branding, copy e imágenes. Copyright, marca registrada y trade dress siguen aplicando. LinkToPrompt no otorga derechos sobre los sitios que obtienes.",
    },
    {
      question: "¿Por dónde empiezo en la app?",
      answer:
        "Abre la herramienta de la página de inicio en linktoprompt.com, pega la URL pública de la tienda, genera el prompt (y la captura opcional), edita el markdown y pégalo en Bolt o Lovable.",
    },
  ],
};

export default translation;