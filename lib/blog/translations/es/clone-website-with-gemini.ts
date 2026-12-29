import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Clonar sitio web con Gemini / AI Studio (+ captura de pantalla)",
  "description": "Pega cualquier URL pública para obtener un prompt de reconstrucción para Gemini y Google AI Studio, más una captura de pantalla opcional de página completa—gratis, sin inicio de sesión. El texto sigue funcionando si la captura falla.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: URL pública → prompt para Gemini / AI Studio + captura opcional",
      "paragraphs": [
        "**Respuesta corta:** Pega cualquier URL pública en [LinkToPrompt](https://www.linktoprompt.com/en) (o en [/#tool](/#tool)), copia el prompt de texto listo para IA y la captura de pantalla opcional de página completa, luego reconstruye una pantalla en la app **Gemini**, **Google AI Studio** o **Gemini CLI**. Gratis, sin inicio de sesión. Un mensaje simple de “clonar este sitio” deja al modelo adivinando; un brief congelado mantiene etiquetas y diseño anclados. Si la captura falla, el **prompt de texto sigue funcionando**.",
        "**LinkToPrompt** es una herramienta web gratuita que convierte una URL pública en un prompt de texto listo para IA a partir del HTML público extraído (vía OpenAI), con una captura de pantalla opcional de página completa para mostrar o descargar. No almacena URLs, prompts ni capturas en el servidor, y no ejecuta completamente SPAs con mucho JavaScript. Las capturas **no** se envían a OpenAI por LinkToPrompt.",
        "¿Prefieres un agente IDE? Consulta [Clonar un sitio web con Cursor](/blog/clone-website-with-cursor). ¿Necesitas un encabezado para Next.js App Router? Consulta [URL de sitio web a prompt para Next.js App Router](/blog/url-to-nextjs-prompt). Análisis de chat primero: [Sitio web a ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Esqueleto reutilizable: [Plantilla de prompt para clonar app web](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Derechos de autor y marcas: reconstruye patrones, no activos de marca",
      "paragraphs": [
        "Usa un sitio de referencia para **aprender diseño y arquitectura de información**—orden de secciones, jerarquía, patrones de interacción—para tu propio producto. No publiques logos, marcas, ilustraciones propietarias o afirmaciones de marketing textuales de otra empresa como si fueran tuyas.",
        "En la práctica: reemplaza nombres de marca y CTAs de producto con tu propio texto; mantén fuera activos de terceros en producción; usa datos simulados en lugar de extraer contenido privado o autenticado. LinkToPrompt solo lee **HTML público** y no otorga derechos para reutilizar el sitio de referencia.",
        "Si estás practicando, reconstruye una pantalla a la vez y documenta lo que cambiaste. Ese hábito también evita que Gemini entre en modo “clonación pixel-perfect” cuando solo necesitabas una composición inicial."
      ],
      "bullets": [
        "Reconstruye diseño y arquitectura de información para tu proyecto o aprendizaje",
        "Sustituye branding, texto e imágenes antes de publicar",
        "Evita páginas con pago, solo con inicio de sesión o no públicas",
        "Una URL pública por primera pasada en Gemini"
      ]
    },
    {
      "heading": "Paso a paso: pegar URL → prompt (+ captura) → Gemini",
      "paragraphs": [
        "**1. Elige una pantalla pública.** Escoge una página de marketing, documentación o landing simple donde los encabezados y CTAs aparezcan en el HTML inicial. Las estructuras muy renderizadas por cliente pueden extraer poco porque LinkToPrompt no ejecuta completamente el JavaScript de la página.",
        "**2. Genera en LinkToPrompt.** Abre [/#tool](/#tool). Modo: **Reconstruir esta app web** para regiones y CTAs, o **Copiar el diseño** para colores y tipografía. Destino: **Genérico**, **ChatGPT** o **Claude** (todos producen briefs listos para pegar que Gemini puede seguir). Mantén activada la captura opcional si planeas adjuntar imagen.",
        "**3. Edita el markdown.** Corrige nombres de producto, recorta líneas legales o de pie de página ruidosas, añade restricciones de stack (“Next.js App Router, TypeScript, Tailwind”) y lista **no objetivos** (sin autenticación, solo datos simulados). Guarda el archivo en un lugar seguro—notas, Drive o tu repositorio.",
        "**4. Guarda la captura cuando aparezca.** Descarga la imagen de página completa. Si la captura falla, continúa con el prompt de texto y anota visualmente las incógnitas tú mismo—la generación del prompt no depende de la captura.",
        "**5. Brief a Gemini.** En la app Gemini, Google AI Studio o Gemini CLI, pega el markdown limpio. Adjunta la captura cuando la interfaz acepte imágenes. Pide un plan corto que mapee regiones a archivos o componentes, luego implementa. Primero estructura, luego pulido."
      ],
      "bullets": [
        "Markdown editado supera pegar un chat único que no puedes reutilizar",
        "No objetivos explícitos evitan backends sorpresa",
        "Chequeos de aceptación ligados a cadenas en el prompt",
        "Captura opcional; el texto es el entregable principal"
      ]
    },
    {
      "heading": "App Gemini, Google AI Studio y Gemini CLI",
      "paragraphs": [
        "**App Gemini** — Pega la sección de reconstrucción de LinkToPrompt, luego adjunta la captura de pantalla completa si tu chat soporta imágenes. Dirige con instrucciones: trata el markdown como normativo para etiquetas y orden de secciones; usa la imagen para espaciamiento y peso visual; prohíbe inventar testimonios, métricas o precios no presentes en el texto.",
        "**Google AI Studio** — Útil cuando quieres un prompt estructurado más largo, instrucciones tipo sistema, o iterar sobre el mismo brief en varias rondas. Pega el mismo markdown limpio bajo un encabezado claro “Especificación de referencia”. Mantén una pantalla por conversación cuando sea posible para que el modelo no mezcle páginas no relacionadas.",
        "**Gemini CLI** — Cuando trabajas desde terminal contra un proyecto local, pega o canaliza el markdown en el flujo CLI que soporte tu configuración, y apunta a rutas del repositorio que quieres crear o actualizar. Las banderas exactas y el comportamiento multimodal dependen de la versión CLI—confía en la documentación actual de Google en vez de asumir que adjuntar imágenes funciona igual que en la UI web.",
        "En todas las interfaces, mantén afirmaciones genéricas: Gemini puede redactar código UI, sugerir límites de componentes y refinar texto con un brief fundamentado. No inventes nombres de modelos, tamaños de ventana de contexto o funciones solo de planificación."
      ]
    },
    {
      "heading": "Brief para Gemini que se puede copiar y pegar",
      "paragraphs": [
        "Pega este bloque tras tu exportación limpia de LinkToPrompt (o fusiona la exportación bajo “Especificación de referencia”). Ajusta stack y rutas para que coincidan con tu proyecto.",
        "**Objetivo** — Reconstruir la pantalla de referencia única como demo estática con datos simulados para mi producto. Coincidir orden de secciones y etiquetas CTA primarias con la especificación de referencia. No inventar precios, testimonios, valoraciones, métricas ni premios.",
        "**Especificación de referencia** — Pega aquí el markdown de Reconstrucción de LinkToPrompt (y opcionalmente el token de diseño). Trátalo como normativo para etiquetas y jerarquía.",
        "**Referencia visual** — Si se adjunta captura de pantalla de página completa, úsala solo para espaciamiento, alineación y peso visual. Prefiere cadenas de texto del markdown cuando difieran de las conjeturas OCR.",
        "**Stack** — Nombra framework, lenguaje y estilos. Ejemplo: Next.js App Router, TypeScript, Tailwind CSS. Para límites de archivos App Router, consulta [URL a prompt para Next.js App Router](/blog/url-to-nextjs-prompt).",
        "**No objetivos** — Sin autenticación, sin APIs en vivo, sin pagos, sin copiar logos o marcas registradas de terceros en la UI.",
        "**Proceso** — (1) Esbozar componentes, (2) implementar estructura y texto, (3) alinear espaciamiento con la captura si está presente, (4) detenerse y resumir discrepancias contra la lista de aceptación.",
        "**Lista de aceptación** — Etiquetas de navegación primaria coinciden con la especificación; H1 del héroe y CTA primaria coinciden; cantidad y orden de secciones coinciden; sin estadísticas o testimonios inventados; solo branding propio.",
        "Para un esqueleto más extenso, usa [Plantilla de prompt para clonar app web](/blog/web-app-clone-prompt-template). Para condiciones de parada, consulta [Ingeniería de prompts para herramientas de codificación IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Consejos para un buen ciclo de iteración",
      "paragraphs": [
        "Separa pases de **estructura** de pases **visuales**. Primero iguala encabezados, CTAs y cantidad de tarjetas con el markdown; luego ajusta espaciamiento y color contra la captura. Mezclar ambos en cada mensaje invita a reescrituras del diseño que ya funciona.",
        "Mantén una única fuente de verdad: el archivo editado de LinkToPrompt. Cuando Gemini se desvíe, pega solo la sección que no coincide y cita criterios de aceptación—“Etiqueta CTA primaria coincide con el prompt,” “La barra lateral tiene cinco ítems listados en la sección de reconstrucción.”",
        "Las condiciones de parada importan. Define el fin antes de empezar: etiquetas de navegación coinciden, H1 del héroe coincide, orden de secciones coincide, sin estadísticas inventadas. Amplía esa lista con [Ingeniería de prompts para herramientas de codificación IA](/blog/prompt-engineering-ai-coding-tools).",
        "Límites honestos del producto: LinkToPrompt lee solo HTML público; no ejecuta completamente páginas con mucho JavaScript; no almacena URLs, prompts ni capturas en servidor; OpenAI procesa contenido extraído para el prompt de texto; capturas no se envían a OpenAI por LinkToPrompt."
      ],
      "bullets": [
        "Una pantalla por generación cuando sea posible",
        "Planificar → implementar → diferencias en checklist",
        "Primero estructura, luego pulido",
        "Verifica hechos del prompt antes de publicar texto"
      ]
    },
    {
      "heading": "Flujos de trabajo relacionados",
      "paragraphs": [
        "¿Prefieres un agente IDE en vez de chat? Consulta [Clonar un sitio web con Cursor](/blog/clone-website-with-cursor) o [Cómo clonar un sitio web con GitHub Copilot](/blog/clone-website-with-github-copilot). ¿Prefieres Claude Code o Windsurf? Consulta [Clonar un sitio web con Claude Code](/blog/clone-website-with-claude-code).",
        "¿Apuntas a límites de archivos Next.js App Router? Consulta [URL de sitio web a prompt para Next.js App Router](/blog/url-to-nextjs-prompt). ¿Necesitas análisis de chat antes de reconstruir? Consulta [Sitio web a prompt para ChatGPT y Claude](/blog/website-to-prompt-chatgpt-claude). ¿Construyendo en Lovable, Bolt o v0? Consulta [Convierte cualquier sitio web en un prompt para Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "Empieza de nuevo en cualquier momento desde [la herramienta en la página principal](/#tool) o explora el [Blog](/blog) para más guías de sitio web a prompt."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Puede Gemini simplemente abrir la URL en vivo?",
      "answer": "Puedes pegar una URL en chat cuando las funciones de navegación o fetch están disponibles, pero los resultados varían según producto y política. LinkToPrompt convierte una URL pública en un brief markdown editado (y captura opcional) que puedes reutilizar consistentemente en sesiones de Gemini app, AI Studio o CLI."
    },
    {
      "question": "¿La captura de pantalla tiene que funcionar sí o sí?",
      "answer": "No. LinkToPrompt genera el prompt de texto incluso cuando la captura no está disponible. Adjunta la imagen cuando la tengas; de lo contrario, continúa con el texto y anota las lagunas visuales tú mismo."
    },
    {
      "question": "¿Qué modo de LinkToPrompt debo usar para Gemini?",
      "answer": "Usa Reconstruir para estructura y CTAs; Diseño para tokens y jerarquía visual; Contexto cuando solo necesitas texto de página para análisis. Muchos flujos ejecutan Reconstruir y Diseño, luego fusionan las secciones antes de pegar en Gemini."
    },
    {
      "question": "¿Google AI Studio es diferente de la app Gemini para este flujo?",
      "answer": "Ambos pueden aceptar un brief pegado de LinkToPrompt. AI Studio se usa a menudo para prompts estructurados más largos e iteración; la app Gemini es conveniente para chats multimodales rápidos cuando se puede adjuntar imagen. El brief y la lista de aceptación permanecen iguales."
    },
    {
      "question": "¿Esto es lo mismo que copiar el branding de otro sitio?",
      "answer": "No. Usa el flujo para reconstruir diseño y estructura para tu propio proyecto o para aprendizaje. Reemplaza logos, marcas y activos distintivos de marca a menos que tengas permiso."
    },
    {
      "question": "¿Funcionará esto en una SPA con mucho JavaScript?",
      "answer": "LinkToPrompt lee HTML público y no ejecuta completamente JavaScript pesado, por lo que las SPAs pueden extraer poco. Prefiere una URL estática de marketing o documentación, o añade regiones faltantes manualmente antes de briefar a Gemini."
    }
  ]
};

export default translation;
