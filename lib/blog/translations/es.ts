import type { BlogLocaleTranslations } from "./types";

const translations: BlogLocaleTranslations = {
  "clone-web-app-ui-with-ai": {
    title: "Clon de aplicación web: copie cualquier interfaz de usuario con IA (mensaje + captura de pantalla)",
    description: "Clona la interfaz de usuario de una aplicación web con IA: convierte una URL pública en un mensaje de reconstrucción más una captura de pantalla opcional de página completa; luego, pégala en Cursor, Copilot, v0, Lovable o Bolt. El texto funciona si la captura falla.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Respuesta corta: clonar/copiar cualquier interfaz de usuario de una aplicación web desde una URL",
        paragraphs: ["Un **web app clone** que le permite **copy any UI with AI** comienza convirtiendo una URL pública en un resumen de reconstrucción y luego pega esa especificación congelada en Cursor, GitHub Copilot, v0, Lovable o Bolt. Un vago “hacer que se parezca a esta aplicación” falla porque los modelos inventan tarjetas y diseños genéricos; en su lugar, una captura de pantalla **URL to prompt** más una captura de pantalla opcional de página completa brinda estructura, jerarquía, etiquetas y base visual."],
      },
      {
        heading: "Prepare la referencia antes de solicitarla.",
        paragraphs: ["Elija primero un **single screen**: inicio del panel, panel de configuración o paso de incorporación, no un producto completo. LinkToPrompt lee HTML público y no ejecuta completamente shells con mucho JS, así que elija una URL donde la copia y la estructura críticas aparezcan en el documento inicial."],
      },
      {
        heading: "Cursor: archivos, componentes y diferencias",
        paragraphs: ["Cursor funciona mejor cuando el mensaje define **file boundaries**. Solicite `components/sidebar.tsx`, `app/(dashboard)/page.tsx` y un `lib/mock-data.ts` en el primer mensaje. Pegue la sección de reconstrucción LinkToPrompt como un bloque cercado con la etiqueta `reference spec`."],
      },
      {
        heading: "v0: generación rápida de UI a partir de la estructura",
        paragraphs: ["v0 favorece la salida **component-level**. Recorte el mensaje de reconstrucción al héroe, la cuadrícula de funciones y un widget interactivo. Coloque fichas de diseño en la parte superior (hexadecimal primario, fuente, radio del borde). v0 seguirá inventando el espaciado a menos que cite \"cuadrícula de 8px\" o copie líneas simbólicas del modo Diseño."],
      },
      {
        heading: "Lovable y Bolt: shells de pila completa",
        paragraphs: ["Lovable y Bolt quieren **product language**: historias de usuarios, modelos de datos y pantallas. Introduzca la salida LinkToPrompt como \"Pantalla: Configuración\" con campos enumerados en HTML. Empareje cada campo con el tipo y las sugerencias de validación que infiera (correo electrónico, obligatorio, longitud máxima)."],
      },
      {
        heading: "Asignación de regiones HTML a componentes",
        paragraphs: ["Lea el resultado de la reconstrucción LinkToPrompt como un **region list**: encabezado, puntos de referencia principales, aparte, patrones de tarjetas repetidos y grupos de formas. Dibuje un diagrama de caja rápido en papel o en Excalidraw antes de solicitarlo: los agentes reflejan su descomposición."],
      },
      {
        heading: "Revisar la lista de verificación compartida entre herramientas",
        paragraphs: ["Comparar **information architecture**: mismo número de entradas de navegación principales, mismo orden de sección, mismos niveles de encabezado. La escala de tipografía y los roles de color ocupan un segundo lugar, pero siguen siendo importantes para los clones creíbles."],
      },
      {
        heading: "Flujos de trabajo relacionados",
        paragraphs: ["¿Prefieres derribar la estructura antes de codificar? Ver [. ¿Necesita un esqueleto de relleno? Ver](/blog/reverse-engineer-website-with-ai)[.](/blog/web-app-clone-prompt-template)"],
      },
    ],
    faq: [
      {
        question: "¿Qué significa aquí \"clonar una aplicación web\" o \"copiar cualquier interfaz de usuario\" con IA?",
        answer: "Significa convertir una URL pública en un mensaje de reconstrucción más una captura de pantalla opcional de página completa, luego pegar ese resumen congelado en Cursor, Copilot, v0, Lovable o Bolt, sin pedirle al modelo que navegue por el sitio en vivo sin ayuda.",
      },
      {
        question: "¿Puedo copiar cualquier interfaz de usuario desde una aplicación web pública con IA?",
        answer: "Puede generar un mensaje de reconstrucción estructurado a partir de una URL pública y utilizarlo como ayuda para la especificación. LinkToPrompt lee únicamente HTML público; Las marcas distintivas, los logotipos y los activos protegidos aún requieren sus propios reemplazos a menos que tenga derechos.",
      },
      {
        question: "¿Es legal clonar la interfaz de usuario de otro sitio?",
        answer: "El HTML público le ayuda a describir el diseño para el aprendizaje y la creación de prototipos. Los derechos de autor, las marcas registradas y la imagen comercial aún se aplican a los diseños distintivos. Utilice clones de forma privada para practicar o con la marca original a menos que tenga permiso.",
      },
      {
        question: "¿Por qué mi aplicación con mucho JS se extrae mal?",
        answer: "LinkToPrompt no ejecuta el entorno JavaScript completo del navegador. Utilice una URL de marketing estática, una página de documentos o agregue una copia manual para las regiones que faltan.",
      },
      {
        question: "¿Qué herramienta es más rápida para obtener una copia perfecta en píxeles?",
        answer: "Ninguno garantiza la perfección de los píxeles. v0 es rápido para componentes; Cursor es más fuerte para repositorios integrados. Espere un pulido manual para lograr espacios y un comportamiento receptivo.",
      },
      {
        question: "¿Debo usar el modo Reconstruir o Diseño?",
        answer: "Reconstrucción de la estructura de componentes y regiones de la pantalla; Diseño para tokens y jerarquía visual. Muchos equipos ejecutan ambos y combinan las secciones en un mensaje maestro.",
      },
      {
        question: "¿Cómo evito refactores de IA infinitos?",
        answer: "Primero bloquee la estructura, luego los ajustes visuales. Defina los criterios de finalización (las etiquetas de navegación coinciden, el texto del CTA del héroe coincide) antes de solicitar ajustes de color o sombra.",
      },
      {
        question: "¿LinkToPrompt proporciona tanto un mensaje como una captura de pantalla?",
        answer: "Sí. Cada ejecución produce un mensaje de texto listo para IA a partir de HTML público. Una captura de pantalla de página completa es opcional y se muestra junto al mensaje cuando la captura se realiza correctamente. Si la captura de pantalla falla, el mensaje de texto aún funciona.",
      },
    ],
  },
  "clone-website-with-claude-code": {
    title: "Clonar un sitio web con el código Claude (solicitud de URL + captura de pantalla)",
    description: "Clona un sitio web con el código Claude: convierte una URL pública en un mensaje de IA + captura de pantalla de página completa opcional, luego reconstruye el diseño para tu propio proyecto en el repositorio.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Por qué el código Claude necesita una página breve congelada",
        paragraphs: ["Solicitar al código Claude que “clone este sitio web” desde una URL simple a menudo se bloquea: es posible que el agente no obtenga la página en vivo de la manera esperada, o inventa el diseño y la copia. Una ruta más clara es **URL → structured prompt (+ optional full-page screenshot) → ⟦B10⟧ Code**, por lo que el modelo obtiene etiquetas congeladas, orden de secciones y señales visuales antes de editar su repositorio."],
      },
      {
        heading: "Copyright y alcance: reconstruir el diseño, no los activos de la marca",
        paragraphs: ["Trate la referencia como **inspiration for structure** (orden de sección, jerarquía y patrones de interacción) para su propio producto. No envíe logotipos, marcas comerciales, ilustraciones de propiedad ni afirmaciones de marketing textuales de otra empresa como si fueran suyos."],
      },
      {
        heading: "Paso a paso: URL al mensaje + captura de pantalla para el código Claude",
        paragraphs: ["**1. Pick one public screen.** Elija una página de marketing, una página de documentos o una URL de destino simple donde aparezcan encabezados y CTA en el HTML inicial. Los shells pesados ​​renderizados por el cliente pueden extraerse ligeramente porque LinkToPrompt no ejecuta completamente el JavaScript de la página."],
      },
      {
        heading: "Copiar y pegar plantilla de mensaje para el código Claude",
        paragraphs: ["Pegue este bloque después de limpiar la exportación LinkToPrompt (o combine la exportación bajo el encabezado \"Especificación de referencia\"). Ajuste las rutas y apile para que coincidan con su repositorio."],
      },
      {
        heading: "Claude Código: cómo informar al agente",
        paragraphs: ["Abra su proyecto en Código Claude. Prefiere poner `references/page-spec.md` (y `references/page.png` cuando esté disponible) en el repositorio para poder señalar al agente rutas estables en lugar de volver a pegar cada turno."],
      },
      {
        heading: "Revise la lista de verificación antes de dar por finalizada la reconstrucción",
        paragraphs: ["Compare **information architecture** primero: las mismas etiquetas de navegación principales, el mismo orden de sección, los mismos niveles de encabezado que el mensaje limpio. Luego, compare la jerarquía visual con la captura de pantalla en el ancho del escritorio que mencionó en el informe."],
      },
    ],
    faq: [
      {
        question: "¿Puede el código Claude simplemente abrir la URL activa?",
        answer: "Puedes pegar una URL en el chat, pero los agentes aún necesitan una descripción de página confiable. LinkToPrompt convierte una URL pública en un resumen de rebajas editado (y una captura de pantalla opcional) que puede versionar en git y reutilizar en todas las sesiones.",
      },
      {
        question: "¿La captura de pantalla tiene que realizarse correctamente?",
        answer: "No. LinkToPrompt genera el mensaje de texto incluso cuando la captura de pantalla no está disponible. Adjunta la imagen cuando la tengas; de lo contrario, proceda con el texto y observe usted mismo los espacios visuales.",
      },
      {
        question: "¿Qué modo LinkToPrompt debo usar con el código Claude?",
        answer: "Utilice Rebuild para estructura y CTA; Diseño para tokens y jerarquía visual. Muchos equipos ejecutan ambos y combinan las secciones en un archivo de referencia antes de solicitar el Código Claude.",
      },
      {
        question: "¿Funcionará esto en un SPA con mucho JavaScript?",
        answer: "LinkToPrompt lee HTML público y no ejecuta completamente JavaScript de la página, por lo que los SPA pueden extraer poco. Prefiera una URL estática de marketing o documentos, o agregue manualmente las regiones que faltan antes de informar al agente.",
      },
      {
        question: "¿Está bien copiar la marca de otro sitio?",
        answer: "No. Utilice el flujo de trabajo para reconstruir el diseño y la estructura de su propio proyecto o de aprendizaje. Reemplace logotipos, marcas comerciales y elementos distintivos de la marca por los suyos propios, a menos que tenga permiso.",
      },
    ],
  },
  "clone-website-with-cursor": {
    title: "Clonar un sitio web con Cursor (URL gratuita → Mensaje + captura de pantalla)",
    description: "Solicitud de URL gratuita para Cursor: pegue un sitio web público, obtenga una reducción lista para IA más una captura de pantalla opcional de página completa, guarde ambos en el repositorio y luego reconstruya una pantalla con criterios de aceptación claros.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Respuesta corta: URL gratuita → mensaje Cursor (+ captura de pantalla de página completa)",
        paragraphs: ["Para **clone a website with ⟦B1⟧** (reconstrucción de la interfaz de usuario, no `git clone`), pegue una URL pública en [/](https://www.linktoprompt.com/)[, elija](/#tool)**Rebuild** (o **Design**), establezca el destino en **⟦B2⟧** y genere un resumen **free URL-to-prompt** más un **optional full-page screenshot**. Guarde ambos en el repositorio, menciónelos con @ y reconstruya una pantalla con criterios de aceptación claros. Pedirle a Cursor que \"clone este sitio web\" a partir de una URL simple generalmente falla: el agente llena los vacíos con diseños genéricos."],
      },
      {
        heading: "Lo que obtienes de una URL pública",
        paragraphs: ["LinkToPrompt recupera HTML público (con comprobaciones SSRF), extrae señales como títulos, etiquetas meta/OG, encabezados, enlaces de navegación, botones, formularios, texto visible dentro de un presupuesto, imágenes alternativas, colores y fuentes vinculadas, luego le pide a OpenAI que le dé forma a un mensaje pulido para su modo y herramienta de destino."],
      },
      {
        heading: "Paso a paso: URL al mensaje Cursor + captura de pantalla",
        paragraphs: ["**1. Pick one screen.** Elija una única página pública (héroe de destino, precios o configuración), no un producto completo. Abra [y pegue la URL.](/#tool)"],
      },
      {
        heading: "Cómo informar a Cursor para que el clon se mantenga sobre los rieles",
        paragraphs: ["Nombre **file boundaries** al principio: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`. Pegue o @-adjunte la sección de reconstrucción LinkToPrompt como una `reference spec` vallada. Dígale a Cursor que la rebaja es normativa para **labels and section order**; la captura de pantalla (si se adjunta) es normativa para **spacing, alignment, and visual weight** y prohíbe inventar testimonios, métricas o precios que no estén presentes en el texto."],
      },
      {
        heading: "Modo Reconstruir vs Diseño dentro de un hilo Cursor",
        paragraphs: ["Ejecute **Rebuild** cuando necesite regiones de componentes y copia de CTA. Ejecute **Design** cuando la primera pasada parezca estructuralmente correcta pero los colores, los roles de tipo o el espaciado no parezcan correctos; luego pegue un bloque de token corto en el mismo hilo Cursor. Muchos equipos fusionan ambas exportaciones en una `page-spec.md` antes de solicitar el código."],
      },
      {
        heading: "Revise la lista de verificación antes de dar por terminado el clon",
        paragraphs: ["Compare **information architecture**: las mismas etiquetas de navegación principales, el mismo orden de sección, los mismos niveles de encabezado que el mensaje limpio. Luego, compare la jerarquía visual con la captura de pantalla en el ancho del escritorio que mencionó en el informe."],
      },
      {
        heading: "Flujos de trabajo relacionados",
        paragraphs: ["¿Prefieres otros agentes? Consulte [,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[o](/blog/clone-website-with-windsurf-replit-agent)[. ¿Construyendo en Lovable, Bolt o v0? Ver](/blog/clone-website-with-gemini)[. ¿Mover una vista previa de Lovable/Bolt/v0 a App Router? Ver](/blog/website-to-lovable-bolt-⟦B3⟧-prompt)[. ¿Modernizando su propio sitio? Ver](/blog/lovable-to-nextjs-prompt)[.](/blog/redesign-website-with-ai-prompt)"],
      },
    ],
    faq: [
      {
        question: "¿Cómo clono un sitio web con Cursor (frente a clonar un repositorio de git)?",
        answer: "Clonar un sitio web en Cursor significa reconstruir una página pública desde un mensaje estructurado, sin ejecutar git clone. Genere un resumen de URL a solicitud (y una captura de pantalla opcional) con LinkToPrompt, guárdelo en su repositorio, menciónelo con @ y solicite a Cursor que implemente una pantalla con criterios de aceptación claros.",
      },
      {
        question: "¿Qué es un mensaje de clonación Cursor o un mensaje de clonación de sitio web?",
        answer: "Es un resumen de rebajas congelado y listo para IA (más una captura de pantalla opcional de página completa) que describe las etiquetas, las secciones y el diseño de una página pública para que Cursor pueda copiar/reconstruir la pantalla sin adivinar a partir de una URL simple.",
      },
      {
        question: "¿Puede Cursor abrir la URL activa en lugar de usar LinkToPrompt?",
        answer: "Puedes pegar una URL en el chat, pero Cursor aún necesita una descripción de página confiable. LinkToPrompt convierte una URL pública en un resumen de rebajas editado (y una captura de pantalla opcional) que puede versionar en git y @-mention de manera consistente.",
      },
      {
        question: "¿La captura de pantalla debe realizarse correctamente para el flujo de trabajo Cursor?",
        answer: "No. LinkToPrompt genera el mensaje de texto incluso cuando la captura de pantalla no está disponible. Adjunta la imagen cuando la tengas; de lo contrario, proceda con el texto y observe usted mismo los espacios visuales.",
      },
      {
        question: "¿Qué modo LinkToPrompt debo usar para clonar en Cursor?",
        answer: "Utilice Rebuild para estructura y CTA; Diseño para tokens y jerarquía visual. Muchos equipos ejecutan ambos y combinan las secciones en un archivo de referencia antes de solicitar Cursor.",
      },
      {
        question: "¿Funcionará esto en un SPA con mucho JavaScript?",
        answer: "LinkToPrompt lee HTML público y no ejecuta completamente JavaScript de la página, por lo que los SPA pueden extraer poco. Prefiere una URL estática de marketing o documentos, o agrega manualmente las regiones que faltan antes de informar a Cursor.",
      },
      {
        question: "¿Es legal clonar el diseño de otro sitio en Cursor?",
        answer: "Es común utilizar una página pública como especificación de aprendizaje o creación de prototipos, pero aún se aplican los derechos de autor, las marcas registradas y la imagen comercial. Reconstruya con su propia marca a menos que tenga permiso para reutilizar diseños o recursos distintivos.",
      },
      {
        question: "¿LinkToPrompt proporciona un mensaje y una captura de pantalla para Cursor?",
        answer: "Sí. Obtiene un mensaje de texto listo para IA desde HTML público y una captura de pantalla de página completa opcional para descargar. Si la captura de pantalla no está disponible, el mensaje de texto aún funciona para los flujos de trabajo @-mention en Cursor.",
      },
    ],
  },
  "clone-website-with-gemini": {
    title: "Clonar un sitio web con Gemini / Google AI Studio",
    description: "Clona un sitio web con Gemini: pega una URL en LinkToPrompt, copia el mensaje AI y la captura de pantalla opcional de página completa, luego reconstruye en Gemini o AI Studio.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Respuesta corta: URL para solicitar, luego Gemini",
        paragraphs: ["Para **clone a website with ⟦B1⟧** (o Google AI Studio / Gemini CLI) usando un flujo de trabajo de URL a solicitud: pegue una URL pública en [(o](https://www.linktoprompt.com/)[), copie el mensaje de texto generado listo para IA y la captura de pantalla opcional de página completa, luego entregue ambos a Gemini y pídale que reconstruya una pantalla para su propio producto. Un simple mensaje \"clonar este sitio\" deja al modelo adivinando las etiquetas y el diseño; un escrito congelado lo mantiene conectado a tierra.](/#tool)"],
      },
      {
        heading: "Copyright y marcas registradas: reconstruir patrones, no activos de marca",
        paragraphs: ["Utilice un sitio de referencia para **learn layout and information architecture** (orden de secciones, jerarquía, patrones de interacción) para su propio producto. No envíe logotipos, marcas comerciales, ilustraciones de propiedad ni afirmaciones de marketing textuales de otra empresa como si fueran suyos."],
      },
      {
        heading: "Paso a paso: pegar URL → mensaje (+ captura de pantalla) → Gemini",
        paragraphs: ["**1. Pick one public screen.** Elija una página de marketing, una página de documentos o una URL de destino simple donde aparezcan encabezados y CTA en el HTML inicial. Los shells pesados ​​renderizados por el cliente pueden extraerse ligeramente porque LinkToPrompt no ejecuta completamente el JavaScript de la página."],
      },
      {
        heading: "Aplicación Gemini, Google AI Studio y CLI Gemini",
        paragraphs: ["**⟦B1⟧ app**: pega la sección de reconstrucción LinkToPrompt y luego adjunta la captura de pantalla de página completa si tu chat admite imágenes. Liderar con instrucciones: tratar la rebaja como normativa para las etiquetas y el orden de las secciones; utilice la imagen para el espaciado y el peso visual; Prohibir inventar testimonios, métricas o precios que no estén en el texto."],
      },
      {
        heading: "Puede seguir el resumen de copiar y pegar Gemini",
        paragraphs: ["Pegue este bloque después de limpiar la exportación LinkToPrompt (o combine la exportación en \"Especificación de referencia\"). Ajuste la pila y las rutas para que coincidan con su proyecto."],
      },
      {
        heading: "Consejos para un buen ciclo de iteración",
        paragraphs: ["Separe los pases **structure** de los pases **visual**. Primero haga coincidir los encabezados, las llamadas a la acción y el recuento de tarjetas con la rebaja; luego ajuste el espacio y el color con respecto a la captura de pantalla. Mezclar ambos en cada mensaje invita a reescribir el diseño de trabajo."],
      },
      {
        heading: "Flujos de trabajo relacionados",
        paragraphs: ["¿Prefieres un agente IDE en lugar de chatear? Consulte [o](/blog/clone-website-with-cursor)[. ¿Prefieres el código Claude o Windsurf? Ver](/blog/clone-website-with-github-copilot)[.](/blog/clone-website-with-claude-code)"],
      },
    ],
    faq: [
      {
        question: "¿Puede Gemini simplemente abrir la URL activa?",
        answer: "Puede pegar una URL en el chat cuando las funciones de navegación o búsqueda estén disponibles, pero los resultados varían según el producto y la política. LinkToPrompt convierte una URL pública en un resumen de rebajas editado (y una captura de pantalla opcional) que puede reutilizar de manera consistente en las sesiones de la aplicación Gemini, AI Studio o CLI.",
      },
      {
        question: "¿La captura de pantalla tiene que realizarse correctamente?",
        answer: "No. LinkToPrompt genera el mensaje de texto incluso cuando la captura de pantalla no está disponible. Adjunta la imagen cuando la tengas; de lo contrario, proceda con el texto y observe usted mismo los espacios visuales.",
      },
      {
        question: "¿Qué modo LinkToPrompt debo usar para Gemini?",
        answer: "Utilice Rebuild para estructura y CTA; Diseño para tokens y jerarquía visual; Contexto cuando solo necesita el texto de la página para el análisis. Muchos flujos de trabajo ejecutan Reconstrucción y Diseño, luego fusionan las secciones antes de pegarlas en Gemini.",
      },
      {
        question: "¿Es Google AI Studio diferente de la aplicación Gemini para este flujo de trabajo?",
        answer: "Ambos pueden aceptar un resumen LinkToPrompt pegado. AI Studio se utiliza a menudo para iteraciones y mensajes estructurados más largos; la aplicación Gemini es conveniente para chats multimodales rápidos cuando está disponible adjuntar imágenes. El resumen y la lista de verificación de aceptación siguen siendo los mismos.",
      },
      {
        question: "¿Es lo mismo que copiar la marca de otro sitio?",
        answer: "No. Utilice el flujo de trabajo para reconstruir el diseño y la estructura de su propio proyecto o de aprendizaje. Reemplace logotipos, marcas comerciales y elementos distintivos de la marca a menos que tenga permiso.",
      },
      {
        question: "¿Funcionará esto en un SPA con mucho JavaScript?",
        answer: "LinkToPrompt lee HTML público y no ejecuta completamente JavaScript de la página, por lo que los SPA pueden extraer poco. Prefiere una URL estática de marketing o documentos, o agrega manualmente las regiones que faltan antes de informar a Gemini.",
      },
    ],
  },
  "clone-website-with-github-copilot": {
    title: "Cómo clonar un sitio web con GitHub Copilot (modo agente)",
    description: "Clonar un sitio web con el modo agente GitHub Copilot en VS Code: pegue una URL en LinkToPrompt, copie el mensaje (+ captura de pantalla opcional) y luego repita en Copilot.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Respuesta corta: URL para solicitar, luego Copilot modo agente",
        paragraphs: ["Para **clone a website with ⟦B3⟧ ⟦B1⟧ (agent mode)** usar un flujo de trabajo de URL a solicitud: pegue una URL pública en [(o](https://www.linktoprompt.com/)[), copie el mensaje de texto generado listo para IA y la captura de pantalla opcional de página completa, luego entregue esos artefactos a Copilot en](/#tool)**agent mode** en VS Code e itere. Un simple chat de “clonar este sitio” deja al agente adivinando las etiquetas y el diseño; un escrito congelado lo mantiene conectado a tierra."],
      },
      {
        heading: "Copyright y marcas registradas: reconstruir patrones, no activos de marca",
        paragraphs: ["Utilice un sitio de referencia para **learn layout and information architecture** (orden de secciones, jerarquía, patrones de interacción) para su propio producto. No envíe logotipos, marcas comerciales, ilustraciones de propiedad ni afirmaciones de marketing textuales de otra empresa como si fueran suyos."],
      },
      {
        heading: "Paso a paso: pegar URL → mensaje (+ captura de pantalla) → Copilot",
        paragraphs: ["**1. Pick one public screen.** Elija una página de marketing, una página de documentos o una URL de destino simple donde aparezcan encabezados y CTA en el HTML inicial. Los shells pesados ​​renderizados por el cliente pueden extraerse ligeramente porque LinkToPrompt no ejecuta completamente el JavaScript de la página."],
      },
      {
        heading: "GitHub Copilot modo agente: cómo ejecutar el bucle",
        paragraphs: ["En VS Code, abra la vista de chat Copilot y seleccione **Agent** en el menú desplegable agentes/modo (las etiquetas pueden cambiar; verifique los documentos GitHub Copilot actuales si su interfaz de usuario es diferente). El modo agente está diseñado para un trabajo de varios pasos: puede buscar en el espacio de trabajo, proponer ediciones de archivos y ejecutar comandos de terminal que usted apruebe hasta que finalice la tarea o la redirija."],
      },
      {
        heading: "Consejos para un buen ciclo de iteración",
        paragraphs: ["Separe los pases **structure** de los pases **visual**. Primero haga coincidir los encabezados, las llamadas a la acción y el recuento de tarjetas con la rebaja; luego ajuste el espacio y el color con respecto a la captura de pantalla. Mezclar ambos en cada mensaje invita a reescribir el diseño de trabajo."],
      },
      {
        heading: "Flujos de trabajo relacionados",
        paragraphs: ["¿Prefieres hábitos de @mención específicos de Cursor? Ver [. ¿Prefieres el código Claude o Windsurf? Consulte](/blog/clone-website-with-cursor)[y](/blog/clone-website-with-claude-code)[. ¿Prefieres Gemini? Ver](/blog/clone-website-with-windsurf-replit-agent)[.](/blog/clone-website-with-gemini)"],
      },
    ],
    faq: [
      {
        question: "¿Puede Copilot simplemente abrir la URL activa?",
        answer: "Puedes pegar una URL en el chat, pero los agentes aún necesitan una descripción de página confiable. LinkToPrompt convierte una URL pública en un resumen de rebajas editado (y una captura de pantalla opcional) que puede versionar en git y adjuntar de forma consistente.",
      },
      {
        question: "¿La captura de pantalla tiene que realizarse correctamente?",
        answer: "No. LinkToPrompt genera el mensaje de texto incluso cuando la captura de pantalla no está disponible. Adjunta la imagen cuando la tengas; de lo contrario, proceda con el texto y observe usted mismo los espacios visuales.",
      },
      {
        question: "¿Qué modo LinkToPrompt debo usar para el modo agente Copilot?",
        answer: "Utilice Rebuild para estructura y CTA; Diseño para tokens y jerarquía visual. Muchos flujos de trabajo ejecutan ambos y combinan las secciones en un archivo de referencia antes de solicitar Copilot.",
      },
      {
        question: "¿Es lo mismo que copiar la marca de otro sitio?",
        answer: "No. Utilice el flujo de trabajo para reconstruir el diseño y la estructura de su propio proyecto o de aprendizaje. Reemplace logotipos, marcas comerciales y elementos distintivos de la marca a menos que tenga permiso.",
      },
      {
        question: "¿Funcionará esto en un SPA con mucho JavaScript?",
        answer: "LinkToPrompt lee HTML público y no ejecuta completamente JavaScript de la página, por lo que los SPA pueden extraer poco. Prefiere una URL estática de marketing o documentos, o agrega manualmente las regiones que faltan antes de informar a Copilot.",
      },
    ],
  },
  "clone-website-with-lovable": {
    title: "Clonar un sitio web con Lovable (URL → Lovable Mensaje + captura de pantalla)",
    description: "Clona un sitio web con Lovable: pega una URL pública en LinkToPrompt, genera un mensaje de Markdown listo para Lovable más una captura de pantalla opcional de página completa, luego reconstruye sección por sección en lovable.dev.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Respuesta corta: URL → Lovable mensaje (+ captura de pantalla)",
        paragraphs: ["Para **clone a website with ⟦B2⟧** (lovable.dev), pegue una URL pública en [(o](https://www.linktoprompt.com/)[), elija el modo](/#tool)**Rebuild this web app** o **Copy the design**, configure la herramienta de destino en **⟦B3⟧**, luego copie el mensaje de Markdown listo para IA. Pegue ese resumen en Lovable y, opcionalmente, adjunte la captura de pantalla de página completa de LinkToPrompt en el mismo turno de chat para mantener la fidelidad del diseño. Itere sección por sección (barra de navegación, héroe, precios, panel), mantenga las reglas del producto en Lovable Conocimiento cuando el proyecto lo admita, luego refine con respuestas de lista de verificación, no con preguntas vagas de \"acérquelo\"."],
      },
      {
        heading: "Por qué un flujo de trabajo dedicado Lovable supera a un vago \"clonar esta URL\"",
        paragraphs: ["Lovable es fuerte en aplicaciones basadas en chat y en plataformas de aterrizaje. No rastrea de manera confiable a un competidor en vivo en medio del chat. Entregarle una exportación LinkToPrompt (estructura, cadenas de CTA e imagen de página completa opcional) convierte \"hacer algo como esto\" en un informe de reconstrucción fundamentado."],
      },
      {
        heading: "Paso a paso: pegar URL → Lovable mensaje → reconstruir",
        paragraphs: ["**1. Paste a public URL in ⟦B0⟧.** Abre [. Utilice una página donde la copia crítica esté en el HTML inicial, no un panel de solo inicio de sesión.](/#tool)"],
      },
      {
        heading: "Consejos de indicaciones sección por sección para Lovable",
        paragraphs: ["Liderar con un objetivo de una línea, luego el bloque LinkToPrompt Reconstruir (y Diseño opcional). Ejemplo: \"Reconstruya esta pantalla de marketing única como una demostración con datos simulados. Reaccione + Tailwind. Sin autenticación. No invente testimonios, métricas ni premios\"."],
      },
      {
        heading: "Lovable Consejos de conocimiento y contexto",
        paragraphs: ["Trate el conocimiento Lovable (o cualquier instrucción persistente del proyecto) como el lugar para **durable constraints**: pila, reglas de datos simuladas, voz de marca y \"nunca invente pruebas sociales\". Mantenga la exportación **page-specific** LinkToPrompt en el chat (o en un archivo fijado) para que el conocimiento sea breve y reutilizable en todas las pantallas."],
      },
      {
        heading: "Limitaciones honestas",
        paragraphs: ["LinkToPrompt lee **public HTML only**. Las páginas con autenticación, muros de pago y URL de host local están fuera del alcance. Los SPA con mucho JavaScript pueden extraer poco porque la página JS no se ejecuta por completo; prefiera una URL estática de marketing o documentos, o agregue las regiones faltantes manualmente antes de pegarlas en Lovable."],
      },
    ],
    faq: [
      {
        question: "¿Cómo clono un sitio web con Lovable usando una URL?",
        answer: "Pegue una URL pública en LinkToPrompt, elija Reconstruir o Copiar el diseño, configure la herramienta de destino en Lovable, copie el mensaje de Markdown (y una captura de pantalla opcional de página completa), péguelo en Lovable y luego repita sección por sección con respuestas de lista de verificación.",
      },
      {
        question: "¿Qué es un mensaje de clonación del sitio web lovable.dev?",
        answer: "Es un resumen de Markdown listo para IA (estructura, etiquetas y señales de diseño de HTML público) que se combina opcionalmente con una captura de pantalla de página completa. Pegas ese informe congelado en Lovable en lugar de esperar que el modelo pueda navegar por el sitio en vivo en medio del chat.",
      },
      {
        question: "¿Debo usar Reconstruir o Copiar el diseño para Lovable?",
        answer: "Utilice Reconstruir para el orden de las secciones, las regiones y las CTA. Utilice Copiar el diseño para colores, tipografía y espaciado. Muchos flujos de trabajo ejecutan ambos y combinan las secciones antes de pegarlas en Lovable.",
      },
      {
        question: "¿Debo adjuntar la captura de pantalla de página completa en Lovable?",
        answer: "No. El mensaje de texto se genera por sí solo a partir de HTML público. Adjuntar la captura de pantalla en el mismo turno de chat Lovable ayuda a la fidelidad del diseño cuando la captura se realiza correctamente. Si la imagen no está disponible, continúe con el mensaje de texto.",
      },
      {
        question: "¿Cómo debo utilizar el conocimiento Lovable con una exportación LinkToPrompt?",
        answer: "Ponga reglas duraderas en Knowledge (pila, datos simulados, sin testimonios inventados). Mantenga la rebaja LinkToPrompt específica de la página en el chat para que cada pantalla se mantenga firme sin inflar el conocimiento.",
      },
      {
        question: "¿Funcionará esto en un SPA con mucho JavaScript o en una página con autenticación controlada?",
        answer: "LinkToPrompt lee HTML público y no ejecuta completamente JavaScript de la página, por lo que los SPA pueden extraer poco. Las páginas con autorización están fuera de alcance. Prefiera una URL de documentos o marketing pública, o agregue las regiones que faltan manualmente.",
      },
      {
        question: "¿Es lo mismo que la guía comparativa Bolt / Lovable / v0?",
        answer: "No. Esa guía compara Bolt, Lovable y v0 para la creación de aplicaciones y tiendas. Este artículo es un flujo de trabajo Lovable dedicado: LinkToPrompt → Lovable mensaje (+ captura de pantalla) → iteración de sección → transferencia Next.js opcional.",
      },
    ],
  },
  "clone-website-with-v0": {
    title: "Clonar un sitio web con v0 (URL → v0 Mensaje + captura de pantalla)",
    description: "Clonar un sitio web con v0: pegar una URL pública en LinkToPrompt, generar un mensaje de Markdown listo para v0 más una captura de pantalla opcional de página completa, luego reconstruir con Tailwind y shadcn/ui.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Respuesta corta: URL → v0 mensaje (+ captura de pantalla)",
        paragraphs: ["Para **clone a website with ⟦B2⟧** (el generador de interfaz de usuario de Vercel), pegue una URL pública en [(o](https://www.linktoprompt.com/)[), elija el modo](/#tool)**Rebuild this web app** o **Copy the design**, configure la herramienta de destino en **⟦B3⟧** y luego copie el mensaje de Markdown listo para IA. Pegue ese resumen en v0 y, opcionalmente, adjunte la captura de pantalla de página completa de LinkToPrompt en el mismo cuadro de diálogo para mantener la fidelidad del diseño. Itere sección por sección (barra de navegación, héroe, precios, panel) con Tailwind + shadcn/ui, luego exporte o instale en un proyecto de App Router Next.js."],
      },
      {
        heading: "Por qué un flujo de trabajo dedicado v0 supera a un vago \"clonar esta URL\"",
        paragraphs: ["v0 es fuerte en la interfaz de usuario del tamaño de un componente con los valores predeterminados de Tailwind y shadcn/ui. No rastrea de manera confiable a un competidor en vivo en medio del chat. Entregarle una exportación LinkToPrompt (estructura, cadenas de CTA e imagen de página completa opcional) convierte \"hacer algo como esto\" en un informe de reconstrucción fundamentado."],
      },
      {
        heading: "Paso a paso: pegue la URL → v0 mensaje → reconstruir → Next.js",
        paragraphs: ["**1. Paste a public URL in ⟦B0⟧.** Abre [. Utilice una página donde la copia crítica esté en el HTML inicial, no un panel de solo inicio de sesión.](/#tool)"],
      },
      {
        heading: "Consejos de refinamiento rápido para Tailwind + shadcn/ui en v0",
        paragraphs: ["Comience con un encabezado de pila de una línea, luego el bloque LinkToPrompt Reconstruir (y Diseño opcional). Ejemplo: \"Pantalla de marketing única. Next.js App Router. Tailwind CSS. Prefiera shadcn/ui. Solo datos simulados. No invente testimonios, métricas ni premios\"."],
      },
      {
        heading: "Limitaciones honestas",
        paragraphs: ["LinkToPrompt lee **public HTML only**. Las páginas con autenticación, muros de pago y URL de host local están fuera del alcance. Los SPA con mucho JavaScript pueden extraer poco porque la página JS no se ejecuta por completo; prefiera una URL estática de marketing o documentos, o agregue las regiones faltantes manualmente antes de pegarlas en v0."],
      },
    ],
    faq: [
      {
        question: "¿Cómo clono un sitio web con v0 usando una URL?",
        answer: "Pegue una URL pública en LinkToPrompt, elija Reconstruir o Copiar el diseño, configure la herramienta de destino en v0, copie el mensaje de Markdown (y una captura de pantalla opcional de página completa), péguelo en v0, itere con Tailwind y shadcn/ui, luego exporte a un proyecto de App Router Next.js.",
      },
      {
        question: "¿Qué es un mensaje de clonación de sitio web v0.dev?",
        answer: "Es un resumen de Markdown listo para IA (estructura, etiquetas y señales de diseño de HTML público) que se combina opcionalmente con una captura de pantalla de página completa. Pegas ese informe congelado en v0 en lugar de esperar que el modelo pueda navegar por el sitio en vivo en medio del chat.",
      },
      {
        question: "¿Debo usar Reconstruir o Copiar el diseño para v0?",
        answer: "Utilice Reconstruir para el orden de las secciones, las regiones y las CTA. Utilice Copiar el diseño para colores, tipografía y espaciado. Muchos flujos de trabajo ejecutan ambos y combinan las secciones antes de pegarlas en v0.",
      },
      {
        question: "¿Debo adjuntar la captura de pantalla de página completa en v0?",
        answer: "No. El mensaje de texto se genera por sí solo a partir de HTML público. Adjuntar la captura de pantalla dentro del cuadro de aviso de v0 ayuda a la fidelidad del diseño cuando la captura se realiza correctamente. Si la imagen no está disponible, continúe con el mensaje de texto.",
      },
      {
        question: "¿Puedo convertir la URL de un sitio web en una reconstrucción v0 shadcn/Tailwind?",
        answer: "Sí. Genere un resumen LinkToPrompt dirigido a v0, solicite a v0 los componentes Tailwind + shadcn/ui que coincidan con las etiquetas y la jerarquía del mensaje, luego exporte a su repositorio de Next.js App Router. Reemplace la marca de terceros antes de realizar el envío.",
      },
      {
        question: "¿Funcionará esto en un SPA con mucho JavaScript o en una página con autenticación controlada?",
        answer: "LinkToPrompt lee HTML público y no ejecuta completamente JavaScript de la página, por lo que los SPA pueden extraer poco. Las páginas con autorización están fuera de alcance. Prefiera una URL de documentos o marketing pública, o agregue las regiones que faltan manualmente.",
      },
      {
        question: "¿Es lo mismo que la guía comparativa Bolt / Lovable / v0?",
        answer: "No. Esa guía compara Bolt, Lovable y v0 para la creación de aplicaciones y tiendas. Este artículo es un flujo de trabajo dedicado a v0: LinkToPrompt → v0 mensaje (+ captura de pantalla) → Tailwind/shadcn iteración → Next.js exportar.",
      },
    ],
  },
  "clone-website-with-windsurf-replit-agent": {
    title: "Clonar un sitio web con el agente Windsurf o Replit",
    description: "Clonar un sitio web con Windsurf Cascade o Replit Agent: pegue una URL en LinkToPrompt, copie el mensaje (+ captura de pantalla opcional) y luego repita en el agente.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Respuesta corta: URL para solicitar, luego Windsurf o Replit Agente",
        paragraphs: ["Para **clone a website with ⟦B1⟧ or ⟦B3⟧ Agent** usar un flujo de trabajo de URL a solicitud: pegue una URL pública en [(o](https://www.linktoprompt.com/)[), copie el mensaje de texto generado listo para IA y la captura de pantalla opcional de página completa, luego pegue esos artefactos en el chat en cascada de Windsurf o en el Agente Replit e itere. Un simple mensaje de \"clonar este sitio\" deja a los agentes adivinando las etiquetas y el diseño; un informe congelado los mantiene con los pies en la tierra.](/#tool)"],
      },
      {
        heading: "Copyright y marcas registradas: reconstruir patrones, no activos de marca",
        paragraphs: ["Utilice un sitio de referencia para **learn layout and information architecture** (orden de secciones, jerarquía, patrones de interacción) para su propio producto. No envíe logotipos, marcas comerciales, ilustraciones de propiedad ni afirmaciones de marketing textuales de otra empresa como si fueran suyos."],
      },
      {
        heading: "Paso a paso: pegar URL → mensaje (+ captura de pantalla) → agente",
        paragraphs: ["**1. Pick one public screen.** Elija una página de marketing, una página de documentos o una URL de destino simple donde aparezcan encabezados y CTA en el HTML inicial. Los shells pesados ​​renderizados por el cliente pueden extraerse ligeramente porque LinkToPrompt no ejecuta completamente el JavaScript de la página."],
      },
      {
        heading: "Windsurf Cascada: cómo ejecutar el bucle",
        paragraphs: ["En Windsurf, abra su proyecto y use Cascade con la reducción limpia (y una captura de pantalla opcional). Prefiere colocar el resumen en el repositorio (por ejemplo, `references/page-spec.md`) para que Cascade pueda leer una ruta estable en lugar de volver a pegarlo durante mucho tiempo en cada turno."],
      },
      {
        heading: "Replit Agente: cómo ejecutar el bucle",
        paragraphs: ["En un proyecto Replit, abra el Agente (o el chat estilo agente para su espacio de trabajo) y pegue la exportación LinkToPrompt limpia como primer resumen. Lidera con pilas y sin objetivos que coincidan con la forma en que deseas que esté estructurada la aplicación Replit: lenguaje, marcos y \"solo datos simulados\"."],
      },
      {
        heading: "Consejos para un buen ciclo de iteración",
        paragraphs: ["Separe los pases **structure** de los pases **visual**. Primero haga coincidir los encabezados, las llamadas a la acción y el recuento de tarjetas con la rebaja; luego ajuste el espacio y el color con respecto a la captura de pantalla. Mezclar ambos en cada mensaje invita a reescribir el diseño de trabajo."],
      },
      {
        heading: "Flujos de trabajo relacionados",
        paragraphs: ["¿Necesita hábitos de @mención específicos de Cursor? Ver [. ¿Prefieres GitHub Copilot en VS Code? Ver](/blog/clone-website-with-cursor)[. ¿Prefieres el código Claude con una ruta Windsurf compartida? Ver](/blog/clone-website-with-github-copilot)[.](/blog/clone-website-with-claude-code)"],
      },
    ],
    faq: [
      {
        question: "¿Puede el agente Windsurf o Replit simplemente abrir la URL activa?",
        answer: "Puedes pegar una URL en el chat, pero los agentes aún necesitan una descripción de página confiable. LinkToPrompt convierte una URL pública en un resumen de rebajas editado (y una captura de pantalla opcional) que puede reutilizar en todas las sesiones.",
      },
      {
        question: "¿La captura de pantalla tiene que realizarse correctamente?",
        answer: "No. LinkToPrompt genera el mensaje de texto incluso cuando la captura de pantalla no está disponible. Adjunta la imagen cuando la tengas; de lo contrario, proceda con el texto y observe usted mismo los espacios visuales.",
      },
      {
        question: "¿Qué modo LinkToPrompt debo usar para el agente Windsurf o Replit?",
        answer: "Utilice Rebuild para estructura y CTA; Diseño para tokens y jerarquía visual. Muchos flujos de trabajo ejecutan ambos y combinan las secciones en un archivo de referencia antes de avisar al agente.",
      },
      {
        question: "¿Es lo mismo que copiar la marca de otro sitio?",
        answer: "No. Utilice el flujo de trabajo para reconstruir el diseño y la estructura de su propio proyecto o de aprendizaje. Reemplace logotipos, marcas comerciales y elementos distintivos de la marca a menos que tenga permiso.",
      },
      {
        question: "¿Funcionará esto en un SPA con mucho JavaScript?",
        answer: "LinkToPrompt lee HTML público y no ejecuta completamente JavaScript de la página, por lo que los SPA pueden extraer poco. Prefiera una URL estática de marketing o documentos, o agregue manualmente las regiones que faltan antes de informar al agente.",
      },
    ],
  },
  "copy-ui-section-from-website-ai": {
    title: "Copie cualquier sección de la interfaz de usuario de un sitio web con IA (mensaje + captura de pantalla)",
    description: "Copie cualquier interfaz de usuario o copie una sección de la interfaz de usuario de un sitio web con IA: pegue una URL pública para una barra de navegación, un héroe, un precio o un mensaje de pie de página, además de una captura de pantalla opcional de página completa, para Cursor, v0, Lovable o Bolt.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Respuesta corta: copie una sección de la interfaz de usuario, no toda la página",
        paragraphs: ["Para **copy UI from a website with AI** sin reconstruir toda la página, ajuste el alcance del trabajo a **one section**: barra de navegación, héroe, tabla de precios, pie de página, cuadrícula de funciones o acordeón de preguntas frecuentes. Pegue una URL pública en [(o](https://www.linktoprompt.com/)[), genere un](/#tool)**text prompt** listo para IA más un **optional full-page screenshot**, luego indique a Cursor, v0, Lovable o Bolt qué banda implementar y qué ignorar. Si la captura falla, el **text prompt still works**."],
      },
      {
        heading: "Por qué las indicaciones con ámbito de sección superan los volcados de \"copiar cualquier interfaz de usuario\"",
        paragraphs: ["Una pregunta vaga de \"copiar cualquier interfaz de usuario\" a menudo produce una página completa de tarjetas inventadas. Un mensaje con alcance de sección nombra **region**, enumera **labels and structure** de la exportación LinkToPrompt y dice **non-goals** (sin pie de página, sin autenticación, sin segunda banda de CTA)."],
      },
      {
        heading: "Paso 1: genere el resumen de la página y luego cree una banda",
        paragraphs: ["Abra [. Pegue uno](/#tool)**public http(s) URL**. Utilice **Rebuild** cuando necesite orden de región, CTA y etiquetas similares a campos; use **Design** cuando necesite principalmente roles de color/tipo para la misma banda. Elija la herramienta de destino en la que pegará a continuación."],
      },
      {
        heading: "Barra de navegación/encabezado: qué poner en el mensaje",
        paragraphs: ["Enumere **logo treatment** (marca denominativa de texto versus marcador de posición de imagen), **primary nav labels in order**, **utility links** (Inicio de sesión, Documentos) y texto **primary CTA**. Diga si la barra es pegajosa y si el móvil usa un cajón para hamburguesas."],
      },
      {
        heading: "Héroe: título, subtítulo, CTA, ancla visual",
        paragraphs: ["Vuelva a expresar **H1, subhead, primary CTA, secondary CTA** de la exportación limpia. Describe el tipo de anclaje visual (foto del producto, ilustración, panel abstracto), no \"bonita imagen a la derecha\"."],
      },
      {
        heading: "Tabla de precios y pie de página: las listas estructuradas superan las vibraciones",
        paragraphs: ["**Pricing:** Enumere los nombres de los planes, las cadenas de precios como se muestran (o márquelas como marcadores de posición para reescribir), las filas de características y qué plan está resaltado. Prohíba descuentos inventados, insignias \"más populares\" o recuentos de reseñas falsos a menos que aparezcan en el mensaje editado."],
      },
      {
        heading: "Pegar patrones para Cursor, v0, Lovable y Bolt",
        paragraphs: ["**⟦B0⟧:** Guarde la sección recortada como `docs/reference-header.md` (o héroe/precio/pie de página), menciónela con @ y solicite un límite de archivo. Iterar con listas de verificación de etiquetas, no \"hacerlas más bonitas\". Hábitos específicos de Cursor: [.](/blog/clone-website-with-cursor)"],
      },
      {
        heading: "Flujos de trabajo relacionados",
        paragraphs: ["¿Necesita toda la pantalla en lugar de una banda? Consulte [o el relleno](/blog/clone-web-app-ui-with-ai)[. ¿Prefieres una especificación de producto antes que la interfaz de usuario? Ver](/blog/web-app-clone-prompt-template)[.](/blog/website-to-prd-prompt)"],
      },
    ],
    faq: [
      {
        question: "¿Cómo copio la interfaz de usuario de un sitio web con IA sin clonar toda la página?",
        answer: "Genere una exportación LinkToPrompt desde la URL pública, elimine todas las secciones que no esté reconstruyendo y pegue el resumen recortado en Cursor, v0, Lovable o Bolt con una instrucción explícita de \"implementar solo esta banda\". Adjunte la captura de pantalla opcional de página completa para una conexión visual cuando esté disponible.",
      },
      {
        question: "¿Puedo copiar una barra de navegación, un héroe, una tabla de precios o un pie de página por separado?",
        answer: "Sí. Trate a cada uno como si fuera su propio pase rápido con sus propios criterios de aceptación. Mezclar varias bandas en un primer mensaje normalmente recrea un borrador de página completa y ralentiza la revisión.",
      },
      {
        question: "¿LinkToPrompt proporciona tanto un mensaje como una captura de pantalla para una sección?",
        answer: "LinkToPrompt siempre devuelve un mensaje de texto listo para IA desde HTML público para la página que pega. Una captura de pantalla de página completa es opcional y se muestra junto al mensaje cuando la captura se realiza correctamente; luego, talla una sección de ese par. Si la captura de pantalla falla, el mensaje de texto aún funciona.",
      },
      {
        question: "¿Es lo mismo que \"copiar cualquier interfaz de usuario\" para una aplicación web completa?",
        answer: "No. Los clones de aplicaciones completas o de pantalla completa se tratan en la guía de clonación de aplicaciones web. Este artículo es para un componente o banda de páginas a la vez, por lo que obtienes una sección reutilizable en lugar de un diseño completo.",
      },
      {
        question: "¿Qué pasa si falta la sección en el extracto HTML?",
        answer: "Es posible que las secciones con mucho JavaScript no aparezcan en el HTML inicial. Prefiera una URL pública más estática o enumere manualmente las etiquetas visibles de la captura de pantalla antes de solicitar la herramienta de codificación.",
      },
      {
        question: "¿Está LinkToPrompt gratuito para este flujo de trabajo?",
        answer: "Sí. Puede pegar una URL pública en la herramienta de la página de inicio sin una cuenta. Se aplican límites de tarifas por IP; el producto no almacena sus URL, mensajes ni capturas de pantalla en el lado del servidor.",
      },
    ],
  },
  "copy-website-design-system-ai": {
    title: "Copie colores y fuentes del sitio web con IA (+ captura de pantalla)",
    description: "Extraiga colores, fuentes y espacios de cualquier URL pública en un mensaje de diseño de IA más una captura de pantalla opcional de página completa para Tailwind o agentes de codificación.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Respuesta corta: copie los colores, las fuentes y el espaciado del sitio web desde una URL",
        paragraphs: ["Para **copy a website’s design system with AI**, pegue una URL pública en [(o](https://www.linktoprompt.com/)[) en modo](/#tool)**Design**. Obtiene un mensaje listo para IA que captura **roles** (color de acción principal, texto apagado, elevación de la superficie, escala de letra y ritmo de espaciado) además de un **optional full-page screenshot** para conexión visual. Las capturas de pantalla por sí solas ocultan esos roles detrás de la iluminación y la compresión; el mensaje de texto congela los tokens candidatos que puede editar antes de que Tailwind o un agente de codificación los implemente."],
      },
      {
        heading: "De pistas extraídas a una tabla de tokens",
        paragraphs: ["Abra la reducción del modo Diseño y ordene los valores en **semantic names**: `color-primary`, `color-text-muted`, `surface-elevated`, `radius-card`, `font-display`, `font-body`. Cambie el nombre de los códigos hexadecimales que no reconoce a roles según cómo se usan en HTML (botones frente a párrafos)."],
      },
      {
        heading: "Solicitud de Tailwind y variables CSS",
        paragraphs: ["Pídale al agente que genere extensiones de tema `tailwind.config` y un `globals.css` con variables `:root` **sourced from the token table**. Requerir que las utilidades hagan referencia a variables, no a literales hexadecimales dispersos."],
      },
      {
        heading: "Tipografía e iconografía",
        paragraphs: ["Si la página carga fuentes a través de etiquetas de enlace de Google Fonts, el extractor puede incluir nombres de familias. **Confirm licensing** antes de enviar las mismas familias en producción; sustituya alternativas abiertas en el mensaje si es necesario."],
      },
      {
        heading: "Estados: flotar, enfocar, deshabilitado, error",
        paragraphs: ["La percepción de la marca vive en **interaction states**. Es posible que el HTML inicial solo muestre botones y entradas predeterminados. Amplíe el mensaje con los estados requeridos: oscurecimiento al pasar el mouse, color y desplazamiento del anillo de enfoque, opacidad deshabilitada, borde de error y estilo de texto del mensaje."],
      },
      {
        heading: "Componentes sin copiar imagen comercial.",
        paragraphs: ["Un mensaje del sistema de diseño debe separar **patterns** de **branded skin**. Solicite nombres de componentes neutrales (`MarketingHero`, `PricingTable`) y los colores de su propia marca en la tabla de tokens, a menos que tenga derechos para clonar la marca de referencia."],
      },
      {
        heading: "Superficies oscuras y degradados de marketing.",
        paragraphs: ["Las páginas de destino de SaaS suelen utilizar **mesh gradients and glass panels** que no se muestran como valores hexadecimales simples. Descríbalos en el mensaje como gradientes lineales en capas con ángulos, o adjunte una captura de pantalla para la implementación humana mientras los tokens cubren roles sólidos."],
      },
      {
        heading: "Mantenimiento y deriva",
        paragraphs: ["Los sitios web cambian CSS con frecuencia. Registre la URL y la fecha en el encabezado del archivo de token. Regenere la salida del modo Diseño cuando la referencia se actualice y cambie la diferencia hexadecimal y de fuente."],
      },
    ],
    faq: [
      {
        question: "¿El modo Diseño ve CSS calculado a partir de temas de JavaScript?",
        answer: "No. Funciona desde el HTML inicial y los estilos disponibles sin la ejecución completa del navegador. Es posible que los temas complejos necesiten que se agreguen notas manuales de DevTools al mensaje.",
      },
      {
        question: "¿LinkToPrompt ofrece tanto un mensaje de diseño como una captura de pantalla?",
        answer: "Sí. El modo de diseño produce un mensaje de texto listo para IA a partir de HTML público, y junto a él aparece una captura de pantalla opcional de página completa cuando la captura se realiza correctamente. Si la captura de pantalla falla, el mensaje de texto aún funciona.",
      },
      {
        question: "¿Puedo pegar tokens en los complementos de Figma mediante IA?",
        answer: "Sí, como texto. Solicite a los modelos de chat que formatee los tokens como tablas compatibles con JSON o Figma Variables desde su salida de diseño limpia.",
      },
      {
        question: "¿Los colores extraídos coincidirán exactamente con la producción?",
        answer: "Improbable. El suavizado, las superposiciones de imágenes y la falta de hojas de estilo provocan desviaciones. Utilice la extracción como punto de partida y verifique los colores de fondo de su objetivo.",
      },
      {
        question: "¿Debo combinar los modos Diseño y Reconstrucción?",
        answer: "Para reproducción a página completa, sí. Aspecto de los tiradores de diseño; Reconstruir la estructura de la sección de manijas.",
      },
      {
        question: "¿LinkToPrompt guarda mis indicaciones de diseño?",
        answer: "Está diseñado para no almacenar URL ni resultados generados en el servidor. Guarde tokens en su repositorio o herramienta de diseño.",
      },
    ],
  },
  "full-page-website-screenshot-free": {
    title: "Captura de pantalla del sitio web de página completa y captura de miniaturas (gratis)",
    description: "Captura de pantalla gratuita del sitio web de página completa o captura de miniaturas del sitio web desde cualquier URL pública: herramientas del navegador o LinkToPrompt para la imagen más un mensaje de texto listo para IA (sin extensión ni cuenta).",
    readingTime: "10 min",
    sections: [
      {
        heading: "Respuesta corta: captura de pantalla del sitio web de página completa/captura de miniatura del sitio web gratis",
        paragraphs: ["¿Necesita un **full-page website screenshot**, una vía gratuita a **screenshot my website** o un **website thumbnail capture**? Utilice las herramientas integradas de su navegador (Chrome DevTools “Capturar captura de pantalla a tamaño completo” o Firefox “Tomar captura de pantalla → Guardar página completa”) o pegue una URL pública en [/](https://www.linktoprompt.com/)[para obtener una imagen de página completa opcional](/#tool)**plus** y un mensaje de texto listo para IA, sin extensión del navegador ni registro. La captura de LinkToPrompt es una referencia de página completa (útil como miniatura grande para reconstruir chats), no un pequeño recorte de imagen OG."],
      },
      {
        heading: "Capture una captura de pantalla de página completa o una miniatura de cualquier sitio web de forma gratuita",
        paragraphs: ["Para **capture a full-page screenshot** (o un **website thumbnail** grande) de **any public website** gratis, tienes dos caminos honestos. Abra la página usted mismo y use la captura de página completa de Chrome/Firefox, o pegue la URL en LinkToPrompt con la captura de pantalla opcional habilitada y descargue la imagen junto al mensaje de IA generado."],
      },
      {
        heading: "Opciones nativas del navegador (no se requiere LinkToPrompt)",
        paragraphs: ["Si solo necesita una imagen de una página que ya puede abrir, utilice el navegador. Estas rutas funcionan sin conexión para el paso de captura y no envían la página a través de LinkToPrompt."],
      },
      {
        heading: "Captura de pantalla del sitio web desde la URL con LinkToPrompt",
        paragraphs: ["Cuando desee un **website screenshot from a URL** sin instalar una extensión, pegue un enlace http(s) público en [, deje](/#tool)**Include optional screenshot** habilitado y genere. LinkToPrompt solicita una captura de página completa a través del proxy de captura de pantalla de su servidor y muestra la imagen junto al mensaje generado para que pueda descargarla."],
      },
      {
        heading: "Paso a paso: URL gratuita → captura de pantalla de página completa + mensaje",
        paragraphs: ["1. Abra [en su navegador, sin cuenta.](https://www.linktoprompt.com/#tool)"],
      },
      {
        heading: "Por qué emparejar la captura de pantalla con un mensaje de texto ayuda a las herramientas de inteligencia artificial",
        paragraphs: ["Una imagen de página completa por sí sola obliga a los modelos a adivinar las etiquetas de los botones, la jerarquía de encabezados y los campos de formulario a partir de píxeles. Un mensaje de texto por sí solo es sólido en cuanto a copia y orden de las secciones, pero más débil en cuanto a densidad, espacios en blanco y peso visual. En conjunto, el mensaje es la fuente de verdad para **words and structure** y la captura de pantalla es la fuente de verdad para **look**."],
      },
      {
        heading: "Cuándo usar el navegador vs LinkToPrompt",
        paragraphs: ["Utilice **browser DevTools / Firefox full-page save** cuando ya tenga la pestaña abierta, especialmente para vistas autenticadas que solo usted puede ver, o cuando necesite un PNG y nada más."],
      },
    ],
    faq: [
      {
        question: "¿Cómo hago una captura de pantalla de un sitio web de página completa de forma gratuita?",
        answer: "Utilice Chrome DevTools “Capturar captura de pantalla a tamaño completo”, Firefox “Tomar captura de pantalla → Guardar página completa” o pegue una URL pública en LinkToPrompt para descargar una captura de pantalla opcional de página completa; no se requiere extensión ni cuenta para la ruta LinkToPrompt.",
      },
      {
        question: "¿Cómo hago una captura de pantalla de mi sitio web de forma gratuita?",
        answer: "Abra la página y use la captura de página completa del navegador, o pegue la URL pública en LinkToPrompt para obtener una imagen de página completa opcional más un mensaje de texto listo para IA. Las páginas de solo inicio de sesión necesitan una captura en su propio navegador en el que haya iniciado sesión.",
      },
      {
        question: "¿Puedo capturar una miniatura de cualquier sitio público de forma gratuita?",
        answer: "Sí, para URL públicas: use las herramientas de página completa del navegador en una pestaña que pueda abrir, o pegue la URL en LinkToPrompt para obtener una captura de página completa opcional que funciona como una miniatura de chat grande (no como un pequeño recorte de OG), además de un mensaje de texto listo para IA.",
      },
      {
        question: "¿Puedo capturar la miniatura de un sitio web con LinkToPrompt?",
        answer: "LinkToPrompt devuelve una captura de pantalla opcional de página completa de la URL pública que pegas. Esa imagen funciona como una miniatura visual grande en los chats de reconstrucción; no es una pequeña cosecha de avance social. Combínelo con el mensaje de texto listo para IA de la misma ejecución.",
      },
      {
        question: "¿Puede LinkToPrompt capturar páginas detrás de un inicio de sesión?",
        answer: "No. Solo funciona con URL accesibles públicamente. Para las páginas en las que ha iniciado sesión, realice la captura de pantalla en su propio navegador mientras está conectado.",
      },
      {
        question: "¿Se requiere la captura de pantalla para el mensaje de IA?",
        answer: "No. LinkToPrompt siempre genera el mensaje de texto a partir de HTML público a través de OpenAI. La captura de pantalla es opcional; Si falla o lo apaga, el mensaje aún funciona.",
      },
      {
        question: "¿LinkToPrompt envía la captura de pantalla a OpenAI?",
        answer: "No. OpenAI procesa el contenido de la página extraído para escribir el mensaje de texto. La captura de pantalla se captura a través de un servidor proxy independiente y LinkToPrompt no la envía a OpenAI.",
      },
      {
        question: "¿Necesito una extensión del navegador para una captura de pantalla del sitio web desde la URL?",
        answer: "No con LinkToPrompt: pega la URL pública en la herramienta de la página de inicio. La captura de página completa nativa del navegador tampoco necesita extensión: solo DevTools o la herramienta de captura de pantalla integrada de Firefox.",
      },
    ],
  },
  "lovable-to-nextjs-prompt": {
    title: "Lovable.dev a Next.js: Flujo de trabajo de solicitud de IA",
    description: "Convierta una aplicación Lovable, Bolt o v0 a Next.js: pegue la URL activa para un mensaje de IA más una captura de pantalla opcional de página completa, luego cree App Router en Cursor.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Respuesta corta: Lovable (o Bolt/v0) a Next.js mediante un mensaje de URL",
        paragraphs: ["Para **convert a ⟦B4⟧ app to ⟦B6⟧**, o el mismo flujo para Bolt y v0, pegue el **deployed public URL** en [(o](https://www.linktoprompt.com/)[). Obtienes un](/#tool)**text prompt** listo para IA que describe la página visible, más un **optional full-page screenshot**. Luego pegue ese mensaje en Cursor, Claude Code u otro agente de codificación y pídale que cree un proyecto **⟦B7⟧ App Router** con Tailwind."],
      },
      {
        heading: "Cuando este flujo de trabajo ayuda",
        paragraphs: ["Los equipos a menudo crean prototipos en Lovable, Bolt o v0, luego quieren un **repo they own**: rutas de App Router, componentes compartidos, CI y control de implementación en Vercel o en otro lugar. Los botones de exportación y las opciones de “código de descarga” varían según el constructor y el plan; un **page-shaped prompt** congelado todavía ayuda incluso cuando ya tienes algunos archivos generados."],
      },
      {
        heading: "Paso a paso: desde la URL implementada hasta el andamio Next.js",
        paragraphs: ["**1. Publish or open the preview.** Utilice una URL http(s) pública donde aparezca la copia importante sin iniciar sesión. Los espacios de trabajo privados y el host local están fuera del alcance de LinkToPrompt."],
      },
      {
        heading: "Ejemplo de estructura de mensaje (después de LinkToPrompt)",
        paragraphs: ["Después de generar y recortar la exportación, busque un resumen que su agente pueda @mencionar como un solo archivo. Una forma práctica:"],
      },
      {
        heading: "Mantener los componentes y Tailwind cuerdos",
        paragraphs: ["Pídale al agente que haga **map regions to components** antes de deshacerse de un único y enorme `page.tsx`. El encabezado, el héroe, la cuadrícula de funciones, los precios, las preguntas frecuentes y el pie de página merecen un archivo. Los botones y tarjetas compartidos pertenecen a `components/ui` o similar."],
      },
      {
        heading: "Límites honestos",
        paragraphs: ["LinkToPrompt describe el **visible public page**. Exporta **not** Lovable/Bolt/v0 el origen del proyecto, las acciones del servidor, los esquemas de la base de datos o la configuración del constructor propietario. **not** ejecuta completamente shells con mucho JavaScript; Los SPA pueden extraer poco: prefiera una URL de marketing o documentos, o agregue las regiones faltantes manualmente."],
      },
      {
        heading: "Flujos de trabajo relacionados",
        paragraphs: ["Inicie la conversión desde [. Para conocer los primeros pasos para pegar el constructor, consulte](/#tool)[. Para la clonación de UI de múltiples herramientas, consulte](/blog/website-to-lovable-bolt-⟦B1⟧-prompt)[.](/blog/clone-web-app-ui-with-ai)"],
      },
    ],
    faq: [
      {
        question: "¿Puede LinkToPrompt exportar mi código fuente Lovable o Bolt?",
        answer: "No. Obtiene HTML público y genera un mensaje de texto listo para IA (más una captura de pantalla opcional de página completa). Su agente de codificación utiliza ese informe para estructurar Next.js: no recibe los archivos privados del proyecto del constructor.",
      },
      {
        question: "¿La captura de pantalla tiene que realizarse correctamente para convertirse a Next.js?",
        answer: "No. El mensaje de texto se genera por sí solo. Adjunte la captura de pantalla de página completa cuando esté disponible para el espaciado y el peso visual; Si la captura falla, continúe con la reducción y observe usted mismo los espacios visuales.",
      },
      {
        question: "¿Qué modo LinkToPrompt debo usar?",
        answer: "Utilice Reconstruir para la estructura de secciones, CTA y regiones de componentes dirigidas a Next.js. Utilice Diseño cuando necesite principalmente colores, tipografía y espaciado. Muchas conversiones ejecutan primero la reconstrucción y luego pegan un breve extracto de diseño para los tokens.",
      },
      {
        question: "¿Esto recreará la autenticación, las bases de datos o las rutas API desde Lovable?",
        answer: "No. El mensaje describe lo que está visible en la página pública. Enumere los objetivos que no son objetivos (sin autenticación, solo datos simulados) para que el agente no invente un backend medio. Conecte datos reales en una pasada posterior.",
      },
      {
        question: "¿Esto funciona también para las vistas previas de Bolt.new y v0?",
        answer: "Sí. Cualquier URL de vista previa pública se puede pegar de la misma manera. Establezca su pila de destino en Next.js App Router en el mensaje editado, independientemente del constructor que alojó la vista previa.",
      },
    ],
  },
  "prompt-engineering-ai-coding-tools": {
    title: "Ingeniería rápida para herramientas de codificación de IA",
    description: "Una lista de verificación práctica para las especificaciones que Cursor, v0, Lovable y Bolt pueden ejecutar, especialmente cuando su punto de partida es una exportación LinkToPrompt.",
    readingTime: "13 min",
    sections: [
      {
        heading: "Las especificaciones superan las vibraciones de los agentes de codificación",
        paragraphs: ["Los agentes de codificación optimizan para **plausible code**, no para la intención de su producto. Un mensaje vago produce una demostración funcional que complica la autenticación, el modelado de datos y la denominación. La ingeniería rápida para herramientas de codificación es principalmente **specification discipline**: alcance, restricciones, pruebas de aceptación y no objetivos explícitos."],
      },
      {
        heading: "Entorno y comandos",
        paragraphs: ["Especifique **package manager** y el comando de desarrollo: `pnpm dev` en el puerto 3000, no un ambiguo `npm start`. Los agentes adivinan mal y usted pierde tiempo reconciliando los archivos de bloqueo."],
      },
      {
        heading: "La regla del alcance de una sola pantalla",
        paragraphs: ["Limite el primer mensaje a **one screen or one API route** más los tipos compartidos. “Construir todo el SaaS” invita a bases de datos de fantasía y páginas de configuración a medio implementar."],
      },
      {
        heading: "Contenido de referencia sin ambigüedades.",
        paragraphs: ["Pegue el resultado LinkToPrompt bajo un título claro. Dígale al agente qué partes son **normative** (cadenas de CTA exactas, orden de navegación) versus **informational** (técnica legal del pie de página que reemplazará)."],
      },
      {
        heading: "Los desarrolladores de criterios de aceptación pueden verificar",
        paragraphs: ["Escriba criterios como **binary checks**: \"Al hacer clic en 'Iniciar prueba' se desplaza a `#pricing`\", \"`/api/health` devuelve 200 JSON\", \"La barra lateral muestra cinco etiquetas que coinciden con la referencia\". Evite \"se siente pulido\"."],
      },
      {
        heading: "Protocolo de iteración",
        paragraphs: ["Los seguimientos deben hacer referencia a **files and criteria IDs**, no reescribir toda la especificación. \"En `hero.tsx`, configure H1 para encadenar S desde la referencia\" es mejor que \"arreglar al héroe\"."],
      },
      {
        heading: "Manejo de errores y expectativas de registro",
        paragraphs: ["Dígale al agente cómo deberían surgir las fallas: brindis, banner en línea o consola silenciosa solo en desarrollo. El comportamiento indefinido se convierte en diálogos `alert()` o capturas tragadas."],
      },
      {
        heading: "Los valores predeterminados de seguridad se detallan",
        paragraphs: ["Si la autenticación está fuera del alcance, diga **no session cookies, no JWT middleware**. Los agentes agregan plantillas de NextAuth de todos modos, a menos que estén bloqueados."],
      },
      {
        heading: "Documentación de las próximas necesidades humanas.",
        paragraphs: ["Solicite una breve sección `README`: cómo ejecutar, dónde se encuentran los datos simulados, qué criterios de aceptación se cumplieron y cuáles se aplazaron."],
      },
      {
        heading: "Recordatorios específicos de herramientas",
        paragraphs: ["**⟦B5⟧**: nombrar archivos, solicitar planos, usar @-files para la rebaja de referencia guardada. Prefiere diferencias incrementales."],
      },
      {
        heading: "Cuándo regenerar la exportación LinkToPrompt",
        paragraphs: ["Regenerar cuando el sitio público cambie la copia, la navegación o los precios significativos. Editar rebajas obsoletas en el repositorio mientras la página en vivo avanzaba es la forma en que los equipos envían CTA que no coinciden."],
      },
    ],
    faq: [
      {
        question: "¿Cuánto tiempo debe durar un mensaje de codificación?",
        answer: "Lo suficientemente largo como para eliminar la ambigüedad, lo suficientemente corto como para mantenerla. Las páginas de referencia deben estar en un archivo adjunto o en una sección contraída, no repetidas en cada mensaje.",
      },
      {
        question: "¿Debo pedirle al modelo que planifique primero?",
        answer: "Sí, para trabajos con varios archivos. Revise el plan con respecto a los criterios de aceptación antes de aprobar la implementación.",
      },
      {
        question: "¿Qué pasa si el agente ignora los objetivos no deseados?",
        answer: "Replantee los objetivos no objetivos en el seguimiento con \"no agregue X\". Elimine archivos no deseados en lugar de debatir en el chat.",
      },
      {
        question: "¿Necesito pruebas en cada mensaje?",
        answer: "Incluya pruebas cuando el comportamiento sea fácil de retroceder: enrutamiento, contratos API, validación de formularios. Omita los clones de marketing estáticos puros.",
      },
      {
        question: "¿Puedo reutilizar una exportación LinkToPrompt en todos los proyectos?",
        answer: "Sí, pero vuelva a verificar la página activa periódicamente y actualice los tokens cuando cambie el sitio de referencia.",
      },
    ],
  },
  "rebuild-landing-page-prompt": {
    title: "Mensaje de página de destino para herramientas de codificación de IA",
    description: "Mensaje de página de destino para herramientas de inteligencia artificial: mapa de secciones, CTA y comprobaciones de aceptación. Comience desde una URL pública para estructurar, además de una captura de pantalla opcional de página completa.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Respuesta corta: mensaje de página de destino/mensaje para reconstruir la página de destino",
        paragraphs: ["Un **landing page prompt** (o **prompt for landing page** reconstruido) le indica a una herramienta de codificación de IA el mapa de conversión (CTA principal, orden de las secciones, bloques de prueba y comprobaciones de aceptación), por lo que no inventa un diseño genérico de héroe más tres columnas. Comience desde una URL de referencia real cuando necesite extracción: [en modo](https://www.linktoprompt.com/)**Rebuild** (o [) extrae el orden de las secciones, titulares, viñetas y etiquetas de botones del HTML público en un mensaje de texto listo para IA, además de un](/#tool)**optional full-page screenshot**; combínalo con tus propias notas “sagradas versus decorativas”. Si la captura falla, el **text prompt still works**."],
      },
      {
        heading: "Secciones de inventario antes de solicitar",
        paragraphs: ["Recorra la referencia de arriba a abajo y las bandas de etiquetas: héroe, prueba social, cuadrícula de funciones, tabla de comparación, avance de precios, preguntas frecuentes, CTA de pie de página. Nota **primary and secondary CTAs** con el texto exacto del botón de la rebaja extraída."],
      },
      {
        heading: "Esqueleto rápido que las herramientas de codificación entienden",
        paragraphs: ["Abra con **stack and scope**: “Next.js, Tailwind, una página, sin CMS, sin autenticación”. Siga con **non-goals**: blog, búsqueda de documentos, internacionalización."],
      },
      {
        heading: "Bloques de héroe, prueba y objeción",
        paragraphs: ["Las secciones de héroe llevan **headline, subhead, primary CTA, and visual anchor**. En el mensaje, reformule cada cadena y describa el tipo de anclaje visual: captura de pantalla del producto, ilustración o degradado abstracto, no solo \"imagen de la derecha\"."],
      },
      {
        heading: "Copiar la fidelidad frente a la marca original",
        paragraphs: ["Quizás quieras **structure without plagiarizing copy**. Establezca esa regla: \"Haga coincidir el orden de las secciones y los tipos de componentes; reescriba el cuerpo del texto con nuestra voz; mantenga el nombre del producto como marcador de posición Acme\". De lo contrario, los modelos pegan frases de la competencia."],
      },
      {
        heading: "Modos de falla comunes y soluciones",
        paragraphs: ["**Inflated scope**: el modelo agrega flujos de registro y paneles. Vuelva a expresar el alcance de una sola página en cada seguimiento hasta que esté terminado."],
      },
      {
        heading: "Marcadores de posición de rendimiento y análisis",
        paragraphs: ["Las reconstrucciones de aterrizaje a menudo necesitan **analytics hooks** y valores predeterminados de rendimiento livianos. Especifique si desea agregar atributos de datos para el seguimiento de eventos sin conectar a un proveedor o omitir los análisis por completo en la versión 1."],
      },
      {
        heading: "Traspaso, revisión e iteración",
        paragraphs: ["Revise en el navegador el **conversion map**, no la diferencia de píxeles con respecto a un competidor. Verifique el orden de enfoque, la jerarquía de encabezados y si se puede acceder a la CTA principal sin desplazarse en las ventanas gráficas comunes de las computadoras portátiles."],
      },
    ],
    faq: [
      {
        question: "¿Qué es un mensaje de página de destino (o un mensaje para reconstruir la página de destino)?",
        answer: "Es un resumen estructurado para herramientas de codificación de IA que asigna secciones de conversión, CTA primarias y secundarias, bloques de prueba y comprobaciones de aceptación, a menudo iniciados desde una URL pública a través del modo Reconstrucción LinkToPrompt más una captura de pantalla opcional de página completa.",
      },
      {
        question: "¿Debo utilizar el modo Reconstruir o Diseño para una página de destino?",
        answer: "Reconstrucción de la estructura de la sección y CTA; Diseño de colores, fuentes y espaciado. La mayoría de los proyectos de reconstrucción utilizan ambas salidas fusionadas en un solo mensaje.",
      },
      {
        question: "¿LinkToPrompt ofrece un mensaje de página de destino y una captura de pantalla?",
        answer: "Sí. El modo de reconstrucción devuelve un mensaje de texto listo para IA desde HTML público, y aparece una captura de pantalla opcional de página completa junto a él cuando la captura se realiza correctamente. Si la captura de pantalla falla, el mensaje de texto aún funciona.",
      },
      {
        question: "¿Puede LinkToPrompt extraer tablas de precios?",
        answer: "Extrae texto HTML visible. Los precios interactivos complejos pueden estar incompletos; pegue las filas de la tabla manualmente si el HTML inicial es escaso.",
      },
      {
        question: "¿Cómo solicito metadatos de SEO?",
        answer: "Solicite título, descripción y etiquetas og en los criterios de aceptación. Extraiga los valores iniciales de las metaetiquetas extraídas cuando estén presentes.",
      },
      {
        question: "¿Qué pasa si la referencia usa animaciones?",
        answer: "Describa el movimiento con palabras (aparición gradual al desplazarse, duración) o posponga la animación a una segunda iteración después de que pase el diseño estático.",
      },
      {
        question: "¿Necesito una biblioteca de componentes?",
        answer: "Indique uno en la línea de la pila. Los mensajes no especificados a menudo se dirigen de forma predeterminada a kits de React populares que pueden no coincidir con su configuración de producción.",
      },
    ],
  },
  "rebuild-online-store-bolt-lovable": {
    title: "Reconstruya una tienda en línea con Bolt o Lovable (solicitud de URL + captura de pantalla)",
    description: "Convierta cualquier tienda pública o página de producto en un mensaje de creación de tiendas de IA Bolt.new o Lovable más una captura de pantalla opcional de página completa; luego reconstrúyala con datos de catálogo simulados.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Respuesta corta: URL de la página de la tienda → Bolt/Lovable mensaje + captura de pantalla",
        paragraphs: ["Para reconstruir una **online store** o una página de tienda de comercio electrónico con **⟦B3⟧.new** o **⟦B1⟧**, pegue un producto público, una colección o una URL de escaparate en [(o](https://www.linktoprompt.com/)[). Obtiene un](/#tool)**text prompt** listo para IA que congela etiquetas, orden de secciones y señales de tarjetas de productos, además de un **optional full-page screenshot**. Pegue ambos en Bolt o Lovable como su resumen de creación de tiendas; no confíe en un simple chat de \"clonar esta tienda\"."],
      },
      {
        heading: "Lo que debe capturar un mensaje de reconstrucción de tienda",
        paragraphs: ["Los escaparates fallan en los creadores de IA cuando el modelo inventa un diseño genérico de “tres tarjetas de productos + testimonios falsos”. Un buen resumen de la tienda nombra el **regions** que realmente vio: barra de anuncios, encabezado/navegación, banner de héroe o categoría, cuadrícula de productos (columnas y campos de tarjetas), filtros/ordenación de la interfaz de usuario si está presente, franja de confianza, enlaces de pie de página y CTA principales (“Agregar al carrito”, “Colección de la tienda”)."],
      },
      {
        heading: "Paso a paso: LinkToPrompt → Bolt o Lovable",
        paragraphs: ["**1. Pick a public shop URL.** Prefiere un escaparate de marketing, una página de colección o una página de producto donde los títulos y los precios aparezcan en el HTML inicial. Los carritos de solo inicio de sesión y las pesadas cajas de SPA a menudo se extraen poco; consulte [.](/how-it-works)"],
      },
      {
        heading: "Ejemplo de estructura de mensaje (Bolt.new / Lovable creador de tiendas)",
        paragraphs: ["Dale forma a la exportación LinkToPrompt en un resumen que los desarrolladores puedan ejecutar. Utilice este esqueleto cuando la gente busque un **bolt.new lovable ai shop builder prompt**:"],
      },
      {
        heading: "Bolt vs Lovable para demostraciones de escaparate",
        paragraphs: ["**⟦B1⟧** a menudo responde bien cuando el mensaje se lee como un resumen del producto: nombre de usuario, trabajo del usuario (“examinar la colección y abrir un producto”), campos y acciones principales. Anteponga la pila y los no objetivos, luego el cuerpo LinkToPrompt. Después de la primera generación, compare las cadenas de navegación y precios según el mensaje."],
      },
      {
        heading: "Límites honestos para páginas de comercio electrónico",
        paragraphs: ["Muchas tiendas modernas hidratan las cuadrículas de productos en JavaScript. LinkToPrompt puede devolver una capa delgada incluso cuando la captura de pantalla parece completa. Cuando eso suceda, guarde la captura de pantalla para el diseño y pegue manualmente los títulos/precios de los productos que pueda ver en el mensaje antes de enviarlo a Bolt o Lovable."],
      },
      {
        heading: "Flujos de trabajo relacionados",
        paragraphs: ["Ruta de pegado del constructor general: [. Clonación de UI entre herramientas:](/blog/website-to-lovable-bolt-⟦B1⟧-prompt)[. Conceptos básicos de URL:](/blog/clone-web-app-ui-with-ai)[.](/blog/turn-website-into-ai-prompt)"],
      },
    ],
    faq: [
      {
        question: "¿Puede LinkToPrompt crear un mensaje de creación de tienda Bolt.new o Lovable desde la URL de una tienda?",
        answer: "Sí. Pegue la URL de una tienda pública, una colección o un producto, elija Reconstruir, establezca el objetivo en Bolt o Lovable y copie la rebaja lista para IA. Una captura de pantalla opcional de página completa puede colocarse junto al mensaje para una conexión visual.",
      },
      {
        question: "¿Necesito la captura de pantalla para reconstruir un escaparate en Bolt o Lovable?",
        answer: "No. El mensaje de texto se genera de forma independiente. Utilice la captura de pantalla cuando la captura se realice correctamente y el creador acepte las imágenes; Si falla, continúe con el mensaje de texto y observe usted mismo los espacios visuales.",
      },
      {
        question: "¿Esto reconstruirá todo el backend de mi comercio electrónico?",
        answer: "No. Realice el primer paso a una pantalla visible con datos de catálogo simulados. Los sistemas reales de pagos, inventario, impuestos y pedidos están fuera del alcance de un resumen de interfaz de usuario de URL a solicitud.",
      },
      {
        question: "¿Qué pasa si la cuadrícula del producto está vacía en el mensaje extraído?",
        answer: "Muchas tiendas renderizan productos con JavaScript del lado del cliente. Prefiera una URL donde aparezcan los títulos de los productos en el HTML inicial, o pegue las filas de productos visibles en el mensaje manualmente antes de enviarlo a Bolt o Lovable.",
      },
      {
        question: "¿Está bien clonar el diseño de la tienda de un competidor?",
        answer: "Utilice páginas públicas como referencia de aprendizaje o creación de prototipos, luego reconstrúyalas con su propia marca, texto e imágenes. Se siguen aplicando los derechos de autor, las marcas registradas y la imagen comercial. LinkToPrompt no otorga derechos sobre los sitios que busca.",
      },
      {
        question: "¿Por dónde empiezo en la aplicación?",
        answer: "Abra la herramienta de la página de inicio en linktoprompt.com, pegue la URL de la tienda pública, genere el mensaje (y una captura de pantalla opcional), edite la rebaja y luego péguela en Bolt o Lovable.",
      },
    ],
  },
  "redesign-website-with-ai-prompt": {
    title: "Rediseñe su sitio web con IA: URL antigua → Mensaje de reconstrucción moderno",
    description: "Rediseñe su sitio web con IA: pegue la URL pública de su antiguo sitio en LinkToPrompt para obtener un mensaje de diseño/reconstrucción listo para IA más una captura de pantalla opcional de página completa; luego modernícelo en v0, Lovable, Bolt o Cursor.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Respuesta corta: rediseña tu sitio web con IA desde tu propia URL",
        paragraphs: ["Para **redesign your website with AI**, pegue su **own public URL** en [(o](https://www.linktoprompt.com/)[). Obtiene un](/#tool)**text prompt** listo para IA que captura las señales de estructura, copia y diseño actuales, además de un **optional full-page screenshot**. Luego pegue ambos en v0, Lovable, Bolt, Cursor u otra herramienta de codificación y solicite un **modern rebuild** (la misma arquitectura de información, interfaz de usuario actualizada), no un vago \"haga que parezca moderno\"."],
      },
      {
        heading: "Por qué un mensaje congelado es mejor que \"rediseñar este sitio\" en el chat",
        paragraphs: ["La mayoría de los modelos no pueden navegar de manera confiable por su sitio en vivo en medio del chat. Una URL simple o \"mi sitio parece anticuado\" produce plantillas genéricas de héroe más tres columnas y estadísticas inventadas. Una exportación LinkToPrompt congela **what exists today** (etiquetas de navegación, orden de secciones, verbos de botones) para que el mensaje de rediseño pueda decir qué conservar y qué cambiar de estilo."],
      },
      {
        heading: "Paso a paso: URL antigua → mensaje de reconstrucción moderno + captura de pantalla",
        paragraphs: ["**1. Pick the page to modernize.** Comience con la página de inicio o la URL de destino con mayor tráfico donde aparece un texto importante en el HTML inicial."],
      },
      {
        heading: "Modo Reconstruir vs Diseño para un rediseño",
        paragraphs: ["Utilice **Rebuild** para bloquear el orden de las secciones y las etiquetas antes de cualquier cambio visual. Utilice **Design** cuando desee un inventario de tokens del sitio *antiguo* para que pueda indicarle al modelo qué tokens retirar (por ejemplo, \"reemplace el número principal... con nuestra nueva marca azul; siga encabezando la jerarquía\"). Muchos equipos fusionan ambas exportaciones en una sola `redesign-spec.md`."],
      },
      {
        heading: "Notas específicas de la herramienta: v0, Lovable, Bolt, Cursor",
        paragraphs: ["**⟦B14⟧:** Recorta las bandas que cambiarás de estilo primero; poner nuevas fichas de diseño en la parte superior; adjunte la captura de pantalla; exporte a su repositorio para un pulido responsivo."],
      },
      {
        heading: "Revise la lista de verificación antes de enviar el rediseño",
        paragraphs: ["Confirme **information architecture**: los mismos trabajos de navegación principales y el orden de las secciones a menos que corte una banda intencionalmente. Confirma **copy fidelity** para ver los precios, aspectos legales y CTA que deseas conservar. Confirme **no invented social proof**."],
      },
    ],
    faq: [
      {
        question: "¿Cómo rediseño mi sitio web con IA usando LinkToPrompt?",
        answer: "Pegue la URL de su página pública en LinkToPrompt, genere un mensaje de reconstrucción (y diseño opcional) más una captura de pantalla opcional de página completa, edite un resumen de mantener versus reemplazar, luego péguelo en v0, Lovable, Bolt o Cursor e itere contra las verificaciones de aceptación.",
      },
      {
        question: "¿Es esto lo mismo que clonar el sitio de otra persona?",
        answer: "No. Este flujo de trabajo moderniza su propia página pública: mantenga los datos de su producto y los trabajos de las secciones, actualice la interfaz de usuario. Clonar un sitio de terceros para el aprendizaje aún requiere cuidado con las marcas comerciales y el diseño distintivo.",
      },
      {
        question: "¿Necesito la captura de pantalla para rediseñar con IA?",
        answer: "No. El mensaje de texto se genera por sí solo. La captura de pantalla de página completa ayuda con el espaciado y el peso visual. Si la captura falla, continúe con el mensaje de texto y anote usted mismo los objetivos visuales.",
      },
      {
        question: "¿Debo usar el modo Reconstruir o Diseño para un rediseño?",
        answer: "Reconstruya primero para congelar la estructura y las llamadas a la acción. El diseño ayuda a inventariar los tokens antiguos que planea reemplazar. Muchos equipos fusionan ambos en un solo informe de rediseño.",
      },
      {
        question: "¿Puede la IA rediseñar un SPA con mucho JavaScript desde mi URL?",
        answer: "LinkToPrompt lee HTML público y no ejecuta completamente JavaScript de la página, por lo que los SPA pueden extraer poco. Prefiere una URL pública más estática o agrega las regiones que faltan manualmente antes de que se te solicite.",
      },
      {
        question: "¿LinkToPrompt almacena la URL de mi sitio anterior o solicita un rediseño?",
        answer: "No. No hay cuentas ni almacenamiento de URL, mensajes o capturas de pantalla del lado del servidor. Guarde el resumen en su repositorio si necesita el historial de versiones.",
      },
    ],
  },
  "reverse-engineer-website-with-ai": {
    title: "Realizar ingeniería inversa en un sitio web con IA (mensaje + captura de pantalla)",
    description: "Realice ingeniería inversa en cualquier sitio público con IA: deconstruya el diseño, los componentes y las CTA en un resumen, luego obtenga un mensaje de reconstrucción + captura de pantalla opcional de página completa para Cursor, v0 o Claude.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Respuesta corta: estructura de ingeniería inversa y luego solicitar una reconstrucción",
        paragraphs: ["Para **reverse engineer a website with AI**, trate la página activa como una referencia a **analyze**, no como un archivo para robar. Divida la página pública en secciones de diseño, jerarquía de componentes, navegación, señales de tipografía/espaciado y CTA; anota ese desglose; luego conviértalo en un mensaje de reconstrucción o diseño para ChatGPT, Claude, Cursor, v0, Lovable, Bolt o un agente de codificación genérico."],
      },
      {
        heading: "Qué debería significar “diseño de sitio web mediante ingeniería inversa”",
        paragraphs: ["La ingeniería inversa útil es **structural literacy**: qué bandas se acumulan en la página, qué partes de la interfaz de usuario se repiten, cómo la navegación y las CTA dirigen la atención y qué roles de tipo/espaciado hacen que la jerarquía sea legible. No se trata de extraer activos, clonar logotipos ni enviar una marca similar."],
      },
      {
        heading: "Paso a paso con los modos LinkToPrompt",
        paragraphs: ["Abra [, pegue la URL http(s) pública y elija un modo que coincida con el trabajo:](/#tool)"],
      },
      {
        heading: "Copiar y pegar: plantilla de solicitud de análisis de ingeniería inversa",
        paragraphs: ["Utilice esta plantilla en el chat o guárdela como `reverse-engineer.md`. Complete los espacios en blanco de la exportación LinkToPrompt (y de la captura de pantalla opcional). Mantenga los títulos estables: los modelos los siguen de manera más confiable que la prosa de forma libre."],
      },
      {
        heading: "Del desglose escrito al mensaje de reconstrucción",
        paragraphs: ["Una vez que la plantilla esté completa, combine **written teardown** con **⟦B0⟧ export**: mantenga el orden de las secciones de exportación cuando coincida con la página en vivo y conserve los nombres de sus componentes cuando estén más claros para su pila."],
      },
      {
        heading: "Respetar los derechos de autor y las marcas registradas.",
        paragraphs: ["La ingeniería inversa para **learning and prototyping** es diferente a copiar una marca. Los derechos de autor, las marcas registradas y la imagen comercial aún se aplican a los diseños, logotipos y textos de marketing distintivos. No envíe las marcas de otra empresa ni una interfaz de usuario similar que pueda causar confusión como si fuera la suya."],
      },
      {
        heading: "Pruebe el desmontaje en una URL real",
        paragraphs: ["Abra [, pegue una URL de referencia pública, ejecute](/#tool)**Page as context** o **Rebuild this web app**, descargue la captura de pantalla opcional cuando aparezca y complete la plantilla de análisis antes de solicitar código a cualquier modelo. Conceptos básicos de extracción: [. Fichas de diseño:](/blog/turn-website-into-ai-prompt)[. Imagen + texto:](/blog/copy-website-design-system-ai)[. Lista de verificación de especificaciones:](/blog/screenshot-to-prompt-website-rebuild)[. Reaccionar + Tailwind traspaso:](/blog/prompt-engineering-ai-coding-tools)[. Traspasos de agentes:](/blog/url-to-tailwind-react-prompt)[,](/blog/clone-website-with-github-copilot)[. Pantallas de tienda:](/blog/lovable-to-nextjs-prompt)[.](/blog/rebuild-online-store-bolt-lovable)"],
      },
    ],
    faq: [
      {
        question: "¿Cómo hago ingeniería inversa en un sitio web con IA sin copiar la marca?",
        answer: "Deconstruya el diseño, los componentes, la navegación y las CTA en un resumen escrito, luego reconstrúyalo con su propio nombre, logotipo, colores y copia. Utilice la referencia para estructura y jerarquía, no para enviar marcas comerciales de terceros o marcas similares.",
      },
      {
        question: "¿Qué modo LinkToPrompt es mejor para la ingeniería inversa?",
        answer: "Utilice la página como contexto para un desmontaje escrito, reconstruya esta aplicación web cuando necesite una estructura de secciones y componentes para herramientas de codificación y copie el diseño cuando necesite principalmente tokens y jerarquía visual. Trabajos personalizados para una pregunta de análisis enfocada.",
      },
      {
        question: "¿Necesito la captura de pantalla de página completa para realizar ingeniería inversa en una página?",
        answer: "No. El mensaje de texto AI del HTML público es suficiente para comenzar. La captura de pantalla opcional ayuda con el espaciado, la alineación y el peso visual. Si la captura falla, el mensaje de texto aún funciona; observe usted mismo las incógnitas visuales.",
      },
      {
        question: "¿Puedo deconstruir un sitio web en componentes con IA para Cursor o v0?",
        answer: "Sí. Complete una jerarquía de componentes de la exportación LinkToPrompt (o la plantilla de análisis), luego pegue ese informe en Cursor, v0, Lovable, Bolt, ChatGPT o Claude. Pregunte primero por la estructura y luego por el pulido visual.",
      },
      {
        question: "¿Funcionará esto en una aplicación web con mucho JavaScript?",
        answer: "LinkToPrompt lee HTML público y no ejecuta completamente JavaScript de la página, por lo que los SPA pueden realizar una pequeña extracción. Prefiera una URL pública de marketing o documentos, o agregue manualmente las regiones que faltan en su plantilla de análisis.",
      },
      {
        question: "¿Se permite la ingeniería inversa en el sitio de un competidor?",
        answer: "Es común estudiar páginas públicas para aprender o crear prototipos, pero los derechos de autor, la marca registrada y los términos del sitio aún se aplican. No reproduzca elementos distintivos de la marca ni envíe una interfaz de usuario de producto similar que pueda causar confusión sin permiso.",
      },
    ],
  },
  "screenshot-to-prompt-website-rebuild": {
    title: "Captura de pantalla para solicitar: emparejar una captura de página completa con texto AI",
    description: "Captura de pantalla para solicitar: empareje una captura de sitio web de página completa con la exportación de texto AI de LinkToPrompt en ChatGPT, Claude, Cursor, v0, Lovable o Bolt; el aviso aún funciona si la imagen falla.",
    readingTime: "10 min",
    sections: [
      {
        heading: "Las indicaciones de texto y las capturas de pantalla responden a diferentes preguntas",
        paragraphs: ["Cuando reconstruyes un sitio web con IA, un **text prompt** le dice al modelo lo que dice la página y cómo está estructurada. Un **full-page screenshot** muestra cómo se ven realmente juntas esas piezas: espaciado, alineación, contraste y peso visual que los resúmenes HTML a menudo aplanan."],
      },
      {
        heading: "Qué genera LinkToPrompt a partir de una URL",
        paragraphs: ["Pegas un **public http(s) URL**. LinkToPrompt recupera el HTML de la página (con protecciones SSRF), extrae señales útiles y utiliza OpenAI para producir un mensaje pulido y adaptado a su modo (reconstrucción, diseño, contexto o personalizado) y herramienta de destino."],
      },
      {
        heading: "¿Por qué la pareja vence a cualquiera de los dos solos?",
        paragraphs: ["Una captura de pantalla por sí sola obliga al modelo a **OCR and guess**: las etiquetas de los botones, la jerarquía de encabezados y los campos del formulario se convierten en píxeles. Los modelos a menudo inventan sistemas de espaciado o pasan por alto patrones de tarjetas repetidos. Un mensaje de texto por sí solo es fuerte en las cadenas y el orden de las secciones, pero más débil en la densidad, los espacios en blanco y \"esta banda se siente más pesada que aquella\"."],
      },
      {
        heading: "Paso a paso: URL al mensaje + captura de pantalla",
        paragraphs: ["Abra [, pegue la URL de referencia pública, seleccione](/#tool)**Rebuild** (o Diseño si necesita principalmente tokens), elija su herramienta de destino y deje habilitada la captura de pantalla opcional. Generar."],
      },
      {
        heading: "Cómo adjuntar ambos en cada generador de IA",
        paragraphs: ["**⟦B9⟧ and ⟦B12⟧:** Pegue el mensaje, luego cargue o pegue la captura de pantalla descargada en el mismo mensaje. Los chats con capacidad visual utilizan la imagen para el diseño, mientras que el texto mantiene las etiquetas exactas. LinkToPrompt emerge esta punta cuando se selecciona ChatGPT o Claude como objetivo."],
      },
      {
        heading: "Cuando la captura de pantalla ayuda más y cuando no",
        paragraphs: ["Las capturas de pantalla ayudan cuando la página es **visually dense**: capas superpuestas, cuadrículas inusuales, escalas tipográficas ajustadas o colores de marca que la extracción solo captura parcialmente. También ayudan cuando el HTML público es escaso pero la página de marketing renderizada aún presenta un diseño claro que se puede ver en la captura."],
      },
    ],
    faq: [
      {
        question: "¿Qué significa “captura de pantalla para solicitar” con LinkToPrompt?",
        answer: "Significa utilizar una captura de pantalla de página completa junto con un mensaje de texto generado a partir de una URL pública. LinkToPrompt crea el mensaje de texto a partir de HTML obtenido a través de OpenAI y puede mostrar una captura de pantalla opcional al lado para que la descargue y adjunte en un generador de IA.",
      },
      {
        question: "¿Se requiere la captura de pantalla para que funcione el mensaje de texto?",
        answer: "No. El mensaje de texto se genera de forma independiente. Si el backend de la captura de pantalla no está disponible o desactiva la opción, aún recibirá el mensaje de listo para IA.",
      },
      {
        question: "¿LinkToPrompt envía la captura de pantalla a OpenAI?",
        answer: "No. OpenAI procesa el contenido de la página extraído para generar el mensaje de texto. La captura de pantalla se captura a través de un servidor proxy independiente y LinkToPrompt no la envía a OpenAI.",
      },
      {
        question: "¿Puedo reconstruir un sitio sólo a partir de una captura de pantalla?",
        answer: "Puedes intentarlo, pero los modelos a menudo interpretan mal las etiquetas e inventan estructuras. Combinar la captura de pantalla con una exportación de texto de URL a mensaje proporciona cadenas, orden de secciones y restricciones más claras.",
      },
      {
        question: "¿Qué modo debo usar para una captura de pantalla de un sitio web para codificar el flujo de trabajo?",
        answer: "Utilice Reconstruir cuando desee regiones de diseño y señales interactivas para herramientas de codificación. Utilice Diseño cuando los tokens y la jerarquía visual sean más importantes. Mucha gente genera Rebuild y luego agrega un breve extracto de diseño antes de adjuntar la captura de pantalla.",
      },
    ],
  },
  "turn-website-into-ai-prompt": {
    title: "Sitio web para solicitar: convierta cualquier sitio en un aviso de IA + captura de pantalla",
    description: "Sitio web para solicitar/convertir un sitio web en un aviso de IA: pegue una URL pública para rebajas estructuradas más una captura de pantalla opcional de página completa, para ChatGPT, Claude, Cursor, v0 y más. El texto aún funciona si falla la captura.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Respuesta corta: convierta un sitio web en un mensaje de IA (URL → mensaje)",
        paragraphs: ["Aquí está **how to turn a website into an AI prompt**: pegue una URL pública en [(o](https://www.linktoprompt.com/)[). Ese paso](/#tool)**website to prompt** / **URL to prompt** produce rebajas estructuradas y listas para IA (títulos, secciones, CTA y señales de diseño) para que puedas reconstruir o analizar la página sin deshacerte de HTML sin formato. Elija un modo y una herramienta de destino, luego copie el mensaje. También aparece un **optional full-page screenshot** al lado del texto; si la captura falla, el **text prompt still works**."],
      },
      {
        heading: "Qué lee LinkToPrompt (y qué no)",
        paragraphs: ["LinkToPrompt recupera **publicly available HTML** a través de HTTP. Analiza la estructura del documento (títulos, párrafos, enlaces, imágenes con texto alternativo y metaetiquetas comunes) y resume señales de diseño como colores primarios y familias de fuentes cuando aparecen en CSS o estilos en línea."],
      },
      {
        heading: "Paso a paso: de la URL al mensaje de clonación utilizable",
        paragraphs: ["Comience con **goal**, no con la URL. La reconstrucción de todo el producto necesita el modo Reconstrucción y un objetivo orientado a la codificación como Cursor. Explicar la página a ChatGPT para un resumen de ventas necesita el modo Contexto. Copiar la apariencia necesita el modo Diseño. La herramienta adapta los títulos de las secciones y las instrucciones del resultado para ese propósito."],
      },
      {
        heading: "Elegir modo y herramienta de destino",
        paragraphs: ["**Rebuild** enfatiza las regiones de diseño, los límites de los componentes y los elementos interactivos para que un agente pueda recrear una interfaz de trabajo. **Design** enfatiza los tokens (colores, escala tipográfica, espaciado) y la jerarquía visual para el trabajo del sistema de diseño; ver [.](/blog/copy-website-design-system-ai)**Context** aplana la página en una narrativa legible adecuada para análisis, resúmenes o preguntas sobre productos en ChatGPT y Claude, que se tratan con más detalle en [.](/blog/website-to-prompt-chatgpt-claude)**Custom** te permite conducir con tu propia línea de instrucciones."],
      },
      {
        heading: "Controles de calidad antes de presionar enviar",
        paragraphs: ["Verifique **critical strings**: nombre del producto, precio, exenciones de responsabilidad legal y redacción de la CTA. La extracción puede omitir texto dentro de imágenes o elementos del lienzo; reemplácelos manualmente."],
      },
      {
        heading: "Cuándo regenerar versus editar manualmente",
        paragraphs: ["Regenerar cuando cambia el modo o la herramienta de destino: eso reescribe los párrafos que encuadran en la parte superior del mensaje. Edite manualmente cuando la estructura sea correcta pero algunos datos sean incorrectos; eso es más rápido y mantiene estables los límites de las secciones que el modelo ya vio."],
      },
      {
        heading: "Más guías",
        paragraphs: ["¿Necesita un esqueleto reutilizable después de la extracción? Ver [. ¿Prefieres un resumen de especificaciones del producto? Ver](/blog/web-app-clone-prompt-template)[. ¿Prefieres derribar la estructura antes de codificar? Ver](/blog/website-to-prd-prompt)[. ¿Convertir una vista previa de Lovable/Bolt/v0 en Next.js? Ver](/blog/reverse-engineer-website-with-ai)[. ¿Modernizando su propio sitio? Ver](/blog/lovable-to-nextjs-prompt)[. ¿Reconstruir una página de tienda? Ver](/blog/redesign-website-with-ai-prompt)[. ¿Solo una banda de interfaz de usuario? Ver](/blog/rebuild-online-store-bolt-lovable)[.](/blog/copy-ui-section-from-website-ai)"],
      },
    ],
    faq: [
      {
        question: "¿Cómo convierto un sitio web en un mensaje de IA?",
        answer: "Pegue una URL pública en LinkToPrompt, elija un modo y una herramienta de destino, luego copie la rebaja estructurada. Ese paso de sitio web a mensaje / URL a mensaje genera encabezados, CTA, señales de diseño y señales de copia, además de una captura de pantalla opcional de página completa junto al texto.",
      },
      {
        question: "¿Qué es un flujo de trabajo de sitio web a solicitud o de URL a solicitud?",
        answer: "Pegas la URL de una página pública, LinkToPrompt recupera el HTML y genera una reducción lista para IA (y una captura de pantalla opcional de página completa). Luego pega ese informe congelado en ChatGPT, Claude, Cursor u otra herramienta en lugar de esperar que el modelo pueda explorar el enlace en vivo.",
      },
      {
        question: "¿LinkToPrompt ofrece un mensaje de clonación y una captura de pantalla?",
        answer: "Sí. Cada ejecución produce un mensaje de texto listo para IA a partir de HTML público. Una captura de pantalla de página completa es opcional y se muestra junto al mensaje cuando la captura se realiza correctamente. Si la captura de pantalla falla, el mensaje de clonación de texto aún funciona.",
      },
      {
        question: "¿Puede LinkToPrompt acceder a las páginas tras un inicio de sesión?",
        answer: "No. Sólo recupera HTML público. Si el contenido aparece solo después de iniciar sesión, exporte lo que necesita manualmente o utilice una URL provisional pública.",
      },
      {
        question: "¿Ejecuta JavaScript en la página?",
        answer: "No. Analiza la respuesta HTML inicial. Los sitios renderizados por el cliente pueden necesitar una URL pública diferente o notas adicionales de su parte.",
      },
      {
        question: "¿Mis URL se guardan en sus servidores?",
        answer: "LinkToPrompt está diseñado para no almacenar URL enviadas ni texto de aviso generado para su posterior recuperación. Trate los resultados como cualquier borrador confidencial y guárdelos donde prefiera.",
      },
      {
        question: "¿Qué modo debo usar primero?",
        answer: "Utilice Contexto para explorar páginas desconocidas, Diseñe para extracción visual y Reconstruya cuando desee una estructura similar a un código. Puede cambiar de modo y comparar salidas.",
      },
      {
        question: "¿Puedo utilizar el mensaje comercialmente?",
        answer: "El mensaje describe el contenido público de un sitio de terceros. Respetar las marcas comerciales, los derechos de autor y los términos de uso del sitio al que hace referencia; LinkToPrompt no otorga derechos para copiar ese sitio.",
      },
    ],
  },
  "url-to-tailwind-react-prompt": {
    title: "URL del sitio web para reaccionar y código Tailwind (mensaje AI + captura de pantalla)",
    description: "Convierta la URL de cualquier sitio web público en React / Next.js + Tailwind CSS con un mensaje listo para IA más una captura de pantalla opcional de página completa; luego péguela en Cursor, v0, Lovable, Bolt, ChatGPT o Claude.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Respuesta corta: URL → Reaccionar + mensaje Tailwind (+ captura de pantalla)",
        paragraphs: ["Para convertir un **public website URL into React / ⟦B24⟧ + ⟦B30⟧ CSS** con IA, pegue la URL en [(o](https://www.linktoprompt.com/)[). Obtiene un](/#tool)**text prompt** listo para IA que congela la estructura, las etiquetas y las señales de diseño del HTML público, además de un **optional full-page screenshot**. Pegue ambos en Cursor, v0, Lovable, Bolt, ChatGPT o Claude y solicite una reconstrucción **React + ⟦B31⟧** (componentes, clases de utilidad y datos simulados), no un vago \"haga esto en Tailwind\"."],
      },
      {
        heading: "Por qué falla \"convertir esta URL a Tailwind\" sin un informe congelado",
        paragraphs: ["La mayoría de las herramientas de codificación no pueden rastrear de manera confiable una página en vivo en medio del chat. Una URL simple o \"convertir este sitio a React + Tailwind\" produce cuadrículas de tarjetas genéricas, estadísticas inventadas y nombres de clases que ignoran la jerarquía de referencia. Una exportación LinkToPrompt congela **what the public HTML actually shows** (etiquetas de navegación, orden de secciones, verbos de botones), por lo que su línea de pila (“Next.js App Router, TypeScript, Tailwind CSS”) tiene algo concreto a lo que asignar."],
      },
      {
        heading: "Paso a paso: URL pública → Reaccionar + mensaje Tailwind + captura de pantalla",
        paragraphs: ["**1. Pick one public screen.** Prefiere una URL de marketing, documentos o destino donde aparezcan encabezados y CTA en el HTML inicial. Los shells pesados ​​renderizados por el cliente pueden extraerse ligeramente."],
      },
      {
        heading: "Modo reconstrucción vs diseño para React + Tailwind",
        paragraphs: ["**Rebuild** bloquea el orden de las secciones, las regiones anidadas y las cadenas de CTA: ideal cuando asignas cada banda a un componente de React. **Design** hace inventario de colores, funciones de fuente, radio y ritmo de espaciado: ideal cuando define tokens de tema Tailwind o variables `@theme` antes de codificar la interfaz de usuario."],
      },
      {
        heading: "Empareje el mensaje de texto con la captura de pantalla en cada herramienta",
        paragraphs: ["**⟦B12⟧:** Guarde `references/page-spec.md` y `references/page.png`, @-mencione ambos, requiere Tailwind clases de utilidad (o clases de token) y componentes con nombre. La aceptación se verifica con las etiquetas del mensaje."],
      },
      {
        heading: "Advertencias antes de enviar la reconstrucción",
        paragraphs: ["La extracción es **public HTML only**: los SPA y las aplicaciones autenticadas pueden generar resúmenes breves; agregue las regiones faltantes manualmente. Siempre **replace third-party copy and branding** antes de cualquier implementación pública. El **screenshot is optional**; nunca bloquee si falla la captura."],
      },
    ],
    faq: [
      {
        question: "¿Cómo convierto la URL de un sitio web a React y Tailwind con IA?",
        answer: "Pegue una URL pública en LinkToPrompt, genere un mensaje de reconstrucción y/o diseño más una captura de pantalla opcional de página completa, anteponga su pila Next.js + Tailwind y los límites del archivo, luego péguelo en Cursor, v0, Lovable, Bolt, ChatGPT o Claude e iterar con listas de verificación de etiquetas.",
      },
      {
        question: "¿Debo usar Reconstruir o Copiar el diseño para el código Tailwind?",
        answer: "Utilice Reconstruir para el orden de las secciones, los componentes y las CTA. Utilice Copiar el diseño para los colores, roles de tipo y espaciado que asignará a los tokens temáticos Tailwind. Muchos equipos fusionan ambos en un solo archivo de referencia.",
      },
      {
        question: "¿Necesito la captura de pantalla de página completa para generar el código React + Tailwind?",
        answer: "No. El mensaje de texto se genera por sí solo a partir de HTML público. La captura de pantalla opcional ayuda con el espaciado y el peso visual. Si la captura falla, continúe con el mensaje de texto.",
      },
      {
        question: "¿Funcionará esto en un SPA con mucho JavaScript?",
        answer: "LinkToPrompt lee HTML público y no ejecuta completamente JavaScript de la página, por lo que los SPA pueden extraer poco. Prefiere una URL pública más estática o agrega las regiones que faltan manualmente antes de que se te solicite.",
      },
      {
        question: "¿Puedo enviar la interfaz de usuario reconstruida con la marca del sitio de referencia?",
        answer: "No. Utilice el flujo de trabajo para estructurar y jerarquía para su propio proyecto o para aprender. Reemplace logotipos, marcas comerciales y elementos distintivos de la marca a menos que tenga permiso.",
      },
    ],
  },
  "web-app-clone-prompt-template": {
    title: "Solicitud de clonación de aplicación web: copiar y pegar plantilla para clonar cualquier sitio",
    description: "Una plantilla de solicitud de clonación de aplicación web reutilizable (objetivo, diseño, componentes, tokens, pila, restricciones) y cómo completarla desde una URL con LinkToPrompt.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Qué es realmente un “solicitud de clonación”",
        paragraphs: ["Un **clone prompt** es un resumen estructurado que le indica a una herramienta de codificación de IA qué reconstruir: el objetivo, las páginas o secciones, el diseño, los componentes, los tokens de diseño, las interacciones, la pila tecnológica y las restricciones estrictas. Sin ese esqueleto, “clonar esta aplicación web” generalmente produce un panel genérico: etiquetas incorrectas, métricas inventadas y valores predeterminados de tarjeta púrpura."],
      },
      {
        heading: "Copiar y pegar: plantilla de solicitud de clonación de aplicación web",
        paragraphs: ["Crea un `clone-prompt.md` (o pégalo en el chat) con estos **exact headings** en orden. Reemplace la guía debajo de cada encabezado con detalles de su página de referencia. Los modelos siguen títulos estables de manera más confiable que la prosa de forma libre."],
      },
      {
        heading: "Complete la plantilla desde una página real con LinkToPrompt",
        paragraphs: ["Abra [. Pegue un](/#tool)**public http(s) URL** donde aparece la copia importante en el HTML inicial; las páginas y documentos de marketing generalmente se extraen mejor que los shells pesados ​​solo para clientes."],
      },
      {
        heading: "Adaptar la plantilla completa por herramienta",
        paragraphs: ["**⟦B0⟧:** Anteponga los límites del archivo (`app/page.tsx`, `components/…`, `lib/mock-data.ts`). Solicite un plan breve y luego su implementación. @-menciona `clone-prompt.md` y adjunta la captura de pantalla cuando el chat acepte imágenes. Prefiere seguimientos quirúrgicos que citen encabezados de plantillas. Detalles: [.](/blog/clone-website-with-cursor)"],
      },
      {
        heading: "Copyright y marcas: reconstruye tu propio diseño",
        paragraphs: ["Un mensaje de clonación es una ayuda **learning and prototyping**. Los derechos de autor, las marcas registradas y la imagen comercial aún se aplican a los diseños, logotipos, textos y activos de marca distintivos. No envíe las marcas de otra empresa, marketing palabra por palabra o una interfaz de usuario de producto confusamente similar como si fuera suyo."],
      },
      {
        heading: "Lista de verificación rápida antes de presionar generar en el constructor",
        paragraphs: ["Confirme los nombres **Goal** de la plantilla en una pantalla. Confirme que **Pages / sections** coincida con la exportación LinkToPrompt limpiada en orden. Confirme la prohibición **Constraints** de la prueba social inventada. Confirme que la pila tecnológica coincida con el repositorio que abrirá."],
      },
    ],
    faq: [
      {
        question: "¿Qué es un mensaje de clonación de una aplicación web?",
        answer: "Es un resumen estructurado (objetivo, secciones, diseño, componentes, tokens de diseño, interacciones, pila y restricciones) que una herramienta de codificación de IA puede seguir para reconstruir una pantalla. Una plantilla reutilizable mantiene esos títulos consistentes en todos los proyectos.",
      },
      {
        question: "¿Cómo completo un mensaje de clonación desde un sitio web activo?",
        answer: "Pegue una URL pública en LinkToPrompt, use el modo Reconstruir (y opcionalmente Diseño), edite la exportación y luego asigne secciones y tokens a la plantilla. Agregue su propio objetivo, pila y no objetivos. Descargue la captura de pantalla opcional de página completa como referencia visual.",
      },
      {
        question: "¿La captura de pantalla tiene que realizarse correctamente?",
        answer: "No. LinkToPrompt genera el mensaje de texto incluso cuando la captura de pantalla no está disponible. Continúe con el texto editado y observe usted mismo los espacios visuales.",
      },
      {
        question: "¿Puedo usar el mismo mensaje de clonación en Cursor, v0, Lovable y Bolt?",
        answer: "Sí. Mantenga la misma plantilla completa como fuente de verdad. Adapte el preámbulo: rutas de archivos para Cursor, bandas recortadas para v0, idioma de producto/pantalla para Lovable y Bolt.",
      },
      {
        question: "¿Es legal clonar la interfaz de usuario de otra aplicación web?",
        answer: "Las páginas públicas pueden informar el aprendizaje y los prototipos privados, pero los derechos de autor, las marcas registradas y la imagen comercial aún se aplican. Reconstruya con su propia marca y no haga pasar la identidad de otra empresa como suya a menos que tenga permiso.",
      },
    ],
  },
  "website-to-lovable-bolt-v0-prompt": {
    title: "Sitio web para Lovable, Bolt.new o v0 Prompt (+ Captura de pantalla)",
    description: "Convierta la URL de cualquier sitio web público en un mensaje Lovable, Bolt.new o v0 más una captura de pantalla opcional de página completa: rebajas listas para IA para shells de aplicaciones, aterrizajes y páginas de tiendas.",
    readingTime: "11 min",
    sections: [
      {
        heading: "Respuesta corta: URL del sitio web → Lovable / Bolt.new / v0 mensaje + captura de pantalla",
        paragraphs: ["Un mensaje **website to ⟦B2⟧**, **⟦B3⟧.new** o **⟦B1⟧** comienza de la misma manera: pegue una URL pública en [(o](https://www.linktoprompt.com/)[), elija](/#tool)**Rebuild** (o **Design**), configure la herramienta de destino y copie la rebaja lista para IA más un **optional full-page screenshot**. Úselo para aterrizajes, carcasas de aplicaciones, paneles o páginas de tiendas, no solo escaparates. Una pregunta de una línea \"clonar esta página de inicio de SaaS\" deja a los desarrolladores adivinando las etiquetas y el orden de las secciones; un breve **website-to-prompt** congelado bloquea lo que realmente muestra el HTML público."],
      },
      {
        heading: "Paso 1: genere el mensaje (y la captura de pantalla opcional)",
        paragraphs: ["Abra [. Pegue un](/#tool)**public http(s) URL** donde aparecen la copia y el diseño importantes en el HTML inicial; las páginas y documentos de marketing generalmente funcionan mejor que los shells renderizados en gran medida por el cliente."],
      },
      {
        heading: "Paso 2: Qué pegar en Lovable",
        paragraphs: ["En el chat de Lovable, pega el **edited ⟦B0⟧ export** como primer mensaje. Dirija con un objetivo de una sola línea: \"Reconstruya esta pantalla única como una demostración con datos simulados; sin autenticación\". Luego pegue el bloque de rebajas completo."],
      },
      {
        heading: "Paso 3: Qué pegar en Bolt",
        paragraphs: ["Bolt funciona bien cuando el mensaje se lee como un **product brief**: nombre de pantalla, objetivo del usuario, campos y acciones principales. Mantenga el cuerpo de reconstrucción LinkToPrompt, luego anteponga dos líneas cortas: la pila que desea y los objetivos explícitos (sin pagos, sin API activas, solo filas simuladas)."],
      },
      {
        heading: "Paso 4: Qué pegar en v0",
        paragraphs: ["v0 tiende a brillar en las indicaciones **component-sized**. Recorte la exportación LinkToPrompt a las bandas que le interesen primero (héroe, cuadrícula de características, franja de precios) en lugar de volcar un volcado largo de varias páginas en un solo mensaje."],
      },
      {
        heading: "Ejemplo de estructura de mensajes que siguen los constructores",
        paragraphs: ["Antes de pegar en Lovable, Bolt o v0, dé forma a la exportación LinkToPrompt en un resumen breve que el constructor pueda ejecutar. Un esqueleto confiable se ve así:"],
      },
      {
        heading: "Consejos para iterar sin perder la referencia.",
        paragraphs: ["Mantenga la rebaja limpia en un archivo (`reference.md`) para que cada seguimiento cite la misma fuente de verdad. Cuando el creador se desvíe, pegue solo la sección que no coincide, no todo el documento nuevamente, y cite los criterios de aceptación: \"La etiqueta de CTA principal coincide con el mensaje\", \"La barra lateral tiene cinco elementos enumerados en la sección de reconstrucción\"."],
      },
      {
        heading: "Flujos de trabajo relacionados",
        paragraphs: ["Rutas de construcción dedicadas: [,](/blog/clone-website-with-lovable)[. ¿Construir un escaparate o una red de productos? Ver](/blog/clone-website-with-⟦B3⟧)[. ¿Contratar a un agente local en su lugar? Consulte](/blog/rebuild-online-store-bolt-lovable)[,](/blog/clone-website-with-cursor)[,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[o](/blog/clone-website-with-windsurf-replit-agent)[. ¿Exportar una aplicación Lovable/Bolt/v0 a Next.js App Router? Ver](/blog/clone-website-with-gemini)[.](/blog/lovable-to-nextjs-prompt)"],
      },
    ],
    faq: [
      {
        question: "¿Puede LinkToPrompt generar un mensaje de creación de IA Bolt.new o Lovable desde un sitio web?",
        answer: "Sí. Pegue una URL pública, configure la herramienta de destino en Lovable, Bolt o v0 y copie la rebaja lista para IA (más una captura de pantalla opcional de página completa). El mismo texto limpio se pega en cualquiera de los tres constructores.",
      },
      {
        question: "¿Es este un aviso del creador de tiendas de IA Bolt.new / Lovable?",
        answer: "Puede ser. Utilice el modo Reconstruir en una tienda pública, colección o URL de producto, luego péguelo en Bolt o Lovable con productos simulados y sin pago en vivo. Para obtener una lista de verificación centrada en la tienda, consulte la guía de la tienda en línea vinculada en este artículo.",
      },
      {
        question: "¿Necesito la captura de pantalla de Lovable, Bolt o v0?",
        answer: "No. El mensaje de texto se genera por sí solo. La captura de pantalla de página completa es una base visual opcional. Si la captura de pantalla no está disponible, continúe con el mensaje de texto y observe usted mismo cualquier incógnita visual.",
      },
      {
        question: "¿Cómo convierto una aplicación Lovable.dev en un mensaje de conversión Next.js?",
        answer: "Genere un mensaje de reconstrucción desde la URL de vista previa pública de Lovable, luego siga la guía de Lovable.dev a Next.js: pegue ese resumen en Cursor u otro agente y solicite un andamio de App Router.",
      },
      {
        question: "¿Debo usar el modo Reconstruir o Diseño para estas herramientas?",
        answer: "Utilice Reconstruir cuando desee estructura de secciones, CTA y regiones de componentes. Utilice Diseño cuando necesite principalmente colores, tipografía y espaciado. Muchos flujos de trabajo ejecutan Rebuild primero y luego pegan un breve extracto de diseño para los tokens.",
      },
      {
        question: "¿Lovable, Bolt o v0 buscarán el sitio web activo por mí?",
        answer: "No confíes en eso. Pegue la rebaja LinkToPrompt (y adjunte la captura de pantalla cuando pueda) para que el creador tenga un resumen en forma de página congelada en lugar de una URL simple.",
      },
      {
        question: "¿Puedo utilizar este flujo de trabajo para una tienda o página de escaparate?",
        answer: "Sí, para una única lista pública de productos, colección o página de inicio de tienda donde aparece una copia en HTML. Realice el primer paso a una pantalla, utilice productos y precios simulados desde el mensaje y omita el pago en vivo. Consulte la guía de tienda en línea dedicada a las indicaciones de compra de Bolt y Lovable.",
      },
      {
        question: "¿Es esto lo mismo que clonar un píxel perfecto de un competidor?",
        answer: "No. El flujo de trabajo proporciona una ayuda de especificación para reconstruir con su propia identidad de producto. Los derechos de autor, las marcas registradas y la imagen comercial aún se aplican a los diseños distintivos. Utilice referencias para aprender y crear prototipos a menos que tenga permiso.",
      },
      {
        question: "¿Qué pasa si Bolt.new o Lovable inventa testimonios o métricas?",
        answer: "Responda con una lista de verificación: elimine cualquier estadística, premio o cita que no esté en el texto LinkToPrompt. Prefiera \"hacer coincidir las cadenas de mensajes\" en lugar de \"hacerlo más persuasivo\".",
      },
    ],
  },
  "website-to-prd-prompt": {
    title: "Sitio web para PRD: Solicitud de especificaciones de producto para creadores de IA",
    description: "Sitio web a PRD: convierta la URL de cualquier aplicación web pública en un mensaje de especificaciones del producto más una captura de pantalla opcional: historias, requisitos y criterios de aceptación para los creadores de IA.",
    readingTime: "12 min",
    sections: [
      {
        heading: "Respuesta corta: sitio web al PRD desde una URL pública",
        paragraphs: ["Un flujo de trabajo **website to PRD** convierte una aplicación web pública o una URL de marketing en un **product-spec prompt** (enunciado del problema, usuarios, tareas por realizar, requisitos de pantalla, campos de datos y criterios de aceptación) antes de pedirle a un creador de IA que escriba código. Pegue la URL en [(o](https://www.linktoprompt.com/)[), genere un mensaje de texto listo para IA más un](/#tool)**optional full-page screenshot**, luego remodele esa exportación en un PRD que el constructor pueda ejecutar. Si la captura falla, el **text prompt still works**."],
      },
      {
        heading: "Cuando un mensaje PRD supera a un mensaje de reconstrucción",
        paragraphs: ["Utilice un **product-spec prompt** cuando la página activa sea una referencia de *lo que hace el producto*, no un diseño que deba coincidir píxel por píxel. Casos típicos: desmantelamiento competitivo de su propia hoja de ruta, convertir un sitio de marketing de la competencia en historias pendientes o informar a un creador de IA antes de elegir una pila."],
      },
      {
        heading: "Paso 1: generar el resumen de la página (+ captura de pantalla opcional)",
        paragraphs: ["Abra [. Pegue uno](/#tool)**public http(s) URL**. Elija **Rebuild** cuando desee regiones, CTA y etiquetas similares a campos; elija **Context** cuando necesite principalmente una narrativa legible para la investigación. Configure la herramienta de destino para el constructor que informará a continuación (Cursor, Lovable, Bolt, v0, ChatGPT, Claude o genérico)."],
      },
      {
        heading: "Paso 2: remodelar la exportación en un esqueleto PRD",
        paragraphs: ["Mantenga las secciones LinkToPrompt como **evidence**, luego vuelva a escribir la parte superior del documento como una especificación del producto. Un esqueleto confiable se ve así:"],
      },
      {
        heading: "Paso 3: Escriba los requisitos que los creadores de IA pueden ejecutar",
        paragraphs: ["Traduce la interfaz de usuario visible a **testable requirements**, no a vibraciones. \"La CTA principal inicia la prueba\" se convierte en \"La etiqueta del botón principal coincide con la cadena de referencia; al hacer clic se abre el código auxiliar `/signup` con éxito simulado\". Los formularios se convierten en listas de campos: nombre, tipo, obligatorio, sugerencia de validación."],
      },
      {
        heading: "Ejemplo de bloque de solicitud de PRD (complételo desde su exportación)",
        paragraphs: ["Después de la limpieza, anteponga un bloque corto como el siguiente, luego pegue el cuerpo LinkToPrompt debajo de un encabezado `## Reference page extraction`:"],
      },
      {
        heading: "Revise la lista de verificación antes de entregársela a un creador de IA",
        paragraphs: ["Confirme que cada línea de aceptación se corresponda con algo de la extracción limpia o con la voz de su propio producto, no con métricas adivinadas de la competencia. La confirmación de no objetivos aparece dos veces: una en el encabezado del PRD y otra en el primer mensaje de chat al constructor."],
      },
      {
        heading: "Flujos de trabajo relacionados",
        paragraphs: ["Resumen de extracción: [. Desmontaje de estructura:](/blog/turn-website-into-ai-prompt)[. Rutas de clonación de UI:](/blog/reverse-engineer-website-with-ai)[,](/blog/clone-web-app-ui-with-ai)[,](/blog/clone-website-with-cursor)[,](/blog/clone-website-with-github-copilot)[,](/blog/clone-website-with-claude-code)[,](/blog/clone-website-with-windsurf-replit-agent)[.](/blog/clone-website-with-gemini)"],
      },
    ],
    faq: [
      {
        question: "¿Qué significa “sitio web al PRD”?",
        answer: "Significa convertir la URL de un sitio web público o de una aplicación web en un mensaje de estilo de requisitos del producto (usuarios, alcance, requisitos y criterios de aceptación) para que un creador de IA pueda implementar su producto en lugar de adivinar solo a partir de una URL simple o una captura de pantalla.",
      },
      {
        question: "¿En qué se diferencia un mensaje PRD de un mensaje de reconstrucción?",
        answer: "Un mensaje de reconstrucción enfatiza las regiones de diseño, las etiquetas y la jerarquía visual para clonar una pantalla. Un mensaje PRD enfatiza la intención, el alcance y los requisitos comprobables del producto. A menudo se parte de la misma exportación LinkToPrompt y se reescribe la parte superior del documento.",
      },
      {
        question: "¿LinkToPrompt genera automáticamente un PRD terminado?",
        answer: "No. Genera un resumen de página listo para IA a partir de HTML público más una captura de pantalla opcional de página completa. Usted transforma ese informe en secciones PRD y criterios de aceptación antes de entregárselo a un constructor.",
      },
      {
        question: "¿Necesito la captura de pantalla para un flujo de trabajo de sitio web a PRD?",
        answer: "No. El mensaje de texto es suficiente para redactar los requisitos. Adjunte la captura de pantalla opcional cuando desee una base visual para el espaciado y la jerarquía. Si la captura falla, continúe con el mensaje de texto.",
      },
      {
        question: "¿Qué modo LinkToPrompt debo usar para un PRD?",
        answer: "Utilice Reconstruir cuando las CTA, los formularios y la estructura de las secciones sean importantes para los requisitos. Utilice Contexto cuando necesite principalmente una narrativa de página legible para la investigación. Muchos equipos ejecutan Reconstruir una vez y luego editan la exportación en encabezados PRD.",
      },
      {
        question: "¿Puedo usar esto para paneles de productos autenticados?",
        answer: "LinkToPrompt solo recupera HTML público. Para aplicaciones de solo inicio de sesión, utilice una URL pública de marketing o documentos, o pegue usted mismo las regiones que faltan en el PRD.",
      },
      {
        question: "¿La IA inventará métricas o testimonios en el PRD?",
        answer: "Podría serlo, a menos que lo prohíbas. Indique que las estadísticas, premios y citas deben provenir de la referencia limpia o de su propia copia aprobada, y elimine todo lo que se haya inventado durante la revisión.",
      },
    ],
  },
  "website-to-prompt-chatgpt-claude": {
    title: "Sitio web para ChatGPT/Claude Mensaje + Captura de pantalla",
    description: "Pegue una URL pública para un mensaje contextual listo para ChatGPT/Claude más una captura de pantalla opcional de página completa. Gratis, sin cuenta: el texto funciona incluso si falla la captura.",
    readingTime: "10 min",
    sections: [
      {
        heading: "Respuesta corta: sitio web para solicitar ChatGPT y Claude",
        paragraphs: ["**Website to prompt** para ChatGPT y Claude significa convertir una página web pública en un descuento legible (títulos, texto del cuerpo, listas y metadatos) y luego pegar ese bloque **URL to prompt** como contexto. LinkToPrompt también ofrece un **optional full-page screenshot** al lado del texto. Un enlace desnudo es sólo una cadena; la mayoría de los chats no buscan la página por ti. Utilice [o](https://www.linktoprompt.com/)[en modo](/#tool)**Context** para producir ese documento de forma gratuita, sin cuenta. Si la captura de pantalla no está disponible, el **text prompt still works**."],
      },
      {
        heading: "Límites honestos de la extracción de HTML",
        paragraphs: ["LinkToPrompt lee HTML accesible públicamente. No inicia sesión en los sitios, no ejecuta la representación completa del lado del cliente y no conserva su URL ni su salida en el servidor para una búsqueda posterior. Esas restricciones protegen la privacidad, pero significan que debes elegir las URL con prudencia."],
      },
      {
        heading: "Estructurando el mensaje en ChatGPT",
        paragraphs: ["Ponga **instructions first**, contexto en segundo lugar. Abridor de ejemplo: \"Utilice sólo el CONTEXTO DE LA PÁGINA a continuación. Cite los títulos de las secciones cuando responda. Si falta información, dígalo\". Luego pegue la salida de contexto LinkToPrompt."],
      },
      {
        heading: "Estructurando el mensaje en Claude",
        paragraphs: ["Claude maneja bien las ventanas contextuales grandes; aún así, **trim boilerplate** pies de página y navegación duplicada para guardar tokens para sustancia. Mantenga el bloque de instrucciones breve e imperativo."],
      },
      {
        heading: "Presupuesto de tokens y estrategia de fragmentación",
        paragraphs: ["Las páginas de políticas largas y los centros de documentación pueden exceder los tamaños de contexto cómodos incluso en modelos de ventana grande. **Chunk by heading**: pega un subárbol H2 por mensaje con un preámbulo de instrucción compartido guardado en el primer mensaje."],
      },
      {
        heading: "Casos de uso que funcionan bien",
        paragraphs: ["**Competitive teardowns**: extraer la página de posicionamiento de un rival, pedir ángulos de diferenciación sin inventar su hoja de ruta. **Support deflection**: convierta una pregunta frecuente pública en plantillas de correo electrónico para clientes con enlaces conservados. **Policy review**: resumir las secciones de términos; marcar lenguaje ambiguo sin asesoramiento legal."],
      },
      {
        heading: "Copia de seguridad, privacidad y cumplimiento",
        paragraphs: ["El HTML público aún puede contener correos electrónicos, nombres de empleados o rutas internas en comentarios y metadatos. Lea las rebajas y elimínelas antes de enviarlas a proveedores de chat externos si su política así lo requiere."],
      },
      {
        heading: "Del chat contextual a la acción",
        paragraphs: ["Una vez finalizado el análisis del chat, promueva las conclusiones en **build prompts**. Una actualización de aterrizaje puede comenzar en Contexto y luego pasar al modo Reconstrucción para [.](/blog/rebuild-landing-page-prompt)"],
      },
    ],
    faq: [
      {
        question: "¿ChatGPT navega por la URL si solo pego el enlace?",
        answer: "Una URL simple no sustituye el contenido de la página en la mayoría de los flujos de trabajo. Pegue el descuento extraído o habilite la navegación si su plan lo admite, luego confirme lo que realmente se recuperó.",
      },
      {
        question: "¿LinkToPrompt proporciona tanto un mensaje como una captura de pantalla?",
        answer: "Sí. Cada ejecución produce un mensaje de texto listo para IA a partir de HTML público. Una captura de pantalla de página completa es opcional y se muestra junto al mensaje cuando la captura se realiza correctamente. Si la captura de pantalla falla, el mensaje de texto aún funciona para ChatGPT o Claude.",
      },
      {
        question: "¿El modo Contexto es diferente del modo Reconstrucción?",
        answer: "Sí. El modo contextual se optimiza para la lectura y el análisis en el chat. El modo de reconstrucción enfatiza el diseño y los componentes para los agentes de codificación.",
      },
      {
        question: "¿Puedo combinar varias páginas en un chat?",
        answer: "Genere un mensaje por URL, etiquete cada bloque e indique al modelo que mantenga las fuentes separadas. Fusione resúmenes solo después de que existan notas por página.",
      },
      {
        question: "¿Recordará Claude la página en un nuevo proyecto?",
        answer: "No. Vuelva a pegar el contexto o guárdelo en un archivo que cargue en cada sesión.",
      },
      {
        question: "¿Cómo reduzco el uso de tokens?",
        answer: "Elimine las secciones de navegación, banners de cookies y comentarios de las rebajas. Resuma los archivos de blogs repetitivos antes de pegarlos.",
      },
    ],
  },
};

export default translations;
