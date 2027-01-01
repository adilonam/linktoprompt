import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Clonar un sitio web con Lovable (URL → prompt para Lovable + captura de pantalla)",
  description:
    "Clona un sitio web con Lovable: pega una URL pública en LinkToPrompt, genera un prompt Markdown listo para Lovable más una captura de página completa opcional, y reconstruye sección por sección en lovable.dev.",
  readingTime: "11 min",
  sections: [
    {
      heading: "Respuesta breve: URL → prompt para Lovable (+ captura)",
      paragraphs: [
        "Para **clonar un sitio web con Lovable** (lovable.dev), pega una URL pública en [LinkToPrompt](https://www.linktoprompt.com/) (o [la herramienta de la página principal](/#tool)), elige el modo **Rebuild this web app** o **Copy the design**, configura la herramienta objetivo en **Lovable**, y copia el prompt Markdown listo para IA. Pega ese brief en Lovable y, si quieres, adjunta en el mismo turno de chat la captura de página completa de LinkToPrompt para fidelidad de maquetación. Itera sección por sección (navbar, hero, precios, panel), mantén reglas del producto en Lovable Knowledge cuando el proyecto lo permita, y refina con respuestas tipo checklist—no con peticiones vagas de «hazlo más parecido».",
        "Un mensaje suelto de «clona este sitio en Lovable» deja al modelo adivinando etiquetas y jerarquía. Un brief **website to prompt** / **lovable.dev website clone prompt** congelado fija lo que muestra el HTML público. LinkToPrompt **no** envía capturas a OpenAI; si la captura falla, **el prompt de texto sigue funcionando**.",
        "Esta guía es **específica de Lovable**. Para comparar constructores lado a lado (Bolt, Lovable y v0), consulta [Convierte cualquier sitio en un prompt de Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Para una ruta dedicada a v0, consulta [Clonar un sitio web con v0](/blog/clone-website-with-v0). Para llevar una vista previa de Lovable a App Router: [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt). Tiendas o escaparates: [Reconstruir una tienda online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Más en el [Blog](/blog).",
      ],
    },
    {
      heading:
        "Por qué un flujo dedicado a Lovable supera un vago «clona esta URL»",
      paragraphs: [
        "Lovable es fuerte en cascarones de app y landing impulsados por chat. No rastrea de forma fiable a un competidor en vivo durante el chat. Entregarle una exportación de LinkToPrompt—estructura, textos de CTA y imagen de página completa opcional—convierte «haz algo así» en un brief de reconstrucción fundamentado.",
        "LinkToPrompt obtiene **HTML público**, construye el prompt de texto con OpenAI y puede mostrar una captura de página completa desde su API de capturas. No ejecuta por completo SPAs pesadas en JavaScript; no almacena URLs, prompts ni capturas en el servidor. Prefiere URLs de marketing, documentación o landing donde títulos y CTAs aparezcan en el HTML inicial.",
        "Respeta derechos de autor y marcas: reconstruye maquetación y arquitectura de información para tu propio producto o para aprender. Sustituye logotipos, activos de marca distintivos y claims de marketing literales salvo que tengas permiso.",
      ],
      bullets: [
        "Una URL pública / una pantalla por primer pase en Lovable",
        "Herramienta objetivo en **Lovable** para que el encuadre coincida con el builder",
        "Captura de página completa opcional en el mismo turno de chat cuando esté disponible",
        "Tu propia marca antes de cualquier despliegue público",
      ],
    },
    {
      heading:
        "Paso a paso: pegar URL → prompt para Lovable → reconstruir",
      paragraphs: [
        "**1. Pega una URL pública en LinkToPrompt.** Abre [/#tool](/#tool). Usa una página donde el copy crítico esté en el HTML inicial—no un panel solo con login.",
        "**2. Elige modo y herramienta objetivo `Lovable`.** Usa **Rebuild this web app** para orden de secciones, regiones y CTAs. Usa **Copy the design** cuando sobre todo necesites colores, roles tipográficos y espaciado. Pon la herramienta objetivo en **Lovable**. Elige el idioma de salida si hace falta.",
        "**3. Copia el Markdown (y la captura).** Edita nombres de producto, recorta líneas ruidosas de pie o legales, y añade notas de stack («React + Tailwind», «solo datos mock», «sin auth»). Descarga la captura de página completa cuando aparezca. Si falla la captura, continúa solo con texto.",
        "**4. Pega en Lovable.** Pon el Markdown limpio en el chat de Lovable como primer mensaje. Opcionalmente adjunta la captura de LinkToPrompt en el **mismo** turno. Pide a Lovable que liste las secciones que va a construir antes de escribir código, y confirma.",
        "**5. Itera sección por sección.** Reconstruye navbar, luego hero, luego bandas de precios o panel. Responde solo con desajustes—«La etiqueta del CTA principal coincide con el prompt», «La cuadrícula de features son tres tarjetas, no cuatro»—en lugar de reescribir todo el brief.",
        "**6. Guarda reglas duraderas en Lovable Knowledge (cuando esté disponible).** Almacena valores por defecto de stack, no objetivos y reglas del tipo «no inventar testimonios ni métricas» en el Knowledge del proyecto para que los turnos posteriores sigan alineados sin volver a pegar toda la exportación.",
      ],
      bullets: [
        "Markdown editado mejor que un pegado de chat de un solo uso que no puedes reutilizar",
        "Captura opcional; el texto es el entregable principal",
        "Una banda por iteración cuando el primer pase de pantalla completa se desvía",
        "Comprobaciones de aceptación ligadas a cadenas del prompt",
      ],
    },
    {
      heading: "Consejos de prompting sección por sección para Lovable",
      paragraphs: [
        "Empieza con un objetivo de una línea, luego el bloque Rebuild (y opcionalmente Design) de LinkToPrompt. Ejemplo: «Reconstruye esta única pantalla de marketing como demo con datos mock. React + Tailwind. Sin auth. No inventes testimonios, métricas ni premios.»",
        "Cuando Lovable se incline a cuadrículas de tarjetas genéricas, pega solo la sección desajustada y cita criterios de aceptación—«El nav tiene cinco ítems listados en la sección de rebuild», «El H1 coincide con la cadena del prompt». Estructura primero; espaciado y color después frente a la captura.",
        "Para páginas de tienda o colección, usa la checklist de escaparate en [Reconstruir una tienda online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Para traspaso a App Router tras una vista previa de Lovable, consulta [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt). Para condiciones de parada y no objetivos, consulta [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Lovable Knowledge y consejos de contexto",
      paragraphs: [
        "Trata Lovable Knowledge (o cualquier instrucción persistente del proyecto) como el sitio de **restricciones duraderas**: stack, reglas de datos mock, voz de marca y «nunca inventar prueba social». Mantén la exportación **específica de página** de LinkToPrompt en el chat (o un archivo fijado) para que Knowledge se quede corto y reutilizable entre pantallas.",
        "Cuando empieces una segunda pantalla del mismo producto, genera un brief nuevo de LinkToPrompt para esa URL y reutiliza las mismas reglas de Knowledge. No pidas a Lovable que «recuerde» la URL de un competidor—vuelve a pegar el markdown congelado.",
        "Si más adelante mueves la vista previa a un repo tuyo, el mismo brief limpio se convierte en el prompt de conversión en [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt). ¿Comparando builders lado a lado? Usa [Sitio web a prompt de Lovable, Bolt y v0](/blog/website-to-lovable-bolt-v0-prompt).",
      ],
    },
    {
      heading: "Limitaciones honestas",
      paragraphs: [
        "LinkToPrompt solo lee **HTML público**. Páginas con auth, paywalls y URLs localhost quedan fuera de alcance. Las SPAs pesadas en JavaScript pueden extraerse con poco contenido porque el JS de la página no se ejecuta por completo—prefiere una URL de marketing o docs estática, o añade regiones faltantes a mano antes de pegar en Lovable.",
        "La captura opcional ancla espaciado y peso visual; nunca es obligatoria para generar el prompt, y LinkToPrompt no envía capturas a OpenAI. Sustituye siempre logotipos de terceros y branding distintivo antes de publicar.",
        "¿Comparas builders para cascarones completos de app/tienda? Usa [Sitio web a prompt de Lovable, Bolt y v0](/blog/website-to-lovable-bolt-v0-prompt). ¿Prefieres Base44? Consulta [Clonar un sitio web con Base44](/blog/clone-website-with-base44). ¿Prefieres una ruta dedicada a v0? Consulta [Clonar un sitio web con v0](/blog/clone-website-with-v0). Empieza de nuevo desde [la herramienta de la página principal](/#tool) o explora el [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "¿Cómo clono un sitio web con Lovable usando una URL?",
      answer:
        "Pega una URL pública en LinkToPrompt, elige Rebuild o Copy the design, configura la herramienta objetivo en Lovable, copia el prompt Markdown (y la captura de página completa opcional), pégalo en Lovable, y luego itera sección por sección con respuestas tipo checklist.",
    },
    {
      question: "¿Qué es un lovable.dev website clone prompt?",
      answer:
        "Es un brief Markdown listo para IA—estructura, etiquetas y pistas de maquetación del HTML público—opcionalmente junto a una captura de página completa. Pegas ese brief congelado en Lovable en lugar de esperar que el modelo navegue el sitio en vivo durante el chat.",
    },
    {
      question: "¿Debo usar Rebuild o Copy the design para Lovable?",
      answer:
        "Usa Rebuild para orden de secciones, regiones y CTAs. Usa Copy the design para colores, tipografía y espaciado. Muchos flujos ejecutan ambos y fusionan las secciones antes de pegar en Lovable.",
    },
    {
      question: "¿Tengo que adjuntar la captura de página completa en Lovable?",
      answer:
        "No. El prompt de texto se genera por sí solo a partir del HTML público. Adjuntar la captura en el mismo turno de chat de Lovable ayuda a la fidelidad de maquetación cuando la captura funciona. Si la imagen no está disponible, continúa con el prompt de texto.",
    },
    {
      question:
        "¿Cómo debo usar Lovable Knowledge con una exportación de LinkToPrompt?",
      answer:
        "Pon reglas duraderas en Knowledge (stack, datos mock, sin testimonios inventados). Mantén el markdown específico de página de LinkToPrompt en el chat para que cada pantalla siga fundamentada sin hinchar Knowledge.",
    },
    {
      question:
        "¿Funcionará en una SPA pesada en JavaScript o una página con auth?",
      answer:
        "LinkToPrompt lee HTML público y no ejecuta por completo el JavaScript de la página, así que las SPAs pueden extraerse con poco contenido. Las páginas con auth quedan fuera de alcance. Prefiere una URL pública de marketing o docs, o añade regiones faltantes a mano.",
    },
    {
      question:
        "¿Es lo mismo que la guía de comparación Bolt / Lovable / v0?",
      answer:
        "No. Esa guía compara Bolt, Lovable y v0 para apps y tiendas. Este artículo es un flujo dedicado a Lovable: LinkToPrompt → prompt para Lovable (+ captura) → iteración por secciones → traspaso opcional a Next.js.",
    },
  ],
};

export default translation;