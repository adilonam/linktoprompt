import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "URL de sitio web a código React y Tailwind (Prompt de IA + Captura de pantalla)",
  "description": "Convierta cualquier URL de sitio web público en React / Next.js + Tailwind CSS con un prompt listo para IA más una captura de pantalla de página completa opcional, luego péguelo en Cursor, v0, Lovable, Bolt, ChatGPT o Claude.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Respuesta corta: URL → Prompt de React + Tailwind (+ captura de pantalla)",
      "paragraphs": [
        "Para convertir una **URL de sitio web público en React / Next.js + Tailwind CSS** con IA, pegue la URL en [LinkToPrompt](https://www.linktoprompt.com/) (o en [la herramienta de la página de inicio](/#tool)). Obtendrá un **prompt de texto** listo para IA que congela la estructura, las etiquetas y las indicaciones de diseño del HTML público, además de una **captura de pantalla de página completa opcional**. Pegue ambos en Cursor, v0, Lovable, Bolt, ChatGPT o Claude y pida una reconstrucción de **React + Tailwind** —componentes, clases de utilidad y datos simulados— no un vago “haz esto en Tailwind.”",
        "Use **Copiar el diseño** cuando necesite principalmente colores, roles de tipografía y ritmo de espaciado. Use **Reconstruir esta aplicación web** cuando necesite el orden de las secciones, los CTA y las regiones de componentes. Si la captura de pantalla no está disponible, el **prompt de texto sigue funcionando**.",
        "Enfoque en tokens de diseño: [Copiar colores y fuentes de sitios web con IA](/blog/copy-website-design-system-ai). Transferencias de constructores: [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt). Disciplina de especificaciones: [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools). Ruta del agente Copilot: [Clonar un sitio web con GitHub Copilot](/blog/clone-website-with-github-copilot). Explore más guías en el [Blog](/blog)."
      ]
    },
    {
      "heading": "Por qué “convertir esta URL a Tailwind” falla sin un brief congelado",
      "paragraphs": [
        "La mayoría de las herramientas de codificación no pueden rastrear de forma fiable una página en vivo a mitad de una conversación. Una URL simple o “convertir este sitio a React + Tailwind” produce cuadrículas de tarjetas genéricas, estadísticas inventadas y nombres de clases que ignoran la jerarquía de referencia. Una exportación de LinkToPrompt congela **lo que el HTML público realmente muestra** —etiquetas de navegación, orden de secciones, verbos de botones— para que su línea de pila (“Next.js App Router, TypeScript, Tailwind CSS”) tenga algo concreto a lo que mapear.",
        "La captura de pantalla de página completa opcional fundamenta el peso visual: denso vs. aireado, tarjeta vs. diseño abierto, recorte de héroe. Combine el texto (etiquetas y jerarquía) con la imagen (espaciado y apariencia). Cómo funciona LinkToPrompt de principio a fin: [Cómo funciona](/how-it-works).",
        "Límites honestos: LinkToPrompt solo lee **HTML público** y no ejecuta completamente aplicaciones con mucho JavaScript; no almacena URL, prompts o capturas de pantalla en el servidor; OpenAI procesa el contenido extraído para el prompt de texto; LinkToPrompt no envía las capturas de pantalla a OpenAI."
      ],
      "bullets": [
        "Una URL pública / una pantalla por cada primera pasada de React + Tailwind",
        "Markdown de LinkToPrompt editado como evidencia; su pila encima",
        "Captura de pantalla de página completa opcional para espaciado y peso visual",
        "Reemplace logotipos de terceros, marcas registradas y branding distintivo antes de la entrega"
      ]
    },
    {
      "heading": "Paso a paso: URL pública → Prompt de React + Tailwind + captura de pantalla",
      "paragraphs": [
        "**1. Elija una pantalla pública.** Prefiera una URL de marketing, documentación o landing page donde los encabezados y los CTA aparezcan en el HTML inicial. Los shells pesados renderizados en el cliente pueden extraerse de forma limitada.",
        "**2. Genere en LinkToPrompt.** Abra [/#tool](/#tool). Modo: **Reconstruir esta aplicación web** para regiones y CTA, y/o **Copiar el diseño** para roles de color/tipo que expresará como tokens de Tailwind o variables CSS. Objetivo: **Cursor**, **v0**, **Lovable**, **Bolt**, **ChatGPT**, **Claude**, o **genérico**. Mantenga la captura de pantalla opcional habilitada.",
        "**3. Edite en un brief de React + Tailwind.** Anteponga las líneas de la pila: “Next.js App Router, TypeScript, Tailwind CSS v4 (o su versión), pnpm.” Nombre los límites de los archivos (`app/page.tsx`, `components/hero.tsx`). Enumere los **no-objetivos** (sin autenticación, solo datos simulados). Descargue la captura de pantalla cuando aparezca.",
        "**4. Pegue en su herramienta de IA.** Adjunte la captura de pantalla cuando la herramienta acepte imágenes. Pida primero un plan de componentes corto, luego la implementación. Itere con listas de verificación (“La cadena H1 coincide con el prompt,” “el verbo del CTA principal no ha cambiado,” “las clases de utilidad coinciden con las notas de espaciado”) en lugar de “hazlo más bonito.”"
      ]
    },
    {
      "heading": "Modo Reconstruir vs Diseño para React + Tailwind",
      "paragraphs": [
        "**Reconstruir** bloquea el orden de las secciones, las regiones anidadas y las cadenas de CTA, ideal cuando se va a mapear cada banda a un componente React. **Diseño** inventaría colores, roles de fuente, radio y ritmo de espaciado, ideal cuando se van a definir tokens de tema de Tailwind o variables `@theme` antes de codificar la UI.",
        "Muchos equipos fusionan ambas exportaciones en un solo `references/page-spec.md`: secciones de Reconstruir bajo “IA,” Diseño bajo “Tokens,” y luego un encabezado de pila de una línea. Si solo necesita una banda (barra de navegación o héroe), extráigala primero con [Copiar una sección de UI de cualquier sitio web con IA](/blog/copy-ui-section-from-website-ai)."
      ]
    },
    {
      "heading": "Combine el prompt de texto con la captura de pantalla en cada herramienta",
      "paragraphs": [
        "**Cursor:** Guarde `references/page-spec.md` y `references/page.png`, mencione ambos con @, requiera clases de utilidad de Tailwind (o clases de token) y componentes nombrados. Verificaciones de aceptación contra las etiquetas del prompt.",
        "**v0:** Pegue una línea de pila corta + bloque de Reconstruir/Diseño recortado; adjunte la imagen; pida una exportación de pantalla que pueda colocar en un repositorio de Next.js.",
        "**Lovable / Bolt:** Comience con “pantalla única, UI de utilidad estilo React + Tailwind, solo datos simulados.” Adjunte la imagen cuando esté disponible. Mover una vista previa a App Router más tarde: [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt).",
        "**ChatGPT / Claude:** Pegue el markdown limpio; adjunte la captura de pantalla si el chat admite imágenes. Pida el árbol de componentes + la estrategia de clases de Tailwind antes de las descargas completas de archivos. Condiciones de parada de la especificación: [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Advertencias antes de entregar la reconstrucción",
      "paragraphs": [
        "La extracción es **solo HTML público** —las SPA y las aplicaciones autenticadas pueden producir briefs limitados; añada las regiones faltantes manualmente. Siempre **reemplace el texto y la marca de terceros** antes de cualquier despliegue público. La **captura de pantalla es opcional**; nunca se detenga por un fallo en la captura.",
        "No invente testimonios, métricas o premios. Prefiera regenerar desde LinkToPrompt cuando la referencia en vivo cambie en lugar de acumular turnos de chat contradictorios. Más transferencias de agentes: [Clonar con GitHub Copilot](/blog/clone-website-with-github-copilot). Abra [LinkToPrompt](https://www.linktoprompt.com/) o [/#tool](/#tool) para generar un prompt de React + Tailwind ahora."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Cómo convierto una URL de sitio web a React y Tailwind con IA?",
      "answer": "Pegue una URL pública en LinkToPrompt, genere un prompt de Reconstruir y/o Diseño más una captura de pantalla de página completa opcional, anteponga su pila de Next.js + Tailwind y los límites de los archivos, luego pegue en Cursor, v0, Lovable, Bolt, ChatGPT o Claude e itere contra listas de verificación de etiquetas."
    },
    {
      "question": "¿Debo usar Reconstruir o Copiar el diseño para el código Tailwind?",
      "answer": "Use Reconstruir para el orden de las secciones, componentes y CTA. Use Copiar el diseño para colores, roles de tipografía y espaciado que mapeará a tokens de tema de Tailwind. Muchos equipos fusionan ambos en un archivo de referencia."
    },
    {
      "question": "¿Necesito la captura de pantalla de página completa para generar código React + Tailwind?",
      "answer": "No. El prompt de texto se genera a partir del HTML público por sí solo. La captura de pantalla opcional ayuda con el espaciado y el peso visual. Si la captura falla, continúe con el prompt de texto."
    },
    {
      "question": "¿Funcionará esto en una SPA con mucho JavaScript?",
      "answer": "LinkToPrompt lee HTML público y no ejecuta completamente el JavaScript de la página, por lo que las SPA pueden extraerse de forma limitada. Prefiera una URL pública más estática o añada las regiones faltantes manualmente antes de generar el prompt."
    },
    {
      "question": "¿Puedo entregar la UI reconstruida con el branding del sitio de referencia?",
      "answer": "No. Use el flujo de trabajo para la estructura y jerarquía de su propio proyecto o para aprender. Reemplace logotipos, marcas registradas y activos de marca distintivos a menos que tenga permiso."
    }
  ]
};

export default translation;
