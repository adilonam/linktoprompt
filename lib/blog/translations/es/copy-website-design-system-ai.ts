import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Copia los colores, fuentes y tokens de diseño de un sitio web con IA (+ Captura de pantalla)",
  "description": "Convierte cualquier URL pública en un prompt estructurado de sistema de diseño de IA: visión general, tokens de color claros/oscuros, tipografía, espaciado, elevación, formas, movimiento, voz y notas de componentes, además de una captura de pantalla opcional de página completa para variables de Tailwind o CSS.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Respuesta corta: copia los colores, fuentes y tokens de diseño de un sitio web desde una URL",
      "paragraphs": [
        "Para **copiar el sistema de diseño de un sitio web con IA**, pega una URL pública en [LinkToPrompt](https://www.linktoprompt.com/) (o [/#tool](/#tool)) en modo **Copiar el diseño**. Obtienes un prompt listo para IA con un **bloque de sistema de diseño estructurado**: visión general (personalidad de la marca, audiencia, estilo de diseño), **tokens de color claros y oscuros**, roles de tipografía, diseño/espaciado, elevación, formas, movimiento, voz y notas de componentes, además de una **captura de pantalla opcional de página completa** para anclaje visual. Las capturas de pantalla por sí solas ocultan los roles de los tokens detrás de la iluminación y la compresión; el prompt de texto congela los candidatos de tokens editables antes de que Tailwind o las variables de CSS los implementen.",
        "Si la captura de pantalla no está disponible, el **prompt de texto aún funciona**. La extracción lee HTML público y pistas de estilo disponibles sin ejecución completa del navegador; trata la salida como un **archivo de tokens en borrador**, no como pautas de marca autorizadas del propietario del sitio.",
        "¿Necesitas marcado estático en lugar de solo tokens? Consulta [URL a HTML y CSS prompt](/blog/url-to-html-css-prompt). Para reconstrucciones de estructura, combina con [Clon de aplicación web: copia cualquier UI con IA](/blog/clone-web-app-ui-with-ai) o [prompts de página de destino](/blog/rebuild-landing-page-prompt). Lista de verificación de especificaciones: [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Lo que realmente produce el modo Diseño de LinkToPrompt",
      "paragraphs": [
        "El modo Diseño solicita al modelo un único prompt listo para pegar que es principalmente una **especificación técnica del sistema de diseño** basada en señales extraídas del sitio (colores CSS, fuentes, encabezados, diseño, texto). Cuando el HTML estático tiene CSS limitado, aún deriva tokens coherentes listos para producción a partir de las pistas disponibles: color-tema, estado de ánimo de la marca, pistas de tipografía, sin inventar afirmaciones de producto falsas, estadísticas o testimonios.",
        "El bloque estructurado típicamente incluye:"
      ],
      "bullets": [
        "Visión general — personalidad de la marca, audiencia objetivo, estilo de diseño",
        "Colores — notas breves de paleta más tablas de tokens claros y oscuros (primarios, superficies, sobre-superficie, contorno, inverso y roles relacionados)",
        "Tipografía — notas de combinación de fuentes más roles como tamaño de exhibición, encabezado, título, cuerpo, etiqueta y mono con familia, tamaño, peso, altura de línea y espaciado de letras",
        "Diseño y espaciado — notas de contenedor/rejilla más una escala de espaciado (gutter, padding de tarjeta, sección, margen de página)",
        "Elevación y profundidad — lenguaje de sombra/elevación para superficies, tarjetas y superposiciones",
        "Formas — pasos de radio (pequeño a completo)",
        "Movimiento — tokens de micro-interacción (duración, retraso, suavizado)",
        "Voz y estrategia de contenido — tono, patrones de capitalización y etiquetas de acción",
        "Componentes — nav, héroe, botones, entradas, tarjetas, formularios, pie de página y similares con notas de estilo concretas"
      ]
    },
    {
      "heading": "Del bloque de sistema de diseño a una tabla de tokens",
      "paragraphs": [
        "Abre el markdown del modo Diseño y mapea los valores en **nombres semánticos** que posees: `color-primary`, `color-text-muted`, `surface-elevated`, `radius-card`, `font-display`, `font-body`. Prefiere nombres de roles sobre hexadecimales crudos.",
        "Usa el yaml de tipografía como un **punto de partida**. Si un tamaño es incierto, anota “inferir solo de la jerarquía h1/h2; no inventar una escala modular completa.”",
        "Pide al modelo que **implemente primero los tokens, los componentes después**—previene márgenes únicos en cada sección. Para reconstrucciones estructurales que deben coincidir con el diseño, continúa con [Clonar una UI de aplicación web con IA](/blog/clone-web-app-ui-with-ai) o [reconstruir prompts de página de destino](/blog/rebuild-landing-page-prompt)."
      ]
    },
    {
      "heading": "Solicitando Tailwind, variables CSS o HTML/CSS plano",
      "paragraphs": [
        "Pide al agente que produzca extensiones `tailwind.config` / `@theme` **o** una tabla `:root` de `globals.css` **proveniente del bloque de Diseño**. Requiere que las utilidades y reglas de componentes hagan referencia a variables, no a literales hexadecimales dispersos.",
        "¿Construyendo una página estática? Apunta la misma exportación de Diseño a [URL a HTML y CSS prompt](/blog/url-to-html-css-prompt) y requiere propiedades CSS personalizadas para cada color y rol de tipo.",
        "Incluye **notas de contraste**: “el primario sobre blanco debe cumplir con WCAG AA para texto del cuerpo; si no, oscurecer el primario en los tokens.” Los modelos rara vez verifican el contraste a menos que se les pida.",
        "Al comenzar desde cualquier URL, [Convierte un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt) explica la selección de modo. Transferencias de constructor: [sitio web a Lovable, Bolt o v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Superficies, estados y componentes claros/oscuros",
      "paragraphs": [
        "La sección de color de LinkToPrompt comúnmente incluye tablas de roles **tanto claros como oscuros**. Si solo necesitas claro para v1, dilo explícitamente; de lo contrario, pide al agente que conecte `prefers-color-scheme` o un tema oscuro basado en clases a partir de los tokens oscuros.",
        "La percepción de la marca vive en **estados de interacción**. Amplía el prompt con estilos de hover, anillo de enfoque, opacidad deshabilitada y error utilizando tokens semánticos (`color-danger`, `ring-danger`) en lugar de rojos codificados.",
        "Separa **patrones** de **piel de marca**: solicita nombres de componentes neutrales (`MarketingHero`, `PricingTable`) y tus propios colores de marca a menos que tengas derechos para clonar la marca de referencia. Documenta lo que intencionalmente no copiaste."
      ]
    },
    {
      "heading": "Combina el prompt de diseño con la captura de pantalla",
      "paragraphs": [
        "Descarga la captura de pantalla opcional de página completa cuando aparezca y adjúntala junto al markdown de Diseño. El texto bloquea los roles de tokens; la imagen bloquea el peso visual (liviano vs denso, vidrio vs plano). Si la captura falla, continúa solo con el prompt de texto.",
        "Emparejamiento de reconstrucción visual: [Captura de pantalla a prompt para reconstrucciones de sitios web](/blog/screenshot-to-prompt-website-rebuild). Notas de captura gratuita: [Captura de pantalla de sitio web de página completa](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Mantenimiento y desviación",
      "paragraphs": [
        "Los sitios web cambian CSS a menudo. Registra la URL y la fecha en el encabezado de tu archivo de tokens. Regenera la salida del modo Diseño cuando la referencia se actualiza y compara cambios de hex y fuente.",
        "Mantén los prompts modulares: `tokens.md`, `components.md`, `pages.md`. Agrega pasos de verificación de [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools). Entrega tokens a [Cursor](/blog/clone-website-with-cursor) o [GitHub Copilot](/blog/clone-website-with-github-copilot) de la misma manera que lo harías con un breve de reconstrucción.",
        "Abre [LinkToPrompt](https://www.linktoprompt.com/) o [/#tool](/#tool) para generar un prompt de sistema de diseño ahora."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué detalles del sistema de diseño genera LinkToPrompt?",
      "answer": "El modo Diseño produce una especificación estructurada que comúnmente incluye visión general (personalidad de la marca, audiencia, estilo de diseño), tokens de color claros y oscuros, roles de tipografía, diseño y espaciado, elevación, formas, movimiento, estrategia de voz/contenido y notas de estilo de componentes, basadas en señales HTML públicas extraídas."
    },
    {
      "question": "¿Cómo copio los colores y fuentes de un sitio web con IA?",
      "answer": "Pega una URL pública en LinkToPrompt en modo Copiar el diseño, edita el bloque del sistema de diseño en tus nombres de tokens, adjunta opcionalmente la captura de pantalla de página completa, y luego pide a Tailwind, variables CSS o herramientas HTML/CSS planas que implementen tokens antes de los componentes."
    },
    {
      "question": "¿El modo Diseño ve CSS computado de temas de JavaScript?",
      "answer": "No. Funciona a partir del HTML inicial y los estilos disponibles sin ejecución completa del navegador. Los temas complejos pueden necesitar notas manuales de DevTools añadidas al prompt."
    },
    {
      "question": "¿LinkToPrompt proporciona tanto un prompt de diseño como una captura de pantalla?",
      "answer": "Sí. El modo Diseño produce un prompt de texto listo para IA a partir de HTML público, y una captura de pantalla opcional de página completa aparece junto a él cuando la captura tiene éxito. Si la captura falla, el prompt de texto aún funciona."
    },
    {
      "question": "¿Puedo usar el prompt de diseño para HTML y CSS planos?",
      "answer": "Sí. Mapea el bloque de Diseño a propiedades CSS personalizadas y HTML semántico. Consulta la guía de URL a HTML y CSS prompt para un encabezado de pila estática que se empareje con la misma exportación."
    },
    {
      "question": "¿Los colores extraídos coincidirán exactamente con la producción?",
      "answer": "No siempre. El suavizado, las superposiciones de imágenes y las hojas de estilo faltantes causan desviaciones. Usa la extracción como un punto de partida y verifica en tus fondos objetivo."
    },
    {
      "question": "¿Debería combinar los modos Diseño y Reconstrucción?",
      "answer": "Para una reproducción de página completa, sí. Diseño maneja la apariencia y los tokens; Reconstrucción maneja la estructura de sección y las CTAs."
    },
    {
      "question": "¿LinkToPrompt guarda mis prompts de diseño?",
      "answer": "Está diseñado para no almacenar URLs o resultados generados del lado del servidor. Guarda los tokens en tu repositorio o herramienta de diseño."
    }
  ]
};

export default translation;
