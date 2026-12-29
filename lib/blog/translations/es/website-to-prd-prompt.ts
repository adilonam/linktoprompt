import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "De sitio web a PRD: Prompt de especificación de producto para constructores de IA",
  "description": "De sitio web a PRD: convierte cualquier URL pública de aplicación web en un prompt de especificación de producto más una captura de pantalla opcional —historias, requisitos y criterios de aceptación para constructores de IA.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Respuesta corta: de sitio web a PRD desde una URL pública",
      "paragraphs": [
        "Un flujo de trabajo de **sitio web a PRD** convierte una aplicación web pública o una URL de marketing en un **prompt de especificación de producto** —declaración del problema, usuarios, tareas a realizar (jobs-to-be-done), requisitos de pantalla, campos de datos y criterios de aceptación— antes de pedir a un constructor de IA que escriba código. Pega la URL en [LinkToPrompt](https://www.linktoprompt.com/) (o en [la herramienta de la página de inicio](/#tool)), genera un prompt de texto listo para IA más una **captura de pantalla de página completa opcional**, luego reformula esa exportación en un PRD que el constructor pueda ejecutar. Si la captura falla, el **prompt de texto sigue funcionando**.",
        "Esto no es lo mismo que un resumen de reconstrucción píxel a píxel. Las guías de reconstrucción fijan etiquetas y diseño para la clonación de UI; un PRD fija la **intención del producto** —para quién es, qué debe funcionar y qué está fuera de alcance— para que Cursor, Claude, Copilot, Lovable, Bolt o v0 no inventen características solo a partir de una bonita captura de pantalla.",
        "Comienza con los conceptos básicos de extracción en [Cómo convertir un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt). ¿Prefieres un desglose de la estructura antes que los requisitos? Consulta [Cómo aplicar ingeniería inversa a un sitio web con IA](/blog/reverse-engineer-website-with-ai). Cuando estés listo para codificar la UI, continúa con [Clonación de aplicación web: copia cualquier UI con IA](/blog/clone-web-app-ui-with-ai), [Cómo clonar un sitio web con Cursor](/blog/clone-website-with-cursor), o [Prompt de sitio web a Lovable, Bolt y v0](/blog/website-to-lovable-bolt-v0-prompt). Disciplina de especificación después del PRD: [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Cuando un prompt de PRD supera a un prompt de reconstrucción",
      "paragraphs": [
        "Usa un **prompt de especificación de producto** cuando la página en vivo es una referencia de *lo que hace el producto*, no un diseño que debas igualar píxel a píxel. Casos típicos: desglose competitivo en tu propia hoja de ruta, convertir el sitio de marketing de un competidor en historias de backlog, o informar a un constructor de IA antes de elegir una pila tecnológica.",
        "Mantente con una reconstrucción o exportación de diseño cuando la fidelidad del diseño, los CTA y la jerarquía visual sean el objetivo —esos caminos están cubiertos en [prompt de página de aterrizaje para herramientas de codificación de IA](/blog/rebuild-landing-page-prompt) y [copiar colores y fuentes de sitios web con IA](/blog/copy-website-design-system-ai).",
        "Se aplican límites honestos del producto: LinkToPrompt solo lee **HTML público**, no ejecuta completamente aplicaciones con mucho JavaScript y no almacena URL, prompts o capturas de pantalla en el servidor. Prefiere una URL pública de marketing, precios o documentación donde el contenido aparezca en el documento inicial."
      ],
      "bullets": [
        "PRD primero: alcance poco claro, muchos interesados o reconstrucción desde cero con tu marca",
        "Reconstrucción primero: una pantalla, coincidir el orden de las secciones y las etiquetas de cerca",
        "Diseño primero: tokens y roles visuales sin lenguaje de producto completo",
        "Siempre edita la exportación de LinkToPrompt antes de llamarla PRD"
      ]
    },
    {
      "heading": "Paso 1: Genera el resumen de la página (+ captura de pantalla opcional)",
      "paragraphs": [
        "Abre [/#tool](/#tool). Pega una **URL pública http(s)**. Elige **Rebuild** cuando quieras regiones, CTA y etiquetas tipo campo; elige **Context** cuando necesites principalmente una narrativa legible para la investigación. Establece la herramienta objetivo al constructor al que informarás a continuación (Cursor, Lovable, Bolt, v0, ChatGPT, Claude o genérico).",
        "Genera, luego revisa el markdown: corrige nombres de productos, elimina líneas de pie de página/legales ruidosas y anota las regiones faltantes que fueron renderizadas por el cliente. Descarga la captura de pantalla de página completa opcional cuando aparezca —adjúntala más tarde como base visual, no como sustituto de los requisitos. LinkToPrompt no envía capturas de pantalla a OpenAI.",
        "Para un recorrido del producto de obtener → extraer → generar, consulta [Cómo funciona](/how-it-works). Para alternativas de captura gratuitas, consulta [Captura de pantalla de sitio web de página completa gratuita desde cualquier URL](/blog/full-page-website-screenshot-free)."
      ],
      "bullets": [
        "Una URL / una pantalla principal por cada primera pasada de PRD",
        "El markdown editado es la fuente de la verdad; el sitio en vivo puede cambiar mañana",
        "Captura de pantalla opcional; el prompt de texto es requerido para el esqueleto del PRD"
      ]
    },
    {
      "heading": "Paso 2: Reformula la exportación en un esqueleto de PRD",
      "paragraphs": [
        "Mantén las secciones de LinkToPrompt como **evidencia**, luego reescribe la parte superior del documento como una especificación de producto. Un esqueleto fiable se ve así:"
      ],
      "bullets": [
        "Problema: un párrafo sobre el dolor del usuario que la página implica",
        "Usuarios y tareas: quién llega aquí y qué intentan completar",
        "Dentro del alcance / fuera del alcance: pantallas, autenticación, pagos, administración —sé explícito",
        "Requisitos funcionales: comportamientos numerados inferidos de CTAs, formularios y navegación",
        "Contenido y datos: campos, listas, estados vacíos, solo datos de prueba",
        "No funcionales: pila tecnológica, accesibilidad, puntos de interrupción responsivos que te importan",
        "Criterios de aceptación: cadenas de lista de verificación vinculadas al prompt (sin métricas inventadas)",
        "Referencia: markdown de LinkToPrompt limpio + nota de adjunto de captura de pantalla opcional"
      ]
    },
    {
      "heading": "Paso 3: Escribe requisitos que los constructores de IA puedan ejecutar",
      "paragraphs": [
        "Traduce la UI visible en **requisitos comprobables**, no en sensaciones. “El CTA principal inicia la prueba” se convierte en “La etiqueta del botón principal coincide con la cadena de referencia; al hacer clic se abre el stub `/signup` con éxito simulado.” Los formularios se convierten en listas de campos: nombre, tipo, requerido, sugerencia de validación.",
        "Prohíbe la prueba social inventada: si la referencia muestra testimonios o estadísticas que no vas a enviar, márcalos como **marcadores de posición para reemplazar** u **omitir en la v1**. Nunca pidas al modelo que invente calificaciones, recuentos de usuarios o premios.",
        "Nombra los límites de archivos o rutas cuando el destino sea un agente de codificación: `app/page.tsx`, `components/hero.tsx`, `lib/mock-data.ts`. Las herramientas centradas en el constructor (Lovable, Bolt, v0) prefieren el lenguaje de producto y los nombres de pantalla sobre las rutas de archivo —consulta [Prompt de sitio web a Lovable, Bolt y v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "Para agentes de IDE, guarda el PRD como `docs/prd-reference.md` y menciónalo con @ en [Cursor](/blog/clone-website-with-cursor) o en el [modo agente de GitHub Copilot](/blog/clone-website-with-github-copilot). ¿Exportar una vista previa de constructor terminada a App Router más tarde? Consulta [De Lovable.dev a Next.js: flujo de trabajo de prompt de IA](/blog/lovable-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Bloque de prompt de PRD de ejemplo (rellenar desde tu exportación)",
      "paragraphs": [
        "Después de la limpieza, antepón un bloque corto como el siguiente, luego pega el cuerpo de LinkToPrompt bajo un encabezado `## Extracción de página de referencia`:"
      ],
      "bullets": [
        "Objetivo: reconstruir esta única pantalla pública como nuestra demo de producto con datos simulados",
        "Usuarios: visitante por primera vez evaluando la oferta; tarea = comprender el valor y tomar el CTA principal",
        "Fuera de alcance: autenticación, facturación, APIs en vivo, administración, navegación multipágina más allá de los enlaces listados",
        "Pila tecnológica: Next.js App Router, TypeScript, Tailwind (o el predeterminado de tu constructor)",
        "Aceptación: H1 y CTA principal coinciden con las cadenas de referencia; el orden de las secciones coincide; sin estadísticas inventadas",
        "Visual: usa la captura de pantalla opcional para espaciado/peso solo cuando esté adjunta"
      ]
    },
    {
      "heading": "Lista de verificación de revisión antes de entregar a un constructor de IA",
      "paragraphs": [
        "Confirma que cada línea de aceptación se corresponde con algo en la extracción limpia o con tu propia voz de producto, no con métricas de la competencia adivinadas. Confirma que los no-objetivos aparecen dos veces: una en el encabezado del PRD y otra en el primer mensaje de chat al constructor.",
        "Si la página es principalmente una landing de conversión, fusiona la estructura de conversión de [Prompt de página de aterrizaje para herramientas de codificación de IA](/blog/rebuild-landing-page-prompt). Si aún necesitas un esqueleto de clonación para rellenar después del PRD, usa [Prompt de clonación de aplicación web: una plantilla de copiar y pegar](/blog/web-app-clone-prompt-template).",
        "Las condiciones de parada pertenecen al mismo archivo: qué significa “hecho”, qué no refactorizar y qué pruebas o verificaciones manuales ejecutar. Expande esa capa con [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Flujos de trabajo relacionados",
      "paragraphs": [
        "Resumen de extracción: [Cómo convertir un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt). Desglose de estructura: [Cómo aplicar ingeniería inversa a un sitio web con IA](/blog/reverse-engineer-website-with-ai). Rutas de clonación de UI: [Clonación de aplicación web](/blog/clone-web-app-ui-with-ai), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini).",
        "Constructores: [Lovable, Bolt y v0](/blog/website-to-lovable-bolt-v0-prompt), [De Lovable a Next.js](/blog/lovable-to-nextjs-prompt). Contexto de chat: [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Capturas gratuitas: [Captura de pantalla de sitio web de página completa](/blog/full-page-website-screenshot-free). Explora el [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué significa “de sitio web a PRD”?",
      "answer": "Significa convertir una URL de un sitio web público o una aplicación web en un prompt al estilo de requisitos de producto —usuarios, alcance, requisitos y criterios de aceptación— para que un constructor de IA pueda implementar tu producto en lugar de adivinar solo a partir de una URL o captura de pantalla."
    },
    {
      "question": "¿En qué se diferencia un prompt de PRD de un prompt de reconstrucción?",
      "answer": "Un prompt de reconstrucción enfatiza las regiones de diseño, las etiquetas y la jerarquía visual para clonar una pantalla. Un prompt de PRD enfatiza la intención del producto, el alcance y los requisitos comprobables. A menudo, se parte de la misma exportación de LinkToPrompt y se reescribe la parte superior del documento."
    },
    {
      "question": "¿LinkToPrompt genera un PRD terminado automáticamente?",
      "answer": "No. Genera un resumen de página listo para IA a partir de HTML público más una captura de pantalla de página completa opcional. Tú reformulas ese resumen en secciones de PRD y criterios de aceptación antes de entregarlo a un constructor."
    },
    {
      "question": "¿Necesito la captura de pantalla para un flujo de trabajo de sitio web a PRD?",
      "answer": "No. El prompt de texto es suficiente para redactar los requisitos. Adjunta la captura de pantalla opcional cuando quieras una base visual para el espaciado y la jerarquía. Si la captura falla, continúa con el prompt de texto."
    },
    {
      "question": "¿Qué modo de LinkToPrompt debo usar para un PRD?",
      "answer": "Usa Rebuild cuando los CTA, formularios y la estructura de las secciones sean importantes para los requisitos. Usa Context cuando necesites principalmente una narrativa de página legible para la investigación. Muchos equipos ejecutan Rebuild una vez y luego editan la exportación en encabezados de PRD."
    },
    {
      "question": "¿Puedo usar esto para paneles de productos autenticados?",
      "answer": "LinkToPrompt solo obtiene HTML público. Para aplicaciones solo con inicio de sesión, usa una URL pública de marketing o documentación, o pega las regiones faltantes en el PRD tú mismo."
    },
    {
      "question": "¿La IA inventará métricas o testimonios en el PRD?",
      "answer": "Podría hacerlo a menos que lo prohíbas. Indica que las estadísticas, premios y citas deben provenir de la referencia limpia o de tu propio texto aprobado, y elimina cualquier cosa inventada durante la revisión."
    }
  ]
};

export default translation;
