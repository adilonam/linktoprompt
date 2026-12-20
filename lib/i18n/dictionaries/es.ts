import type { Dictionary } from "../types";

const es: Dictionary = {
  meta: {
    title:
      "LinkToPrompt – Convierte cualquier enlace web en un prompt de IA y captura de pantalla completa",
    titleTemplate: "%s | LinkToPrompt — Prompt + captura",
    description:
      "LinkToPrompt (Link to Prompt) convierte cualquier enlace web en un prompt de texto listo para la IA y una captura de pantalla de página completa—para ChatGPT, Claude, Cursor, v0, Lovable o Bolt.",
    keywords: [
      "link to prompt",
      "LinkToPrompt",
      "linktoprompt",
      "enlace a prompt",
      "web a prompt",
      "convertir sitio web en prompt de IA",
      "captura de pantalla web",
      "generador de prompts de IA",
      "clonar sitio web con IA",
      "clonar sitio web con Cursor",
      "clonar sitio web con Gemini",
      "prompt ChatGPT",
      "prompt Claude",
      "prompt Cursor",
      "prompt Gemini",
      "prompt v0",
      "Lovable",
      "Bolt",
    ],
  },
  nav: {
    howItWorks: "Cómo funciona",
    blog: "Blog",
    faq: "Preguntas frecuentes",
    about: "Acerca de",
    tryItFree: "Pruébalo gratis",
    primaryAria: "Principal",
    language: "Idioma",
  },
  footer: {
    tagline:
      "Convierte cualquier URL pública en un prompt de texto listo para la IA y, opcionalmente, una captura de pantalla completa para ChatGPT, Claude, Cursor, Copilot, v0, Lovable, Bolt y más.",
    product: "Producto",
    learn: "Aprender",
    company: "Empresa",
    tryTool: "Probar la herramienta",
    howItWorks: "Cómo funciona",
    faq: "Preguntas frecuentes",
    blog: "Blog",
    about: "Acerca de",
    privacy: "Privacidad",
    terms: "Términos",
    copyright: "© 2026 LinkToPrompt. Todos los derechos reservados.",
    privacyNote:
      "Solo lee HTML público. Sin cuentas. No guardamos URLs ni resultados.",
    guideLinks: {
      websiteToPrd: "Sitio web a prompt PRD",
      lovableToNextjs: "Prompt de Lovable a Next.js",
      promptEngineering: "Ingeniería de prompts",
      cloneCopilot: "Clonar con GitHub Copilot",
      websiteToAi: "Sitio web a prompt de IA",
      lovableBoltV0: "Prompt para Lovable, Bolt y v0",
      cloneCursor: "Clonar un sitio con Cursor",
    },
  },
  home: {
    brand: "LinkToPrompt",
    headline: "Convierte cualquier enlace web en un prompt de IA",
    subhead:
      "Pega una URL pública en Link to Prompt, elige reconstruir, diseño, contexto o personalizado — y copia un prompt de texto listo para la IA y, opcionalmente, una captura de pantalla completa en ChatGPT, Claude, Cursor, v0, Lovable o Bolt.",
    ctaTry: "Pruébalo gratis",
    ctaHow: "Cómo funciona",
    ctaBlog: "Guías del blog",
    featureList: [
      "Convierte cualquier URL pública en un prompt listo para la IA",
      "Captura una captura de pantalla de página completa del sitio",
      "Modos: reconstruir, diseño, contexto, personalizado",
      "Destinos: ChatGPT, Claude, Cursor, v0, Lovable, Bolt",
    ],
  },
  howSection: {
    eyebrow: "Cómo funciona",
    title: "Tres pasos del enlace al prompt",
    subtitle:
      "No hace falta cuenta. Nada se guarda en el servidor: tu URL y el prompt generado permanecen en la solicitud.",
    fullGuide: "Guía completa de funcionamiento",
    stepLabel: "Paso {n}",
    steps: [
      {
        title: "Pega cualquier URL pública",
        body: "Introduce un enlace de sitio web o aplicación web. LinkToPrompt obtiene el HTML público y extrae estructura, textos y señales de diseño.",
      },
      {
        title: "Elige modo y herramienta",
        body: "Reconstruir, copiar el diseño, usar la página como contexto o describe un objetivo personalizado. Ajusta el prompt para ChatGPT, Claude, Cursor, v0 y más.",
      },
      {
        title: "Copia un prompt pulido",
        body: "Obtén un prompt listo para pegar con conteos, descarga y enlaces opcionales Abrir en ChatGPT / Claude cuando el prompt sea lo bastante corto.",
      },
    ],
  },
  useCases: {
    eyebrow: "Casos de uso",
    title: "Hecho para desarrolladores, diseñadores y lectores curiosos",
    subtitle:
      "Una herramienta, cuatro modos: el mismo enlace puede ser un brief de reconstrucción, un sistema de diseño o contexto de página.",
    items: [
      {
        title: "Reconstruir una app de referencia",
        body: "Convierte una página de producto en vivo en un brief de desarrollo detallado para Cursor, v0, Lovable o Bolt — con páginas, componentes y criterios de aceptación.",
      },
      {
        title: "Tomar prestado un sistema de diseño",
        body: "Extrae maquetación, tipografía, colores y estilos de componentes en un prompt de diseño para cualquier IA centrada en UI.",
      },
      {
        title: "Hacer preguntas sobre una página",
        body: "Genera un paquete de contexto limpio que resume la página para que ChatGPT o Claude respondan según lo que realmente hay en ella.",
      },
      {
        title: "Adaptar un patrón a tu producto",
        body: "Usa el modo Personalizado para decir lo que quieres — como una landing de panadería inspirada en un hero SaaS — y obtén un prompt a medida.",
      },
    ],
  },
  faqSection: {
    eyebrow: "Preguntas frecuentes",
    title: "Preguntas, respondidas",
    introBefore: "¿Prefieres la lista completa? Visita la",
    faqPage: "página de preguntas frecuentes",
    introMid: ", lee",
    howItWorks: "cómo funciona",
    introOr: ", o explora el",
    blog: "blog",
    introEnd: ".",
    items: [
      {
        question: "¿Qué hace LinkToPrompt?",
        answer:
          "LinkToPrompt obtiene el HTML público de una URL que proporcionas, extrae señales útiles de la página y genera un prompt de IA pulido que puedes pegar en herramientas como ChatGPT, Claude, Cursor, v0, Lovable o Bolt.",
      },
      {
        question: "¿Ejecuta JavaScript en la página?",
        answer:
          "No. Lee HTML disponible públicamente. Las apps con mucho JavaScript pueden devolver contenido limitado. En ese caso, LinkToPrompt sigue generando el mejor prompt posible a partir del título, metaetiquetas y cualquier HTML estático encontrado.",
      },
      {
        question: "¿Guardan mis URLs o prompts?",
        answer:
          "No. No hay cuentas ni base de datos. Las URLs, prompts generados y capturas opcionales se procesan para la solicitud y LinkToPrompt no los guarda en el servidor. OpenAI procesa el contenido de la página para generar el prompt (no la captura de pantalla).",
      },
      {
        question: "¿Capturan una captura de pantalla de la página?",
        answer:
          "Sí, bajo petición. Al generar un prompt con capturas activadas, LinkToPrompt puede capturar la página pública y mostrarla junto al prompt. LinkToPrompt no guarda la imagen ni la envía a OpenAI. Si las capturas no están disponibles, el prompt sigue funcionando.",
      },
      {
        question: "¿Qué modos hay disponibles?",
        answer:
          "Reconstruir esta web app, Copiar el diseño, Página como contexto y Personalizado. También puedes elegir herramienta de destino e idioma de salida.",
      },
      {
        question: "¿LinkToPrompt es gratis para probar?",
        answer:
          "Sí: puedes usar la herramienta en la página principal sin crear cuenta. Un límite básico por IP ayuda a mantener el servicio equitativo.",
      },
    ],
  },
  guidesSection: {
    eyebrow: "Guías populares",
    title: "Aprende flujos de web a prompt",
    viewAll: "Ver todas las entradas",
    readGuide: "Leer guía",
  },
  tool: {
    heading: "Pega un enlace. Obtén un prompt de IA.",
    subheading:
      "Elige modo, herramienta de destino e idioma — y copia el resultado en tu IA favorita.",
    urlLabel: "URL de sitio web o aplicación",
    urlPlaceholder: "ejemplo.com o https://ejemplo.com",
    modeLabel: "Modo",
    modeAria: "Modo de prompt",
    modes: {
      rebuild: "Reconstruir esta web app",
      design: "Copiar el diseño",
      context: "Página como contexto",
      custom: "Personalizado",
    },
    customGoalLabel: "Tu objetivo",
    customGoalPlaceholder:
      'p. ej. «Escribe una landing como esta para mi panadería»',
    targetToolLabel: "Herramienta de destino",
    outputLanguageLabel: "Idioma de salida",
    languages: {
      en: "Inglés",
      es: "Español",
      de: "Alemán",
      ja: "Japonés",
      fr: "Francés",
      pt: "Portugués",
      ru: "Ruso",
      it: "Italiano",
      zh: "Chino",
      nl: "Neerlandés",
      ar: "Árabe",
      hi: "Hindi",
    },
    includeScreenshotTitle: "Incluir captura opcional",
    includeScreenshotBody:
      "Muestra una vista previa de la página pública junto a tu prompt. La generación nunca espera a esto, y la imagen no se envía a OpenAI. Si la vista previa falla, igual obtienes el prompt de texto.",
    chatAttachTip:
      "Consejo: después de generar, descarga la captura y pégala o adjúntala en {tool} junto con el prompt para mejores resultados visuales.",
    generate: "Generar prompt",
    generating: "Generando…",
    invalidUrl:
      "Introduce una URL válida (p. ej. ejemplo.com o https://ejemplo.com).",
    generationFailed: "Error al generar.",
    somethingWrong: "Algo salió mal.",
    generatedPrompt: "Prompt generado",
    charsWords: "{chars} caracteres · {words} palabras",
    streaming: "Transmitiendo prompt…",
    promptPlaceholder: "El prompt aparecerá aquí.",
    copy: "Copiar",
    copied: "Copiado",
    downloadMd: "Descargar .md",
    openChatgpt: "Abrir en ChatGPT",
    openClaude: "Abrir en Claude",
    attachHint:
      "Adjunta la captura descargada en el chat junto con el prompt copiado para un contexto visual más sólido.",
    screenshot: "Captura de pantalla",
    capturing: "Capturando página…",
    screenshotAlt: "Captura del sitio analizado",
    openLarger: "Abrir vista ampliada",
    previewUnavailable: "Vista previa no disponible",
    screenshotAfterGenerate: "La captura aparecerá después de generar.",
    enableScreenshot:
      "Activa «Incluir captura con el prompt» para obtener una vista previa.",
    download: "Descargar",
    openTab: "Abrir pestaña",
    lightboxAria: "Visor de captura",
    closeScreenshot: "Cerrar captura",
    enlargedAlt: "Captura de pantalla ampliada del sitio",
    screenshotsNotConfigured: "Las capturas no están configuradas",
    screenshotUnavailable: "Captura no disponible",
  },
  blog: {
    eyebrow: "Blog",
    title: "Guías para flujos de web a prompt",
    description:
      "Artículos prácticos sobre prompts de IA y capturas de página completa—reconstrucciones, sistemas de diseño, ingeniería inversa, contexto de página y herramientas como Cursor, GitHub Copilot, Lovable, Bolt y v0. Empieza en",
    home: "Inicio",
    readArticle: "Leer artículo",
    rss: "RSS",
    startTool: "la herramienta de la página principal",
    orRead: ", lee",
    howItWorks: "cómo funciona",
    orSubscribe: ", o suscríbete por",
    metaTitle: "Blog: guías de web a prompt y capturas de página completa",
    metaDescription:
      "Explora las guías de LinkToPrompt: convierte cualquier URL pública en un prompt de IA y captura opcional de página completa—reconstrucciones, diseño, ingeniería inversa, Cursor, Copilot, v0, Lovable y Bolt.",
    collectionName: "Blog de LinkToPrompt",
    collectionDescription:
      "Guías sobre flujos de URL a prompt y capturas de página completa para ChatGPT, Claude, Cursor y generadores de apps con IA.",
    updated: "Actualizado",
    read: "lectura",
    faqHeading: "Preguntas frecuentes",
    tryTitle: "Prueba LinkToPrompt",
    tryBody:
      "Pega una URL y genera un prompt de reconstrucción, diseño, contexto o personalizado en segundos.",
    openTool: "Abrir la herramienta",
    related: "Guías relacionadas",
    breadcrumbAria: "Ruta de navegación",
  },
  about: {
    metaTitle: "Acerca de",
    metaDescription:
      "Acerca de LinkToPrompt — una herramienta enfocada que convierte páginas web públicas en prompts de IA listos para usar.",
    eyebrow: "Acerca de",
    title: "Acerca de LinkToPrompt",
    paragraphs: [
      "LinkToPrompt te ayuda a convertir cualquier enlace público o aplicación web en un prompt de IA listo para usar. Pega una URL, elige lo que quieres — reconstruir, copiar el diseño, usar la página como contexto o describir un objetivo personalizado — y obtén un prompt pulido para ChatGPT, Claude, Cursor, v0, Lovable, Bolt y herramientas similares.",
      "El producto es deliberadamente simple: sin cuentas, sin base de datos y sin almacenamiento en servidor de URLs ni resultados generados. Lee HTML disponible públicamente, extrae señales útiles y pide a OpenAI redactar el prompt. Las páginas con mucho JavaScript pueden ofrecer contenido limitado; en ese caso verás un aviso y obtendrás el mejor prompt posible con lo encontrado.",
      "No inventamos estadísticas, testimonios, valoraciones ni premios en el copy del producto ni en la guía generada. La honestidad sobre limitaciones forma parte del producto.",
      "Contacto: {email} (buzón de ejemplo).",
    ],
    tryLink: "Probar LinkToPrompt",
  },
  faqPage: {
    metaTitle: "Preguntas frecuentes",
    metaDescription:
      "Preguntas frecuentes sobre LinkToPrompt — obtención de datos, privacidad, modos, limitaciones y herramientas de IA.",
    eyebrow: "Preguntas frecuentes",
    title: "Preguntas frecuentes",
    intro:
      "Respuestas claras sobre lo que LinkToPrompt hace — y lo que no hace.",
    extra: [
      {
        question: "¿Puedo usar los prompts con Cursor, v0, Lovable o Bolt?",
        answer:
          "Sí. Elige la herramienta de destino correspondiente para que el estilo del prompt encaje con ese entorno, o Generic para un prompt independiente de la herramienta.",
      },
      {
        question: "¿Qué pasa si un sitio bloquea el rastreo?",
        answer:
          "Algunos sitios bloquean peticiones automatizadas o sirven HTML casi vacío. LinkToPrompt sigue generando el mejor prompt posible con lo que haya disponible.",
      },
      {
        question: "¿Quién procesa el contenido de la página?",
        answer:
          "OpenAI procesa el contenido extraído para generar el prompt. Las capturas opcionales se obtienen mediante un servicio solo para mostrarlas y no se envían a OpenAI. LinkToPrompt no mantiene un almacén en servidor de URLs, prompts ni capturas.",
      },
      {
        question: "¿Qué idiomas de salida hay?",
        answer:
          "Inglés (predeterminado), español, alemán, japonés, francés, portugués, ruso, italiano, chino, neerlandés, árabe e hindi.",
      },
    ],
    stillCurious: "¿Sigues con curiosidad? Lee",
    about: "Acerca de",
    or: "o",
    tryTool: "prueba la herramienta",
  },
  howPage: {
    metaTitle:
      "Cómo funciona LinkToPrompt: pega una URL → prompt + captura",
    metaDescription:
      "Cómo funciona LinkToPrompt paso a paso: pega cualquier URL pública, obtén un prompt de texto listo para la IA más una captura opcional de página completa. Gratis; el prompt sigue funcionando si falla la captura.",
    eyebrow: "Guía",
    title:
      "Cómo funciona LinkToPrompt: pega una URL → prompt de IA + captura",
    intro:
      "Pega cualquier URL pública: LinkToPrompt obtiene la página, construye un prompt de texto listo para la IA con OpenAI y puede mostrar una captura opcional de página completa junto a él—así te llevas prompt y referencia visual. La captura es opcional; si falla, el prompt de texto sigue funcionando. No ejecuta JavaScript de la página ni guarda tus URLs ni resultados.",
    steps: [
      {
        title: "Pega una URL pública",
        body: "Introduce cualquier enlace http(s) de sitio o aplicación web. LinkToPrompt valida la URL, protege contra SSRF y obtiene HTML público comprobando redirecciones en cada salto.",
      },
      {
        title: "Extrae señales de la página",
        body: "Cheerio analiza título, meta y etiquetas OG, encabezados, enlaces de navegación, botones, formularios, texto visible (dentro de un presupuesto de tokens), textos alternativos de imágenes, colores y fuentes enlazadas.",
      },
      {
        title: "Elige modo, herramienta e idioma",
        body: "Elige Reconstruir, Copiar el diseño, Página como contexto o Personalizado. Destina ChatGPT, Claude, Cursor, v0, Lovable, Bolt o Generic — y elige idioma de salida.",
      },
      {
        title: "Genera prompt y captura opcional",
        body: "OpenAI convierte la extracción en un prompt pulido. Cópialo, descarga Markdown o ábrelo en ChatGPT/Claude si es lo bastante corto para una URL. Opcionalmente captura la página completa para ver y descargar; la imagen no se envía a OpenAI, y el prompt de texto sigue funcionando si la captura no está disponible.",
      },
    ],
    faqs: [
      {
        question: "¿LinkToPrompt ofrece prompt de IA y captura?",
        answer:
          "Sí. Cada ejecución produce un prompt de texto listo para la IA desde HTML público. Una captura de página completa es opcional y se muestra junto al prompt si la captura tiene éxito. Si falla, el prompt de texto sigue funcionando.",
      },
      {
        question: "¿Cómo una URL pegada se convierte en prompt de IA?",
        answer:
          "LinkToPrompt valida la URL pública, obtiene HTML con comprobaciones SSRF, extrae señales (título, encabezados, CTAs, texto, colores, fuentes) y OpenAI forma un prompt pulido para tu modo y herramienta elegidos. Una captura opcional de página completa se captura por separado para mostrarla.",
      },
      {
        question: "¿Link to Prompt guarda mi URL o prompt?",
        answer:
          "No. No hay cuentas ni base de datos. URLs, prompts generados y capturas opcionales se procesan para la solicitud y LinkToPrompt no los guarda en el servidor.",
      },
      {
        question: "¿Qué pasa si falla la captura de página completa?",
        answer:
          "El prompt de texto de IA sigue funcionando. La captura es opcional e independiente de la generación del prompt.",
      },
      {
        question: "¿Ejecuta JavaScript en la página?",
        answer:
          "No. LinkToPrompt lee HTML disponible públicamente. Las apps con mucho JavaScript pueden devolver contenido limitado; la herramienta sigue generando el mejor prompt posible con lo disponible.",
      },
      {
        question: "¿Quién procesa el contenido de la página?",
        answer:
          "OpenAI procesa el HTML extraído para generar el prompt. Las capturas opcionales se obtienen mediante un servicio solo para mostrarlas y LinkToPrompt no las envía a OpenAI.",
      },
    ],
    howToName:
      "Cómo convertir un sitio web en prompt de IA con Link to Prompt",
    howToDescription:
      "Pega una URL pública en LinkToPrompt para extraer señales de la página, generar un prompt listo para la IA y, opcionalmente, capturar una pantalla completa.",
  },
  privacy: {
    metaTitle: "Política de privacidad",
    metaDescription:
      "Política de privacidad de LinkToPrompt — qué procesamos, qué no guardamos y cómo se usa OpenAI.",
    eyebrow: "Legal",
    title: "Política de privacidad",
    lastUpdated: "Última actualización: 3 de diciembre de 2026",
    intro:
      "LinkToPrompt («nosotros») ofrece una herramienta web que convierte una URL pública en un prompt de IA. Esta política explica qué información se procesa al usar https://www.linktoprompt.com.",
    sections: [
      {
        heading: "Información que procesamos",
        bullets: [
          "URL y opciones que envías — la URL, modo, herramienta de destino, idioma y objetivo personalizado opcional se envían a nuestra API para generar un prompt.",
          "Contenido de la página — obtenemos HTML público de la URL que proporcionas (con protección SSRF) y extraemos señales como título, metaetiquetas, encabezados y texto visible.",
          "Captura opcional — si la solicitas, pedimos a un servicio capturar la página pública para mostrar una vista previa junto a tu prompt. LinkToPrompt no guarda esa imagen.",
          "Datos técnicos — metadatos estándar de la solicitud como la dirección IP pueden usarse temporalmente para un límite de tasa en memoria. No gestionamos cuentas de usuario.",
        ],
      },
      {
        heading: "Lo que no guardamos",
        paragraphs: [
          "No hay base de datos de producto con cuentas, URLs guardadas, prompts generados ni capturas. Los datos de la solicitud se procesan para cumplir la generación o captura y no se conservan como historial de usuario.",
        ],
      },
      {
        heading: "Procesamiento con OpenAI",
        paragraphs: [
          "El contenido extraído y tus opciones se envían a OpenAI para generar el prompt, con el modelo configurado (predeterminado gpt-4o-mini). LinkToPrompt no envía capturas a OpenAI. OpenAI procesa el contenido según sus propios términos y políticas. No envíes URLs ni objetivos que incluyan secretos que no puedas compartir.",
        ],
      },
      {
        heading: "Cookies y analítica",
        paragraphs: [
          "La herramienta principal no requiere cookie de cuenta. LinkToPrompt usa Google Tag Manager (contenedor {gtmId}) para cargar analítica y etiquetas relacionadas. Google puede establecer cookies o recopilar datos de uso (páginas vistas y ubicación aproximada derivada de IP) según sus políticas. Los proveedores de alojamiento también pueden conservar registros técnicos estándar para operar y asegurar el sitio.",
        ],
      },
      {
        heading: "Contacto",
        paragraphs: ["Preguntas: {email}."],
      },
    ],
  },
  terms: {
    metaTitle: "Términos del servicio",
    metaDescription:
      "Términos del servicio de LinkToPrompt — uso aceptable, limitaciones y exención de responsabilidad.",
    eyebrow: "Legal",
    title: "Términos del servicio",
    lastUpdated: "Última actualización: 3 de diciembre de 2026",
    intro:
      "Al usar LinkToPrompt en https://www.linktoprompt.com aceptas estos términos.",
    sections: [
      {
        heading: "El servicio",
        paragraphs: [
          "LinkToPrompt genera prompts de IA a partir de HTML público de una URL que proporcionas. No ejecuta por completo páginas con mucho JavaScript, no garantiza fidelidad perfecta a la app en vivo ni guarda tus URLs ni resultados como historial alojado.",
        ],
      },
      {
        heading: "Uso aceptable",
        bullets: [
          "Solo envía URLs que tengas permiso para acceder y analizar.",
          "No abuses del servicio, evites límites de tasa ni sondees redes internas.",
          "No uses los prompts generados para infringir derechos ajenos ni violar la ley aplicable.",
        ],
      },
      {
        heading: "Salida de IA",
        paragraphs: [
          "Los prompts se generan con modelos de OpenAI a partir del contenido extraído. Las salidas pueden ser incompletas o inexactas. Eres responsable de revisarlas y usarlas adecuadamente.",
        ],
      },
      {
        heading: "Exención de responsabilidad",
        paragraphs: [
          "El servicio se ofrece «tal cual» sin garantías de ningún tipo. En la máxima medida permitida por la ley, LinkToPrompt no es responsable de daños indirectos o consecuentes derivados del uso del servicio.",
        ],
      },
      {
        heading: "Contacto",
        paragraphs: ["{email}"],
      },
    ],
  },
};

export default es;