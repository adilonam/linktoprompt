import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de conversión de Bolt.new a Next.js",
  "description": "Prompt de conversión de Bolt.new a Next.js: pega una URL pública de vista previa de Bolt en LinkToPrompt para obtener Markdown con IA + captura de pantalla opcional, luego estructura App Router.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: ¿qué es un prompt de conversión de Bolt.new a Next.js?",
      "paragraphs": [
        "**TL;DR —** Un **prompt de conversión de Bolt.new a Next.js** comienza pegando tu **URL pública de vista previa de Bolt** en [LinkToPrompt](https://www.linktoprompt.com/en) (o [/#tool](/#tool)). Obtienes un resumen en Markdown listo para IA de la página visible más una **captura de pantalla de página completa opcional**. Edita una línea de la pila de Next.js App Router, luego pégala en Cursor, Claude Code o Copilot para estructurar `app/layout.tsx` / `app/page.tsx`. Gratis, sin necesidad de iniciar sesión. Si la captura falla, el **prompt de texto sigue funcionando**.",
        "Esto **no** es un exportador de código fuente de Bolt. LinkToPrompt lee **HTML público**, construye el resumen con OpenAI y deja la generación de código a tu agente. Hermano con prioridad en Lovable: [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt). Reconstrucción de App Router desde cualquier URL (no una migración de constructor): [Prompt de conversión de HTML a Next.js](/blog/url-to-nextjs-prompt). Ruta de pegado dentro del constructor de Bolt: [Clonar un sitio web con Bolt.new](/blog/clone-website-con-bolt)."
      ]
    },
    {
      "heading": "¿Cuándo deberías migrar una vista previa de Bolt.new a Next.js App Router?",
      "paragraphs": [
        "Bolt es excelente para prototipos de UI rápidos. Los equipos a menudo quieren un **repositorio propio** a continuación: rutas de App Router, componentes compartidos, CI y control de despliegue en Vercel o en otro lugar. Los botones de exportación y las opciones de “descargar código” varían según el constructor y el plan; un **prompt con forma de página** congelado sigue siendo útil incluso cuando ya tienes algunos archivos generados.",
        "Usa esta ruta cuando te importe **coincidir con la vista previa en vivo de Bolt** —orden de secciones, etiquetas, CTAs y señales de diseño— dentro de una base de código Next.js nueva o existente. Omítelo si la demostración debe permanecer solo dentro de Bolt."
      ],
      "bullets": [
        "Tienes una URL pública de vista previa de Bolt.new (o un constructor similar)",
        "Quieres Next.js App Router + TypeScript + Tailwind como pila objetivo",
        "Editarás el prompt antes de pedirle a un agente que escriba archivos",
        "Aceptas que los backends, la autenticación y la lógica JS oculta están fuera del alcance"
      ]
    },
    {
      "heading": "¿Cómo conviertes una URL de Bolt.new en un prompt de conversión de Next.js?",
      "paragraphs": [
        "**1. Publica o abre la vista previa.** Usa una URL http(s) pública donde el texto importante aparezca sin necesidad de iniciar sesión. Los espacios de trabajo privados y localhost están fuera del alcance de LinkToPrompt.",
        "**2. Genera en LinkToPrompt.** Abre [/#tool](/#tool), pega la URL de vista previa de Bolt, elige **Reconstruir esta aplicación web**, establece la herramienta objetivo en **Cursor** (o **genérica**), y mantén la captura de pantalla opcional habilitada si planeas adjuntar una imagen. Genera, luego revisa si falta texto principal, si las etiquetas de navegación son incorrectas o si hay pies de página ruidosos.",
        "**3. Edita para Next.js App Router.** Antepón un bloque de pila corto nombrando `app/layout.tsx`, `app/page.tsx`, Server Components por defecto, Client Components solo para interactividad, Metadata API, TypeScript y Tailwind. Enumera los **no-objetivos**: sin autenticación, solo datos simulados, sin estadísticas o testimonios inventados.",
        "**4. Estructura en tu agente.** En Cursor, Claude Code o el modo agente de GitHub Copilot, abre un repositorio de App Router vacío (o existente). Pega el prompt limpio y adjunta la captura de pantalla cuando la herramienta acepte imágenes. Pide un plan primero —rutas, componentes, datos simulados— y luego la implementación.",
        "**5. Itera con diferencias de lista de verificación.** Compara las etiquetas de navegación y los verbos de CTA con el prompt. Responde con las discrepancias (“La cuadrícula de características tiene tres tarjetas, no cuatro”) en lugar de “hazlo más parecido”. Primero la estructura; el pulido visual en segundo lugar contra la captura de pantalla."
      ],
      "bullets": [
        "Una pantalla o landing de Bolt por cada primera pasada de App Router",
        "Markdown editado en el repositorio (por ejemplo, `reference/bolt-preview.md`)",
        "Captura de pantalla opcional; el prompt de texto es obligatorio",
        "Criterios de aceptación antes de las pasadas de pulido"
      ]
    },
    {
      "heading": "¿Cómo es una plantilla de prompt copiable de Bolt.new → Next.js?",
      "paragraphs": [
        "Después de generar y recortar la exportación de LinkToPrompt, pega un encabezado como este encima de las secciones de reconstrucción, luego @-menciona el archivo en tu agente:"
      ],
      "bullets": [
        "Objetivo: Reconstruir esta vista previa pública de Bolt como Next.js App Router + Tailwind; solo datos simulados",
        "Pila: TypeScript; `app/layout.tsx` (fuentes, CSS global, cromo); `app/page.tsx` para esta pantalla; Server Components por defecto; `'use client'` solo para menús/formularios/diálogos; Metadata API para título/descripción de este resumen",
        "No-objetivos: autenticación, pagos, APIs reales, CMS, animación pixel-perfecta, testimonios o métricas inventadas",
        "Referencia: pega las bandas de reconstrucción de LinkToPrompt (nav, hero, secciones, CTAs, footer) bajo `## Especificación de referencia`",
        "Tokens: roles de color primario/secundario y familias de fuentes si están presentes; de lo contrario, anota los desconocidos",
        "Aceptación: el orden de las secciones coincide; las cadenas H1 y CTA principal coinciden; no hay estadísticas inventadas"
      ]
    },
    {
      "heading": "¿En qué se diferencia Bolt → Next.js de Lovable → Next.js o HTML → Next.js?",
      "paragraphs": [
        "La exportación de LinkToPrompt es el mismo tipo de resumen congelado. La diferencia es **qué URL usas para empezar** y cómo enmarcas la migración. Solo hechos del proceso, sin clasificaciones."
      ],
      "table": {
        "headers": [
          "Guía",
          "URL de origen típica",
          "Solicitud principal",
          "Publicación relacionada"
        ],
        "rows": [
          [
            "Bolt.new → Next.js",
            "URL pública de vista previa / despliegue de Bolt",
            "Migrar vista previa del constructor a un repositorio de App Router de tu propiedad",
            "Esta guía"
          ],
          [
            "Lovable.dev → Next.js",
            "URL pública de vista previa de Lovable",
            "Mismo patrón de migración; redacción con prioridad en Lovable",
            "Lovable.dev a Next.js"
          ],
          [
            "HTML → Next.js (cualquier URL)",
            "Cualquier URL pública de marketing/documentación",
            "Resumen de reconstrucción de App Router desde HTML público (no específico del constructor)",
            "Prompt de conversión de HTML a Next.js"
          ],
          [
            "Clonar dentro de Bolt",
            "URL de sitio de la competencia o de referencia",
            "Permanecer en Bolt.new y reconstruir secciones allí",
            "Clonar un sitio web con Bolt.new"
          ]
        ]
      }
    },
    {
      "heading": "¿Cuáles son los límites honestos de este flujo de trabajo de conversión?",
      "paragraphs": [
        "LinkToPrompt describe la **página pública visible**. **No** exporta el código fuente del proyecto Bolt, acciones del servidor, esquemas de bases de datos o configuración propietaria del constructor. **No** ejecuta completamente shells con mucho JavaScript; las SPAs pueden extraerse de forma limitada —prefiere una URL de marketing o documentación, o añade las regiones faltantes a mano.",
        "La captura de pantalla de página completa opcional es solo una base visual. Las capturas de pantalla **no** se envían a OpenAI por LinkToPrompt; OpenAI procesa el contenido HTML extraído para el prompt de texto. LinkToPrompt no almacena URLs, prompts o capturas de pantalla en el servidor.",
        "Los derechos de autor, marcas registradas y la imagen comercial siguen siendo aplicables. Reconstruye con tu propia identidad de producto a menos que tengas derechos sobre la UI y el texto de referencia."
      ]
    },
    {
      "heading": "¿Qué flujos de trabajo relacionados se combinan con un prompt de Bolt a Next.js?",
      "paragraphs": [
        "Comienza en [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool). Hermano de Lovable: [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt). App Router desde cualquier URL: [HTML a Next.js](/blog/url-to-nextjs-prompt). Permanecer en Bolt: [Clonar con Bolt.new](/blog/clone-website-con-bolt). Hábitos de Cursor: [Clonar con Cursor](/blog/clone-website-con-cursor). Condiciones de parada de especificaciones: [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools). Más en el [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué es un prompt de conversión de Bolt.new a Next.js?",
      "answer": "Es un resumen en Markdown listo para IA de una página de vista previa pública de Bolt —generado pegando la URL en vivo en LinkToPrompt— más una captura de pantalla de página completa opcional. Pegas ese resumen en Cursor u otro agente y le pides que estructure Next.js App Router + Tailwind. No es una descarga del código fuente privado de Bolt."
    },
    {
      "question": "¿Cómo obtengo un prompt de conversión de Bolt a Next.js?",
      "answer": "Publica o abre la URL pública de vista previa de Bolt, pégala en LinkToPrompt en modo Reconstruir, copia el Markdown, antepón una línea de pila de Next.js App Router + TypeScript + Tailwind (layout.tsx, page.tsx, Server vs Client, Metadata API), luego pégala en Cursor, Claude Code o Copilot y pide un plan antes de los archivos."
    },
    {
      "question": "¿Puede LinkToPrompt exportar mi código fuente de Bolt.new?",
      "answer": "No. Obtiene HTML público y genera un prompt de texto listo para IA (más una captura de pantalla de página completa opcional). Tu agente de codificación usa ese resumen para estructurar Next.js; no recibe los archivos de proyecto privados del constructor."
    },
    {
      "question": "¿La captura de pantalla tiene que ser exitosa para convertir Bolt a Next.js?",
      "answer": "No. El prompt de texto se genera por sí solo. Adjunta la captura de pantalla de página completa cuando esté disponible para el espaciado y el peso visual; si la captura falla, continúa con el markdown y anota tú mismo las brechas visuales."
    },
    {
      "question": "¿En qué se diferencia esto de las guías de Lovable a Next.js o HTML a Next.js?",
      "answer": "Esta guía comienza con una URL de vista previa de Bolt.new y tiene como objetivo la migración de App Router. La guía de Lovable tiene prioridad en Lovable con la misma idea. La guía de HTML a Next.js es para cualquier URL de sitio web público cuando no estás migrando una vista previa específica de un constructor."
    },
    {
      "question": "¿Esto recreará la autenticación, bases de datos o rutas de API de Bolt?",
      "answer": "No. El prompt describe lo que es visible en la página pública. Enumera los no-objetivos (sin autenticación, solo datos simulados) para que el agente no invente un medio backend. Conecta datos reales en una pasada posterior."
    },
    {
      "question": "¿Esto funciona también para las vistas previas de Lovable y v0?",
      "answer": "Sí. Cualquier URL de vista previa pública se puede pegar de la misma manera. Prefiere la guía específica de Lovable cuando tu redacción y palabras clave tienen prioridad en Lovable; usa esta guía cuando Bolt.new sea la fuente."
    }
  ]
};

export default translation;
