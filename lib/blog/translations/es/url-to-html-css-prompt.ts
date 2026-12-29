import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "URL a Prompt de HTML y CSS: Convierte Cualquier Sitio Web en Código Estático Limpio (+ Captura de Pantalla)",
  "description": "Convierte cualquier URL pública de sitio web en un prompt AI de HTML y CSS limpio más una captura de pantalla opcional de página completa: marcado semántico, propiedades CSS personalizadas y diseño responsivo para ChatGPT, Claude, Cursor o cualquier agente de codificación.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Respuesta corta: URL → prompt limpio de HTML y CSS (+ captura de pantalla)",
      "paragraphs": [
        "Para convertir una **URL pública de sitio web en HTML y CSS limpio** con IA, pega la URL en [LinkToPrompt](https://www.linktoprompt.com/) (o [la herramienta en la página principal](/#tool)). Obtienes un **prompt de texto listo para IA** que congela la estructura, etiquetas y señales de diseño del HTML público, además de una **captura de pantalla opcional de página completa**. Pega ambos en ChatGPT, Claude, Cursor o cualquier agente de codificación y pide **HTML semántico + CSS plano**, no una pila de frameworks, a menos que lo quieras deliberadamente.",
        "Usa **Rebuild this web app** cuando necesites el orden de secciones, puntos de referencia y CTAs. Usa **Copy the design** cuando principalmente necesites colores, roles tipográficos y espaciado para expresar como propiedades CSS personalizadas. Si la captura de pantalla no está disponible, el **prompt de texto sigue funcionando**.",
        "¿Prefieres React + Tailwind? Consulta [Website URL to React & Tailwind](/blog/url-to-tailwind-react-prompt). ¿Moviendo una vista previa de constructor a App Router? Consulta [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt). Conceptos básicos de extracción: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt). Tokens de diseño: [Copy website colors and fonts with AI](/blog/copy-website-design-system-ai). Emparejamiento visual: [Screenshot to prompt for website rebuilds](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Por qué “convertir este sitio a HTML/CSS” falla sin un brief congelado",
      "paragraphs": [
        "La mayoría de los modelos de chat no pueden rastrear confiablemente una página en vivo durante una conversación. Una URL sola o “clona esta página en HTML y CSS” produce cuadrículas genéricas, estadísticas inventadas y marcado que ignora la jerarquía de referencia. Una exportación de LinkToPrompt congela **lo que el HTML público realmente muestra**: etiquetas de navegación, orden de encabezados, verbos de botones, para que tu línea de stack (“un archivo HTML + un archivo CSS, sin framework”) tenga algo concreto a qué mapear.",
        "La captura de pantalla opcional de página completa ancla el peso visual: denso vs aireado, ancho fijo vs fluido, recorte del héroe. Combina texto (etiquetas y jerarquía) con imagen (espaciado y apariencia). Cómo funciona LinkToPrompt de principio a fin: [How it works](/how-it-works).",
        "Límites honestos: LinkToPrompt lee solo **HTML público** y no ejecuta completamente apps con mucho JavaScript; no almacena URLs, prompts ni capturas en el servidor; OpenAI procesa el contenido extraído para el prompt de texto; las capturas no se envían a OpenAI por LinkToPrompt."
      ],
      "bullets": [
        "Una URL pública / una pantalla por primera pasada de HTML y CSS",
        "Markdown editado de LinkToPrompt como evidencia; tu stack arriba",
        "Captura de pantalla opcional de página completa para espaciado y peso visual",
        "Reemplaza logos de terceros, marcas registradas y branding distintivo antes de publicar"
      ]
    },
    {
      "heading": "Paso a paso: URL pública → prompt de HTML y CSS + captura de pantalla",
      "paragraphs": [
        "**1. Elige una pantalla pública.** Prefiere una URL de marketing, documentación o landing donde encabezados y CTAs aparezcan en el HTML inicial. Las shells con renderizado pesado del cliente pueden extraer poco.",
        "**2. Genera en LinkToPrompt.** Abre [/#tool](/#tool). Modo: **Rebuild this web app** para regiones y CTAs, y/o **Copy the design** para roles de color/tipografía que expresarás como variables CSS. Destino: **ChatGPT**, **Claude**, **Cursor** o **genérico**. Mantén habilitada la captura de pantalla opcional.",
        "**3. Edita en un brief estático de HTML y CSS.** Añade líneas de stack: “Archivo único `index.html` + `styles.css`. Puntos de referencia semánticos (`header`, `main`, `nav`, `section`, `footer`). Propiedades CSS personalizadas para colores y tipografía. CSS Grid / Flexbox responsivo. Sin React, sin Tailwind a menos que lo pida.” Lista **no objetivos** (sin autenticación, solo copia simulada). Descarga la captura cuando aparezca.",
        "**4. Pega en tu herramienta de IA.** Adjunta la captura cuando la herramienta acepte imágenes. Pide primero un esquema corto de puntos de referencia, luego marcado y CSS. Itera con listas de verificación (“cadena H1 coincide con prompt,” “verbo CTA principal sin cambios,” “`--color-primary` usado en lugar de hex crudo en componentes”) en lugar de “hazlo más bonito.”"
      ]
    },
    {
      "heading": "Plantillas de prompt para copiar y pegar de HTML y CSS",
      "paragraphs": [
        "Después de generar y limpiar la exportación de LinkToPrompt, añade uno de estos encabezados de stack para que el modelo se mantenga en HTML/CSS plano:"
      ],
      "bullets": [
        "Página estática única: “Reconstruye esta pantalla como HTML5 semántico + un archivo CSS externo. Usa propiedades CSS personalizadas para colores, tipografía, radios y espaciado. Diseño con Flexbox y CSS Grid. Media queries mobile-first. Sin frameworks, sin estilos inline salvo donde sea inevitable.”",
        "Tokens de diseño primero: “Del bloque en modo Diseño abajo, genera una tabla de propiedades personalizadas `:root` (colores claro/oscuro si hay, escala tipográfica, escala de espaciado, radios). Luego implementa las secciones Rebuild usando solo esas variables.”",
        "Recorte de sección: “Implementa solo el héroe (o nav / precios / footer) como un fragmento HTML autocontenido + CSS con alcance. Coincide las cadenas de etiquetas del prompt. Deja otras regiones como comentarios HTML.”",
        "Pasada de QA: “Difiere contra el prompt de referencia: mismo orden de puntos de referencia, mismo verbo CTA principal, sin testimonios o métricas inventadas. Lista las discrepancias antes de cambiar CSS.”"
      ]
    },
    {
      "heading": "HTML semántico + propiedades CSS personalizadas + grid responsivo",
      "paragraphs": [
        "Pide **puntos de referencia primero**: `header` / `nav`, `main` con `section`s ordenadas, y `footer`. Los encabezados deben seguir un esquema real (`h1` una vez, luego `h2`/`h3`) que coincida con el orden de secciones de LinkToPrompt, no un montón de `div`s con clases que parecen semánticas.",
        "Mapea la salida en modo Diseño a **propiedades CSS personalizadas**: `--color-primary`, `--color-on-primary`, `--color-surface`, `--font-display`, `--font-body`, `--space-section`, `--radius-md`. El bloque de sistema de diseño de LinkToPrompt suele incluir visión general (personalidad de marca, audiencia, estilo), tokens de color claro/oscuro, roles tipográficos, diseño/espaciado, elevación, formas, movimiento, voz y notas de componentes; usa eso como fuente de verdad para `:root`, luego referencia variables en reglas de componentes.",
        "Para el diseño, prefiere **una receta de grid o flex por banda** (división del héroe, cuadrícula de características, fila de precios) en lugar de posicionamiento absoluto. Requiere un plan de puntos de quiebre mobile-first (ej. columna única → multi columna a `48rem`) y declara que las imágenes decorativas son marcadores con `alt` significativo o `alt=\"\"` cuando son decorativas.",
        "Notas sobre profundidad y fidelidad de tokens: [Copy website colors and fonts with AI](/blog/copy-website-design-system-ai). Verificaciones visuales de espaciado: [Screenshot to prompt](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Cuándo usar HTML/CSS plano vs. Tailwind/React",
      "paragraphs": [
        "**Elige HTML y CSS plano** cuando quieras un entregable estático portátil, un ejemplo didáctico, un boceto de diseño para email, un prototipo para entrega sin bundler o una base limpia antes de introducir un framework. El brief de LinkToPrompt permanece igual; solo cambia el encabezado del stack.",
        "**Elige React + Tailwind** cuando necesites componentes reutilizables, enrutamiento con App Router, tokens de sistema de diseño en una configuración de tema o entrega en flujos de trabajo Cursor/v0/Lovable/Bolt que esperan JSX. Usa la guía complementaria [URL to React & Tailwind prompt](/blog/url-to-tailwind-react-prompt) y mantén la misma captura + exportaciones Rebuild/Design.",
        "Muchos equipos generan **una vez** en LinkToPrompt y luego bifurcan: HTML/CSS para un spike estático, React/Tailwind para el repositorio del producto. No ejecutes dos hilos de chat contradictorios contra la URL en vivo; reutiliza el markdown congelado."
      ]
    },
    {
      "heading": "Combina el prompt de texto con la captura de pantalla",
      "paragraphs": [
        "**ChatGPT / Claude:** Pega el markdown limpio; adjunta la captura de pantalla de página completa si el chat soporta imágenes. Pide esquema de puntos de referencia → HTML → CSS, y prohíbe estadísticas o testimonios inventados.",
        "**Cursor:** Guarda `references/page-spec.md` y `references/page.png`, menciona ambos con @, exige HTML semántico + variables CSS, y chequeos de aceptación contra etiquetas del prompt.",
        "**Cualquier agente:** Comienza con “solo HTML y CSS estático” en la primera línea. Si luego cambias a Tailwind/React, inicia un nuevo hilo desde el mismo archivo LinkToPrompt en lugar de mutar los archivos estáticos en el lugar.",
        "Flujo de producto de punta a punta: [How it works](/how-it-works). Abre [LinkToPrompt](https://www.linktoprompt.com/) o [/#tool](/#tool) para generar un prompt de HTML y CSS ahora."
      ]
    },
    {
      "heading": "Advertencias antes de publicar",
      "paragraphs": [
        "La extracción es **solo HTML público** — las SPAs y apps autenticadas pueden producir briefs escasos; añade regiones faltantes manualmente. Siempre **reemplaza copias y branding de terceros** antes de cualquier despliegue público. La **captura de pantalla es opcional**; nunca bloquees por fallo en la captura.",
        "No inventes testimonios, métricas ni premios. Prefiere regenerar desde LinkToPrompt cuando la referencia en vivo cambie en lugar de acumular turnos de chat contradictorios. Relacionados: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt), [Copy website design system](/blog/copy-website-design-system-ai), [React & Tailwind path](/blog/url-to-tailwind-react-prompt)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Cómo convierto una URL de sitio web en HTML y CSS limpio con IA?",
      "answer": "Pega una URL pública en LinkToPrompt, genera un prompt Rebuild y/o Design más una captura de pantalla opcional de página completa, añade un stack estático de HTML + CSS (puntos de referencia semánticos, propiedades CSS personalizadas, Grid/Flexbox responsivo), luego pégalo en ChatGPT, Claude, Cursor u otro agente de codificación y itera con listas de verificación de etiquetas."
    },
    {
      "question": "¿Qué es un prompt de URL a HTML y CSS?",
      "answer": "Es un brief congelado y editable derivado del HTML de una página pública — estructura, etiquetas y señales de diseño — más una captura de pantalla opcional de página completa, escrito para que una IA pueda reconstruir la pantalla como HTML semántico y CSS plano en lugar de adivinar a partir de un enlace solo."
    },
    {
      "question": "¿Debo usar Rebuild o Copy the design para HTML/CSS?",
      "answer": "Usa Rebuild para el orden de secciones, puntos de referencia y CTAs. Usa Copy the design para colores, roles tipográficos, espaciado y tokens relacionados que mapearás a propiedades CSS personalizadas. Muchos equipos combinan ambos en un solo archivo de referencia."
    },
    {
      "question": "¿Cuándo debo usar HTML/CSS plano en lugar de React y Tailwind?",
      "answer": "Usa HTML/CSS plano para prototipos estáticos, ejemplos didácticos o entregas sin framework. Usa React + Tailwind cuando necesites componentes, enrutamiento o flujos de trabajo de constructor que esperan JSX. La misma exportación de LinkToPrompt puede alimentar cualquiera de las dos rutas con un encabezado de stack diferente."
    },
    {
      "question": "¿Necesito la captura de pantalla de página completa para generar HTML y CSS?",
      "answer": "No. El prompt de texto se genera solo a partir del HTML público. La captura opcional ayuda con el espaciado y peso visual. Si falla la captura, continúa con el prompt de texto."
    },
    {
      "question": "¿Funcionará esto en una SPA con mucho JavaScript?",
      "answer": "LinkToPrompt lee HTML público y no ejecuta completamente el JavaScript de la página, por lo que las SPAs pueden extraer poco. Prefiere una URL pública más estática o añade regiones faltantes manualmente antes de generar el prompt."
    },
    {
      "question": "¿Puedo publicar la página reconstruida con el branding del sitio de referencia?",
      "answer": "No. Usa el flujo para estructura y jerarquía para tu propio proyecto o para aprendizaje. Reemplaza logos, marcas registradas y activos de marca distintivos a menos que tengas permiso."
    },
    {
      "question": "¿LinkToPrompt almacena mi URL o el prompt generado de HTML/CSS?",
      "answer": "No. LinkToPrompt está diseñado para no almacenar URLs, prompts ni capturas en el servidor. Guarda el markdown y cualquier captura en tu propio proyecto."
    }
  ]
};

export default translation;
