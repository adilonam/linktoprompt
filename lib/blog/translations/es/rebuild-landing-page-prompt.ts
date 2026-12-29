import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt para Páginas de Aterrizaje para Herramientas de Codificación con IA",
  "description": "Prompt para páginas de aterrizaje para herramientas de IA: mapa de secciones, CTAs y comprobaciones de aceptación. Comienza desde una URL pública para la estructura, además de una captura de pantalla de página completa opcional.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Respuesta corta: prompt para página de aterrizaje / prompt para reconstrucciones de páginas de aterrizaje",
      "paragraphs": [
        "Un **prompt para página de aterrizaje** (o **prompt para reconstrucciones de páginas de aterrizaje**) le indica a una herramienta de codificación con IA el mapa de conversión —CTA principal, orden de secciones, bloques de prueba y comprobaciones de aceptación— para que no invente un diseño genérico de héroe más tres columnas. Comienza desde una URL de referencia real cuando necesites extracción: [LinkToPrompt](https://www.linktoprompt.com/en) en modo **Rebuild** (o [la herramienta de la página de inicio](/#tool)) extrae el orden de las secciones, titulares, viñetas y etiquetas de botones del HTML público en un prompt de texto listo para IA, además de una **captura de pantalla de página completa opcional**; combínalo con tus propias notas de “sagrado vs decorativo”. Si la captura falla, el **prompt de texto sigue funcionando**.",
        "Una página de aterrizaje no es una página de inicio genérica. Tiene una **única acción principal**, pruebas de apoyo y un arco narrativo: problema, solución, credibilidad, manejo de objeciones, CTA. Detalla ese arco, o el modelo llenará los vacíos con patrones de plantilla.",
        "¿Necesitas primero la **transferencia de URL → v0 / Lovable / Bolt / Cursor**? Consulta [Prompt para página de aterrizaje desde una URL](/blog/landing-page-prompt-from-url). Si no has convertido una URL antes, lee [Convertir un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt). ¿Modernizando tu **propio** sitio obsoleto (mantener la arquitectura de información, actualizar la interfaz de usuario)? Consulta [Rediseña tu sitio web con IA](/blog/redesign-website-with-ai-prompt) —este artículo sobre páginas de aterrizaje trata sobre la estructura de conversión, no sobre una renovación completa de la marca. ¿Prefieres un resumen de especificaciones de producto antes del código de la interfaz de usuario? Consulta [Sitio web a PRD: prompt de especificaciones de producto para constructores de IA](/blog/website-to-prd-prompt). ¿Prefieres un desglose de la estructura primero? Consulta [Cómo aplicar ingeniería inversa a un sitio web con IA](/blog/reverse-engineer-website-with-ai). ¿Solo necesitas el héroe o la banda de precios, no la página de aterrizaje completa? Consulta [Copiar una sección de interfaz de usuario de cualquier sitio web con IA](/blog/copy-ui-section-from-website-ai). Para un esqueleto de **prompt de clonación** reutilizable de varias secciones, consulta [Prompt de clonación de aplicación web: una plantilla de copiar y pegar](/blog/web-app-clone-prompt-template). ¿Reconstruyendo una tienda en línea en lugar de una página de aterrizaje de marketing? Consulta [Reconstruir una tienda en línea con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable). ¿Convirtiendo una vista previa de Lovable/Bolt/v0 en App Router? Consulta [Lovable.dev a Next.js: flujo de trabajo de prompt de IA](/blog/lovable-to-nextjs-prompt). Disciplina de especificaciones: [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools). Este artículo se centra en la capa de reconstrucción de la página de aterrizaje sobre la extracción."
      ]
    },
    {
      "heading": "Inventaría las secciones antes de usar el prompt",
      "paragraphs": [
        "Recorre la referencia de arriba a abajo y etiqueta las bandas: héroe, prueba social, cuadrícula de características, tabla comparativa, adelanto de precios, FAQ, CTA de pie de página. Anota las **CTAs primarias y secundarias** con el texto exacto del botón del markdown extraído.",
        "Marca las piezas dinámicas o engañosas: testimonios rotativos que reemplazarás con marcadores de posición, contadores que implican métricas en vivo, incrustaciones que necesitan componentes stub. LinkToPrompt lee HTML estático y no ejecuta widgets enriquecidos; debes describir los reemplazos.",
        "Decide el comportamiento responsivo en prosa: apilar tarjetas de características en `md`, navegación fija sí/no, barra de CTA móvil. La fidelidad de la página de aterrizaje se rompe primero en los teléfonos; dilo explícitamente."
      ],
      "bullets": [
        "Texto y objetivo de la CTA principal (ancla de sección o ruta)",
        "CTA secundaria y dónde aparece",
        "Elementos de prueba: logotipos, citas, estadísticas —etiqueta cuáles son marcadores de posición",
        "Legal: enlace de privacidad, nota de cookies si es necesario en tu jurisdicción"
      ]
    },
    {
      "heading": "Esqueleto de prompt que las herramientas de codificación entienden",
      "paragraphs": [
        "Comienza con **stack y alcance**: “Next.js, Tailwind, una página, sin CMS, sin autenticación.” Sigue con los **no-objetivos**: blog, búsqueda de documentos, internacionalización.",
        "Inserta el bloque de reconstrucción de LinkToPrompt bajo `## Reference content`. Añade `## Layout rules`: ancho máximo, ritmo vertical de la sección, relaciones de aspecto de imagen para el héroe y la tira de logotipos.",
        "Añade `## Acceptance criteria` como casillas de verificación: “El H1 del héroe coincide con la cadena de referencia”, “La CTA principal usa el verbo X”, “La FAQ tiene N preguntas con acordeón”. Los criterios convierten el subjetivo “hazlo bonito” en tareas revisables —ampliado en [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools).",
        "Para tokens visuales sin volver a escribir CSS, adjunta un breve extracto del modo Design o consulta [Copiar el sistema de diseño de un sitio web con IA](/blog/copy-website-design-system-ai) para un párrafo de token que puedes reutilizar."
      ]
    },
    {
      "heading": "Bloques de héroe, prueba y objeciones",
      "paragraphs": [
        "Las secciones de héroe contienen **titular, subtítulo, CTA principal y ancla visual**. En el prompt, reafirma cada cadena y describe el tipo de ancla visual: captura de pantalla del producto, ilustración o gradiente abstracto —no solo “imagen a la derecha”.",
        "Las bandas de prueba social pueden mezclar logotipos, calificaciones de estrellas y citas. Especifica qué elementos usan activos de marcador de posición que reemplazarás más tarde. La extracción estática a menudo lista texto alternativo sin URLs de imagen; anota las dimensiones o la relación de aspecto para el diseño.",
        "El manejo de objeciones podría residir en la FAQ, la tabla comparativa o la tira de garantía. Vincula cada objeción a un ID de sección para que las ediciones de seguimiento apunten a la banda correcta.",
        "Los adelantos de precios en las páginas de aterrizaje a veces enlazan a una ruta `/pricing` separada. Decide en el alcance si el precio está en la página o es un enlace stub; de lo contrario, los agentes insertarán niveles imaginarios."
      ],
      "bullets": [
        "Héroe: H1, subtítulo, etiquetas de CTA, tipo visual",
        "Prueba: recuento de logotipos, espacios para citas, UI de calificación sí/no",
        "Objeciones: mapeadas a FAQ o filas de características",
        "Precios: tabla en la página versus enlace saliente"
      ]
    },
    {
      "heading": "Fidelidad del texto versus branding original",
      "paragraphs": [
        "Puede que quieras la **estructura sin plagiar el texto**. Establece esa regla: “Coincidir con el orden de las secciones y los tipos de componentes; reescribir el texto principal con nuestra voz; mantener el nombre de producto de marcador de posición Acme.” De lo contrario, los modelos pegarán frases de la competencia.",
        "Para la actualización de tu propio sitio, permite la reutilización literal de las líneas legales y de precios, pero marca cualquier cosa que deba seguir la facturación en vivo.",
        "Al analizar el texto primero en el chat, usa el modo Context y [Sitio web a prompt para ChatGPT y Claude](/blog/website-to-prompt-chatgpt-claude) para delinear el tono antes de codificar."
      ]
    },
    {
      "heading": "Modos de fallo comunes y soluciones",
      "paragraphs": [
        "**Alcance inflado**: el modelo añade flujos de registro y paneles de control. Reafirma el alcance de una sola página en cada seguimiento hasta que esté hecho.",
        "**FAQ reducida**: la extracción omitió elementos de acordeón porque eran solo JS. Pega el texto de la FAQ manualmente debajo del bloque de referencia.",
        "**Héroe genérico**: añade restricciones sobre el tratamiento del fondo (ángulo del gradiente, posición de la imagen) desde la salida de Design o una nota visual corta —no confíes en “moderno y limpio”.",
        "**Navegación móvil rota**: pide una línea de aceptación dedicada: “El menú hamburguesa abre un menú de pantalla completa que lista los mismos cinco enlaces que el escritorio.”",
        "Si la referencia es una página interna de una aplicación en lugar de marketing, cambia a [Cómo clonar la interfaz de usuario de una aplicación web con IA](/blog/clone-web-app-ui-with-ai) para el encuadre de componentes."
      ]
    },
    {
      "heading": "Marcadores de posición de rendimiento y análisis",
      "paragraphs": [
        "Las reconstrucciones de páginas de aterrizaje a menudo necesitan **ganchos de análisis** y valores predeterminados de rendimiento ligeros. Especifica si añadir atributos de datos para el seguimiento de eventos sin conectar un proveedor, o si omitir completamente el análisis en la v1.",
        "La estrategia de imagen afecta al LCP: prioridad de la imagen del héroe, carga diferida para logotipos debajo del pliegue, ancho y alto explícitos para reducir el cambio de diseño. Pide esto en los criterios de aceptación cuando te importe Lighthouse, no solo la apariencia.",
        "La carga de fuentes puede cambiar la percepción de la coincidencia de marca. Si la extracción de Design nombró webfonts, incluye la estrategia `font-display` y los fallbacks en la sección de stack del prompt.",
        "Los banners de cookies y las interfaces de usuario de consentimiento varían según la región. Si la extracción incluyó un banner, indica si reproducir un marcador de posición estático u omitir la interfaz de usuario de consentimiento hasta la revisión legal."
      ]
    },
    {
      "heading": "Entrega, revisión e iteración",
      "paragraphs": [
        "Revisa en el navegador contra el **mapa de conversión**, no la diferencia de píxeles contra un competidor. Verifica el orden de enfoque, la jerarquía de encabezados y si la CTA principal es accesible sin desplazarse en los viewports comunes de laptops.",
        "Captura un Loom corto o capturas de pantalla para los interesados; mantén el archivo del prompt en control de versiones con la URL y la fecha de extracción en un encabezado de comentario.",
        "Los mensajes de iteración deben hacer referencia a los **IDs de los criterios de aceptación** (“AC-3 FAQ accordion”) en lugar de reabrir toda la especificación.",
        "Los prompts de reconstrucción son documentos vivos. Cuando el sitio en vivo cambia, regenera desde LinkToPrompt y fusiona las diferencias deliberadamente en lugar de apilar instrucciones contradictorias. Afina las condiciones de parada con [Ingeniería de prompts para herramientas de codificación con IA](/blog/prompt-engineering-ai-coding-tools), o entrega el mismo resumen en [GitHub Copilot agent mode](/blog/clone-website-with-github-copilot)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué es un prompt para página de aterrizaje (o prompt para reconstrucciones de páginas de aterrizaje)?",
      "answer": "Es un resumen estructurado para herramientas de codificación con IA que mapea secciones de conversión, CTAs primarias y secundarias, bloques de prueba y comprobaciones de aceptación —a menudo iniciado desde una URL pública a través del modo LinkToPrompt Rebuild más una captura de pantalla de página completa opcional."
    },
    {
      "question": "¿Debo usar el modo Rebuild o Design para una página de aterrizaje?",
      "answer": "Rebuild para la estructura de secciones y CTAs; Design para colores, fuentes y espaciado. La mayoría de los proyectos de reconstrucción utilizan ambas salidas fusionadas en un solo prompt."
    },
    {
      "question": "¿LinkToPrompt proporciona un prompt para página de aterrizaje y una captura de pantalla?",
      "answer": "Sí. El modo Rebuild devuelve un prompt de texto listo para IA desde HTML público, y una captura de pantalla de página completa opcional aparece junto a él cuando la captura tiene éxito. Si la captura de pantalla falla, el prompt de texto sigue funcionando."
    },
    {
      "question": "¿Puede LinkToPrompt extraer tablas de precios?",
      "answer": "Extrae texto HTML visible. Los precios interactivos complejos pueden estar incompletos; pega las filas de la tabla manualmente si el HTML inicial es escaso."
    },
    {
      "question": "¿Cómo solicito metadatos SEO?",
      "answer": "Solicita título, descripción y etiquetas og en los criterios de aceptación. Extrae los valores iniciales de las metaetiquetas extraídas cuando estén presentes."
    },
    {
      "question": "¿Qué pasa si la referencia usa animaciones?",
      "answer": "Describe el movimiento con palabras (aparición gradual al desplazarse, duración) o pospone la animación a una segunda iteración después de que el diseño estático sea aprobado."
    },
    {
      "question": "¿Necesito una biblioteca de componentes?",
      "answer": "Indica una en la línea de stack. Los prompts no especificados a menudo recurren a kits populares de React que pueden no coincidir con tu configuración de producción."
    }
  ]
};

export default translation;
