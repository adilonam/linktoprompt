import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Clonar un sitio web con v0 (URL → prompt de v0 + captura de pantalla)",
  description:
    "Clona un sitio web con v0: pega una URL pública en LinkToPrompt, genera un prompt Markdown listo para v0 más una captura de pantalla de página completa opcional, y reconstruye con Tailwind y shadcn/ui.",
  readingTime: "11 min",
  sections: [
    {
      heading: "Respuesta breve: URL → prompt de v0 (+ captura de pantalla)",
      paragraphs: [
        "Para **clonar un sitio web con v0** (el generador de UI de Vercel), pega una URL pública en [LinkToPrompt](https://www.linktoprompt.com/) (o [la herramienta de la página de inicio](/#tool)), elige el modo **Rebuild this web app** o **Copy the design**, establece la herramienta objetivo en **v0**, y copia el prompt Markdown listo para IA. Pega ese brief en v0 y, opcionalmente, adjunta la captura de pantalla de página completa de LinkToPrompt en el mismo cuadro de prompt para fidelidad de diseño. Itera sección por sección (navbar, hero, pricing, dashboard) con Tailwind + shadcn/ui, luego exporta o instala en un proyecto Next.js App Router.",
        'Un mensaje suelto de “clona este sitio en v0” deja al modelo adivinando etiquetas y jerarquía. Un brief congelado de **website to prompt** / **v0.dev website clone prompt** fija lo que el HTML público muestra realmente. LinkToPrompt **no** envía capturas de pantalla a OpenAI; si la captura falla, **el prompt de texto sigue funcionando**.',
        "Esta guía es **específica de v0**. Para un flujo dedicado con Lovable, consulta [Clonar un sitio web con Lovable](/blog/clone-website-with-lovable). Para una comparación lado a lado de constructores (Bolt, Lovable y v0 para shells de app/tienda), consulta [Convierte cualquier sitio web en un prompt de Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Landing pages para constructores de IA: [Prompt de landing page desde una URL](/blog/landing-page-prompt-from-url). Para el encuadre React + Tailwind entre herramientas, consulta [URL de sitio web a código React y Tailwind](/blog/url-to-tailwind-react-prompt). Pasar una vista previa del constructor al App Router: [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt) o [Prompt de conversión de HTML a Next.js](/blog/url-to-nextjs-prompt). Condiciones de parada de especificación: [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools). Explora más en el [Blog](/blog).",
      ],
    },
    {
      heading:
        "Por qué un flujo dedicado de v0 supera un vago “clona esta URL”",
      paragraphs: [
        "v0 es fuerte en UI del tamaño de componentes con Tailwind y los valores predeterminados de shadcn/ui. No rastrea de forma fiable un competidor en vivo en mitad del chat. Entregarle una exportación de LinkToPrompt—estructura, cadenas de CTA y imagen de página completa opcional—convierte “haz algo así” en un brief de reconstrucción fundamentado.",
        "LinkToPrompt obtiene **HTML público**, construye el prompt de texto con OpenAI y puede mostrar una captura de pantalla de página completa desde su API de capturas. No ejecuta por completo SPAs pesadas en JavaScript; no almacena URLs, prompts ni capturas en el servidor. Prefiere URLs de marketing, documentación o landing donde encabezados y CTAs aparecen en el HTML inicial.",
        "Respeta derechos de autor y marcas registradas: reconstruye diseño y arquitectura de información para tu propio producto o para aprender. Sustituye logotipos, activos de marca distintivos y afirmaciones de marketing literales salvo que tengas permiso.",
      ],
      bullets: [
        "Una URL pública / una pantalla por primer pase en v0",
        "Herramienta objetivo en **v0** para que el encuadre coincida con el constructor",
        "Captura de pantalla de página completa opcional adjunta en v0 cuando esté disponible",
        "Marca propia antes de cualquier despliegue público",
      ],
    },
    {
      heading:
        "Paso a paso: pegar URL → prompt de v0 → reconstruir → Next.js",
      paragraphs: [
        "**1. Pega una URL pública en LinkToPrompt.** Abre [/#tool](/#tool). Usa una página donde el copy crítico esté en el HTML inicial—no un panel solo de inicio de sesión.",
        "**2. Elige modo y herramienta objetivo `v0`.** Usa **Rebuild this web app** para orden de secciones, regiones y CTAs. Usa **Copy the design** cuando necesites sobre todo colores, roles tipográficos y espaciado. Establece la herramienta objetivo en **v0**. Elige el idioma de salida si hace falta.",
        "**3. Copia el Markdown (y la captura de pantalla).** Edita nombres de producto, recorta líneas ruidosas de pie/legal y añade notas de pila (“Next.js App Router, TypeScript, Tailwind, shadcn/ui”). Descarga la captura de pantalla de página completa cuando aparezca. Si la captura falla, continúa solo con texto.",
        "**4. Pega en v0.** Pon el Markdown limpio en el cuadro de prompt de v0. Opcionalmente adjunta la captura de LinkToPrompt para fidelidad visual del diseño. Pide primero una pantalla—no un producto entero.",
        "**5. Itera sección por sección.** Reconstruye navbar, luego hero, luego bandas de pricing o dashboard. Prefiere clases utility de Tailwind y primitivos shadcn/ui; anula valores predeterminados en seguimientos cuando el brief especifique otro radio, densidad o énfasis de CTA.",
        "**6. Exporta / instala en Next.js App Router.** Acepta la generación, exporta o copia componentes en tu repo y conecta rutas bajo `app/`. Trata v0 como acelerador de diseño; ejecuta comprobaciones responsive y de accesibilidad en local.",
      ],
      bullets: [
        "Markdown editado supera un pegado único de chat que no puedes reutilizar",
        "Captura de pantalla opcional; el texto es el entregable principal",
        "Una banda por iteración cuando el primer pase a pantalla completa se desvía",
        "Criterios de aceptación ligados a cadenas del prompt",
      ],
    },
    {
      heading:
        "Consejos de refinamiento de prompt para Tailwind + shadcn/ui en v0",
      paragraphs: [
        "Empieza con una cabecera de pila de una línea, luego el bloque Rebuild (y Design opcional) de LinkToPrompt. Ejemplo: “Pantalla de marketing única. Next.js App Router. Tailwind CSS. Prefiere shadcn/ui. Solo datos simulados. No inventes testimonios, métricas ni premios.”",
        'Cuando v0 se incline a rejillas genéricas de tarjetas, pega solo la sección que no coincide y cita criterios de aceptación—“La etiqueta del CTA principal coincide con el prompt”, “La nav tiene cinco ítems listados en la sección rebuild”. Estructura primero; espaciado y color segundo frente a la captura.',
        "Para límites de archivo React + Tailwind tras exportar, consulta [URL de sitio web a código React y Tailwind](/blog/url-to-tailwind-react-prompt). Para condiciones de parada y no objetivos, consulta [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools). Para el traspaso al App Router tras una vista previa del constructor, consulta [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt).",
      ],
    },
    {
      heading: "Limitaciones honestas",
      paragraphs: [
        "LinkToPrompt solo lee **HTML público**. Páginas con autenticación, paywalls y URLs localhost quedan fuera de alcance. Las SPAs pesadas en JavaScript pueden extraerse con poco contenido porque el JS de la página no se ejecuta por completo—prefiere una URL estática de marketing o documentación, o añade regiones faltantes a mano antes de pegar en v0.",
        "La captura de pantalla opcional fundamenta espaciado y peso visual; nunca es obligatoria para generar el prompt, y LinkToPrompt no envía capturas a OpenAI. Sustituye siempre logotipos de terceros y branding distintivo antes de publicar.",
        "¿Comparas constructores para shells completos de app/tienda? Usa [Sitio web a prompt de Lovable, Bolt y v0](/blog/website-to-lovable-bolt-v0-prompt). ¿Prefieres un agente en el IDE? Consulta [Clonar un sitio web con GitHub Copilot](/blog/clone-website-with-github-copilot). Empieza de nuevo desde [la herramienta de la página de inicio](/#tool) o explora el [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "¿Cómo clono un sitio web con v0 usando una URL?",
      answer:
        "Pega una URL pública en LinkToPrompt, elige Rebuild o Copy the design, establece la herramienta objetivo en v0, copia el prompt Markdown (y la captura de pantalla de página completa opcional), pégalo en v0, itera con Tailwind y shadcn/ui, y luego exporta a un proyecto Next.js App Router.",
    },
    {
      question: "¿Qué es un v0.dev website clone prompt?",
      answer:
        "Es un brief Markdown listo para IA—estructura, etiquetas y señales de diseño del HTML público—opcionalmente junto a una captura de pantalla de página completa. Pegas ese brief congelado en v0 en lugar de esperar que el modelo navegue el sitio en vivo en mitad del chat.",
    },
    {
      question: "¿Debo usar Rebuild o Copy the design para v0?",
      answer:
        "Usa Rebuild para orden de secciones, regiones y CTAs. Usa Copy the design para colores, tipo y espaciado. Muchos flujos ejecutan ambos y fusionan las secciones antes de pegar en v0.",
    },
    {
      question: "¿Debo adjuntar la captura de pantalla de página completa en v0?",
      answer:
        "No. El prompt de texto se genera del HTML público por sí solo. Adjuntar la captura en el cuadro de prompt de v0 ayuda la fidelidad de diseño cuando la captura tiene éxito. Si la imagen no está disponible, continúa con el prompt de texto.",
    },
    {
      question:
        "¿Puedo convertir la URL de un sitio web en una reconstrucción v0 shadcn/Tailwind?",
      answer:
        "Sí. Genera un brief de LinkToPrompt orientado a v0, pide a v0 componentes Tailwind + shadcn/ui que coincidan con las etiquetas y jerarquía del prompt, y luego exporta a tu repo Next.js App Router. Sustituye el branding de terceros antes de publicar.",
    },
    {
      question:
        "¿Funcionará en una SPA pesada en JavaScript o una página con autenticación?",
      answer:
        "LinkToPrompt lee HTML público y no ejecuta por completo el JavaScript de la página, así que las SPAs pueden extraerse con poco contenido. Las páginas con autenticación quedan fuera de alcance. Prefiere una URL pública de marketing o documentación, o añade regiones faltantes a mano.",
    },
    {
      question:
        "¿Es lo mismo que la guía de comparación Bolt / Lovable / v0?",
      answer:
        "No. Esa guía compara Bolt, Lovable y v0 para construir apps y tiendas. Este artículo es un flujo dedicado de v0: LinkToPrompt → prompt de v0 (+ captura) → iteración Tailwind/shadcn → exportación a Next.js.",
    },
  ],
};

export default translation;