import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de clonación de aplicación web: plantilla para copiar y pegar y clonar cualquier sitio",
  "description": "Una plantilla reutilizable de prompt para clonar aplicaciones web—objetivo, diseño, componentes, tokens, pila tecnológica, restricciones—más cómo completarla desde una URL con LinkToPrompt.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Qué es en realidad un «clone prompt»",
      "paragraphs": [
        "Un **clone prompt** es un briefing estructurado que indica a una herramienta de codificación con IA qué reconstruir: el objetivo, las páginas o secciones, el diseño, los componentes, los design tokens, las interacciones, la pila tecnológica y las restricciones estrictas. Sin ese esqueleto, «clona esta aplicación web» suele producir un panel genérico—etiquetas incorrectas, métricas inventadas y tarjetas moradas por defecto.",
        "Esta guía te ofrece una **plantilla de prompt de clonación de aplicación web para copiar y pegar** que puedes reutilizar en cualquier página de referencia pública. Rellena los huecos desde un sitio real con [LinkToPrompt](https://www.linktoprompt.com/) (o [la herramienta de la página de inicio](/#tool)): pega una URL pública, genera un prompt de texto listo para IA y, opcionalmente, descarga una captura de pantalla de página completa. Luego adapta la misma plantilla rellenada para Cursor, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt, ChatGPT o Claude.",
        "Es intencionalmente distinta de nuestras guías específicas por herramienta. Para límites de archivos y @-mentions en Cursor, consulta [Cómo clonar un sitio web con Cursor](/blog/clone-website-with-cursor). Para el modo agente de GitHub Copilot, consulta [Cómo clonar un sitio web con GitHub Copilot](/blog/clone-website-with-github-copilot). Para Claude Code o Windsurf, consulta [Cómo clonar un sitio web con Claude Code](/blog/clone-website-with-claude-code). Para Windsurf o Replit Agent, consulta [Clonar un sitio web con Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Para tácticas de iteración de UI con varias herramientas, consulta [Prompt de clonación de aplicación web: copia cualquier UI con IA](/blog/clone-web-app-ui-with-ai). ¿Prefieres un desglose estructural antes de rellenar? Consulta [Cómo hacer ingeniería inversa de un sitio web con IA](/blog/reverse-engineer-website-with-ai). ¿Convertir una vista previa de Lovable/Bolt/v0 en Next.js? Consulta [Lovable.dev a Next.js: flujo de trabajo con prompts de IA](/blog/lovable-to-nextjs-prompt). Combina la plantilla rellenada con [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools) y explora el [Blog](/blog) para más guías."
      ]
    },
    {
      "heading": "Copiar y pegar: plantilla de prompt de clonación de aplicación web",
      "paragraphs": [
        "Crea un `clone-prompt.md` (o pégalo en el chat) con estos **encabezados exactos** en orden. Sustituye la orientación bajo cada encabezado por detalles de tu página de referencia. Los modelos siguen encabezados estables con más fiabilidad que la prosa libre.",
        "**Goal** — Una frase: qué pantalla reconstruyes y por qué (ejemplo: reconstruir la página pública de precios como una demo estática de Next.js con datos simulados).",
        "**Pages / sections (in order)** — Lista numerada de arriba abajo: etiquetas de cabecera/navegación; héroe (titular, subtítulo, CTAs primaria y secundaria); cada banda de contenido; columnas de pie que importen.",
        "**Layout** — Viewport objetivo (por ejemplo desktop-first a 1280px), rejilla o ancho máximo de contenido, jerarquía visual (qué es primario frente a secundario) y ritmo de espaciado (por ejemplo base de 8px).",
        "**Components** — Nombra cada bloque con props o campos, variantes, formas repetidas de tarjeta/lista, y campos de formulario con pistas de validación y etiquetas de envío.",
        "**Design tokens** — Valores hex primarios y de acento, colores de superficie, familias tipográficas por rol (display / body / mono), radio, bordes y notas de sombra.",
        "**Interactions** — Solo lo que necesites (hover, modal, acordeón, pestañas). Enumera los no-objetivos junto a ellos (sin auth, sin API en vivo, sin pagos).",
        "**Tech stack** — Framework, lenguaje, estilo y gestor de paquetes que quieres en la salida.",
        "**Constraints** — Coincide con el orden de secciones y las etiquetas de CTA de este briefing; no inventes precios, testimonios, valoraciones ni métricas; solo datos simulados con fixtures con nombre; usa tu propia marca—no distribuyas marcas de terceros; termina con tres a cinco casillas de aceptación que puedas verificar.",
        "Las secciones vacías invitan a alucinaciones. Si un token o una interacción es desconocido, escribe «unknown — leave simple» en lugar de borrar el encabezado."
      ],
      "bullets": [
        "Objetivo primero: una pantalla o un flujo por pasada de clonación",
        "Secciones listadas en orden de scroll superan un vago «que se parezca»",
        "Tokens y pila como líneas breves que el modelo pueda copiar en archivos de tema",
        "Restricciones y criterios de aceptación evitan refactors interminables"
      ]
    },
    {
      "heading": "Rellena la plantilla desde una página real con LinkToPrompt",
      "paragraphs": [
        "Abre [/#tool](/#tool). Pega una **URL pública http(s)** donde el texto importante aparezca en el HTML inicial—las páginas de marketing y la documentación suelen extraer mejor que shells pesados solo en el cliente.",
        "Elige **Rebuild this web app** cuando necesites el orden de secciones, CTAs y regiones de componentes. Ejecuta **Copy the design** en la misma URL cuando necesites colores, tipografía y pistas de espaciado. Configura la herramienta objetivo al constructor en el que pegarás (Cursor, v0, Lovable, Bolt, ChatGPT, Claude o genérico). Deja activada la captura de pantalla de página completa opcional si planeas adjuntar una referencia visual.",
        "Genera y luego **edita** el markdown antes de que sea el relleno de tu plantilla: corrige nombres de producto, elimina ruido de mega-menú y marca regiones que omitirás. Mapea la salida de Rebuild en **Pages / sections**, **Layout**, **Components** e **Interactions**. Mapea la salida de Design en **Design tokens**. Escribe tú **Goal**, **Tech stack** y **Constraints**—el extractor no conoce las reglas de tu repositorio.",
        "Descarga la captura cuando aparezca y mantenla junto a `clone-prompt.md`. LinkToPrompt genera el prompt de texto con OpenAI desde HTML público; la captura es referencia visual opcional y LinkToPrompt no la envía a OpenAI. Si la captura falla, el **prompt de texto sigue funcionando**—rellena los huecos visuales a mano. Las opciones gratuitas de captura se comparan en [Captura de pantalla de sitio web de página completa gratis desde cualquier URL](/blog/full-page-website-screenshot-free); por qué importa el par en [Captura de pantalla a prompt para reconstrucciones de sitios web](/blog/screenshot-to-prompt-website-rebuild)."
      ],
      "bullets": [
        "Una URL de referencia pública por primera pasada de clonación",
        "Rebuild para estructura; Design para tokens; fusiona a mano en la plantilla",
        "Objetivo, pila y no-objetivos escritos por humanos",
        "Captura opcional; el texto editado es la fuente de verdad para etiquetas"
      ]
    },
    {
      "heading": "Adapta la plantilla rellenada según la herramienta",
      "paragraphs": [
        "**Cursor:** Antepone límites de archivo (`app/page.tsx`, `components/…`, `lib/mock-data.ts`). Pide un plan breve y luego la implementación. @-menciona `clone-prompt.md` y adjunta la captura cuando el chat acepte imágenes. Prefiere seguimientos quirúrgicos que citen encabezados de la plantilla. Detalles: [clonar un sitio web con Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Recorta a las bandas que quieras en una generación (héroe + una rejilla). Mantén **Design tokens** arriba. Trata v0 como acelerador de diseño; exporta a tu repositorio para pulir responsive y a11y.",
        "**Lovable / Bolt:** Lidera con lenguaje de producto de **Goal** y **Components** (nombre de pantalla, campos, filas simuladas). Pega la plantilla completa rellenada, adjunta la captura cuando se permita y desactiva auth/pagos en **Constraints**. Pasos de pegado: [sitio web a Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**ChatGPT / Claude:** Usa la plantilla primero como contexto de análisis o reescritura («resume la IA», «borrador de diseño alternativo original») antes de pedir código. Las exportaciones en modo contexto de LinkToPrompt encajan bien; consulta [Sitio web a prompt para ChatGPT y Claude](/blog/website-to-prompt-chatgpt-claude).",
        "En todas las herramientas, mantén **pasadas de estructura** separadas de **pasadas visuales**: primero coincide orden de secciones y cadenas de CTA, luego espaciado y color frente a la captura. Afina las condiciones de parada con [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Copyright y marcas: reconstruye tu propio diseño",
      "paragraphs": [
        "Un clone prompt es una ayuda para **aprender y prototipar**. El copyright, las marcas y el trade dress siguen aplicándose a diseños distintivos, logotipos, textos y activos de marca. No publiques marcas, marketing palabra por palabra ni una UI de producto confusamente similar de otra empresa como si fuera tuya.",
        "Regla práctica: usa la referencia para practicar diseño y descomposición de componentes, luego **sustituye la marca**—nombre, logotipo, colores y tono—por los tuyos antes de cualquier lanzamiento público o ante el cliente. Prefiere inventar textos de sección originales cuando el ejercicio es «construir una arquitectura de información similar», no «reproducir esta marca».",
        "LinkToPrompt no otorga derechos sobre los sitios que obtienes. Solo lee HTML público (con protecciones SSRF), no ejecuta por completo páginas pesadas en JavaScript y no almacena URLs, prompts ni capturas en el servidor. Respeta los términos del sitio de referencia al decidir qué reconstruir."
      ]
    },
    {
      "heading": "Lista de verificación rápida antes de pulsar generar en el constructor",
      "paragraphs": [
        "Confirma que el **Goal** de la plantilla nombra una pantalla. Confirma que **Pages / sections** coinciden con la exportación de LinkToPrompt limpiada en orden. Confirma que **Constraints** prohíben prueba social inventada. Confirma que la pila tecnológica coincide con el repositorio que abrirás.",
        "Si la extracción parece escasa, cambia a una URL pública más estática o añade notas manuales—consulta [Convierte un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt). Luego pega el clone prompt relleno—no una URL desnuda—en tu herramienta de IA. Para tiendas Bolt/Lovable, consulta [Reconstruir una tienda online con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). Para el modo agente de Copilot, consulta [Clonar un sitio web con GitHub Copilot](/blog/clone-website-with-github-copilot). Para condiciones de parada, consulta [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "Plantilla rellenada guardada como archivo reutilizable y comparable",
        "Captura guardada junto a ella cuando esté disponible",
        "Casillas de aceptación que puedes marcar sin un subjetivo «se ve bien»",
        "Plan de marca propia antes de cualquier lanzamiento público"
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué es un prompt de clonación de aplicación web?",
      "answer": "Es un briefing estructurado—objetivo, secciones, diseño, componentes, design tokens, interacciones, pila y restricciones—que una herramienta de codificación con IA puede seguir para reconstruir una pantalla. Una plantilla reutilizable mantiene esos encabezados consistentes entre proyectos."
    },
    {
      "question": "¿Cómo relleno un clone prompt desde un sitio web en vivo?",
      "answer": "Pega una URL pública en LinkToPrompt, usa el modo Rebuild (y opcionalmente Design), edita la exportación y mapea secciones y tokens en la plantilla. Añade tu propio objetivo, pila y no-objetivos. Descarga la captura de página completa opcional como referencia visual."
    },
    {
      "question": "¿Tiene que funcionar la captura de pantalla?",
      "answer": "No. LinkToPrompt genera el prompt de texto aunque la captura no esté disponible. Continúa con el texto editado y anota tú mismo los huecos visuales."
    },
    {
      "question": "¿Puedo usar el mismo clone prompt en Cursor, v0, Lovable y Bolt?",
      "answer": "Sí. Mantén la misma plantilla rellenada como fuente de verdad. Adapta el preámbulo: rutas de archivo para Cursor, bandas recortadas para v0, lenguaje de producto/pantalla para Lovable y Bolt."
    },
    {
      "question": "¿Es legal clonar la UI de otra aplicación web?",
      "answer": "Las páginas públicas pueden informar el aprendizaje y prototipos privados, pero el copyright, las marcas y el trade dress siguen aplicándose. Reconstruye con tu propia marca y no hagas pasar la identidad de otra empresa por la tuya salvo que tengas permiso."
    }
  ]
};

export default translation;