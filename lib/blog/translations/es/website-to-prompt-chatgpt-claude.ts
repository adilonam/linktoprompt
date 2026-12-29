import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Generador de Sitios Web a Prompts (ChatGPT & Claude)",
  "description": "Generador de sitios web a prompts / enlaces a prompts: convierte una URL pública en un resumen listo para pegar en ChatGPT o Claude, además de una captura de pantalla de página completa opcional. Gratis.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "TL;DR: ¿qué es un generador de sitios web a prompts / enlaces a prompts?",
      "paragraphs": [
        "**TL;DR —** Un **generador de sitios web a prompts** (o **generador de enlaces a prompts**) convierte la URL de una página pública en un markdown listo para pegar en ChatGPT o Claude, además de una captura de pantalla de página completa opcional. Usa [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool) en modo **Contexto** (o Rebuild/Design cuando vayas a codificar). Gratis, sin necesidad de iniciar sesión. Si la captura de pantalla no está disponible, el **prompt de texto sigue funcionando**. Resumen de la marca: [¿Qué es LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Una URL simple es solo una cadena de texto; la mayoría de los chats no recuperarán la página de forma fiable por ti. Una exportación de Contexto limpia es más fácil de fundamentar: instruye al modelo para que cite los encabezados de sección y diga cuándo falta información.",
        "Entregas de código después del análisis del chat: [Convierte un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt), [Prompt para clonar una aplicación web](/blog/clone-web-app-ui-with-ai), [Prompt de página de aterrizaje desde una URL](/blog/landing-page-prompt-from-url), [Miniatura de sitio web y captura de pantalla de página de inicio gratis](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "¿En qué se diferencian ChatGPT y Claude al pegar una exportación de sitio web a prompt?",
      "paragraphs": [
        "Ambas herramientas consumen la misma exportación de LinkToPrompt. Las diferencias a continuación son **características del proceso** —cómo pegas el texto y si adjuntas la captura de pantalla opcional— no clasificaciones de calidad ni puntos de referencia inventados."
      ],
      "table": {
        "headers": [
          "Característica",
          "ChatGPT",
          "Claude"
        ],
        "rows": [
          [
            "Pegar prompt de texto",
            "Instrucciones primero, luego markdown de CONTEXTO DE PÁGINA",
            "Bloque de tarea corto + etiquetas opcionales <page_context> estilo XML"
          ],
          [
            "Carga de captura de pantalla opcional",
            "Adjuntar cuando el chat admita imágenes; el texto sigue funcionando solo",
            "Adjuntar cuando el chat admita imágenes; el texto sigue funcionando solo"
          ],
          [
            "Mejor modo inicial de LinkToPrompt",
            "Contexto para análisis; Rebuild/Design antes de codificar",
            "Contexto para análisis; Rebuild/Design antes de codificar"
          ],
          [
            "Hábito de fundamentación",
            "“Cita los encabezados de sección; di cuándo falta información”",
            "Misma regla de fundamentación; los delimitadores ayudan a comparar múltiples secciones"
          ]
        ]
      }
    },
    {
      "heading": "¿Cuáles son los límites honestos de la extracción de HTML?",
      "paragraphs": [
        "LinkToPrompt lee HTML accesible públicamente. No inicia sesión en sitios, no ejecuta un renderizado completo del lado del cliente y no retiene tu URL ni la salida en el servidor para búsquedas posteriores. Estas restricciones protegen la privacidad, pero significan que debes elegir las URL sabiamente.",
        "Si el markdown extraído parece un cascarón vacío, la página puede depender de paquetes de JavaScript para el texto. Prueba una URL de artículo amigable para imprimir, una ruta `/docs`, o pega tú mismo los párrafos que falten debajo del bloque generado.",
        "Siempre trata los precios, fechas y textos legales extraídos como **puntuales**. Verifica antes de reutilizarlos de cara al cliente. Los modelos elaborarán con confianza sobre números obsoletos a menos que les digas que citen solo lo que aparece en el bloque de contexto."
      ],
      "bullets": [
        "Solo páginas públicas — no paneles autenticados",
        "Sin tiempo de ejecución completo de JS — la salida escasa indica una aplicación con mucho renderizado",
        "Sin almacenamiento de tus envíos en el lado del servidor",
        "Verifica los hechos antes de la publicación externa"
      ]
    },
    {
      "heading": "¿Cómo debes estructurar el mensaje en ChatGPT?",
      "paragraphs": [
        "Pon las **instrucciones primero**, el contexto segundo. Ejemplo de inicio: “Usa solo el CONTEXTO DE PÁGINA a continuación. Cita los encabezados de sección cuando respondas. Si falta información, dilo.” Luego pega la salida de Contexto de LinkToPrompt.",
        "Pide **salidas fundamentadas**: tablas que citen nombres de encabezados, resúmenes con viñetas por sección o una lista de preguntas abiertas que la página deja sin respuesta. La fundamentación reduce las listas de características inventadas comunes en los análisis genéricos de la competencia.",
        "Para páginas largas, divide el contexto en varios mensajes con un esquema compartido. Cuando tu objetivo cambie del análisis a la construcción, cambia de modo en LinkToPrompt o lee [Cómo clonar la interfaz de usuario de una aplicación web con IA](/blog/clone-web-app-ui-with-ai)."
      ]
    },
    {
      "heading": "¿Cómo debes estructurar el mensaje en Claude?",
      "paragraphs": [
        "Claude maneja bien las ventanas de contexto grandes; aun así, **recorta los pies de página estándar** y la navegación duplicada para ahorrar tokens para el contenido sustancial. Mantén el bloque de instrucciones corto e imperativo.",
        "Usa etiquetas estilo XML si lo prefieres: `<page_context>…</page_context>` envolviendo el markdown, más `<task>…</task>` para la tarea. Claude a menudo respeta los delimitadores al comparar múltiples secciones.",
        "Para flujos de trabajo de documentos, pide a Claude que genere **formatos editables**: resúmenes en Markdown, encabezados listos para Notion o JSON con claves explícitas por sección. Solicita que cada afirmación incluya un fragmento citado del contexto.",
        "Si necesitas fidelidad visual más tarde, combina un breve resumen de Contexto con la salida del modo Design de la misma URL — consulta [Copia el sistema de diseño de un sitio web con IA](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "¿Cómo mantienes el uso de tokens bajo control?",
      "paragraphs": [
        "Las páginas de políticas largas y los centros de documentación pueden exceder los tamaños de contexto cómodos. **Divide por encabezado**: pega un subárbol H2 por mensaje con un preámbulo de instrucción compartido guardado en el primer mensaje.",
        "Antepón a cada fragmento `FUENTE: URL` y `SECCIÓN: texto del encabezado` para que las respuestas no mezclen secciones. Elimina elementos superfluos antes de pegar: el consentimiento de cookies, los selectores de idioma y las barras laterales de blogs rara vez ayudan al análisis.",
        "Si se deben comparar dos páginas, genera dos exportaciones de Contexto y etiquétalas `SITIO_A` y `SITIO_B`. Prohíbe al modelo fusionar afirmaciones de diferentes sitios en una sola frase sin una tabla de comparación."
      ]
    },
    {
      "heading": "¿Qué casos de uso se ajustan a un flujo de trabajo de sitio web a prompt?",
      "paragraphs": [
        "**Análisis de la competencia**: extrae la página de posicionamiento de un rival, pide ángulos de diferenciación sin inventar su hoja de ruta. **Desvío de soporte**: convierte una FAQ pública en plantillas de correo electrónico para clientes con enlaces conservados. **Revisión de políticas**: resume secciones de términos; señala lenguaje ambiguo sin asesoramiento legal.",
        "**Operaciones de contenido**: reescribe titulares para el tono manteniendo las afirmaciones fácticas vinculadas a las oraciones fuente. **Habilitación de ventas**: construye manejadores de objeciones a partir del texto de producto y precios realmente en el sitio.",
        "Malos ajustes: páginas de estado en tiempo real, vistas de cuenta personalizadas y SPAs donde el texto de marketing se carga después de un HTML vacío. Elige otra URL o aumenta manualmente."
      ]
    },
    {
      "heading": "¿Cómo pasas del chat de contexto a un prompt de construcción?",
      "paragraphs": [
        "Una vez que el análisis del chat esté hecho, promueve las conclusiones a **prompts de construcción**. Una actualización de página de aterrizaje podría comenzar en Contexto, luego pasar a Rebuild para [prompt de página de aterrizaje desde una URL](/blog/landing-page-prompt-from-url) o la inmersión profunda en el mapa de conversión [prompt de página de aterrizaje para herramientas de codificación de IA](/blog/rebuild-landing-page-prompt).",
        "Guarda el archivo de contexto finalizado con la fecha de recuperación en el título. Revisa las respuestas de IA en busca de **conectores alucinados** —afirmaciones que la página nunca hizo. Abre [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool) para generar un prompt de ChatGPT/Claude ahora."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Qué es un generador de sitios web a prompts o enlaces a prompts?",
      "answer": "Es una herramienta que convierte la URL de un sitio web público en markdown listo para pegar (y a menudo una captura de pantalla de página completa opcional) que puedes insertar en ChatGPT, Claude u otro chat de IA como contexto fundamentado, en lugar de depender solo de un enlace simple."
    },
    {
      "question": "¿Cómo convierto un sitio web en un prompt para ChatGPT o Claude?",
      "answer": "Pega una URL pública en LinkToPrompt, genera un prompt de Contexto (o Rebuild/Design) más una captura de pantalla de página completa opcional, pon las instrucciones primero y el markdown segundo, luego pega en ChatGPT o Claude. Adjunta la captura de pantalla cuando el chat admita imágenes."
    },
    {
      "question": "¿Qué es LinkToPrompt?",
      "answer": "LinkToPrompt es una herramienta web gratuita que convierte cualquier URL de sitio web público en un prompt de texto listo para IA (a menudo incluyendo detalles estructurados del sistema de diseño) más una captura de pantalla de página completa opcional. No se requiere inicio de sesión y no almacena URL, prompts o capturas de pantalla en el servidor."
    },
    {
      "question": "¿ChatGPT navega por la URL si solo pego el enlace?",
      "answer": "Una URL simple no sustituye el contenido de la página en la mayoría de los flujos de trabajo. Pega el markdown extraído o habilita la navegación si tu plan lo permite, luego confirma lo que realmente se recuperó."
    },
    {
      "question": "¿LinkToPrompt proporciona tanto un prompt como una captura de pantalla?",
      "answer": "Sí. Cada ejecución produce un prompt de texto listo para IA a partir de HTML público. Una captura de pantalla de página completa es opcional y se muestra junto al prompt cuando la captura es exitosa. Si la captura de pantalla falla, el prompt de texto sigue funcionando para ChatGPT o Claude."
    },
    {
      "question": "¿Es el modo Contexto diferente del modo Rebuild?",
      "answer": "Sí. El modo Contexto optimiza la lectura y el análisis en el chat. El modo Rebuild enfatiza el diseño y los componentes para los agentes de codificación."
    },
    {
      "question": "¿Puedo combinar varias páginas en un solo chat?",
      "answer": "Genera un prompt por URL, etiqueta cada bloque e instruye al modelo para que mantenga las fuentes separadas. Fusiona los resúmenes solo después de que existan notas por página."
    },
    {
      "question": "¿Cómo reduzco el uso de tokens?",
      "answer": "Elimina la navegación, los banners de cookies y las secciones de comentarios del markdown. Resume los archivos de blog repetitivos antes de pegar."
    }
  ]
};

export default translation;
