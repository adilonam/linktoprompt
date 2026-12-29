import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Clonar un sitio web con Windsurf o Replit Agent",
  "description": "Clona un sitio web con Windsurf Cascade o Replit Agent: pega una URL en LinkToPrompt, copia el prompt (+ captura de pantalla opcional de página completa) y luego itera en el agente.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Respuesta corta: URL a prompt, luego Windsurf o Replit Agent",
      "paragraphs": [
        "Para **clonar un sitio web con Windsurf o Replit Agent** usando un flujo de trabajo de URL a prompt: pega una URL pública en [LinkToPrompt](https://www.linktoprompt.com/) (o [la herramienta de la página de inicio](/#tool)), copia el prompt de texto generado listo para IA y la captura de pantalla opcional de página completa, luego pega esos artefactos en el chat Cascade de Windsurf o en Replit Agent e itera. Un mensaje simple de “clonar este sitio” deja a los agentes adivinando etiquetas y diseño; un resumen fijo los mantiene enfocados.",
        "LinkToPrompt obtiene HTML público, construye el prompt de texto con OpenAI y puede mostrar una captura de pantalla de página completa desde su API de captura de pantalla. Las capturas de pantalla **no** son enviadas a OpenAI por LinkToPrompt. La captura de pantalla es opcional; si la captura falla, el **prompt de texto sigue funcionando**.",
        "Esta guía se centra en Windsurf Cascade y Replit Agent. Para las menciones @ de archivos de Cursor, consulta [Cómo clonar un sitio web con Cursor](/blog/clone-website-with-cursor). Para el modo agente de GitHub Copilot, consulta [Cómo clonar un sitio web con GitHub Copilot](/blog/clone-website-with-github-copilot). Para Claude Code (y una ruta de superposición con Windsurf), consulta [Cómo clonar un sitio web con Claude Code](/blog/clone-website-with-claude-code). Para Lovable, Bolt y v0, consulta [Convertir un sitio web en un prompt de Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). Para un esqueleto reutilizable, consulta [Prompt para clonar aplicaciones web: una plantilla de copiar y pegar](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Derechos de autor y marcas registradas: reconstruye patrones, no activos de marca",
      "paragraphs": [
        "Usa un sitio de referencia para **aprender el diseño y la arquitectura de la información** —orden de secciones, jerarquía, patrones de interacción— para tu propio producto. No distribuyas logotipos, marcas registradas, ilustraciones propietarias o afirmaciones de marketing textuales de otra compañía como si fueran tuyas.",
        "En la práctica: reemplaza los nombres de marca y los CTA de productos con tu propio texto; mantén los activos de terceros fuera de producción; usa datos simulados en lugar de extraer contenido privado o autenticado. LinkToPrompt solo lee **HTML público** y no otorga derechos para reutilizar el sitio de referencia.",
        "Si estás practicando, reconstruye una pantalla a la vez y documenta lo que cambiaste. Ese hábito también evita que los agentes entren en modo de “clonación pixel-perfecta” cuando solo necesitabas una composición inicial."
      ],
      "bullets": [
        "Reconstruye el diseño y la IA para tu proyecto o aprendizaje",
        "Intercambia tu marca, texto e imágenes antes de la publicación",
        "Omite páginas de pago, solo para inicio de sesión o no públicas",
        "Una URL pública por cada primera pasada del agente"
      ]
    },
    {
      "heading": "Paso a paso: pegar URL → prompt (+ captura de pantalla) → agente",
      "paragraphs": [
        "**1. Elige una pantalla pública.** Selecciona una página de marketing, una página de documentación o una URL de destino simple donde los encabezados y los CTA aparezcan en el HTML inicial. Las shells con renderizado pesado del lado del cliente pueden extraerse de forma incompleta porque LinkToPrompt no ejecuta completamente el JavaScript de la página.",
        "**2. Genera en LinkToPrompt.** Abre [/#tool](/#tool). Modo: **Reconstruir esta aplicación web** para regiones y CTA, o **Copiar el diseño** para colores y tipografía. Objetivo: **Genérico** (o Claude si prefieres un encuadre tipo chat). Mantén la captura de pantalla opcional habilitada si planeas adjuntar una imagen en el agente.",
        "**3. Edita el markdown.** Corrige los nombres de productos, recorta las líneas de pie de página/legales ruidosas, añade restricciones de pila (“Next.js App Router, TypeScript, Tailwind” o “aplicación web de Replit con …”), y enumera los **no-objetivos** (sin autenticación, solo datos simulados). Guarda como un archivo en el proyecto cuando la herramienta admita un sistema de archivos de espacio de trabajo.",
        "**4. Guarda la captura de pantalla cuando aparezca.** Descarga la imagen de página completa. Si la captura falla, continúa con el prompt de texto y anota tú mismo los elementos visuales desconocidos; la generación del prompt no depende de la captura de pantalla.",
        "**5. Informa a Windsurf o Replit Agent.** Pega o adjunta el prompt limpio (y la imagen cuando la herramienta acepte imágenes). Pide un plan corto que mapee regiones a archivos, luego implementa. Primero la estructura, luego el pulido."
      ],
      "bullets": [
        "El markdown editado es mejor que un pegado de chat único",
        "Los no-objetivos explícitos evitan backends sorpresa",
        "Comprobaciones de aceptación vinculadas a cadenas en el prompt",
        "Captura de pantalla opcional; el texto es el entregable principal"
      ]
    },
    {
      "heading": "Windsurf Cascade: cómo ejecutar el ciclo",
      "paragraphs": [
        "En Windsurf, abre tu proyecto y usa Cascade con el markdown limpio (y la captura de pantalla opcional). Prefiere colocar el resumen en el repositorio —por ejemplo, `references/page-spec.md`— para que Cascade pueda leer una ruta estable en lugar de un largo re-pegado en cada turno.",
        "Comienza con una solicitud solo de plan: lee la referencia, enumera los componentes y archivos, no escribas código todavía. Confirma el plan y luego implementa. Los seguimientos deben ser quirúrgicos —“coincidir con la cadena H1 en la especificación”, “ajustar el espacio del héroe para que coincida con la captura de pantalla”— no “rehacer toda la página”.",
        "Si Cascade no puede adjuntar imágenes en tu sesión, copia dos o tres notas visuales de la captura de pantalla en viñetas (sensación de ancho de contenido, densidad de tarjetas, recorte de héroe) bajo un encabezado de “Notas visuales” en el markdown. El texto solo es suficiente para empezar.",
        "Describe Windsurf solo como un entorno de codificación de IA con un chat estilo agente (Cascade). Las características y las etiquetas de la interfaz de usuario cambian con el tiempo; confía en la documentación actual del producto para los nombres exactos de los botones."
      ]
    },
    {
      "heading": "Replit Agent: cómo ejecutar el ciclo",
      "paragraphs": [
        "En un proyecto de Replit, abre el Agente (o el chat estilo agente para tu espacio de trabajo) y pega la exportación limpia de LinkToPrompt como el primer resumen. Comienza con la pila y los no-objetivos que coincidan con cómo quieres que se estructure la aplicación de Replit —lenguaje, frameworks y “solo datos simulados”.",
        "Adjunta o sube la captura de pantalla de página completa cuando la interfaz de usuario del Agente acepte imágenes en tu sesión. Dile que el markdown es clave para el texto y el orden de las secciones; la imagen es clave para el espaciado y el peso visual; no inventes precios, testimonios o métricas que no estén en el prompt.",
        "Pide un plan de sección antes de la generación cuando el Agente ofrezca un paso de planificación. Después de la primera pasada, responde con una lista de verificación de las discrepancias con el prompt en lugar de un vago “hazlo más parecido”. Sigue iterando en una pantalla hasta que las comprobaciones de aceptación pasen.",
        "Describe Replit Agent solo en términos generales como un asistente de IA dentro del espacio de trabajo que puede editar archivos de proyecto. Los nombres exactos de los paneles y las capacidades varían; consulta la documentación actual de Replit para tu plan."
      ]
    },
    {
      "heading": "Consejos para un buen ciclo de iteración",
      "paragraphs": [
        "Separa las pasadas de **estructura** de las pasadas **visuales**. Primero, haz coincidir los encabezados, CTA y recuentos de tarjetas con el markdown; luego, ajusta el espaciado y el color según la captura de pantalla. Mezclar ambos en cada mensaje invita a reescrituras de un diseño que ya funciona.",
        "Mantén una única fuente de verdad: el archivo LinkToPrompt editado. Cuando el agente se desvíe, pega solo la sección que no coincide y cita los criterios de aceptación —“La etiqueta del CTA principal coincide con el prompt”, “La barra lateral tiene cinco elementos listados en la sección de reconstrucción”.",
        "Las condiciones de parada importan. Define lo que está hecho antes de empezar: las etiquetas de navegación coinciden, el H1 del héroe coincide, el orden de las secciones coincide, no hay estadísticas inventadas. Amplía esa lista de verificación con [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools).",
        "Límites honestos del producto: LinkToPrompt solo lee HTML público; no ejecuta completamente páginas con mucho JavaScript; no almacena URL, prompts o capturas de pantalla en el servidor; OpenAI procesa el contenido extraído para el prompt de texto; las capturas de pantalla no son enviadas a OpenAI por LinkToPrompt."
      ],
      "bullets": [
        "Una pantalla por generación cuando sea posible",
        "Plan → implementar → diferencias en la lista de verificación",
        "Primero la estructura, luego el pulido",
        "Verifica los hechos del prompt antes de publicar el texto"
      ]
    },
    {
      "heading": "Flujos de trabajo relacionados",
      "paragraphs": [
        "¿Necesitas hábitos de mención @ específicos de Cursor? Consulta [Cómo clonar un sitio web con Cursor](/blog/clone-website-with-cursor). ¿Prefieres GitHub Copilot en VS Code? Consulta [Cómo clonar un sitio web con GitHub Copilot](/blog/clone-website-with-github-copilot). ¿Prefieres Claude Code con una ruta compartida de Windsurf? Consulta [Cómo clonar un sitio web con Claude Code](/blog/clone-website-with-claude-code).",
        "¿Estás construyendo en Lovable, Bolt o v0 en su lugar? Consulta [Convertir un sitio web en un prompt de Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt). ¿Quieres un esqueleto para rellenar antes de cualquier agente? Consulta [Prompt para clonar aplicaciones web: una plantilla de copiar y pegar](/blog/web-app-clone-prompt-template).",
        "Comienza de nuevo en cualquier momento desde [la herramienta de la página de inicio](/#tool) o explora el [Blog](/blog) para más guías de sitio web a prompt."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Pueden Windsurf o Replit Agent simplemente abrir la URL en vivo en su lugar?",
      "answer": "Puedes pegar una URL en el chat, pero los agentes aún necesitan una descripción de página fiable. LinkToPrompt convierte una URL pública en un resumen de markdown editado (y una captura de pantalla opcional) que puedes reutilizar en varias sesiones."
    },
    {
      "question": "¿Es necesario que la captura de pantalla tenga éxito?",
      "answer": "No. LinkToPrompt genera el prompt de texto incluso cuando la captura de pantalla no está disponible. Adjunta la imagen cuando la tengas; de lo contrario, procede con el texto y anota tú mismo las lagunas visuales."
    },
    {
      "question": "¿Qué modo de LinkToPrompt debo usar para Windsurf o Replit Agent?",
      "answer": "Usa Rebuild para la estructura y los CTA; Design para los tokens y la jerarquía visual. Muchos flujos de trabajo ejecutan ambos y fusionan las secciones en un archivo de referencia antes de solicitar al agente."
    },
    {
      "question": "¿Es esto lo mismo que copiar la marca de otro sitio?",
      "answer": "No. Usa el flujo de trabajo para reconstruir el diseño y la estructura para tu propio proyecto o para aprender. Reemplaza logotipos, marcas registradas y activos de marca distintivos a menos que tengas permiso."
    },
    {
      "question": "¿Funcionará esto en una SPA con mucho JavaScript?",
      "answer": "LinkToPrompt lee HTML público y no ejecuta completamente el JavaScript de la página, por lo que las SPA pueden extraerse de forma incompleta. Prefiere una URL estática de marketing o documentación, o añade las regiones que falten manualmente antes de informar al agente."
    }
  ]
};

export default translation;
