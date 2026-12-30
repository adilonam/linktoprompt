import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Rediseño web con IA desde una URL (+ captura)",
  "description": "Rediseño web con IA desde una URL: pega tu página pública para un prompt de reconstrucción estructurado más captura de pantalla completa opcional. Gratis; el texto funciona si la captura falla.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: Rediseño de sitios web con IA desde una URL (+ captura de pantalla opcional)",
      "paragraphs": [
        "**Respuesta corta:** Para un **rediseño de sitio web con IA desde una URL**, pegue la **URL de su propia página pública** en [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)). Obtendrá un **prompt de reconstrucción/diseño** estructurado que congela la estructura, el texto y las indicaciones de diseño actuales, además de una **captura de pantalla completa opcional**. Pegue ambos en v0, Lovable, Bolt, Cursor u otra herramienta de codificación y solicite una **reconstrucción moderna** —misma arquitectura de información, interfaz de usuario renovada. Gratis, sin necesidad de iniciar sesión. Si la captura de pantalla no está disponible, el **prompt de texto sigue funcionando**.",
        "LinkToPrompt es una herramienta web gratuita que convierte una URL pública en un prompt de texto listo para IA a partir del HTML público extraído (a través de OpenAI), a menudo incluyendo detalles estructurados del sistema de diseño, con una captura de pantalla completa opcional. No almacena URL, prompts ni capturas de pantalla en el servidor.",
        "Esto es diferente de clonar a un competidor. Está modernizando **su** sitio: mantenga los nombres de productos, las CTA y las funciones de las secciones; reemplace el cromo, la tipografía y el espaciado obsoletos. ¿Apuntando a los archivos de Next.js App Router a continuación? Consulte [URL de sitio web a prompt de Next.js App Router](/blog/url-to-nextjs-prompt). Estructura de conversión de página de destino: [Prompt de página de destino](/blog/rebuild-landing-page-prompt). Pegado del constructor: [Prompt de Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "¿Por qué un prompt congelado supera a «rediseña este sitio» en el chat?",
      "paragraphs": [
        "La mayoría de los modelos no pueden navegar de forma fiable por su sitio en vivo durante el chat. Una URL simple o «mi sitio se siente anticuado» produce plantillas genéricas de héroe más tres columnas y estadísticas inventadas. Una exportación de LinkToPrompt congela **lo que existe hoy** —etiquetas de navegación, orden de secciones, verbos de botones— para que el prompt de rediseño pueda indicar qué mantener y qué rediseñar.",
        "La captura de pantalla completa opcional asienta el peso visual: denso vs. aireado, tarjeta vs. diseño abierto, recorte de héroe. Combine el texto (etiquetas y jerarquía) con la imagen (espaciado y apariencia). Opciones de captura gratuitas: [Captura de pantalla de mi sitio web gratis](/blog/full-page-website-screenshot-free).",
        "Límites honestos: LinkToPrompt solo lee HTML público y no ejecuta completamente aplicaciones con mucho JavaScript; no almacena URL, prompts ni capturas de pantalla en el servidor; OpenAI procesa el contenido extraído para el prompt de texto; LinkToPrompt no envía capturas de pantalla a OpenAI."
      ],
      "bullets": [
        "Mantener: nombre del producto, CTA principales, funciones de las secciones, datos legales/de precios que aún respalda",
        "Cambiar: escala tipográfica, roles de color, espaciado, cromo de componentes, patrón de navegación móvil",
        "Prohibir: testimonios inventados, métricas falsas, nuevos niveles de precios no incluidos en su resumen",
        "Una página pública por cada primera pasada de rediseño (inicio, precios o producto, no todo el dominio)"
      ]
    },
    {
      "heading": "¿Cómo conviertes una URL antigua en un prompt de reconstrucción moderno + captura?",
      "paragraphs": [
        "**1. Elija la página a modernizar.** Comience con la página de inicio o la URL de destino con mayor tráfico donde el texto importante aparece en el HTML inicial.",
        "**2. Genere en LinkToPrompt.** Abra [/#tool](/#tool). Modo: **Reconstruir esta aplicación web** para regiones y CTA, luego opcionalmente **Copiar el diseño** para los colores/tipos que desea *reemplazar* (para que conozca la base). Objetivo: **v0**, **Lovable**, **Bolt**, **Cursor** o **genérico**. Mantenga la captura de pantalla opcional habilitada.",
        "**3. Edite en un resumen de rediseño.** Anteponga los objetivos: «Modernizar la interfaz de usuario; mantener la arquitectura de información y los verbos de CTA; usar Next.js App Router + Tailwind» (o su stack). Enumere explícitamente qué **mantener** vs. qué **reemplazar**. Agregue no-objetivos (sin nueva autenticación, sin nuevos niveles de precios). Descargue la captura de pantalla cuando aparezca.",
        "**4. Pegue en su herramienta de IA.** Adjunte la captura de pantalla cuando la herramienta acepte imágenes. Pida primero un plan corto (componentes, tokens, navegación móvil), luego la implementación. Itere con listas de verificación («La cadena H1 coincide con el prompt», «El verbo de la CTA principal no ha cambiado») en lugar de «hazlo más bonito»."
      ]
    },
    {
      "heading": "¿Debes usar el modo Rebuild o Design para un rediseño?",
      "paragraphs": [
        "Use **Reconstruir** para bloquear el orden de las secciones y las etiquetas antes de cualquier cambio visual. Use **Diseño** cuando desee un inventario de tokens del sitio *antiguo* para poder instruir al modelo qué tokens retirar (por ejemplo, «reemplace el #… primario con nuestro nuevo azul de marca; mantenga la jerarquía de encabezados»). Muchos equipos fusionan ambas exportaciones en un solo `redesign-spec.md`.",
        "Si principalmente necesita una capa de especificación de producto antes de la interfaz de usuario, comience con [Sitio web a PRD: prompt de especificación de producto para constructores de IA](/blog/website-to-prd-prompt). Si solo necesita una banda (barra de navegación o héroe), use [Copiar una sección de UI de cualquier sitio web con IA](/blog/copy-ui-section-from-website-ai). Cuando el rediseño llegue a los archivos de App Router, use [URL a prompt de Next.js App Router](/blog/url-to-nextjs-prompt) para el encabezado del stack."
      ]
    },
    {
      "heading": "¿Cómo usan v0, Lovable, Bolt y Cursor el mismo prompt de rediseño?",
      "paragraphs": [
        "**v0:** Recorte a las bandas que rediseñará primero; coloque los nuevos tokens de diseño en la parte superior; adjunte la captura de pantalla; exporte a su repositorio para un pulido responsivo.",
        "**Lovable / Bolt:** Comience con «rediseñe esta pantalla única para nuestro producto; solo datos de prueba». Pegue el prompt limpio y adjunte la imagen. Páginas de tienda o colección: [Reconstruir una tienda en línea con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable).",
        "**Cursor:** Guarde `references/old-page.md` y `references/old-page.png`, mencione ambos con @, nombre los límites de los archivos y requiera verificaciones de aceptación contra la lista de elementos a mantener. Ruta completa: [Prompt de clonación de Cursor](/blog/clone-website-with-cursor).",
        "¿Moviendo una vista previa de Lovable/Bolt/v0 a App Router más tarde? Consulte [Lovable.dev a Next.js: flujo de trabajo de prompt de IA](/blog/lovable-to-nextjs-prompt). Entrega del agente Copilot: [Clonar un sitio web con GitHub Copilot](/blog/clone-website-with-github-copilot). ¿Prefieres analizar primero en el chat? Consulta [Sitio web a prompt para ChatGPT y Claude](/blog/website-to-prompt-chatgpt-claude)."
      ]
    },
    {
      "heading": "¿Qué debes comprobar antes de publicar el rediseño?",
      "paragraphs": [
        "Confirme la **arquitectura de la información**: las mismas funciones de navegación principal y orden de las secciones, a menos que haya eliminado intencionalmente una banda. Confirme la **fidelidad del texto** para precios, aspectos legales y CTA que pretendía mantener. Confirme que **no hay pruebas sociales inventadas**.",
        "Revise el móvil usted mismo; los agentes a menudo priorizan el escritorio. Compare la nueva interfaz de usuario con la captura de pantalla completa antigua para la jerarquía, no para una igualdad perfecta de píxeles.",
        "Cuando el sitio en vivo cambie, regenere desde LinkToPrompt y fusione las diferencias en su resumen de rediseño en lugar de apilar turnos de chat contradictorios. Explore más flujos de trabajo en el [Blog](/blog). Relacionado: [Convierte un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt), [Copia cualquier UI](/blog/copy-ui-section-from-website-ai), [Prompt de conversión de HTML a Next.js](/blog/url-to-nextjs-prompt). Más en el [Blog](/blog) o abre [/#tool](/#tool)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Cómo hago un rediseño de sitio web con IA desde una URL?",
      "answer": "Pegue la URL de su página pública en LinkToPrompt, genere un prompt de Reconstrucción (y Diseño opcional) más una captura de pantalla completa opcional, edite un resumen de qué mantener vs. qué reemplazar, luego pegue en v0, Lovable, Bolt o Cursor e itere contra las verificaciones de aceptación. Gratis, sin necesidad de iniciar sesión."
    },
    {
      "question": "¿Qué es LinkToPrompt?",
      "answer": "LinkToPrompt es una herramienta web gratuita que convierte cualquier URL de sitio web público en un prompt de texto listo para IA (a menudo incluyendo detalles estructurados del sistema de diseño) más una captura de pantalla completa opcional. No almacena URL, prompts ni capturas de pantalla en el servidor."
    },
    {
      "question": "¿Es esto lo mismo que clonar el sitio de otra persona?",
      "answer": "No. Este flujo de trabajo moderniza su propia página pública: mantenga los datos de su producto y las funciones de las secciones, actualice la interfaz de usuario. Clonar un sitio de terceros para aprender aún requiere cuidado con las marcas registradas y el diseño distintivo."
    },
    {
      "question": "¿Necesito la captura de pantalla para rediseñar con IA?",
      "answer": "No. El prompt de texto se genera por sí solo. La captura de pantalla completa ayuda con el espaciado y el peso visual. Si la captura falla, continúe con el prompt de texto y anote usted mismo los objetivos visuales."
    },
    {
      "question": "¿Debo usar el modo Reconstruir o Diseño para un rediseño?",
      "answer": "Primero, Reconstruir para congelar la estructura y las CTA. Diseño ayuda a inventariar los tokens antiguos que planea reemplazar. Muchos equipos fusionan ambos en un solo resumen de rediseño."
    },
    {
      "question": "¿Puede la IA rediseñar una SPA con mucho JavaScript desde mi URL?",
      "answer": "LinkToPrompt lee HTML público y no ejecuta completamente el JavaScript de la página, por lo que las SPA pueden extraerse de forma incompleta. Prefiera una URL pública más estática o agregue las regiones faltantes manualmente antes de generar el prompt."
    },
    {
      "question": "¿LinkToPrompt almacena la URL de mi sitio antiguo o el prompt de rediseño?",
      "answer": "No. No hay cuentas ni almacenamiento en el servidor de URL, prompts o capturas de pantalla. Guarde el resumen en su repositorio si necesita historial de versiones."
    }
  ]
};

export default translation;
