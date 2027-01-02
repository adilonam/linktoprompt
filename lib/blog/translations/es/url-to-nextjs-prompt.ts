import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de conversión de HTML a Next.js (gratis)",
  "description": "Obtenga un prompt de conversión de HTML a Next.js desde cualquier URL pública (archivos App Router, Servidor vs Cliente, Metadatos) además de una captura de pantalla opcional de página completa. Herramienta gratuita.",
  "readingTime": "13 min",
  "sections": [
    {
      "heading": "TL;DR: ¿qué es un mensaje de conversión de HTML a Next.js desde una URL?",
      "paragraphs": [
        "**TL;DR —** Un **HTML to Next.js conversion prompt** convierte las señales HTML extraídas de una página pública en un resumen de reconstrucción Next.js App Router: tokens `app/layout.tsx`, `app/page.tsx`, servidor vs Client Components, Metadata API, Tailwind, además de una captura de pantalla opcional de página completa. Pegue la URL en [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), elija **Rebuild this web app** y/o **Copy the design**, genere, luego pregunte Cursor, v0, Claude Code, Lovable, Bolt o GitHub Copilot para el andamio App Router. Gratis, sin iniciar sesión. Si la captura de pantalla no está disponible, el **text prompt still works**.",
        "Migrar un **Lovable/Bolt/v0 preview** a App Router es una guía diferente: [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt). React + genérico Tailwind sin convenciones App Router: [URL para reaccionar y Tailwind mensaje](/blog/url-to-tailwind-react-prompt). shadcn-primer mapeo: [URL a shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "¿Cómo se escribe un mensaje de conversión de HTML a Next.js desde la URL de un sitio web?",
      "paragraphs": [
        "La mayoría de los chats de “reconstruir esto en Next.js” fallan cuando solo pegas una URL simple. El modelo inventa rutas, inventa copias y se salta los límites App Router. Una exportación LinkToPrompt congela **what the public HTML actually shows** (etiquetas de navegación, orden de encabezados, verbos CTA y señales de diseño) para que pueda asignar cada banda a `layout.tsx` / `page.tsx` / componentes enfocados en lugar de adivinar.",
        "Abra [LinkToPrompt](https://www.linktoprompt.com/en). Pegue un **public http(s) URL** donde aparece la estructura en el HTML inicial (las páginas y documentos de marketing suelen funcionar mejor que los pesados ​​shells renderizados por el cliente). Prefiera **Rebuild this web app** para el orden de las secciones y las CTA; agregue **Copy the design** cuando necesite roles de color/tipo/espaciado para expresar como tokens de tema Tailwind o variables CSS.",
        "Genere, lea las rebajas, corrija los nombres de los productos y descargue la captura de pantalla opcional de página completa. Anteponga una línea de pila: \"Next.js App Router, TypeScript, Tailwind CSS. Prefiera Server Components de forma predeterminada; agregue `'use client'` solo para interactividad. Utilice Metadata API para título/descripción\". Flujo de producto: [Cómo funciona](/how-it-works)."
      ],
      "bullets": [
        "Una URL pública/una pantalla por primer paso App Router",
        "Reconstrucción para las regiones; Diseño para tokens que asigna a Tailwind/`@theme`",
        "Nombre `app/layout.tsx`, `app/page.tsx` y archivos de componentes en el encabezado de la pila",
        "Adjunte la captura de pantalla de página completa cuando la herramienta acepte imágenes."
      ]
    },
    {
      "heading": "¿Qué debería pedirle al agente codificador un mensaje de conversión de HTML a Next.js?",
      "paragraphs": [
        "Después de tener el resumen LinkToPrompt, dígale al agente codificador qué piezas App Router producir. Mantenga la pregunta **architecture-shaped** (límites de archivos y reglas de representación), no afirmaciones de productos inventadas.",
        "Un encabezado práctico se ve así: raíz `app/layout.tsx` (fuentes, CSS global, Chrome compartido), `app/page.tsx` para la pantalla, Server Components de forma predeterminada, Client Components solo para menús/formularios/diálogos y `export const metadata` (o `generateMetadata`) alineado con el título/descripción de la página en el resumen. Asigne roles de color/tipo/espaciado del modo de diseño a utilidades Tailwind o tokens de tema antes de pulir.",
        "Para hábitos de archivo Cursor: [Clone un sitio web con Cursor](/blog/clone-website-with-cursor). Para exportar v0 → Next.js: [Clonar un sitio web con v0](/blog/clone-website-with-v0). Condiciones de parada de especificaciones: [Ingeniería rápida para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = shell compartido; `page.tsx` = composición de esta pantalla",
        "Server Components predeterminado; Client Components solo para interactividad",
        "Metadata API para título/descripción del resumen congelado",
        "Sólo datos simulados; sin autenticación ni API activas en el primer paso"
      ]
    },
    {
      "heading": "Solicitud de conversión de HTML a Next.js (plantilla de copiar y pegar)",
      "paragraphs": [
        "Úselo como **HTML to Next.js conversion prompt** reutilizable después de limpiar la exportación LinkToPrompt. Pegue el bloque en Cursor, Claude Code, GitHub Copilot, v0, Lovable o Bolt, luego adjunte la captura de pantalla opcional de página completa cuando la herramienta acepte imágenes.",
        "**Goal**: convierte la pantalla de referencia en una demostración Next.js App Router con datos simulados. Haga coincidir el orden de las secciones y las etiquetas de CTA principales de la especificación de referencia. No invente precios, testimonios, calificaciones, métricas o premios.",
        "**Reference spec**: pegue aquí la rebaja de reconstrucción LinkToPrompt limpia (y el diseño opcional). Trátelo como normativo para etiquetas, jerarquía y verbos de CTA.",
        "**Visual reference**: si se adjunta una captura de pantalla de página completa, úsela solo para espaciado, alineación y peso visual. Prefiera cadenas de texto de rebajas cuando no estén de acuerdo con las conjeturas de OCR.",
        "**Stack** — Next.js App Router, TypeScript, Tailwind CSS. Root `app/layout.tsx` para fuentes, CSS global y Chrome compartido. `app/page.tsx` para esta pantalla. Prefiera Server Components de forma predeterminada; agregue `'use client'` solo para menús, formularios, cuadros de diálogo u otra interactividad. Utilice `next/image` para imágenes y `next/link` para navegación interna. Asigne roles de color/tipo/espaciado en modo de diseño a utilidades Tailwind o tokens de tema.",
        "**Metadata**: agregue `export const metadata` (o `generateMetadata`) para que el título/descripción coincida con el resumen congelado. No invente afirmaciones de SEO que no estén en el aviso.",
        "**Non-goals**: sin autenticación, sin API activas, sin pagos, sin copiar logotipos de terceros ni marcas denominativas registradas en la interfaz de usuario.",
        "**Process** — (1) Delinear archivos y componentes, (2) implementar la estructura `layout.tsx` / `page.tsx` y copiar, (3) conectar `next/link` + `next/image`, (4) alinear el espaciado con la captura de pantalla si está presente, (5) detener y resumir las discrepancias con la lista de aceptación.",
        "**Acceptance checklist**: las etiquetas de navegación principales coinciden con la especificación; el héroe H1 y el CTA principal coinciden con las especificaciones; recuento de secciones y coincidencia de orden; Server Components de forma predeterminada con islas de Cliente solo cuando sea necesario; sin estadísticas ni testimonios inventados; Marca propia únicamente."
      ],
      "bullets": [
        "Pegue la reducción LinkToPrompt en Especificaciones de referencia antes de solicitar archivos",
        "Nombre `app/layout.tsx`, `app/page.tsx`, `next/image` y `next/link` en el encabezado de la pila",
        "Primero la estructura, luego el pulido visual.",
        "Una URL pública/una pantalla por cada primer pase de conversión"
      ]
    },
    {
      "heading": "¿Cómo se ejecuta la conversión en tres breves pasos?",
      "paragraphs": [
        "**1. Freeze the page.** Genere una exportación de reconstrucción (+ diseño opcional) desde una URL pública en [LinkToPrompt](https://www.linktoprompt.com/en), edite los nombres de los productos y descargue la captura de pantalla si está disponible.",
        "**2. Paste the template.** Coloque el bloque copiar y pegar de arriba en su herramienta de codificación, inserte la rebaja limpia en Especificaciones de referencia y adjunte la captura de pantalla cuando la herramienta acepte imágenes.",
        "**3. Check acceptance.** Confirme las etiquetas de navegación, H1, los verbos CTA y el orden de las secciones con el mensaje antes de cualquier paso de pulido. Amplíe las condiciones de parada con [Ingeniería rápida para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Prompt de conversión de HTML a Next.js frente a Lovable.dev a Next.js: ¿qué guía?",
      "paragraphs": [
        "Si buscó un **HTML to Next.js conversion prompt**, esta página es el punto de partida correcto: pegue **any public website URL** en [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)), congele el HTML público en un resumen de reconstrucción (+ captura de pantalla opcional de página completa), luego solicite a su agente de codificación un App Router andamio (`layout.tsx`, `page.tsx`, Servidor vs Client Components, Metadata API).",
        "Si buscó una ruta **Lovable.dev to Next.js conversion prompt** (o una vista previa Bolt/v0 → App Router), utilice las guías de migración dedicadas: [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt) y [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt). Estos comienzan desde un **builder preview URL** que ya publicaste; esta guía comienza desde una URL pública normal de marketing/documentos/producto que no es una exportación Lovable/Bolt/v0.",
        "En ambos casos, LinkToPrompt solo lee **public HTML**, crea el mensaje de texto con OpenAI y puede mostrar una captura de pantalla opcional que se envía **not** a OpenAI. ¿Quedarse primero dentro del constructor? Consulte [Sitio web al mensaje Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Cualquier URL HTML pública → esta guía de solicitud de conversión de HTML a Next.js",
        "Lovable/Bolt/v0 URL de vista previa → guías Lovable o Bolt a Next.js",
        "Misma herramienta LinkToPrompt en cualquier sentido: pegar URL → mensaje (+ captura de pantalla opcional)",
        "Gratis, sin iniciar sesión; El mensaje de texto aún funciona si falla la captura de pantalla"
      ]
    },
    {
      "heading": "¿Cómo cambia el mensaje HTML/CSS vs React + Tailwind vs Next.js App Router?",
      "paragraphs": [
        "La exportación LinkToPrompt es el mismo informe congelado. La diferencia es tu **stack header and file map**. La siguiente tabla enumera **architecture facts only**: sin clasificaciones, puntos de referencia ni afirmaciones de rendimiento inventadas."
      ],
      "table": {
        "headers": [
          "Pila de objetivos",
          "Enfoque típico de archivo/salida",
          "Lo que debe enfatizar el mensaje",
          "Guía LinkToPrompt relacionada"
        ],
        "rows": [
          [
            "HTML estático y CSS",
            "Marcado de una sola página + hoja de estilo",
            "Puntos de referencia, denominación de clases, sin tiempo de ejecución del marco",
            "Solicitud de URL a HTML y CSS"
          ],
          [
            "Reaccionar + Tailwind (genérico)",
            "Componentes + clases de utilidad",
            "Árbol de componentes, accesorios, datos simulados; independiente del marco",
            "URL para reaccionar y mensaje Tailwind"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, división servidor/cliente, metadatos",
            "Segmento de ruta, valores predeterminados de RSC, metadatos, tokens Tailwind",
            "Esta guía (solicitud de conversión de HTML a Next.js)"
          ],
          [
            "Lovable/Bolt/v0 vista previa → Next.js",
            "Migrar una URL de vista previa del constructor a App Router",
            "URL de vista previa pública como fuente; luego App Router andamio",
            "Lovable.dev a Next.js"
          ]
        ]
      }
    },
    {
      "heading": "¿Cuándo debería adjuntar la captura de pantalla opcional de página completa?",
      "paragraphs": [
        "Bloqueos de texto **labels, hierarchy, and token roles**. Una captura de pantalla de página completa bloquea **visual weight**: aireado versus denso, ancho fijo versus fluido, recorte de héroe, densidad de tarjeta. Adjunte la imagen cuando la herramienta de codificación acepte entrada multimodal.",
        "**Cursor / Claude Code / GitHub Copilot:** Guarde `references/page-spec.md` y `references/page.png`, @-mencione ambos, requiera rutas de archivo App Router y utilidades Tailwind, y verificaciones de aceptación con etiquetas de aviso.",
        "**v0 / Lovable / Bolt:** Pegue una línea de pila corta + bloque de Reconstrucción/Diseño recortado; adjunte la imagen; Solicite una pantalla. Si la captura falla, continúe con el mensaje de texto: LinkToPrompt nunca bloquea la generación si la captura de pantalla se realiza correctamente.",
        "Las capturas de pantalla se capturan a través de un servidor proxy para mostrarlas y descargarlas; son **not** enviados a OpenAI por LinkToPrompt. Notas de emparejamiento: [Captura de pantalla para solicitar reconstrucciones del sitio web](/blog/screenshot-to-prompt-website-rebuild). Opciones de captura gratuitas: [Miniatura del sitio web y captura de pantalla de la página de inicio](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "¿Cuáles son los límites de la extracción de URL basada en HTML?",
      "paragraphs": [
        "LinkToPrompt lee solo **public HTML** y no ejecuta completamente las páginas pesadas JavaScript. Los SPA, las aplicaciones de pago y los paneles de control de solo inicio de sesión pueden extraerse ligeramente; prefiera una URL de marketing estática o agregue las regiones que faltan manualmente antes de solicitar archivos App Router.",
        "OpenAI procesa el contenido HTML extraído para generar el mensaje de texto. Las capturas de pantalla opcionales son solo para visualización/descarga y no se envían a OpenAI por LinkToPrompt. El producto no almacena URL, mensajes ni capturas de pantalla en el lado del servidor. La generación tiene una velocidad limitada por IP.",
        "¿Necesita primitivas shadcn además de App Router? Consulte [URL a shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). ¿Prefieres un árbol React genérico sin nombrar rutas Next.js? Consulte [URL para reaccionar y Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "¿Qué flujos de trabajo relacionados se combinan con este mensaje de conversión?",
      "paragraphs": [
        "Comience en [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Tour del producto: [Cómo funciona](/how-it-works). Vista previa del generador → App Router: [Lovable a Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new a Next.js](/blog/bolt-to-nextjs-prompt). Constructores de destino: [Solicitud de página de destino desde una URL](/blog/landing-page-prompt-from-url). Cursor: [Clonar con Cursor](/blog/clone-website-with-cursor). Más información sobre el [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué es un mensaje de conversión de HTML a Next.js?",
      "answer": "Es un resumen de reconstrucción estructurado, generalmente iniciado desde una URL pública a través de LinkToPrompt, que solicita a una herramienta de codificación de IA un andamio Next.js App Router (layout.tsx, page.tsx, Server vs Client Components, Metadata API, Tailwind) basado en HTML público extraído, además de una captura de pantalla opcional de página completa."
    },
    {
      "question": "¿Cómo convierto la URL de un sitio web en un mensaje Next.js App Router?",
      "answer": "Pegue una URL pública en LinkToPrompt, genere un mensaje de reconstrucción y/o diseño más una captura de pantalla opcional de página completa, anteponga una línea de pila Next.js App Router + TypeScript + Tailwind (layout.tsx, page.tsx, Server vs Client Components, Metadata API), luego péguela en Cursor, v0, Claude Code, Lovable, Bolt o GitHub Copilot."
    },
    {
      "question": "¿Qué es LinkToPrompt?",
      "answer": "LinkToPrompt es una herramienta web gratuita que convierte la URL de cualquier sitio web público en un mensaje de texto listo para IA (que a menudo incluye detalles estructurados del sistema de diseño) además de una captura de pantalla opcional de página completa. No es necesario iniciar sesión y no almacena URL, mensajes ni capturas de pantalla en el lado del servidor."
    },
    {
      "question": "¿En qué se diferencia esto de las guías Lovable a Next.js o React + Tailwind?",
      "answer": "Esta guía comienza desde la URL de cualquier sitio web público y se dirige a las convenciones Next.js App Router (un mensaje de conversión de HTML a Next.js). La guía de Lovable a Next.js es específicamente para migrar una URL de vista previa de Lovable/Bolt/v0. La guía React + Tailwind se mantiene independiente del marco en cuanto a enrutamiento y metadatos."
    },
    {
      "question": "Busqué un mensaje de conversión de Lovable.dev a Next.js. ¿Es esta la página correcta?",
      "answer": "Utilice esta página para obtener un mensaje de conversión de HTML a Next.js desde la URL de cualquier sitio web público. Para obtener una URL de vista previa de Lovable.dev (o Bolt/v0) que ya haya publicado, utilice las guías dedicadas de Lovable a Next.js o de Bolt a Next.js. Ambos flujos de trabajo comienzan en LinkToPrompt en la herramienta de la página de inicio."
    },
    {
      "question": "¿Necesito la captura de pantalla de página completa para una reconstrucción Next.js?",
      "answer": "No. El mensaje de texto se genera por sí solo a partir de HTML público. La captura de pantalla opcional ayuda con el espaciado y el peso visual. Si la captura falla, continúe con el mensaje de texto."
    },
    {
      "question": "¿Debo usar Reconstruir o Copiar el diseño para Next.js App Router?",
      "answer": "Utilice Reconstruir para el orden de las secciones, los puntos de referencia y las CTA que asignará a archivos de páginas y componentes. Utilice Copiar el diseño para las funciones de color, tipo y espaciado que asignará a tokens de tema Tailwind o variables CSS. Muchos equipos fusionan ambos en un solo archivo de referencia."
    },
    {
      "question": "¿Funcionará esto en un SPA con mucho JavaScript?",
      "answer": "LinkToPrompt lee HTML público y no ejecuta completamente la página JavaScript, por lo que los SPA pueden extraer poco. Prefiere una URL pública más estática o agrega las regiones que faltan manualmente antes de que se te solicite."
    },
    {
      "question": "¿Puedo enviar la interfaz de usuario reconstruida con la marca del sitio de referencia?",
      "answer": "No. Utilice el flujo de trabajo para estructurar y jerarquía para su propio proyecto o para aprender. Reemplace logotipos, marcas comerciales y elementos distintivos de la marca a menos que tenga permiso."
    },
    {
      "question": "¿Qué debe incluir una solicitud de conversión de HTML a Next.js?",
      "answer": "Un encabezado de pila App Router claro (layout.tsx, page.tsx, Server vs Client Components, Metadata API), expectativas de siguiente/imagen y siguiente/enlace, Tailwind o mapeo de token de tema, no objetivos (sin API de autenticación/en vivo), la rebaja de referencia LinkToPrompt limpia y una lista de verificación de aceptación vinculada a las etiquetas en ese informe."
    },
    {
      "question": "¿Debo usar next/image y next/link en la primera pasada de conversión?",
      "answer": "Sí, cuando la herramienta de codificación genera un andamio App Router real. Solicite next/image para activos de mapa de bits y next/link para rutas internas, de modo que la primera pasada siga las convenciones Next.js en lugar de etiquetas img/a sin formato, a menos que esté creando intencionalmente un prototipo de HTML estático únicamente."
    },
    {
      "question": "¿En qué se diferencia la plantilla de copiar y pegar de simplemente pegar una URL en Cursor?",
      "answer": "Una URL desnuda deja al modelo inventar rutas y copiar. La plantilla congela etiquetas HTML públicas de LinkToPrompt, nombra archivos App Router y establece controles de aceptación para que el agente reconstruya una pantalla en lugar de adivinar una aplicación de varias páginas."
    }
  ]
};

export default translation;
