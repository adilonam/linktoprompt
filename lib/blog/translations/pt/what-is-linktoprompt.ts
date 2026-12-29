import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "O que é o LinkToPrompt? Ferramenta gratuita de link para prompt",
  description:
    "LinkToPrompt (link para prompt)—muitas vezes pesquisado como “link my prompt” ou LinkMyPrompt—transforma qualquer URL pública em um prompt de IA + captura de tela de página inteira opcional. Grátis.",
  readingTime: "9 min",
  sections: [
    {
      heading:
        "TL;DR: LinkToPrompt é um gerador gratuito de link para prompt (URL → prompt de IA + captura de tela)",
      paragraphs: [
        "**TL;DR —** **LinkToPrompt** (diga **link to prompt**) é uma ferramenta web gratuita em [linktoprompt.com](https://www.linktoprompt.com/en): cole qualquer **URL pública http(s)**, escolha um modo e ferramenta de destino, e obtenha um **prompt de texto pronto para IA** mais uma **captura de tela de página inteira opcional**. Sem login. Se a captura falhar, o **prompt de texto ainda funciona**. Às vezes as pessoas digitam **“link my prompt”** ou **LinkMyPrompt** na busca—este produto é **LinkToPrompt / link to prompt**, não um app separado “link my prompt”.",
        "Abra a ferramenta em [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Tour do produto: [Como funciona](/how-it-works). Primeiro guia de fluxo: [Transformar um site em prompt de IA](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "O que é o LinkToPrompt, em termos simples?",
      paragraphs: [
        "O LinkToPrompt transforma um **link de site público** em dois entregáveis que você pode levar ao ChatGPT, Claude, Cursor, Gemini, GitHub Copilot, Claude Code, Windsurf, Replit Agent, v0, Lovable, Bolt ou ferramenta similar:",
        "1) um **prompt de texto estruturado** construído a partir de HTML disponível publicamente (muitas vezes incluindo sinais de design system como cores, tipografia e pistas de layout quando aparecem na página), e 2) uma **captura de tela de página inteira opcional** exibida ao lado do prompt para download quando a captura tem sucesso.",
        "A captura de tela é opcional. A geração do prompt de texto não depende do sucesso da captura. Capturas de tela **não** são enviadas à OpenAI pelo LinkToPrompt; a OpenAI processa o conteúdo HTML extraído para moldar o prompt de texto.",
      ],
      bullets: [
        "Grátis para usar; não exige conta",
        "Modos: Reconstruir este web app | Copiar o design | Página como contexto | Personalizado",
        "Ferramentas de destino incluem ChatGPT, Claude, Cursor, v0, Lovable, Bolt e genérico",
        "O idioma de saída pode corresponder aos locales da interface do site (12 idiomas)",
      ],
    },
    {
      heading: "“Link my prompt” ou LinkMyPrompt é o mesmo produto?",
      paragraphs: [
        "Consultas como **“link my prompt”** e **LinkMyPrompt** frequentemente chegam perto do LinkToPrompt porque a marca soa parecida ao falar ou ao digitar errado. O nome do produto é **LinkToPrompt** (domínio: linktoprompt.com)—literalmente **link → prompt**: você cola um link, recebe um prompt.",
        "Não há um recurso separado do LinkToPrompt chamado “link my prompt”. Se você quis dizer esta ferramenta, use [https://www.linktoprompt.com](https://www.linktoprompt.com/en). Se buscava outra coisa com nome parecido, confira o domínio na barra de endereços antes de colar URLs ou chaves de API em qualquer lugar.",
      ],
    },
    {
      heading: "Como o LinkToPrompt funciona de verdade?",
      paragraphs: [
        "Você cola uma URL pública. O app busca a página (com proteções SSRF que bloqueiam endereços privados, de loopback, link-local e de metadados), extrai sinais HTML úteis com um parser e pede à OpenAI um prompt refinado para o modo e ferramenta escolhidos. Em paralelo, um proxy de captura pode registrar uma imagem de página inteira via API de screenshot no servidor para exibição e download.",
        "Limites honestos: o LinkToPrompt lê apenas **HTML público**. **Não** executa totalmente páginas pesadas em JavaScript como uma sessão completa de navegador. **Não** armazena URLs, prompts gerados nem capturas no servidor. Geração e capturas têm limite de taxa por IP (cerca de 10 requisições a cada 10 minutos).",
        "Fluxo do produto passo a passo: [Como funciona](/how-it-works). Índice de FAQ: [FAQ](/faq).",
      ],
    },
    {
      heading: "Quando usar o LinkToPrompt?",
      paragraphs: [
        "**Reconstruir** uma tela de referência no Cursor, Claude Code, Copilot, v0, Lovable ou Bolt—comece com [Clonar interface de web app com IA](/blog/clone-web-app-ui-with-ai) ou um guia específico como [Cursor](/blog/clone-website-with-cursor).",
        "**Analisar** uma página no ChatGPT ou Claude com markdown fundamentado—veja [Site para prompt ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude).",
        "**Migrar** uma prévia Lovable/Bolt/v0 para Next.js App Router—veja [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt).",
        "**Capturar** uma captura de página inteira grátis junto com um prompt—veja [Captura de tela de site em página inteira grátis](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "O que o LinkToPrompt não é",
      paragraphs: [
        "Não é um clonador automático de sites pixel a pixel que entrega código de produção por você. Não é um crawler para painéis só com login ou redes privadas. Não concede direitos de reutilizar marcas, logotipos ou ativos de marca distintos de outra empresa.",
        "Trate a exportação como um **briefing congelado** que você edita—corrija nomes de produtos, corte ruído, acrescente stack e não objetivos—e cole na ferramenta de IA que você já usa. Disciplina de especificação: [Engenharia de prompts para ferramentas de código com IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Guias relacionados",
      paragraphs: [
        "Comece em [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Fluxo principal: [Transformar um site em prompt de IA](/blog/turn-website-into-ai-prompt). Caminho de chat: [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). Clone de UI: [Copiar qualquer UI](/blog/clone-web-app-ui-with-ai). Next.js App Router: [URL para prompt Next.js](/blog/url-to-nextjs-prompt). Mais no [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "O que é o LinkToPrompt?",
      answer:
        "LinkToPrompt é uma ferramenta web gratuita que transforma qualquer URL pública de site em um prompt de texto pronto para IA (muitas vezes com detalhes estruturados de design system) mais uma captura de página inteira opcional. Não exige login e não armazena URLs, prompts ou capturas no servidor.",
    },
    {
      question: "LinkToPrompt é o mesmo que “link my prompt” ou LinkMyPrompt?",
      answer:
        "LinkToPrompt (link to prompt) é o produto em linktoprompt.com. Buscas por “link my prompt” ou LinkMyPrompt costumam referir-se a esta mesma ferramenta por grafia parecida. Confirme que está em www.linktoprompt.com antes de usar a ferramenta.",
    },
    {
      question: "O LinkToPrompt fornece prompt e captura de tela?",
      answer:
        "Sim. Cada execução produz um prompt de texto pronto para IA a partir de HTML público. Uma captura de página inteira é opcional e aparece ao lado do prompt quando a captura tem sucesso. Se a captura falhar, o prompt de texto continua funcionando.",
    },
    {
      question: "O LinkToPrompt é gratuito?",
      answer:
        "Sim. Você pode gerar prompts sem criar conta. Há limite de taxa por IP para geração e capturas.",
    },
    {
      question: "Ele armazena minhas URLs ou prompts?",
      answer:
        "O LinkToPrompt foi projetado para não armazenar URLs enviadas, prompts gerados nem capturas no servidor. A OpenAI processa o HTML extraído para gerar o prompt de texto; capturas não são enviadas à OpenAI pelo LinkToPrompt.",
    },
    {
      question: "Funciona em apps pesados em JavaScript?",
      answer:
        "Ele lê HTML público e não executa totalmente o JavaScript da página, então SPAs podem extrair pouco. Prefira uma URL pública mais estática ou adicione manualmente regiões faltantes antes de gerar o prompt.",
    },
    {
      question: "Por onde começo?",
      answer:
        "Abra https://www.linktoprompt.com, cole uma URL pública na ferramenta da página inicial, escolha modo e ferramenta de destino, gere, depois copie o markdown (e baixe a captura quando disponível).",
    },
  ],
};

export default translation;