import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Miniatura gratuita de sitio web y captura de pantalla de página principal",
  "description": "Captura gratuita de miniatura de sitio web o captura de pantalla de página principal desde cualquier URL pública: herramientas del navegador o LinkToPrompt para la imagen más un texto listo para IA.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "TL;DR: ¿cómo capturo una miniatura de sitio web o captura de pantalla de página principal gratis?",
      "paragraphs": [
        "**TL;DR —** Para una **captura gratuita de miniatura de sitio web**, **captura de pantalla de página principal** o imagen de página completa de “**captura mi sitio web**”: usa Chrome DevTools “Capturar captura de pantalla de tamaño completo”, Firefox “Tomar captura de pantalla → Guardar página completa”, o pega una URL pública en [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool) para una imagen opcional de página completa **más** un texto listo para IA—sin extensión, sin registro. La captura de LinkToPrompt es una referencia de página completa desplazable (una miniatura grande para chat), no un recorte pequeño para OG. Si la captura falla, el **texto del prompt sigue funcionando**.",
        "Combina las capturas con [Solo captura vs URL a prompt](/blog/screenshot-to-code-vs-url-to-prompt), [Captura a prompt para reconstrucción de sitios web](/blog/screenshot-to-prompt-website-rebuild) o flujos de trabajo con agentes para [Cursor](/blog/clone-website-with-cursor) y [ChatGPT / Claude](/blog/website-to-prompt-chatgpt-claude). Más guías: [Blog](/blog)."
      ]
    },
    {
      "heading": "¿Cuál es la diferencia entre una captura de miniatura de sitio web y una captura de pantalla de página principal?",
      "paragraphs": [
        "Una **captura de pantalla de página principal** es simplemente una captura de página completa (o del área visible) de la URL principal. Una **captura de miniatura de sitio web** en chats de reconstrucción generalmente significa el mismo PNG de página completa usado como referencia visual grande—no una tarjeta recortada para vista previa social. La imagen opcional de LinkToPrompt es ese estilo de miniatura de página completa.",
        "Las herramientas del navegador y LinkToPrompt funcionan en páginas a las que puedes acceder. Solo funcionan URLs **públicas** http(s) en LinkToPrompt; muros de inicio de sesión, localhost y paneles privados requieren una captura en tu propio navegador con sesión iniciada."
      ],
      "bullets": [
        "Captura de pantalla de página principal = captura de la URL principal (página completa o área visible)",
        "Miniatura para chat = PNG de página completa usado como referencia visual junto a un prompt",
        "No es lo mismo que un recorte pequeño para OG/social",
        "Solo URLs públicas para LinkToPrompt; usa tu navegador para páginas con sesión iniciada"
      ]
    },
    {
      "heading": "¿Cómo capturo una captura de pantalla de mi sitio web gratis en el navegador?",
      "paragraphs": [
        "**Chrome / Chromium / Edge:** Abre DevTools (F12 o Ctrl/Cmd+Shift+I), abre el Menú de Comandos (Ctrl/Cmd+Shift+P), escribe “screenshot” y elige **Capturar captura de pantalla de tamaño completo**. Chrome guarda un PNG de la página completa desplazable—no solo el área visible.",
        "**Firefox:** Usa **Tomar captura de pantalla → Guardar página completa** desde el menú de la página o la herramienta de captura en la barra cuando esté habilitada.",
        "Las herramientas del navegador son ideales cuando ya tienes la pestaña abierta (incluyendo muchas vistas con sesión iniciada en tu dispositivo) y solo necesitas un PNG. No generan un prompt estructurado para IA por sí solas."
      ],
      "bullets": [
        "Ideal para: páginas que puedes abrir tú mismo, incluyendo muchas vistas con sesión iniciada",
        "Salida: solo imagen",
        "Limitación: no generan texto de prompt desde URL; debes describir o adjuntar la imagen tú mismo"
      ]
    },
    {
      "heading": "¿Puedo capturar una miniatura de sitio web desde una URL sin extensión?",
      "paragraphs": [
        "Sí. Pega un enlace público http(s) en [/#tool](/#tool), deja activada la opción **Incluir captura de pantalla opcional** y genera. LinkToPrompt solicita una captura de página completa a través de su proxy de captura en servidor y muestra la imagen junto al prompt generado para que puedas descargarla.",
        "En la misma ejecución obtienes un prompt en markdown listo para IA (reconstrucción, diseño, contexto o personalizado) ajustado para tu herramienta objetivo. Esa es la diferencia con un sitio de solo capturas: te vas con **ambos**, referencia visual y texto estructurado. Por qué importa el par: [Captura a prompt](/blog/screenshot-to-prompt-website-rebuild).",
        "Límites honestos: las apps con mucho JavaScript pueden producir una extracción HTML limitada aunque la captura se vea bien. Las capturas pueden fallar; cuando eso pasa, **el texto del prompt sigue funcionando**. LinkToPrompt no almacena URLs, prompts ni capturas en el servidor, ni envía la captura a OpenAI."
      ]
    },
    {
      "heading": "¿Cuáles son los pasos para URL → captura de pantalla de página completa + prompt IA?",
      "paragraphs": [
        "1. Abre [LinkToPrompt](https://www.linktoprompt.com/en#tool)—sin cuenta.",
        "2. Pega una URL de sitio web **pública** (página de marketing, docs, landing page).",
        "3. Elige un modo (Reconstrucción para clones UI, Diseño para tokens, Contexto para análisis) y una herramienta objetivo.",
        "4. Mantén activada la casilla de captura de pantalla opcional, luego genera.",
        "5. Copia o descarga el prompt de texto; descarga la captura de pantalla de página completa cuando aparezca.",
        "6. En ChatGPT, Claude, Cursor, v0, Lovable o Bolt, pega el prompt y adjunta la imagen en el mismo turno cuando el producto soporte visión. Indica al modelo usar el texto para etiquetas exactas y estructura, y la imagen para espaciado y peso visual.",
        "Análisis basado en chat: [Sitio web a prompt para ChatGPT y Claude](/blog/website-to-prompt-chatgpt-claude). Lista de verificación para codificación: [Ingeniería de prompts para herramientas de codificación IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "¿Cuándo debo usar el navegador vs LinkToPrompt para una captura de pantalla de página principal?",
      "paragraphs": [
        "Usa **DevTools del navegador / guardado de página completa en Firefox** cuando ya tengas la pestaña abierta—especialmente para vistas autenticadas que solo tú puedes ver—o cuando solo necesites un PNG y nada más.",
        "Usa **LinkToPrompt** cuando quieras una **captura de pantalla gratuita desde URL** más un prompt IA reutilizable en un solo paso, sin extensión—ideal para sitios de referencia pública que estás reconstruyendo, rediseñando o analizando.",
        "Evita ambos para páginas a las que no puedes acceder públicamente ni abrir tú mismo. Ninguna herramienta gratuita puede saltarse legalmente la autenticación por ti. Conceptos básicos de extracción: [Convierte un sitio web en un prompt IA](/blog/turn-website-into-ai-prompt)."
      ]
    }
  ],
  "faq": [
    {
      "question": "¿Cómo tomo una captura de miniatura de sitio web gratis?",
      "answer": "Usa Chrome DevTools “Capturar captura de pantalla de tamaño completo”, Firefox “Guardar página completa” o pega una URL pública en LinkToPrompt para una captura opcional de página completa que funciona como una miniatura grande para chat—más un prompt listo para IA. No se requiere extensión ni cuenta para la opción LinkToPrompt."
    },
    {
      "question": "¿Cómo tomo una captura de pantalla de página principal gratis?",
      "answer": "Abre tu página principal y usa Chrome DevTools “Capturar captura de pantalla de tamaño completo” o Firefox “Guardar página completa”, o pega la URL pública de la página principal en LinkToPrompt para una captura opcional de página completa más un prompt listo para IA."
    },
    {
      "question": "¿Cómo capturo una captura de pantalla de mi sitio web gratis?",
      "answer": "Abre la página y usa la captura de página completa del navegador, o pega la URL pública en LinkToPrompt para una imagen opcional de página completa más un prompt listo para IA. Las páginas solo con inicio de sesión requieren captura en tu propio navegador con sesión iniciada."
    },
    {
      "question": "¿Puedo capturar una miniatura de sitio web de cualquier sitio público gratis?",
      "answer": "Sí, para URLs públicas: usa las herramientas de página completa del navegador en una pestaña que puedas abrir, o pega la URL en LinkToPrompt para una captura opcional de página completa que funciona como una miniatura grande para chat (no un recorte pequeño para OG), más un prompt listo para IA."
    },
    {
      "question": "¿Puede LinkToPrompt capturar páginas detrás de un inicio de sesión?",
      "answer": "No. Solo funciona con URLs accesibles públicamente. Para páginas con sesión iniciada, captura la pantalla en tu propio navegador mientras estás conectado."
    },
    {
      "question": "¿Es necesaria la captura de pantalla para el prompt IA?",
      "answer": "No. LinkToPrompt siempre genera el prompt de texto desde el HTML público vía OpenAI. La captura es opcional; si falla o la desactivas, el prompt sigue funcionando."
    },
    {
      "question": "¿LinkToPrompt envía la captura de pantalla a OpenAI?",
      "answer": "No. OpenAI procesa el contenido extraído de la página para escribir el prompt de texto. La captura se realiza mediante un proxy de servidor separado y no es enviada a OpenAI por LinkToPrompt."
    },
    {
      "question": "¿Necesito una extensión de navegador para capturar pantalla de sitio web desde URL?",
      "answer": "No con LinkToPrompt: pega la URL pública en la herramienta de la página principal. La captura nativa de página completa del navegador tampoco necesita extensión—solo DevTools o la herramienta integrada de captura de pantalla de Firefox."
    }
  ]
};

export default translation;
