import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Ingeniería de Prompts para Herramientas de Codificación con IA",
  "description": "Respuesta corta: las especificaciones superan a las intuiciones —alcance, pila tecnológica, no-objetivos y aceptación binaria para Cursor, v0, Lovable, Bolt— especialmente después de una exportación de LinkToPrompt.",
  "readingTime": "13 min",
  "sections": [
    {
      "heading": "Respuesta corta: las especificaciones superan a las intuiciones para los agentes de codificación",
      "paragraphs": [
        "**Respuesta corta:** La ingeniería de prompts para herramientas de codificación con IA es **disciplina de especificación**, no una redacción ingeniosa. Congela una pantalla (o una ruta), nombra la pila tecnológica, enumera los no-objetivos y escribe comprobaciones de aceptación binarias. Los prompts vagos producen demos que inventan autenticación, bases de datos y contenido. Comienza con un resumen de página congelado en [LinkToPrompt](https://www.linktoprompt.com/en) cuando tengas una URL de referencia, luego añade restricciones de ingeniería.",
        "Lista de verificación rápida antes de pegar en Cursor, v0, Lovable, Bolt, Claude Code o Copilot:"
      ],
      "bullets": [
        "Un resultado principal orientado al usuario (una pantalla o una ruta de API)",
        "Línea de pila tecnológica congelada: framework, lenguaje, estilo, gestor de paquetes",
        "No-objetivos listados tan prominentemente como los objetivos (sin autenticación, sin pagos, datos simulados)",
        "Criterios de aceptación binarios (“H1 coincide con la cadena S”, “CTA se desplaza a #pricing”)",
        "Texto de referencia normativo vs. informativo etiquetado claramente",
        "Condición de parada: no añadir rutas o características más allá de la lista de criterios de aceptación (AC)"
      ]
    },
    {
      "heading": "Dónde encaja LinkToPrompt en el prompt",
      "paragraphs": [
        "Cuando tu especificación incluya una página de referencia, genera la estructura con [LinkToPrompt](https://www.linktoprompt.com/en) en [/#tool](/#tool) antes de añadir los requisitos de ingeniería. La exportación es una entrada, no el prompt completo. ¿Prefieres primero una capa de especificación de producto? Consulta [Sitio web a PRD: prompt de especificación de producto para constructores de IA](/blog/website-to-prd-prompt). Artículos sobre [convertir un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt), [prompt de clonación con Cursor](/blog/clone-website-with-cursor), [clonación con GitHub Copilot](/blog/clone-website-with-github-copilot), [clonación con Claude Code o Windsurf](/blog/clone-website-with-claude-code), [Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [clonación con Gemini](/blog/clone-website-with-gemini), [copiar cualquier UI / clonar aplicación web](/blog/clone-web-app-ui-with-ai), y [rediseñar tu sitio web con IA](/blog/redesign-website-with-ai-prompt) cubren ese paso previo. Para un esqueleto de clonación reutilizable, consulta [Prompt de clonación de aplicación web: una plantilla de copiar y pegar](/blog/web-app-clone-prompt-template). Para capturas de página completa gratuitas, consulta [Captura de pantalla de mi sitio web gratis](/blog/full-page-website-screenshot-free). ¿Exportando una vista previa de Lovable/Bolt/v0 a App Router? Consulta [Prompt de conversión de Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt).",
        "Esta lista de verificación se aplica a todas las herramientas. Adapta el tono para el chat orientado a archivos de Cursor, Claude Code, Windsurf Cascade, Gemini / Google AI Studio, o los bucles de componentes de v0, pero mantén el mismo esqueleto. Más guías están listadas en el [Blog](/blog)."
      ]
    },
    {
      "heading": "Entorno y comandos",
      "paragraphs": [
        "Especifica el **gestor de paquetes** y el comando de desarrollo: `pnpm dev` en el puerto 3000, no un ambiguo `npm start`. Los agentes adivinan mal y pierdes tiempo reconciliando archivos de bloqueo.",
        "Las versiones fijas de Node son importantes para los módulos nativos. Una línea (`engines.node`) en el prompt previene desajustes de ESM/CJS en plantillas antiguas.",
        "Si el repositorio ya existe, señala las rutas que no deben cambiar frente a los directorios nuevos que el agente pueda crear. Los errores de límites sobrescriben la configuración de producción."
      ]
    },
    {
      "heading": "La regla de alcance de una pantalla",
      "paragraphs": [
        "Limita el primer prompt a **una pantalla o una ruta de API** más tipos compartidos. “Construir todo el SaaS” invita a bases de datos de fantasía y páginas de configuración a medio implementar.",
        "Indica la pila tecnológica en la primera línea: framework, versión del lenguaje, estilo y ejecutor de pruebas si lo hay. La ambigüedad aquí causa retrabajo cuando el agente elige valores predeterminados que no utilizas.",
        "Enumera los **no-objetivos** tan prominentemente como los objetivos: sin pagos, sin verificación de correo electrónico, sin RBAC de administrador. Los agentes añaden esto a menos que se les prohíba."
      ],
      "bullets": [
        "Un resultado principal orientado al usuario por prompt",
        "Opciones de dependencia congeladas",
        "No-objetivos enumerados",
        "Solo datos simulados a menos que el backend esté dentro del alcance"
      ]
    },
    {
      "heading": "Contenido de referencia sin ambigüedad",
      "paragraphs": [
        "Pega la salida de LinkToPrompt bajo un encabezado claro. Dile al agente qué partes son **normativas** (cadenas exactas de CTA, orden de navegación) versus **informativas** (jerga legal del pie de página que reemplazarás).",
        "Si el sitio dependía mucho de JavaScript y la extracción es escasa, dilo y proporciona las secciones faltantes manualmente. La honestidad sobre las lagunas es mejor que la invención silenciosa.",
        "Para la estructura de marketing, alinea con las prácticas de [prompt para reconstruir página de aterrizaje](/blog/rebuild-landing-page-prompt): mapa de conversión, criterios de aceptación, reglas de respuesta.",
        "Para tokens visuales, adjunta un breve extracto de Diseño o sigue [copiar sistema de diseño de sitio web](/blog/copy-website-design-system-ai) para que el color y la tipografía no queden sueltos de los componentes."
      ]
    },
    {
      "heading": "Criterios de aceptación que los desarrolladores pueden verificar",
      "paragraphs": [
        "Escribe los criterios como **comprobaciones binarias**: “Hacer clic en ‘Iniciar prueba’ se desplaza a `#pricing`”, “`/api/health` devuelve JSON 200”, “La barra lateral muestra cinco etiquetas que coinciden con la referencia”. Evita “se siente pulido”.",
        "Incluye comprobaciones de **accesibilidad** cuando sea relevante: foco visible, etiquetas de formulario, orden de encabezados. Los agentes omiten la accesibilidad a menos que se les indique.",
        "Añade **condiciones de parada**: “Detente cuando todos los AC-1–AC-8 pasen; no añadas nuevas rutas”. Reduce la expansión del alcance en hilos largos.",
        "Para textos de producto que requieren mucha investigación, ejecuta primero el modo Contexto usando [contexto de página de ChatGPT y Claude](/blog/website-to-prompt-chatgpt-claude), luego codifica a partir de las conclusiones, no de la memoria de paráfrasis del chat."
      ]
    },
    {
      "heading": "Protocolo de iteración",
      "paragraphs": [
        "Los seguimientos deben hacer referencia a **archivos e IDs de criterios**, no reescribir toda la especificación. “En `hero.tsx`, establece H1 a la cadena S de la referencia” es mejor que “arregla el héroe”.",
        "Cuando el agente se desvíe, pega el diff más pequeño que lo reoriente: tres restricciones en forma de viñetas, no una novela.",
        "Después de dos intentos fallidos en el mismo criterio, divide la tarea (paso de diseño, luego paso de estilo) o reduce el alcance de la referencia a una sección.",
        "Mantén el prompt maestro en git. LinkToPrompt no almacena las generaciones por ti; el control de versiones es tu rastro de auditoría."
      ]
    },
    {
      "heading": "Manejo de errores y expectativas de registro",
      "paragraphs": [
        "Dile al agente cómo deben aparecer los fallos: toast, banner en línea o consola silenciosa solo en desarrollo. El comportamiento indefinido se convierte en diálogos `alert()` o capturas tragadas.",
        "Para las rutas de API dentro del alcance, especifica los códigos de estado y las formas de error JSON. “Devolver 400 con `{ error: string }`” es suficiente para la v1.",
        "La política de registro es importante en los equipos: no hay PII en los registros de la consola, las banderas de características desactivadas en las rutas de producción a menos que se soliciten."
      ]
    },
    {
      "heading": "Valores predeterminados de seguridad a especificar",
      "paragraphs": [
        "Si la autenticación está fuera del alcance, di **sin cookies de sesión, sin middleware JWT**. Los agentes añaden plantillas de NextAuth de todos modos a menos que se les bloquee.",
        "Sanea o rechaza las entradas HTML del usuario en los formularios que sí pides. El XSS en los formularios de demostración todavía se envía en repositorios que se convierten en producción.",
        "Cuando la página de referencia incluya incrustaciones de terceros, utiliza componentes de marcador de posición por defecto hasta que revises la CSP y el impacto en la privacidad.",
        "Los secretos nunca deben ir en los prompts. LinkToPrompt solo obtiene páginas públicas; si ves claves de API en comentarios HTML después de la extracción, elimínalas antes de pegarlas en cualquier lugar."
      ]
    },
    {
      "heading": "Documentación que el próximo humano necesita",
      "paragraphs": [
        "Pide una sección `README` corta: cómo ejecutar, dónde residen los datos simulados, qué criterios de aceptación se cumplieron y cuáles se aplazaron.",
        "Solicita comentarios solo donde las reglas de negocio no sean obvias —límites de tasa, banderas de características o desviaciones intencionales de la referencia.",
        "Si el agente genera notas estilo ADR, mantenlas en `docs/` con enlaces al hash markdown o commit guardado de LinkToPrompt."
      ],
      "bullets": [
        "README con instrucciones de ejecución y límites de alcance",
        "Lista de brechas conocidas versus referencia",
        "Puntero al prompt regenerado cuando la URL cambia",
        "No hay métricas fabricadas en la UI de demostración"
      ]
    },
    {
      "heading": "Recordatorios específicos de la herramienta",
      "paragraphs": [
        "**Cursor**: nombra archivos, solicita planes, usa @-archivos para el markdown de referencia guardado. Prefiere los diffs incrementales.",
        "**v0**: acorta la referencia a un grupo de componentes; itera visualmente con tus capturas de pantalla de vista previa local.",
        "**Lovable / Bolt**: define una tabla simulada y filas de datos; rechaza el andamiaje de autenticación a menos que se solicite. Para pasos listos para pegar desde una URL en vivo, consulta [prompts de sitio web a Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "Independientemente de la herramienta, divulga los límites de la extracción de URL: solo HTML público, sitios JS incompletos, no hay URLs almacenadas por parte de LinkToPrompt.",
        "La ingeniería de prompts no es engañar al modelo, es eliminar grados de libertad para que la solución correcta sea la más fácil de generar."
      ]
    },
    {
      "heading": "Cuándo regenerar la exportación de LinkToPrompt",
      "paragraphs": [
        "Regenera cuando el sitio público cambie contenido significativo, navegación o precios. Editar markdown obsoleto en el repositorio mientras la página en vivo ha avanzado es cómo los equipos envían CTAs desajustados.",
        "Regenera cuando cambies de modo: la misma URL en modo Diseño versus modo Reconstrucción responde a preguntas diferentes. No entregues un extracto de Diseño a un agente que espera un diseño de archivos.",
        "Después de la regeneración, compara con el markdown anterior en git y actualiza los criterios de aceptación si cambiaron los recuentos de secciones o las etiquetas.",
        "Si la calidad de la extracción disminuyó porque el sitio pasó a renderizado del lado del cliente, cambia a una URL de documentos estáticos o de marketing antes de gastar una sesión de codificación en una estructura vacía."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué tan largo debe ser un prompt de codificación?",
      "answer": "Lo suficientemente largo para eliminar la ambigüedad, lo suficientemente corto para mantener. Las páginas de referencia deben ir en un archivo adjunto o sección colapsada, no repetirse en cada mensaje."
    },
    {
      "question": "¿Debo pedirle al modelo que planifique primero?",
      "answer": "Sí, para trabajos con múltiples archivos. Revisa el plan contra los criterios de aceptación antes de aprobar la implementación."
    },
    {
      "question": "¿Qué pasa si el agente ignora los no-objetivos?",
      "answer": "Reafirma los no-objetivos en el seguimiento con “no añadas X”. Elimina los archivos no deseados en lugar de debatir en el chat."
    },
    {
      "question": "¿Necesito pruebas en cada prompt?",
      "answer": "Incluye pruebas cuando el comportamiento sea fácil de regresionar: enrutamiento, contratos de API, validación de formularios. Omítelas para clones de marketing puramente estáticos."
    },
    {
      "question": "¿Puedo reutilizar una exportación de LinkToPrompt en varios proyectos?",
      "answer": "Sí, pero vuelve a verificar la página en vivo periódicamente y actualiza los tokens cuando el sitio de referencia cambie."
    }
  ]
};

export default translation;
