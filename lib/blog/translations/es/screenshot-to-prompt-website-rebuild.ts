import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Captura de pantalla a prompt: combina una captura de página completa con texto de IA",
  "description": "Captura de pantalla a prompt: combina una captura de página web completa con la exportación de texto de IA de LinkToPrompt en ChatGPT, Claude, Cursor, v0, Lovable o Bolt; el prompt sigue funcionando si la imagen falla.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "Los prompts de texto y las capturas de pantalla responden a preguntas diferentes",
      "paragraphs": [
        "Cuando reconstruyes un sitio web con IA, un **prompt de texto** le dice al modelo qué dice la página y cómo está estructurada. Una **captura de pantalla de página completa** muestra cómo se ven esas piezas juntas: espaciado, alineación, contraste y peso visual que los resúmenes HTML a menudo aplanan.",
        "Combinar ambos es la respuesta práctica a los flujos de trabajo de 'captura de pantalla a prompt' y 'captura de pantalla de sitio web a prompt de código'. Pega una URL pública en [LinkToPrompt](https://www.linktoprompt.com) o usa [la herramienta de la página de inicio](/#tool). Obtendrás un prompt de texto listo para IA a partir del HTML público de la página, además de una captura de pantalla de página completa opcional que puedes descargar y adjuntar en la misma sesión de chat o de creación.",
        "¿Eligiendo entre resúmenes solo con imagen o HTML primero? Consulta la comparación honesta [Solo captura de pantalla vs URL a prompt](/blog/screenshot-to-code-vs-url-to-prompt). Para opciones de captura gratuitas —incluyendo las integradas en Chrome/Firefox frente a un flujo de trabajo de URL— consulta [Captura de pantalla de mi sitio web gratis: captura de página completa + prompt de IA](/blog/full-page-website-screenshot-free). ¿Clonando una barra de navegación, un hero o una sección de precios? Consulta [Copia cualquier UI de un sitio web](/blog/copy-ui-section-from-website-ai). Esta guía explica para qué sirve cada artefacto, cómo los produce LinkToPrompt y cómo entregarlos a ChatGPT, Claude, Cursor, v0, Lovable o Bolt sin inventar detalles faltantes."
      ]
    },
    {
      "heading": "Lo que LinkToPrompt genera a partir de una URL",
      "paragraphs": [
        "Pegas una **URL pública http(s)**. LinkToPrompt obtiene el HTML de la página (con protecciones SSRF), extrae señales útiles y utiliza OpenAI para producir un prompt pulido ajustado a tu modo (reconstrucción, diseño, contexto o personalizado) y herramienta objetivo.",
        "En paralelo, cuando la opción 'Incluir captura de pantalla opcional' está activada, la aplicación solicita una captura de pantalla de página completa a través de su proxy de captura de pantalla del servidor (respaldado por la API de captura de pantalla de saas-backend). Esa imagen se muestra junto al prompt y se puede descargar. La captura de pantalla **no** es enviada a OpenAI por LinkToPrompt; solo el contenido extraído de la página se utiliza para escribir el prompt de texto.",
        "Si la captura de pantalla falla o no está disponible, el **prompt de texto sigue funcionando**. La generación no espera la imagen. Esa división es importante: la URL a prompt es la ruta principal; la captura de pantalla es un compañero visual opcional."
      ],
      "bullets": [
        "Prompt de texto: estructura, texto, CTAs y señales de diseño a partir del HTML público",
        "Captura de pantalla: vista previa opcional de página completa para una base visual",
        "No hay historial de URLs, prompts o capturas de pantalla en el lado del servidor",
        "Las aplicaciones con mucho JS pueden extraerse de forma limitada; la captura de pantalla aún puede ayudar a rellenar los huecos visuales que notes a mano"
      ]
    },
    {
      "heading": "Por qué la combinación supera a cada uno por separado",
      "paragraphs": [
        "Una captura de pantalla por sí sola obliga al modelo a **OCR y adivinar**: las etiquetas de los botones, la jerarquía de los encabezados y los campos de formulario se convierten en píxeles. Los modelos a menudo inventan sistemas de espaciado o pasan por alto patrones de tarjetas repetidos. Un prompt de texto por sí solo es fuerte en cadenas y orden de secciones, pero más débil en densidad, espacio en blanco y 'esta banda se siente más pesada que aquella'.",
        "Juntos, el prompt de texto es la **fuente de verdad para las palabras y la estructura**, y la captura de pantalla es la **fuente de verdad para el aspecto**. Pídele al modelo que siga el markdown para las etiquetas y el orden de las secciones, y que coincida con la jerarquía visual de la imagen, sin inventar texto que no esté en el prompt.",
        "Para un flujo de trabajo de extracción más profundo sin el ángulo visual, consulta [Cómo convertir cualquier sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt). Para el encuadre de herramientas de codificación después de tener ambos artefactos, consulta [Cómo clonar una UI de aplicación web con IA](/blog/clone-web-app-ui-with-ai)."
      ]
    },
    {
      "heading": "Paso a paso: URL a prompt + captura de pantalla",
      "paragraphs": [
        "Abre [/#tool](/#tool), pega la URL de referencia pública, elige **Rebuild** (o Design si principalmente necesitas tokens), selecciona tu herramienta objetivo y deja la captura de pantalla opcional habilitada. Genera.",
        "Revisa el markdown primero: corrige nombres de productos, elimina navegación/pie de página ruidosos y añade restricciones de pila ('Next.js App Router, Tailwind'). Descarga la captura de pantalla JPEG cuando aparezca.",
        "En tu constructor de IA, pega el prompt editado, luego adjunta o pega la captura de pantalla en el **mismo** turno cuando el producto admita imágenes. Dile al modelo explícitamente: 'Usa el texto para las cadenas y la estructura exactas; usa la imagen para el espaciado, la alineación y el peso visual. No inventes precios ni testimonios'.",
        "Las reconstrucciones de páginas de destino se benefician de un mapa de conversión además de este par; consulta [Cómo escribir un buen prompt para reconstruir una página de destino](/blog/rebuild-landing-page-prompt)."
      ],
      "bullets": [
        "Edita el prompt de texto antes de adjuntar la imagen",
        "Una pantalla de referencia por sesión cuando sea posible",
        "Indica los no-objetivos (sin autenticación, solo datos simulados) en el bloque de texto",
        "Si falta la captura de pantalla, procede con el texto y anota tú mismo los elementos visuales desconocidos"
      ]
    },
    {
      "heading": "Cómo adjuntar ambos en cada constructor de IA",
      "paragraphs": [
        "**ChatGPT y Claude:** Pega el prompt, luego sube o pega la captura de pantalla descargada en el mismo mensaje. Los chats con capacidad de visión usan la imagen para el diseño, mientras que el texto mantiene las etiquetas exactas. LinkToPrompt muestra este consejo cuando se selecciona ChatGPT o Claude como objetivo.",
        "**Cursor:** Guarda el prompt limpio como un archivo de repositorio (por ejemplo, `reference-page.md`) y suelta la captura de pantalla en una carpeta `references/`. Menciona ambos en el mensaje del agente (`@reference-page.md` más la imagen). Pide la estructura primero, luego el pulido visual contra la captura de pantalla. Para una ruta de extremo a extremo centrada en Cursor, consulta [Cómo clonar un sitio web con Cursor](/blog/clone-website-with-cursor).",
        "**v0, Lovable y Bolt:** Pega el prompt de reconstrucción o diseño en el chat del constructor, luego adjunta la captura de pantalla si la UI acepta imágenes. Si un constructor es solo de texto en tu plan, usa de todos modos el prompt de texto y describe una o dos pistas visuales de la captura de pantalla en una breve lista de viñetas (ancho máximo del contenido, sensación de espacio entre tarjetas, recorte de la imagen principal). Para una lista de verificación de pegado constructor por constructor, consulta [Prompt de Lovable, Bolt y v0 desde cualquier sitio web](/blog/website-to-lovable-bolt-v0-prompt). ¿Moviendo una vista previa terminada a Next.js? Consulta [Lovable.dev a Next.js: flujo de trabajo de prompt de IA](/blog/lovable-to-nextjs-prompt).",
        "En todas las herramientas, prefiere **criterios de aceptación** que citen ambas fuentes: 'El H1 coincide con la cadena del prompt' y 'el apilamiento del hero coincide con la captura de pantalla en el escritorio'. Ese estilo de lista de verificación se amplía en [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools). ¿Prefieres un desglose de la estructura antes de adjuntar imágenes? Consulta [Cómo hacer ingeniería inversa de un sitio web con IA](/blog/reverse-engineer-website-with-ai)."
      ]
    },
    {
      "heading": "Cuándo la captura de pantalla ayuda más y cuándo no",
      "paragraphs": [
        "Las capturas de pantalla ayudan cuando la página es **visualmente densa**: capas superpuestas, cuadrículas inusuales, escalas de tipografía ajustadas o colores de marca que la extracción solo captura parcialmente. También ayudan cuando el HTML público es escaso, pero la página de marketing renderizada aún muestra un diseño claro que puedes ver en la captura.",
        "Ayudan menos para páginas de documentación largas donde el modelo necesita principalmente encabezados y texto del cuerpo, o cuando la captura falla. En esos casos, confía en el prompt de texto y añade tus propias notas. LinkToPrompt solo lee HTML público y no ejecuta completamente aplicaciones con mucho JavaScript, por lo que ninguno de los artefactos es un clon perfecto del navegador en vivo.",
        "Nunca trates una captura de pantalla como una licencia para copiar marcas distintivas o activos protegidos. El par es una **ayuda de especificación** para reconstruir con tu propia identidad de producto, a menos que tengas derechos sobre la referencia. Más traspasos de agentes se encuentran en el [Blog](/blog), incluyendo [GitHub Copilot](/blog/clone-website-with-github-copilot)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué significa 'captura de pantalla a prompt' con LinkToPrompt?",
      "answer": "Significa usar una captura de pantalla de página completa junto con un prompt de texto generado a partir de una URL pública. LinkToPrompt crea el prompt de texto a partir del HTML obtenido a través de OpenAI y puede mostrar una captura de pantalla opcional al lado para que la descargues y adjuntes en un constructor de IA."
    },
    {
      "question": "¿Es necesaria la captura de pantalla para que funcione el prompt de texto?",
      "answer": "No. El prompt de texto se genera de forma independiente. Si el backend de la captura de pantalla no está disponible o desactivas la opción, seguirás obteniendo el prompt listo para IA."
    },
    {
      "question": "¿LinkToPrompt envía la captura de pantalla a OpenAI?",
      "answer": "No. OpenAI procesa el contenido extraído de la página para generar el prompt de texto. La captura de pantalla se realiza a través de un proxy de servidor separado y LinkToPrompt no la envía a OpenAI."
    },
    {
      "question": "¿Puedo reconstruir un sitio solo a partir de una captura de pantalla?",
      "answer": "Puedes intentarlo, pero los modelos a menudo interpretan mal las etiquetas e inventan la estructura. Combinar la captura de pantalla con una exportación de texto de URL a prompt proporciona cadenas, orden de secciones y restricciones más claras."
    },
    {
      "question": "¿Qué modo debo usar para un flujo de trabajo de captura de pantalla de sitio web a prompt de código?",
      "answer": "Usa Rebuild cuando quieras regiones de diseño y señales interactivas para herramientas de codificación. Usa Design cuando los tokens y la jerarquía visual sean lo más importante. Muchas personas generan Rebuild y luego añaden un breve extracto de Design antes de adjuntar la captura de pantalla."
    }
  ]
};

export default translation;
