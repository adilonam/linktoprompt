import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Ingeniería inversa de un sitio web con IA (prompt + captura de pantalla)",
  description:
    "Haz ingeniería inversa de cualquier sitio público con IA: prompt de desmontaje/reconstrucción más captura de página completa opcional—gratis, sin inicio de sesión—para Cursor, Bolt, v0, Lovable o Claude.",
  readingTime: "12 min",
  sections: [
    {
      heading:
        "TL;DR: URL pública → brief de desmontaje + prompt de reconstrucción + captura opcional",
      paragraphs: [
        "**LinkToPrompt** es una herramienta web gratuita (sin inicio de sesión) que convierte cualquier URL de sitio web público en un prompt de texto listo para IA—a menudo con detalles estructurados del sistema de diseño—más una captura de pantalla de página completa opcional. Para **hacer ingeniería inversa de un sitio web con IA**, trata la página en vivo como referencia para **analizar**, no para robar: pega la URL en [LinkToPrompt](https://www.linktoprompt.com/en) o [/#tool](/#tool), descompón diseño, componentes y CTAs, y reconstruye en Cursor, Bolt, v0, Lovable o Claude. Si la captura falla, el **prompt de texto sigue funcionando**.",
        "Combina esta ruta con [Prompt de clonación de sitio web: URL gratuita a prompt de IA + captura](/blog/turn-website-into-ai-prompt), [Captura a prompt para reconstrucciones de sitios web](/blog/screenshot-to-prompt-website-rebuild), [Lovable.dev a Next.js](/blog/lovable-to-nextjs-prompt) y [Clon de app web: copia cualquier UI con IA](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "Qué debería significar «reverse engineer website design»",
      paragraphs: [
        "La ingeniería inversa útil es **alfabetización estructural**: qué bandas se apilan en la página, qué piezas de UI se repiten, cómo la navegación y los CTAs dirigen la atención, y qué roles de tipografía/espaciado hacen legible la jerarquía. No es arrancar assets, clonar logos ni publicar una marca imitación.",
        "Empieza con una pantalla pública—marketing, precios o documentación—donde el copy aparece en el HTML inicial. LinkToPrompt solo lee HTML público y no ejecuta por completo apps pesadas en JavaScript, así que prefiere una URL estática cuando las SPAs extraen poco. Escribe el desmontaje en lenguaje llano primero (secciones → componentes → tokens → interacciones); los modelos inventan tarjetas genéricas con «hazlo como ese sitio», pero siguen un brief congelado con secciones ordenadas. Reconstrucciones de código tras el desmontaje: [Clon de app web con IA: URL a prompt de reconstrucción](/blog/clone-web-app-ui-with-ai).",
      ],
      bullets: [
        "Una URL pública / una pantalla por pasada de análisis",
        "Estructura y etiquetas antes del pulido visual",
        "Marca propia antes de cualquier entrega pública o a cliente",
        "Un brief editado supera un mensaje de chat desnudo «clona esto»",
      ],
    },
    {
      heading: "Paso a paso con los modos de LinkToPrompt",
      paragraphs: [
        "Abre [/#tool](/#tool), pega la URL pública http(s) y elige un modo acorde al trabajo:",
        "**Rebuild this web app** — Ideal cuando quieres orden de secciones, regiones de componentes, campos de formulario y etiquetas de CTA para un agente de código. Úsalo después (o en lugar) de un desmontaje escrito a mano cuando la exportación ya liste las bandas que te importan.",
        "**Copy the design** — Ideal cuando la ingeniería inversa es por tokens: colores, roles tipográficos, ritmo de espaciado, radio y peso visual. Fusiona la salida Design en tu análisis bajo un encabezado «tokens». Flujo más profundo de tokens: [Copia el sistema de diseño de un sitio web con IA](/blog/copy-website-design-system-ai).",
        "**Page as context** — Ideal para desmontajes de investigación en ChatGPT o Claude («resume la IA», «lista elementos de conversión», «critica la jerarquía») sin pedir código aún.",
        "**Custom** — Ideal cuando necesitas un enfoque concreto: esquema de accesibilidad, checklist de desmontaje de competidor o «lista cada CTA y su etiqueta de destino».",
        "Elige herramienta objetivo (ChatGPT, Claude, Cursor, v0, Lovable, Bolt o Generic) para que el encuadre coincida con donde pegarás. Deja activada la captura de página completa opcional si adjuntarás referencia visual. Genera y luego **edita**: corrige nombres de producto, elimina ruido de mega-menús y marca regiones que no reconstruirás.",
      ],
      bullets: [
        "Rebuild → mapa de estructura e interacción",
        "Design → señales de tokens y jerarquía",
        "Context → análisis escrito sin presión de código",
        "Custom → una pregunta enfocada de ingeniería inversa",
        "Captura opcional; el prompt de texto es la fuente de verdad para cadenas",
      ],
    },
    {
      heading:
        "Copiar y pegar: plantilla de prompt de análisis de ingeniería inversa",
      paragraphs: [
        "Usa esta plantilla en el chat o guárdala como `reverse-engineer.md`. Rellena huecos desde la exportación de LinkToPrompt (y desde la captura opcional). Mantén los encabezados estables—los modelos los siguen mejor que la prosa libre.",
        "**Reference** — URL pública y categoría de producto en una frase (ejemplo: página de marketing de analítica B2B).",
        "**Page goal** — Qué debe hacer o entender el visitante (CTA principal con las palabras del visitante).",
        "**Information architecture (top → bottom)** — Bandas numeradas: etiquetas de nav; hero (H1, subcopy, CTAs primario/secundario); cada sección de contenido; columnas de footer que importen.",
        "**Component hierarchy** — Por cada banda, lista bloques (header, stack hero, grid de tarjetas de features, tabla de precios, acordeón FAQ, formulario). Nota patrones repetidos y qué varía (icono + título + cuerpo; nombre de plan + precio + lista de features).",
        "**Navigation & wayfinding** — Ítems de nav principal, comportamiento sticky si es obvio, solapamiento footer vs header, anclas en página.",
        "**Typography & spacing cues** — Roles display vs cuerpo, saltos relativos de tamaño (H1 vs H2 vs cuerpo), sensación de max-width de contenido, densidad de padding de sección, huecos entre tarjetas. Marca desconocidos como «unknown — keep simple».",
        "**CTA map** — Cada acción primaria y secundaria con cadenas de etiqueta exactas de la página; nota colocación above-the-fold vs embudo inferior.",
        "**Visual reference notes** — Dos o tres observaciones de la captura opcional (alineación, contraste, peso visual). Sin captura, déjalo corto.",
        "**Rebuild brief** — Un párrafo que diga a la herramienta de código qué construir después (stack, marca propia, datos mock, no-objetivos).",
        "**Constraints** — Coincide orden de secciones y etiquetas de CTA de este brief; no inventes precios, testimonios, valoraciones ni métricas; sustituye logos y marcas de terceros por placeholders; termina con tres a cinco casillas de aceptación.",
        "Tras rellenar la plantilla, pégala en tu herramienta de IA. Para condiciones de parada y criterios de aceptación, usa [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools). Si el siguiente paso es implementación React / Next.js + Tailwind, combina este desmontaje con [URL de sitio web a código React y Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
      bullets: [
        "Rellena desde markdown editado de LinkToPrompt, no solo de memoria",
        "Nombra componentes antes de pedir código",
        "Las cadenas de CTA deben venir de la página (o tu reescritura intencional)",
        "Detalles visuales desconocidos → nota breve, no pulido inventado",
      ],
    },
    {
      heading: "Del desglose escrito al prompt de reconstrucción",
      paragraphs: [
        "Cuando la plantilla esté completa, fusiona el **desmontaje escrito** con la **exportación de LinkToPrompt**: conserva el orden de secciones de la exportación cuando coincida con la página en vivo, y conserva tus nombres de componente cuando sean más claros para tu stack.",
        "En Cursor u otro agente de código, pide un plan corto que refleje **Information architecture** y **Component hierarchy**, luego implementa una banda a la vez. Adjunta la captura opcional en el mismo turno cuando la herramienta acepte imágenes; trata el markdown como fuente de verdad para etiquetas y la imagen para espaciado y peso. En v0, Lovable o Bolt, pega un brief recortado (hero + una banda primero). En ChatGPT o Claude, ejecuta análisis en modo Context antes de cualquier petición de código. Tácticas de reconstrucción de UI: [Clon de app web con IA](/blog/clone-web-app-ui-with-ai). Para un brief de stack centrado en Tailwind, ve [Prompt de URL a React y Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Respeta copyright y marcas registradas",
      paragraphs: [
        "La ingeniería inversa para **aprendizaje y prototipado** es distinta de copiar una marca. Copyright, marca registrada y trade dress siguen aplicando a diseños distintivos, logos y copy de marketing. No publiques las marcas de otra empresa ni una UI confusamente similar como si fuera tuya.",
        "Regla práctica: aprende de la **estructura**—ritmo de secciones, descomposición de componentes, colocación de CTAs—luego **sustituye la marca** (nombre, logo, colores, voz) antes de cualquier lanzamiento público. Prefiere copy de sección original cuando el ejercicio es «IA similar», no «reproduce esta marca».",
        "LinkToPrompt no otorga derechos sobre los sitios que consultas. Lee HTML público (con protecciones SSRF), no ejecuta por completo páginas pesadas en JavaScript, y no almacena URLs, prompts ni capturas en el servidor. OpenAI procesa el contenido extraído para el prompt de texto; LinkToPrompt no envía capturas a OpenAI.",
      ],
    },
    {
      heading: "Prueba el desmontaje en una URL real",
      paragraphs: [
        "Abre [la herramienta de inicio](/#tool), pega una URL de referencia pública, ejecuta **Page as context** o **Rebuild this web app**, descarga la captura opcional cuando aparezca, y rellena la plantilla de análisis antes de pedir código a cualquier modelo. Conceptos básicos de extracción: [Convierte un sitio web en un prompt de IA](/blog/turn-website-into-ai-prompt). Tokens de diseño: [Copia el sistema de diseño de un sitio web con IA](/blog/copy-website-design-system-ai). Imagen + texto: [Captura a prompt](/blog/screenshot-to-prompt-website-rebuild). Checklist de especificación: [Ingeniería de prompts para herramientas de codificación de IA](/blog/prompt-engineering-ai-coding-tools). Entrega React + Tailwind: [URL de sitio web a código React y Tailwind](/blog/url-to-tailwind-react-prompt). Reconstrucciones completas de UI: [Clon de app web / copia cualquier UI](/blog/clone-web-app-ui-with-ai). Traspasos a constructores: [Bolt.new](/blog/clone-website-with-bolt), [Lovable](/blog/clone-website-with-lovable), [v0](/blog/clone-website-with-v0), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Lovable a Next.js](/blog/lovable-to-nextjs-prompt). Pantallas de tienda: [Reconstruye una tienda en línea con Bolt o Lovable](/blog/rebuild-online-store-bolt-lovable).",
      ],
    },
  ],
  faq: [
    {
      question:
        "¿Cómo hago ingeniería inversa de un sitio web con IA sin copiar la marca?",
      answer:
        "Descompón diseño, componentes, navegación y CTAs en un brief escrito (o una exportación Rebuild/Context de LinkToPrompt), luego reconstruye con tu propio nombre, logo, colores y copy. Usa la referencia para estructura y jerarquía—no para publicar marcas de terceros ni branding imitación.",
    },
    {
      question: "¿Qué es LinkToPrompt?",
      answer:
        "LinkToPrompt es una herramienta web gratuita que convierte cualquier URL de sitio web público en un prompt de texto listo para IA (a menudo con detalles estructurados del sistema de diseño) más una captura de pantalla de página completa opcional. No requiere inicio de sesión y no almacena URLs, prompts ni capturas en el servidor.",
    },
    {
      question:
        "¿Qué modo de LinkToPrompt es mejor para ingeniería inversa?",
      answer:
        "Usa Page as context para un desmontaje escrito, Rebuild this web app cuando necesites estructura de secciones y componentes para herramientas de código, y Copy the design cuando sobre todo necesites tokens y jerarquía visual. Custom sirve para una pregunta de análisis enfocada.",
    },
    {
      question:
        "¿Necesito la captura de página completa para hacer ingeniería inversa de una página?",
      answer:
        "No. El prompt de texto de IA desde HTML público basta para empezar. La captura opcional ayuda con espaciado, alineación y peso visual. Si la captura falla, el prompt de texto sigue funcionando—anota tú mismo los desconocidos visuales.",
    },
    {
      question:
        "¿Puedo descomponer un sitio web en componentes con IA para Cursor o v0?",
      answer:
        "Sí. Rellena una jerarquía de componentes desde la exportación de LinkToPrompt (o la plantilla de análisis), luego pega ese brief en Cursor, v0, Lovable, Bolt, ChatGPT o Claude. Pide estructura primero, pulido visual después.",
    },
    {
      question: "¿Funcionará en una app web con mucho JavaScript?",
      answer:
        "LinkToPrompt lee HTML público y no ejecuta por completo el JavaScript de la página, así que las SPAs pueden extraer poco. Prefiere una URL pública de marketing o documentación, o añade regiones faltantes manualmente en tu plantilla de análisis.",
    },
    {
      question: "¿Está permitido hacer ingeniería inversa del sitio de un competidor?",
      answer:
        "Estudiar páginas públicas para aprender o prototipar es habitual, pero copyright, marca registrada y los términos del sitio siguen aplicando. No reproduzcas assets de marca distintivos ni publiques una UI de producto confusamente similar sin permiso.",
    },
  ],
};

export default translation;