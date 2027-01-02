import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Clonar un sitio web con Replit Agent (+ captura)",
  "description": "Clona un sitio web con Replit Agent: pega una URL pública en LinkToPrompt para obtener un prompt de IA y una captura de página completa opcional, luego reconstrúyelo en Replit. Gratis, sin iniciar sesión.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: URL → mensaje + captura de pantalla → Replit Agent",
      "paragraphs": [
        "**Short answer:** Para **clone a website with Replit Agent**, pegue cualquier URL pública en [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), copie el mensaje de texto listo para IA y la captura de pantalla opcional de página completa, luego pegue ese resumen en Replit Agent dentro de su proyecto Replit y iterar. Gratis, sin iniciar sesión en LinkToPrompt. Si la captura de pantalla falla, el **text prompt still works**.",
        "LinkToPrompt recupera **public HTML**, crea el mensaje de texto con OpenAI y puede mostrar una captura de pantalla de página completa desde su API de captura de pantalla. Las capturas de pantalla son **not** enviadas a OpenAI por LinkToPrompt. Replit Agent es el asistente de IA en el espacio de trabajo de Replit que puede ayudar a editar archivos de proyecto; los nombres exactos de los paneles y las características del plan cambian con el tiempo, así que consulte los documentos de [Replit’s docs](https://docs.replit.com/)Replit para su cuenta.",
        "¿Quieres Windsurf Cascade en el mismo artículo? Consulte la guía combinada [Clonar un sitio web con Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent). ¿Prefiere las @menciones del archivo Cursor? Consulte [Clonar un sitio web con Cursor](/blog/clone-website-with-cursor). ¿Prefieres Claude Code? Consulte [Clonar un sitio web con Claude Code](/blog/clone-website-with-claude-code)."
      ]
    },
    {
      "heading": "¿Para qué sirve Replit Agent en este flujo de trabajo?",
      "paragraphs": [
        "Replit es un entorno de codificación basado en navegador donde puedes crear aplicaciones e iterar sin una configuración local. **Replit Agent** (cuando esté disponible en su plan) funciona dentro de ese espacio de trabajo: usted describe un objetivo y el agente ayuda a cambiar los archivos del proyecto hacia ese objetivo.",
        "Para un **reference site you do not own**, no confíes en un simple turno de chat de “clonar esta URL”. Primero genere un resumen LinkToPrompt a partir del HTML público, luego pegue la rebaja congelada en Replit Agent para que las etiquetas, el orden de las secciones y los verbos de CTA se mantengan firmes.",
        "Describa Replit Agent solo en términos generales: las capacidades y las etiquetas de la interfaz de usuario varían según el plan y las actualizaciones del producto. Verifique el acceso y los límites actuales del Agente en la propia documentación de Replit antes de prometer una característica específica."
      ],
      "bullets": [
        "Espacio de trabajo alojado: edite y ejecute código en Replit",
        "El agente ayuda a implementar a partir de un informe escrito",
        "LinkToPrompt proporciona la rebaja de referencia basada en tierra",
        "Captura de pantalla opcional de página completa para peso visual"
      ]
    },
    {
      "heading": "Derechos de autor y marcas registradas: reconstruir patrones, no activos de marca",
      "paragraphs": [
        "Utilice un sitio de referencia para **learn layout and information architecture** (orden de secciones, jerarquía, patrones de interacción) para su propio producto o para aprender. No envíe logotipos, marcas comerciales, ilustraciones de propiedad ni afirmaciones de marketing textuales de otra empresa como si fueran suyos.",
        "En la práctica: reemplace los nombres de marcas y las CTA de productos con su copia; mantener fuera de producción activos de terceros; utilice datos simulados en lugar de extraer contenido privado o autenticado. LinkToPrompt solo lee **public HTML** y no otorga derechos para reutilizar el sitio de referencia.",
        "Respete los términos de Replit y los términos de servicio del sitio de referencia. Reconstruir para aprender o para sitios de su propiedad; No trate este flujo de trabajo como un permiso para copiar píxel por píxel de un competidor."
      ],
      "bullets": [
        "Reconstruya el diseño y la IA para su proyecto o aprendizaje",
        "Cambie su marca, texto e imágenes antes de publicar",
        "Omitir páginas de pago, de solo inicio de sesión o no públicas",
        "Una URL pública por primera pasada Replit Agent"
      ]
    },
    {
      "heading": "Paso a paso: pegar URL → mensaje (+ captura de pantalla) → Replit Agent",
      "paragraphs": [
        "**1. Pick one public screen.** Elija una página de marketing, una página de documentos o una URL de destino simple donde aparezcan encabezados y CTA en el HTML inicial. Los shells pesados ​​renderizados por el cliente pueden extraerse ligeramente porque LinkToPrompt no ejecuta completamente la página JavaScript.",
        "**2. Generate in LinkToPrompt.** Abra [/#tool](/#tool). Modo: **Rebuild this web app** para regiones y CTA, o **Copy the design** para colores y tipo. Objetivo: **Generic**, **ChatGPT** o **Claude** (todos producen resúmenes listos para pegar). Mantenga habilitada la captura de pantalla opcional si planea adjuntar una imagen en Replit.",
        "**3. Edit the markdown.** Corrija los nombres de los productos, recorte las líneas legales o de pie de página ruidosas, agregue restricciones de pila que coincidan con su proyecto Replit (“React + Vite”, “Next.js App Router”, “solo HTML/CSS”) y enumere **non-goals** (sin autenticación, solo datos simulados).",
        "**4. Save the screenshot when it appears.** Descarga la imagen de página completa. Si la captura falla, continúe con el mensaje de texto; la generación del mensaje no depende de la captura de pantalla.",
        "**5. Brief Replit Agent.** En su proyecto Replit, abra Agente (o el chat estilo agente para su espacio de trabajo). Pegue la rebaja limpia. Si la sesión acepta imágenes, adjuntar la captura de pantalla en el mismo turno. Solicite un plan breve que asigne regiones a archivos y luego implemente una pantalla."
      ],
      "bullets": [
        "La rebaja editada supera a un pegado de chat único que no puedes reutilizar",
        "Los no objetivos explícitos detienen los backends sorpresa y los flujos de pago",
        "Comprobaciones de aceptación vinculadas a cadenas en el mensaje",
        "Captura de pantalla opcional; El texto es el producto principal."
      ]
    },
    {
      "heading": "Puede seguir el resumen de copiar y pegar Replit Agent",
      "paragraphs": [
        "Pegue este bloque después de limpiar la exportación LinkToPrompt (o combine la exportación en \"Especificación de referencia\"). Ajuste la línea de la pila para que coincida con su plantilla Replit.",
        "**Goal**: reconstruir la pantalla de referencia única como una demostración Replit con datos simulados para mi producto. Haga coincidir el orden de las secciones y las etiquetas de CTA principales de la especificación de referencia. No invente precios, testimonios, calificaciones, métricas o premios.",
        "**Reference spec**: pegue aquí la rebaja de reconstrucción LinkToPrompt (y el token de diseño opcional). Trátelo como normativo para etiquetas y jerarquía.",
        "**Visual reference**: si se adjunta una captura de pantalla de página completa, úsela solo para espaciado, alineación y peso visual. Prefiera cadenas de texto de rebajas cuando no estén de acuerdo con las conjeturas de OCR.",
        "**Replit notes**: trabaje dentro de la pila existente de este proyecto. Cree archivos enfocados para secciones; Mantenga el primer pase a una pantalla. Prefiere datos simulados y contenido estático.",
        "**Non-goals**: sin autenticación, sin proveedores de pagos en vivo, sin copiar logotipos de terceros ni marcas registradas en la interfaz de usuario.",
        "**Process**: (1) Delinear archivos y secciones, (2) implementar estructura y copiar, (3) alinear el espaciado con la captura de pantalla si está presente, (4) detener y resumir las discrepancias con la lista de aceptación.",
        "**Acceptance checklist**: las etiquetas de navegación principales coinciden con la especificación; el héroe H1 y el CTA principal coinciden con las especificaciones; recuento de secciones y coincidencia de orden; sin estadísticas ni testimonios inventados; Marca propia únicamente.",
        "Para un esqueleto de relleno más largo, use [Solicitud de clonación de aplicación web: una plantilla de copiar y pegar](/blog/web-app-clone-prompt-template). Para conocer las condiciones de parada, consulte [Ingeniería de solicitudes para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Consejos para iterar en Replit Agent sin perder la referencia",
      "paragraphs": [
        "Separe los pases **structure** de los pases **visual**. Primero haga coincidir los encabezados, las llamadas a la acción y el recuento de tarjetas con la rebaja; luego ajuste el espaciado y el color con respecto a la captura de pantalla. Mezclar ambos en cada mensaje invita a reescribir el diseño de trabajo.",
        "Conserve una fuente de verdad: el archivo LinkToPrompt editado en el proyecto Replit (por ejemplo, `references/page-spec.md`). Cuando el agente se desvíe, pegue solo la sección que no coincide y cite los criterios de aceptación: \"La etiqueta de CTA principal coincide con el mensaje\", \"La cuadrícula de funciones tiene tres tarjetas, no cuatro\".",
        "Si el Agente no puede adjuntar imágenes en su sesión, copie dos o tres notas visuales de la captura de pantalla en viñetas debajo del encabezado \"Notas visuales\" en la rebaja. El texto por sí solo es suficiente para empezar.",
        "Límites honestos del producto: LinkToPrompt lee HTML público únicamente; no ejecuta completamente páginas pesadas JavaScript; no almacena URL, mensajes ni capturas de pantalla en el lado del servidor; OpenAI procesa el contenido extraído para el mensaje de texto; las capturas de pantalla no se envían a OpenAI por LinkToPrompt."
      ],
      "bullets": [
        "Una pantalla por generación cuando sea posible",
        "Planificar → implementar → lista de verificación de diferencias",
        "Estructura primero, pulido segundo",
        "Verifique los hechos del mensaje antes de publicar la copia"
      ]
    },
    {
      "heading": "Flujos de trabajo relacionados",
      "paragraphs": [
        "¿Comparando agentes estilo IDE? Consulte [Clonar un sitio web con Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Clonar un sitio web con Cursor](/blog/clone-website-with-cursor), [Clonar un sitio web con Claude Code](/blog/clone-website-with-claude-code) y [Clonar un sitio web con GitHub Copilot](/blog/clone-website-with-github-copilot).",
        "¿Prefieres creadores de chat en lugar de un espacio de trabajo Replit? Consulte [Convertir cualquier sitio web en un mensaje Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt) o [Clonar un sitio web con Base44](/blog/clone-website-with-base44).",
        "Comience de nuevo en cualquier momento desde [la herramienta de la página de inicio](/#tool) o explore el [Blog](/blog) para obtener más guías desde el sitio web."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Cómo clono un sitio web con Replit Agent usando una URL?",
      "answer": "Pegue una URL pública en LinkToPrompt, elija Reconstruir o Copiar el diseño, copie el mensaje de Markdown (y la captura de pantalla opcional de página completa), péguela en Replit Agent en su proyecto Replit, luego repita sección por sección con respuestas de lista de verificación."
    },
    {
      "question": "¿Puede Replit Agent simplemente abrir la URL activa?",
      "answer": "Puedes pegar una URL en el chat, pero los agentes aún necesitan una descripción de página confiable. LinkToPrompt convierte una URL pública en un resumen de rebajas editado (y una captura de pantalla opcional) que puede reutilizar en todas las sesiones."
    },
    {
      "question": "¿La captura de pantalla tiene que realizarse correctamente?",
      "answer": "No. LinkToPrompt genera el mensaje de texto incluso cuando la captura de pantalla no está disponible. Adjunta la imagen cuando la tengas; de lo contrario, proceda con el texto y observe usted mismo los espacios visuales."
    },
    {
      "question": "¿Qué modo LinkToPrompt debo usar para Replit Agent?",
      "answer": "Utilice Rebuild para estructura y CTA; Diseño para tokens y jerarquía visual. Muchos flujos de trabajo ejecutan ambos y combinan las secciones antes de pegarlas en Replit Agent."
    },
    {
      "question": "¿LinkToPrompt es gratuito y necesito una cuenta?",
      "answer": "LinkToPrompt se puede utilizar de forma gratuita en el navegador sin necesidad de iniciar sesión. No almacena URL, mensajes ni capturas de pantalla en el lado del servidor. Replit tiene sus propios requisitos de cuenta y plan; consulte los documentos de Replit para conocer la disponibilidad de agentes en su plan."
    },
    {
      "question": "¿Es lo mismo que copiar la marca de otro sitio?",
      "answer": "No. Utilice el flujo de trabajo para reconstruir el diseño y la estructura de su propio proyecto o de aprendizaje. Reemplace logotipos, marcas comerciales y elementos distintivos de la marca a menos que tenga permiso."
    },
    {
      "question": "¿Funcionará esto en un SPA con mucho JavaScript?",
      "answer": "LinkToPrompt lee HTML público y no ejecuta completamente la página JavaScript, por lo que los SPA pueden extraer poco. Prefiere una URL estática de marketing o documentos, o agrega manualmente las regiones que faltan antes de informar Replit Agent."
    }
  ]
};

export default translation;
