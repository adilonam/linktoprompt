import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "GitHub Copilot: clona un sitio web desde una URL",
  "description": "Clona un sitio con GitHub Copilot en modo agente: pega una URL en LinkToPrompt para un prompt de IA + captura de página completa opcional, luego itera en VS Code.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Respuesta corta: URL a prompt, luego modo agente de Copilot",
      "paragraphs": [
        "Para **clonar un sitio web con GitHub Copilot (modo agente)** usando un flujo de trabajo de URL a prompt: pega una URL pública en [LinkToPrompt](https://www.linktoprompt.com/) (o [la herramienta de la página de inicio](/#tool)), copia el prompt de texto listo para IA generado y la captura de pantalla opcional de página completa, luego entrega esos artefactos a Copilot en **modo agente** en VS Code e itera. Un chat simple de “clonar este sitio” deja al agente adivinando etiquetas y diseño; un resumen fijo lo mantiene enfocado.",
        "LinkToPrompt obtiene HTML público, construye el prompt de texto con OpenAI y puede mostrar una captura de pantalla de página completa desde su API de captura de pantalla. Las capturas de pantalla **no** son enviadas a OpenAI por LinkToPrompt. La captura de pantalla es opcional; si la captura falla, el **prompt de texto sigue funcionando**.",
        "Esta guía se centra en el modo agente de GitHub Copilot en VS Code. Para las @-menciones de archivos de Cursor, consulta [Prompt de clonación de Cursor](/blog/clone-website-with-cursor). Para Claude Code, consulta [Cómo clonar un sitio web con Claude Code](/blog/clone-website-with-claude-code). Para Windsurf o Replit Agent, consulta [Clonar un sitio web con Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Para Gemini / Google AI Studio, consulta [Clonar un sitio web con Gemini](/blog/clone-website-with-gemini). Para un esqueleto reutilizable, consulta [Prompt de clonación de aplicación web: una plantilla de copiar y pegar](/blog/web-app-clone-prompt-template). Lista de verificación de especificaciones: [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools). Lovable/Bolt/v0 → App Router: [De Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt). ¿Modernizando tu propio sitio? Consulta [Rediseña tu sitio web con IA](/blog/redesign-website-with-ai-prompt). Conceptos básicos de extracción: [Convertir un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "Derechos de autor y marcas registradas: reconstruye patrones, no activos de marca",
      "paragraphs": [
        "Usa un sitio de referencia para **aprender el diseño y la arquitectura de la información** —orden de secciones, jerarquía, patrones de interacción— para tu propio producto. No distribuyas logotipos, marcas registradas, ilustraciones propietarias o afirmaciones de marketing textuales de otra compañía como si fueran tuyas.",
        "En la práctica: reemplaza los nombres de marca y los CTA de productos con tu propio texto; mantén los activos de terceros fuera de producción; usa datos simulados en lugar de extraer contenido privado o autenticado. LinkToPrompt solo lee **HTML público** y no otorga derechos para reutilizar el sitio de referencia.",
        "Si estás practicando, reconstruye una pantalla a la vez y documenta lo que cambiaste. Ese hábito también evita que los agentes entren en modo de “clonación perfecta de píxeles” cuando solo necesitabas una composición inicial."
      ],
      "bullets": [
        "Reconstruye el diseño y la IA para tu proyecto o aprendizaje",
        "Intercambia tu marca, texto e imágenes antes de la publicación",
        "Omite páginas de pago, solo para inicio de sesión o no públicas",
        "Una URL pública por cada primera pasada del agente"
      ]
    },
    {
      "heading": "Paso a paso: pegar URL → prompt (+ captura de pantalla) → Copilot",
      "paragraphs": [
        "**1. Elige una pantalla pública.** Selecciona una página de marketing, una página de documentación o una URL de aterrizaje simple donde los encabezados y los CTA aparezcan en el HTML inicial. Los shells pesados renderizados por el cliente pueden extraerse de forma incompleta porque LinkToPrompt no ejecuta completamente el JavaScript de la página.",
        "**2. Genera en LinkToPrompt.** Abre [/#tool](/#tool). Modo: **Reconstruir esta aplicación web** para regiones y CTA, o **Copiar el diseño** para colores y tipografía. Objetivo: **Cursor** o **Genérico** (ambos funcionan como resúmenes orientados a la codificación). Mantén la captura de pantalla opcional habilitada si planeas adjuntar una imagen en el chat.",
        "**3. Edita el markdown.** Corrige los nombres de productos, recorta líneas de pie de página/legales ruidosas, añade restricciones de pila (“Next.js App Router, TypeScript, Tailwind”) y enumera los **no-objetivos** (sin autenticación, solo datos simulados). Guarda como un archivo en el repositorio, por ejemplo `references/page-spec.md`.",
        "**4. Guarda la captura de pantalla cuando aparezca.** Descarga la imagen de página completa (por ejemplo `references/page.png`). Si la captura falla, continúa con el prompt de texto y anota tú mismo los elementos visuales desconocidos; la generación del prompt no depende de la captura de pantalla.",
        "**5. Informa a Copilot en modo agente.** En VS Code, abre Copilot Chat, cambia el menú desplegable de modo a **Agente**, adjunta o `#`-referencia el markdown limpio (y la imagen cuando tu configuración acepte imágenes), pide un plan corto que mapee regiones a archivos, y luego implementa. Primero la estructura, luego el pulido."
      ],
      "bullets": [
        "El markdown editado en git es mejor que un pegado de chat único",
        "Los no-objetivos explícitos evitan backends sorpresa",
        "Verificaciones de aceptación vinculadas a cadenas en el prompt",
        "Captura de pantalla opcional; el texto es el entregable principal"
      ]
    },
    {
      "heading": "Modo agente de GitHub Copilot: cómo ejecutar el bucle",
      "paragraphs": [
        "En VS Code, abre la vista de Copilot Chat y selecciona **Agente** del menú desplegable de agentes/modo (las etiquetas pueden cambiar; consulta la documentación actual de GitHub Copilot si tu interfaz de usuario difiere). El modo agente está diseñado para trabajos de varios pasos: puede buscar en el espacio de trabajo, proponer ediciones de archivos y ejecutar comandos de terminal que apruebes hasta que la tarea se complete o la redirijas.",
        "Prefiere colocar el resumen en el repositorio para que Copilot pueda leer una ruta estable. Adjunta `references/page-spec.md` con `#file` / Añadir Archivos, o arrastra el archivo al chat. Dile a Copilot que el markdown es normativo para **etiquetas y orden de secciones**; la captura de pantalla (si está adjunta) es normativa para **espaciado y peso visual**; prohíbe inventar testimonios, métricas o precios no presentes en el texto.",
        "Comienza pidiendo solo un plan cuando quieras tener control: lee la referencia, enumera los componentes y archivos, no escribas código todavía. Confirma el plan y luego pídele que lo implemente. Los seguimientos deben ser quirúrgicos —“coincide la cadena H1 en la especificación”, “ajusta el espacio del héroe para que coincida con la captura de pantalla”— no “rehacer toda la página”.",
        "Mientras el agente se ejecuta, puedes guiarlo con un seguimiento, aprobar o rechazar comandos de terminal y deshacer ediciones que no desees. Trata el modo agente como interactivo: itera en lugar de esperar una primera pasada perfecta.",
        "Describe a Copilot solo en términos generales como el asistente de codificación de IA de GitHub con un chat estilo agente en el IDE. Los nombres exactos de los paneles, los selectores de modelos y el soporte para adjuntar imágenes varían según la versión y el plan; confía en la documentación actual del producto para las etiquetas de los botones."
      ]
    },
    {
      "heading": "Consejos para un buen bucle de iteración",
      "paragraphs": [
        "Separa las pasadas de **estructura** de las pasadas **visuales**. Primero, haz coincidir los encabezados, CTA y recuentos de tarjetas con el markdown; luego ajusta el espaciado y el color según la captura de pantalla. Mezclar ambos en cada mensaje invita a reescrituras de un diseño que ya funciona.",
        "Mantén una única fuente de verdad: el archivo LinkToPrompt editado. Cuando el agente se desvíe, pega solo la sección que no coincide y cita los criterios de aceptación —“La etiqueta del CTA principal coincide con el prompt”, “La barra lateral tiene cinco elementos listados en la sección de reconstrucción”—.",
        "Las condiciones de parada importan. Define lo que está hecho antes de empezar: las etiquetas de navegación coinciden, el H1 del héroe coincide, el orden de las secciones coincide, no hay estadísticas inventadas. Amplía esa lista de verificación con [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools).",
        "Límites honestos del producto: LinkToPrompt solo lee HTML público; no ejecuta completamente páginas con mucho JavaScript; no almacena URLs, prompts o capturas de pantalla en el servidor; OpenAI procesa el contenido extraído para el prompt de texto; las capturas de pantalla no son enviadas a OpenAI por LinkToPrompt."
      ],
      "bullets": [
        "Una pantalla por generación cuando sea posible",
        "Planificar → implementar → diferencias de lista de verificación",
        "Primero la estructura, luego el pulido",
        "Verifica los hechos del prompt antes de publicar el texto"
      ]
    },
    {
      "heading": "Flujos de trabajo relacionados",
      "paragraphs": [
        "¿Prefieres los hábitos de @-mención específicos de Cursor? Consulta [Cómo clonar un sitio web con Cursor](/blog/clone-website-with-cursor). ¿Prefieres Claude Code o Windsurf? Consulta [Cómo clonar un sitio web con Claude Code](/blog/clone-website-with-claude-code) y [Clonar un sitio web con Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent). ¿Prefieres Gemini? Consulta [Clonar un sitio web con Gemini](/blog/clone-website-with-gemini).",
        "¿Construyendo en Lovable, Bolt o v0 en su lugar? Consulta [Convertir un sitio web en un prompt de Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). ¿Quieres un esqueleto para rellenar antes de cualquier agente? Consulta [Prompt de clonación de aplicación web: una plantilla de copiar y pegar](/blog/web-app-clone-prompt-template). Condiciones de parada: [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools).",
        "Comienza de nuevo en cualquier momento desde [la herramienta de la página de inicio](/#tool) o explora el [Blog](/blog) para más guías de sitio web a prompt."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Puede Copilot simplemente abrir la URL en vivo en su lugar?",
      "answer": "Puedes pegar una URL en el chat, pero los agentes aún necesitan una descripción de página fiable. LinkToPrompt convierte una URL pública en un resumen de markdown editado (y captura de pantalla opcional) que puedes versionar en git y adjuntar de forma consistente."
    },
    {
      "question": "¿Tiene que tener éxito la captura de pantalla?",
      "answer": "No. LinkToPrompt genera el prompt de texto incluso cuando la captura de pantalla no está disponible. Adjunta la imagen cuando la tengas; de lo contrario, procede con el texto y anota tú mismo las lagunas visuales."
    },
    {
      "question": "¿Qué modo de LinkToPrompt debo usar para el modo agente de Copilot?",
      "answer": "Usa Rebuild para la estructura y los CTA; Design para los tokens y la jerarquía visual. Muchos flujos de trabajo ejecutan ambos y fusionan las secciones en un único archivo de referencia antes de solicitar a Copilot."
    },
    {
      "question": "¿Es esto lo mismo que copiar la marca de otro sitio?",
      "answer": "No. Usa el flujo de trabajo para reconstruir el diseño y la estructura para tu propio proyecto o para aprender. Reemplaza logotipos, marcas registradas y activos de marca distintivos a menos que tengas permiso."
    },
    {
      "question": "¿Funcionará esto en una SPA con mucho JavaScript?",
      "answer": "LinkToPrompt lee HTML público y no ejecuta completamente el JavaScript de la página, por lo que las SPA pueden extraerse de forma incompleta. Prefiere una URL de marketing o documentación estática, o añade las regiones que falten manualmente antes de informar a Copilot."
    }
  ]
};

export default translation;
