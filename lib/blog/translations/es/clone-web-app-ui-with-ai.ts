import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt para Clonar Aplicaciones Web: Copia Cualquier Interfaz de Usuario con IA",
  "description": "Prompt para clonar aplicaciones web / sitios web: convierte una URL pública en un resumen de reconstrucción más una captura de pantalla opcional para Cursor, v0, Lovable o Bolt. Gratis.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "TL;DR: ¿qué es un prompt para clonar aplicaciones web / sitios web?",
      "paragraphs": [
        "**TL;DR —** Un **clon de aplicación web** con IA (o un **prompt para clonar sitios web**) comienza convirtiendo una URL pública en un resumen de reconstrucción congelado —más una **captura de pantalla de página completa** opcional— y luego pegándolo en Cursor, GitHub Copilot, v0, Lovable o Bolt. Usa [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool) en modo **Reconstruir**. Un vago “haz que se parezca a esta aplicación” falla porque los modelos inventan tarjetas genéricas; una **URL a prompt** congela la estructura, la jerarquía y las etiquetas en su lugar. Si la captura falla, el **prompt de texto sigue funcionando**.",
        "Edita la pila tecnológica, los no-objetivos y las etiquetas antes de pegar. Descarga la captura de pantalla opcional y adjunta ambos cuando el constructor acepte imágenes. Resumen de la marca: [¿Qué es LinkToPrompt?](/blog/what-is-linktoprompt).",
        "¿Prefieres HTML y CSS estáticos? Consulta [URL a prompt de HTML y CSS](/blog/url-to-html-css-prompt). ¿Solo necesitas tokens? Consulta [Copia colores y tokens de diseño de sitios web con IA](/blog/copy-website-design-system-ai). Recortes con alcance de sección: [Copia una sección de UI de cualquier sitio web con IA](/blog/copy-ui-section-from-website-ai). Mapa de conversión de landing: [Prompt de página de aterrizaje desde una URL](/blog/landing-page-prompt-from-url)."
      ],
      "bullets": [
        "Pega una URL pública → Prompt de reconstrucción + captura de pantalla de página completa opcional",
        "Edita etiquetas, no-objetivos y la pila tecnológica antes de pegar en una herramienta de IA",
        "Coincide la jerarquía primero; pule colores y sombras después",
        "Reemplaza la marca de terceros antes de cualquier despliegue público"
      ]
    },
    {
      "heading": "¿Cómo preparas la referencia antes de generar el prompt?",
      "paragraphs": [
        "Elige primero una **sola pantalla**: inicio del panel, panel de configuración o paso de incorporación, no un producto completo. LinkToPrompt lee HTML público y no ejecuta completamente shells con mucho JS, así que elige una URL donde el texto y la estructura críticos aparezcan en el documento inicial.",
        "Después de la generación, edita el prompt: elimina elementos de navegación duplicados, corrige la nomenclatura del producto y marca las regiones opcionales. Agrega notas de viewport y la pila tecnológica (“React + Tailwind”, “HTML/CSS plano” o tu framework). Enumera explícitamente los **no-objetivos**: sin autenticación, sin API en vivo, usa datos simulados.",
        "Para fidelidad visual sin una profundidad de reconstrucción completa, pega un bloque de tokens corto de [Copia el sistema de diseño de un sitio web con IA](/blog/copy-website-design-system-ai)."
      ],
      "bullets": [
        "Una pantalla por iteración de prompt",
        "Datos simulados nombrados en el prompt",
        "No-objetivos explícitos (autenticación, facturación, administración)",
        "Markdown editado, no la salida bruta de la herramienta"
      ]
    },
    {
      "heading": "¿Cómo cambia el prompt de clonación de sitios web según la herramienta de IA?",
      "paragraphs": [
        "**Cursor:** Define los límites de los archivos (`components/sidebar.tsx`, `app/(dashboard)/page.tsx`, `lib/mock-data.ts`). Pega el bloque de reconstrucción de LinkToPrompt como `reference spec`. Coincide la jerarquía antes de pulir. Lista de verificación más completa: [Clonar un sitio web con Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Recorta a la sección hero, la cuadrícula de características y un widget; coloca los tokens de diseño en la parte superior; adjunta la captura de pantalla. Ruta dedicada: [Clonar un sitio web con v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Alimenta el lenguaje del producto —historias de usuario, campos y regiones “Screen: Settings” del HTML. Limita las bases de datos estrictamente. Comparación: [Sitio web a Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**GitHub Copilot / Claude Code / Windsurf / Gemini:** Mismo patrón de markdown congelado + captura de pantalla; consulta las guías específicas de la herramienta en Flujos de trabajo relacionados."
      ]
    },
    {
      "heading": "¿Cómo mapeas las regiones HTML a componentes?",
      "paragraphs": [
        "Lee la salida de reconstrucción como una **lista de regiones**: encabezado, puntos de referencia principales, barra lateral, tarjetas repetidas, grupos de formularios. Nombra los componentes según su función (`PricingCard`), no la profundidad del DOM. Mapea cada botón a una intención: enviar, navegar, abrir modal.",
        "Indica las dependencias de datos por región: “Los elementos de la cuadrícula de características son `{ title, description, iconName }[]` de datos simulados.” Especifica qué cadenas deben coincidir textualmente con la referencia para el control de calidad."
      ],
      "bullets": [
        "Un componente por banda visual en la referencia",
        "Interfaz de props en el primer prompt para secciones basadas en datos",
        "Notas de comportamiento para elementos no visibles en HTML estático",
        "Lista de fidelidad de cadenas para etiquetas críticas para el control de calidad"
      ]
    },
    {
      "heading": "¿Qué debes verificar antes de dar por terminado el clon?",
      "paragraphs": [
        "Compara la **arquitectura de la información**: misma cantidad de navegación principal, orden de secciones y niveles de encabezado. Busca **lógica de negocio** inventada —niveles de precios, métricas falsas, insignias de cumplimiento— y elimínala a menos que hayas añadido descargos de responsabilidad ficticios a propósito.",
        "Perfecciona las condiciones de parada con [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools). Capturas gratuitas: [Miniatura de sitio web y captura de pantalla de página de inicio gratuitas](/blog/full-page-website-screenshot-free). Entrega de App Router: [Prompt de conversión de HTML a Next.js](/blog/url-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "¿Qué flujos de trabajo relacionados se combinan con un clon de aplicación web?",
      "paragraphs": [
        "Ruta estática: [URL a prompt de HTML y CSS](/blog/url-to-html-css-prompt). Tokens: [Copia el sistema de diseño de un sitio web](/blog/copy-website-design-system-ai). Plantilla: [Plantilla de prompt para clonar aplicaciones web](/blog/web-app-clone-prompt-template). Ingeniería inversa primero: [Ingeniería inversa de un sitio web con IA](/blog/reverse-engineer-website-with-ai).",
        "Rutas de herramientas: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf o Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini), [Lovable a Next.js](/blog/lovable-to-nextjs-prompt). Más en el [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué significa aquí “clon de aplicación web” o “prompt para clonar sitios web”?",
      "answer": "Significa convertir una URL pública en un prompt de reconstrucción más una captura de pantalla de página completa opcional, y luego pegar ese resumen congelado en Cursor, Copilot, v0, Lovable o Bolt, no pedirle al modelo que navegue por el sitio en vivo sin ayuda."
    },
    {
      "question": "¿Cómo copio cualquier interfaz de usuario con IA y una captura de pantalla de página completa?",
      "answer": "Pega la URL pública en LinkToPrompt en modo Reconstruir, descarga la captura de pantalla de página completa opcional cuando aparezca, edita la pila tecnológica y los no-objetivos en el markdown, y luego pega ambos en tu herramienta de codificación de IA. Si la captura falla, continúa con el prompt de texto."
    },
    {
      "question": "¿Puedo copiar cualquier interfaz de usuario de una aplicación web pública con IA?",
      "answer": "Puedes generar un prompt de reconstrucción estructurado a partir de una URL pública y usarlo como ayuda para la especificación. LinkToPrompt solo lee HTML público; la marca distintiva, los logotipos y los activos protegidos aún requieren tus propios reemplazos a menos que tengas los derechos."
    },
    {
      "question": "¿Es legal clonar la interfaz de usuario de otro sitio?",
      "answer": "El HTML público te ayuda a describir el diseño para el aprendizaje y la creación de prototipos. Los derechos de autor, las marcas comerciales y la imagen comercial aún se aplican a los diseños distintivos. Usa los clones de forma privada para practicar o con tu marca original a menos que tengas permiso."
    },
    {
      "question": "¿Por qué mi aplicación con mucho JS se extrae mal?",
      "answer": "LinkToPrompt no ejecuta el entorno completo de JavaScript del navegador. Usa una URL de marketing estática, una página de documentación o agrega contenido manualmente para las regiones faltantes."
    },
    {
      "question": "¿Debo usar el modo Reconstruir o Diseño para un clon de aplicación web?",
      "answer": "Reconstruir para la estructura de componentes y las regiones de la pantalla; Diseño para tokens y jerarquía visual. Muchos equipos ejecutan ambos y fusionan las secciones en un prompt maestro."
    },
    {
      "question": "¿Puedo clonar a HTML y CSS planos en lugar de React?",
      "answer": "Sí. Usa la misma exportación de LinkToPrompt con un encabezado de pila de HTML y CSS estáticos. Consulta la guía de URL a prompt de HTML y CSS para plantillas de copiar y pegar."
    },
    {
      "question": "¿LinkToPrompt proporciona tanto un prompt como una captura de pantalla?",
      "answer": "Sí. Cada ejecución produce un prompt de texto listo para IA a partir de HTML público. Una captura de pantalla de página completa es opcional y se muestra junto al prompt cuando la captura tiene éxito. Si la captura de pantalla falla, el prompt de texto sigue funcionando."
    }
  ]
};

export default translation;
