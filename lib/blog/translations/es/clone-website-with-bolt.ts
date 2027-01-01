import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Clona un sitio web con Bolt.new (+ captura)",
  "description": "Clona un sitio con Bolt.new: pega una URL pública en LinkToPrompt para un prompt Markdown listo para Bolt + captura de página completa opcional, luego reconstruye en bolt.new.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Respuesta breve: URL → prompt de Bolt.new (+ captura)",
      "paragraphs": [
        "Para **clonar un sitio web con Bolt.new**, pega una URL pública en [LinkToPrompt](https://www.linktoprompt.com/) (o [la herramienta de la página de inicio](/#tool)), elige el modo **Reconstruir esta aplicación web** o **Copiar el diseño**, establece la herramienta de destino en **Bolt**, y copia el prompt Markdown listo para IA. Pega ese briefing en Bolt.new y, opcionalmente, adjunta la captura de pantalla de página completa de LinkToPrompt en el mismo turno del chat para fidelidad de maquetación. Itera sección por sección (cabecera/navegación, héroe, características, precios o rejilla de tienda, pie de página) y refina con respuestas tipo checklist—no con peticiones vagas de «hazlo más parecido».",
        "Un mensaje desnudo de «clona este sitio en Bolt» deja al modelo adivinando etiquetas y jerarquía. Un briefing congelado de **sitio web a prompt** / **bolt.new website clone prompt** fija lo que el HTML público muestra realmente. LinkToPrompt **no** envía capturas a OpenAI; si la captura falla, **el prompt de texto sigue funcionando**.",
        "Esta guía es **específica de Bolt.new**. Para una comparación lado a lado de constructores (Bolt, Lovable y v0), consulta [Convierte cualquier sitio web en un prompt de Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Para shells de tienda, consulta [Reconstruir una tienda online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Guías hermanas: [Clonar un sitio web con Lovable](/blog/clone-website-with-lovable) y [Clonar un sitio web con v0](/blog/clone-website-with-v0). Fundamentos de extracción: [Convierte cualquier sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt). Explora más en el [Blog](/blog). Sibling Bolt: [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Por qué un flujo dedicado de Bolt.new supera un vago «clona esta URL»",
      "paragraphs": [
        "Bolt.new es fuerte al andamiar shells completos de apps y landings desde un briefing con forma de producto. No rastrea de forma fiable a un competidor en vivo a mitad del chat. Entregarle una exportación de LinkToPrompt—estructura, cadenas de CTA y imagen de página completa opcional—convierte «haz algo así» en un briefing de reconstrucción anclado.",
        "LinkToPrompt obtiene **HTML público**, construye el prompt de texto con OpenAI y puede mostrar una captura de página completa desde su API de capturas. No ejecuta por completo SPAs pesadas en JavaScript; no almacena URLs, prompts ni capturas en el servidor. Prefiere URLs de marketing, documentación, landing o tienda pública donde títulos y CTAs aparezcan en el HTML inicial.",
        "Respeta derechos de autor y marcas: reconstruye maquetación y arquitectura de información para tu propio producto o para aprender. Sustituye logotipos, activos de marca distintivos y afirmaciones de marketing literales salvo que tengas permiso."
      ],
      "bullets": [
        "Una URL pública / una pantalla por primer pase en Bolt",
        "Herramienta de destino en **Bolt** para que el encuadre coincida con el constructor",
        "Captura de página completa opcional adjunta en el mismo turno del chat cuando esté disponible",
        "Marca propia antes de cualquier despliegue público"
      ]
    },
    {
      "heading": "Paso a paso: pegar URL → prompt de Bolt → reconstruir",
      "paragraphs": [
        "**1. Pega una URL pública en LinkToPrompt.** Abre [/#tool](/#tool). Usa una página donde el texto crítico esté en el HTML inicial—no un panel solo con login.",
        "**2. Elige modo y herramienta de destino `Bolt`.** Usa **Reconstruir esta aplicación web** para orden de secciones, regiones y CTAs. Usa **Copiar el diseño** cuando necesites sobre todo colores, roles tipográficos y espaciado. Establece la herramienta de destino en **Bolt**. Elige el idioma de salida si hace falta.",
        "**3. Copia el Markdown (y la captura).** Edita nombres de producto, recorta líneas ruidosas de pie/legal y añade notas de stack («React + Tailwind», «solo datos simulados», «sin auth»). Descarga la captura de página completa cuando aparezca. Si la captura falla, continúa solo con texto.",
        "**4. Pega en Bolt.new.** Pon el Markdown limpio en el chat del constructor de Bolt como primer mensaje. Opcionalmente adjunta la captura de LinkToPrompt en el **mismo** turno. Pide a Bolt que liste las secciones que construirá antes de escribir código y confirma.",
        "**5. Itera sección por sección.** Reconstruye cabecera/navegación, luego héroe, características, precios o rejilla de productos/tienda, luego pie. Responde solo con desajustes—«La etiqueta del CTA principal coincide con el prompt», «La rejilla de características son tres tarjetas, no cuatro»—en lugar de reescribir todo el briefing.",
        "**6. Mantén restricciones duraderas en seguimientos.** Reafirma valores por defecto del stack, no objetivos y «no inventes testimonios ni métricas» cuando el hilo se desvíe. Para una segunda pantalla del mismo producto, genera un briefing nuevo de LinkToPrompt para esa URL en lugar de pedir a Bolt que «recuerde» un enlace competidor."
      ],
      "bullets": [
        "Markdown editado supera un pegado único de chat que no puedes reutilizar",
        "Captura opcional; el texto es el entregable principal",
        "Una banda por iteración cuando el primer pase a pantalla completa se desvía",
        "Comprobaciones de aceptación ligadas a cadenas del prompt"
      ]
    },
    {
      "heading": "Checklist práctica de prompt para Bolt.new",
      "paragraphs": [
        "Empieza con un objetivo de una línea, luego el bloque Rebuild (y opcionalmente Design) de LinkToPrompt. Ejemplo: «Reconstruye esta pantalla de marketing única como demo con datos simulados. React + Tailwind. Sin auth. No inventes testimonios, métricas ni premios.»",
        "Da forma al pegado como un **briefing de producto** que Bolt sigue bien: nombre de pantalla, trabajo del usuario, campos y acciones principales. Antepone stack y no objetivos, luego el cuerpo limpio de LinkToPrompt. Pon tokens de diseño cerca del inicio si también ejecutaste Copiar el diseño.",
        "Cuando Bolt se inclina a rejillas genéricas de tarjetas, pega solo la sección desajustada y cita criterios de aceptación—«La nav tiene cinco ítems listados en la sección rebuild», «El H1 coincide con la cadena del prompt». Estructura primero; espaciado y color después frente a la captura.",
        "Para páginas de tienda o colección, prefiere el checklist de tienda en [Reconstruir una tienda online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Para condiciones de parada y no objetivos, consulta [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools). ¿Comparar constructores lado a lado? Usa [Sitio web a prompt de Lovable, Bolt y v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Objetivo + stack + no objetivos encima de la exportación LinkToPrompt",
        "Cadenas exactas de CTA del prompt—no copy de marketing inventado",
        "Captura para espaciado/peso; markdown para etiquetas y orden",
        "Respuestas checklist superan «hazlo más premium»"
      ]
    },
    {
      "heading": "Limitaciones honestas",
      "paragraphs": [
        "LinkToPrompt lee **solo HTML público**. Páginas tras auth, paywalls y URLs localhost quedan fuera de alcance. Las SPAs pesadas en JavaScript pueden extraerse con poco contenido porque el JS de la página no se ejecuta por completo—prefiere una URL estática de marketing, docs o tienda pública, o añade regiones faltantes a mano antes de pegar en Bolt.",
        "La captura opcional ancla espaciado y peso visual; nunca es obligatoria para generar el prompt, y LinkToPrompt no envía capturas a OpenAI. Sustituye siempre logotipos de terceros y marca distintiva antes de publicar.",
        "¿Comparar constructores para shells completos de app/tienda? Usa [Sitio web a prompt de Lovable, Bolt y v0](/blog/website-to-lovable-bolt-v0-prompt). ¿Prefieres Base44? Consulta [Clonar un sitio web con Base44](/blog/clone-website-with-base44). ¿Prefieres Lovable o v0? Consulta [Clonar un sitio web con Lovable](/blog/clone-website-with-lovable) o [Clonar un sitio web con v0](/blog/clone-website-with-v0). Empieza de nuevo desde [la herramienta de la página de inicio](/#tool) o explora el [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Cómo clono un sitio web con Bolt.new usando una URL?",
      "answer": "Pega una URL pública en LinkToPrompt, elige Reconstruir o Copiar el diseño, establece la herramienta de destino en Bolt, copia el prompt Markdown (y la captura de página completa opcional), pégalo en Bolt.new e itera sección por sección con respuestas tipo checklist."
    },
    {
      "question": "¿Qué es un bolt.new website clone prompt?",
      "answer": "Es un briefing Markdown listo para IA—estructura, etiquetas y señales de maquetación del HTML público—opcionalmente emparejado con una captura de página completa. Pegas ese briefing congelado en Bolt.new en lugar de esperar que el modelo navegue el sitio en vivo a mitad del chat."
    },
    {
      "question": "¿Debo usar Reconstruir o Copiar el diseño para Bolt?",
      "answer": "Usa Reconstruir para orden de secciones, regiones y CTAs. Usa Copiar el diseño para colores, tipografía y espaciado. Muchos flujos ejecutan ambos y fusionan las secciones antes de pegar en Bolt.new."
    },
    {
      "question": "¿Debo adjuntar la captura de página completa en Bolt.new?",
      "answer": "No. El prompt de texto se genera del HTML público por sí solo. Adjuntar la captura en el mismo turno del chat de Bolt ayuda la fidelidad de maquetación cuando la captura tiene éxito. Si la imagen no está disponible, continúa con el prompt de texto."
    },
    {
      "question": "¿Puedo usar esto para un Bolt.new / Lovable AI shop builder prompt?",
      "answer": "Sí, para una sola página pública de tienda, colección o producto. Establece la herramienta de destino en Bolt, usa modo Reconstruir, mantén solo productos simulados y omite checkout en vivo. Para un checklist orientado a tienda, consulta la guía de tienda online enlazada en este artículo."
    },
    {
      "question": "¿Funcionará en una SPA pesada en JavaScript o página con auth?",
      "answer": "LinkToPrompt lee HTML público y no ejecuta por completo el JavaScript de la página, así que las SPAs pueden extraerse con poco contenido. Las páginas con auth quedan fuera de alcance. Prefiere una URL pública de marketing, docs o tienda, o añade regiones faltantes a mano."
    },
    {
      "question": "¿Es lo mismo que la guía de comparación Bolt / Lovable / v0?",
      "answer": "No. Esa guía compara Bolt, Lovable y v0 para construir apps y tiendas. Este artículo es un flujo dedicado de Bolt.new: LinkToPrompt → prompt de Bolt (+ captura) → iteración por secciones."
    }
  ]
};

export default translation;
