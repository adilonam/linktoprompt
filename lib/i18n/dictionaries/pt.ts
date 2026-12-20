import type { Dictionary } from "../types";

const pt: Dictionary = {
  meta: {
    title:
      "LinkToPrompt – Transforme qualquer link de site em prompt de IA e captura de tela da página inteira",
    titleTemplate: "%s | LinkToPrompt — Prompt + captura",
    description:
      "LinkToPrompt (Link to Prompt) transforma qualquer link de site em um prompt de texto pronto para IA e uma captura de tela de página inteira—para ChatGPT, Claude, Cursor, v0, Lovable ou Bolt.",
    keywords: [
      "link to prompt",
      "LinkToPrompt",
      "linktoprompt",
      "link para prompt",
      "site para prompt",
      "transformar site em prompt de IA",
      "captura de tela de site",
      "gerador de prompts de IA",
      "clonar site com IA",
      "clonar site com Cursor",
      "clonar site com Gemini",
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
    howItWorks: "Como funciona",
    blog: "Blog",
    faq: "Perguntas frequentes",
    about: "Sobre",
    tryItFree: "Experimente grátis",
    primaryAria: "Principal",
    language: "Idioma",
  },
  footer: {
    tagline:
      "Transforme qualquer URL pública em um prompt de texto pronto para IA e, opcionalmente, uma captura de tela de página inteira para ChatGPT, Claude, Cursor, Copilot, v0, Lovable, Bolt e mais.",
    product: "Produto",
    learn: "Aprender",
    company: "Empresa",
    tryTool: "Usar a ferramenta",
    howItWorks: "Como funciona",
    faq: "Perguntas frequentes",
    blog: "Blog",
    about: "Sobre",
    privacy: "Privacidade",
    terms: "Termos",
    copyright: "© 2026 LinkToPrompt. Todos os direitos reservados.",
    privacyNote:
      "Lê apenas HTML público. Sem contas. Não armazenamos URLs nem resultados.",
    guideLinks: {
      websiteToPrd: "Site para prompt de PRD",
      lovableToNextjs: "Prompt Lovable para Next.js",
      promptEngineering: "Engenharia de prompts",
      cloneCopilot: "Clonar com GitHub Copilot",
      websiteToAi: "Site para prompt de IA",
      lovableBoltV0: "Prompt para Lovable, Bolt e v0",
      cloneCursor: "Clonar um site com Cursor",
    },
  },
  home: {
    brand: "LinkToPrompt",
    headline: "Transforme qualquer link de site em um prompt de IA",
    subhead:
      "Cole uma URL pública no Link to Prompt, escolha reconstruir, design, contexto ou personalizado — e copie um prompt de texto pronto para IA e, opcionalmente, uma captura de tela de página inteira no ChatGPT, Claude, Cursor, v0, Lovable ou Bolt.",
    ctaTry: "Experimente grátis",
    ctaHow: "Como funciona",
    ctaBlog: "Guias do blog",
    featureList: [
      "Converta qualquer URL pública em um prompt pronto para IA",
      "Capture uma captura de tela de página inteira do site",
      "Modos: reconstruir, design, contexto, personalizado",
      "Destinos: ChatGPT, Claude, Cursor, v0, Lovable, Bolt",
    ],
  },
  howSection: {
    eyebrow: "Como funciona",
    title: "Três passos do link ao prompt",
    subtitle:
      "Não precisa de conta. Nada é armazenado no servidor — sua URL e o prompt gerado ficam na requisição.",
    fullGuide: "Guia completo de funcionamento",
    stepLabel: "Passo {n}",
    steps: [
      {
        title: "Cole qualquer URL pública",
        body: "Insira um link de site ou aplicativo web. O LinkToPrompt busca o HTML público e extrai estrutura, textos e sinais de design.",
      },
      {
        title: "Escolha modo e ferramenta",
        body: "Reconstruir, copiar o design, usar a página como contexto ou descreva um objetivo personalizado. Ajuste o prompt para ChatGPT, Claude, Cursor, v0 e mais.",
      },
      {
        title: "Copie um prompt refinado",
        body: "Receba um prompt pronto para colar com contagens, download e links opcionais Abrir no ChatGPT / Claude quando o prompt for curto o suficiente.",
      },
    ],
  },
  useCases: {
    eyebrow: "Casos de uso",
    title: "Feito para quem constrói, desenha e explora",
    subtitle:
      "Uma ferramenta, quatro modos — o mesmo link pode virar um brief de reconstrução, um sistema de design ou contexto de página.",
    items: [
      {
        title: "Reconstruir um app de referência",
        body: "Transforme uma página de produto ao vivo em um brief de desenvolvimento detalhado para Cursor, v0, Lovable ou Bolt — com páginas, componentes e critérios de aceitação.",
      },
      {
        title: "Aproveitar um sistema de design",
        body: "Extraia layout, tipografia, cores e estilos de componentes em um prompt de design para qualquer IA focada em UI.",
      },
      {
        title: "Perguntar sobre uma página",
        body: "Gere um pacote de contexto limpo que resume a página para o ChatGPT ou Claude responder com base no que realmente está nela.",
      },
      {
        title: "Adaptar um padrão ao seu produto",
        body: "Use o modo Personalizado para dizer o que você quer — como uma landing de padaria inspirada em um hero SaaS — e receba um prompt sob medida.",
      },
    ],
  },
  faqSection: {
    eyebrow: "Perguntas frequentes",
    title: "Perguntas respondidas",
    introBefore: "Prefere a lista completa? Acesse a",
    faqPage: "página de perguntas frequentes",
    introMid: ", leia",
    howItWorks: "como funciona",
    introOr: ", ou explore o",
    blog: "blog",
    introEnd: ".",
    items: [
      {
        question: "O que o LinkToPrompt faz?",
        answer:
          "O LinkToPrompt busca o HTML público de uma URL que você informa, extrai sinais úteis da página e gera um prompt de IA refinado para colar em ferramentas como ChatGPT, Claude, Cursor, v0, Lovable ou Bolt.",
      },
      {
        question: "Ele executa JavaScript na página?",
        answer:
          "Não. Ele lê HTML disponível publicamente. Apps com muito JavaScript podem retornar conteúdo limitado. Nesses casos, o LinkToPrompt ainda gera o melhor prompt possível a partir do título, meta tags e qualquer HTML estático encontrado.",
      },
      {
        question: "Vocês armazenam minhas URLs ou prompts?",
        answer:
          "Não. Não há contas nem banco de dados. URLs, prompts gerados e capturas opcionais são processados na requisição e o LinkToPrompt não os armazena no servidor. A OpenAI processa o conteúdo da página para gerar o prompt (não a captura de tela).",
      },
      {
        question: "Vocês capturam uma captura de tela da página?",
        answer:
          "Sim, sob demanda. Ao gerar um prompt com capturas ativadas, o LinkToPrompt pode capturar a página pública e exibi-la ao lado do prompt. O LinkToPrompt não armazena a imagem nem a envia à OpenAI. Se as capturas não estiverem disponíveis, o prompt continua funcionando.",
      },
      {
        question: "Quais modos estão disponíveis?",
        answer:
          "Reconstruir este web app, Copiar o design, Página como contexto e Personalizado. Você também pode escolher ferramenta de destino e idioma de saída.",
      },
      {
        question: "O LinkToPrompt é grátis para experimentar?",
        answer:
          "Sim — você pode usar a ferramenta na página inicial sem criar conta. Um limite básico por IP ajuda a manter o serviço justo.",
      },
    ],
  },
  guidesSection: {
    eyebrow: "Guias populares",
    title: "Aprenda fluxos de site para prompt",
    viewAll: "Ver todas as publicações",
    readGuide: "Ler guia",
  },
  tool: {
    heading: "Cole um link. Receba um prompt de IA.",
    subheading:
      "Escolha modo, ferramenta de destino e idioma — e copie o resultado na sua IA favorita.",
    urlLabel: "URL de site ou aplicativo web",
    urlPlaceholder: "exemplo.com ou https://exemplo.com",
    modeLabel: "Modo",
    modeAria: "Modo de prompt",
    modes: {
      rebuild: "Reconstruir este web app",
      design: "Copiar o design",
      context: "Página como contexto",
      custom: "Personalizado",
    },
    customGoalLabel: "Seu objetivo",
    customGoalPlaceholder:
      'ex.: "Escreva uma landing como esta para minha padaria"',
    targetToolLabel: "Ferramenta de destino",
    outputLanguageLabel: "Idioma de saída",
    languages: {
      en: "Inglês",
      es: "Espanhol",
      de: "Alemão",
      ja: "Japonês",
      fr: "Francês",
      pt: "Português",
      ru: "Russo",
      it: "Italiano",
      zh: "Chinês",
      nl: "Holandês",
      ar: "Árabe",
      hi: "Hindi",
    },
    includeScreenshotTitle: "Incluir captura opcional",
    includeScreenshotBody:
      "Mostre uma prévia da página pública ao lado do seu prompt. A geração nunca espera por isso, e a imagem não é enviada à OpenAI. Se a prévia falhar, você ainda recebe o prompt de texto.",
    chatAttachTip:
      "Dica: depois de gerar, baixe a captura e cole ou anexe no {tool} junto com o prompt para melhores resultados visuais.",
    generate: "Gerar prompt",
    generating: "Gerando…",
    invalidUrl:
      "Informe uma URL válida (ex.: exemplo.com ou https://exemplo.com).",
    generationFailed: "Falha na geração.",
    somethingWrong: "Algo deu errado.",
    generatedPrompt: "Prompt gerado",
    charsWords: "{chars} caracteres · {words} palavras",
    streaming: "Transmitindo prompt…",
    promptPlaceholder: "O prompt aparecerá aqui.",
    copy: "Copiar",
    copied: "Copiado",
    downloadMd: "Baixar .md",
    openChatgpt: "Abrir no ChatGPT",
    openClaude: "Abrir no Claude",
    attachHint:
      "Anexe a captura baixada no chat junto com o prompt copiado para um contexto visual mais forte.",
    screenshot: "Captura de tela",
    capturing: "Capturando página…",
    screenshotAlt: "Captura do site analisado",
    openLarger: "Abrir visualização ampliada",
    previewUnavailable: "Prévia indisponível",
    screenshotAfterGenerate: "A captura aparecerá depois que você gerar.",
    enableScreenshot:
      "Ative «Incluir captura com o prompt» para obter uma prévia.",
    download: "Baixar",
    openTab: "Abrir aba",
    lightboxAria: "Visualizador de captura",
    closeScreenshot: "Fechar captura",
    enlargedAlt: "Captura de tela ampliada do site",
    screenshotsNotConfigured: "Capturas não configuradas",
    screenshotUnavailable: "Captura indisponível",
  },
  blog: {
    eyebrow: "Blog",
    title: "Guias para fluxos de site para prompt",
    description:
      "Artigos práticos sobre prompts de IA e capturas de página inteira—reconstruções, sistemas de design, engenharia reversa, contexto de página e ferramentas como Cursor, GitHub Copilot, Lovable, Bolt e v0. Comece na",
    home: "Início",
    readArticle: "Ler artigo",
    rss: "RSS",
    startTool: "ferramenta da página inicial",
    orRead: ", leia",
    howItWorks: "como funciona",
    orSubscribe: ", ou inscreva-se via",
    metaTitle: "Blog: guias de site para prompt e capturas de página inteira",
    metaDescription:
      "Explore os guias do LinkToPrompt: transforme qualquer URL pública em um prompt de IA e captura opcional de página inteira—reconstruções, design, engenharia reversa, Cursor, Copilot, v0, Lovable e Bolt.",
    collectionName: "Blog LinkToPrompt",
    collectionDescription:
      "Guias sobre fluxos de URL para prompt e capturas de página inteira para ChatGPT, Claude, Cursor e criadores de apps com IA.",
    updated: "Atualizado",
    read: "leitura",
    faqHeading: "Perguntas frequentes",
    tryTitle: "Experimente o LinkToPrompt",
    tryBody:
      "Cole uma URL e gere um prompt de reconstrução, design, contexto ou personalizado em segundos.",
    openTool: "Abrir a ferramenta",
    related: "Guias relacionados",
    breadcrumbAria: "Trilha de navegação",
  },
  about: {
    metaTitle: "Sobre",
    metaDescription:
      "Sobre o LinkToPrompt — uma ferramenta focada que transforma páginas web públicas em prompts de IA prontos para usar.",
    eyebrow: "Sobre",
    title: "Sobre o LinkToPrompt",
    paragraphs: [
      "O LinkToPrompt ajuda você a transformar qualquer link público ou aplicativo web em um prompt de IA pronto para usar. Cole uma URL, escolha o que deseja — reconstruir, copiar o design, usar a página como contexto ou descrever um objetivo personalizado — e receba um prompt refinado para ChatGPT, Claude, Cursor, v0, Lovable, Bolt e ferramentas semelhantes.",
      "O produto é propositalmente simples: sem contas, sem banco de dados e sem armazenamento no servidor de URLs ou resultados gerados. Ele lê HTML disponível publicamente, extrai sinais úteis e pede à OpenAI para redigir o prompt. Páginas com muito JavaScript podem oferecer conteúdo limitado; nesses casos, você verá um aviso e ainda receberá o melhor prompt possível com o que foi encontrado.",
      "Não inventamos estatísticas, depoimentos, avaliações ou prêmios no texto do produto nem na orientação gerada. A honestidade sobre limitações faz parte do produto.",
      "Contato: {email} (caixa de entrada de exemplo).",
    ],
    tryLink: "Experimentar o LinkToPrompt",
  },
  faqPage: {
    metaTitle: "Perguntas frequentes",
    metaDescription:
      "Perguntas frequentes sobre o LinkToPrompt — busca, privacidade, modos, limitações e ferramentas de IA.",
    eyebrow: "Perguntas frequentes",
    title: "Perguntas frequentes",
    intro:
      "Respostas diretas sobre o que o LinkToPrompt faz — e o que não faz.",
    extra: [
      {
        question: "Posso usar os prompts com Cursor, v0, Lovable ou Bolt?",
        answer:
          "Sim. Escolha a ferramenta de destino correspondente para o estilo do prompt combinar com aquele ambiente, ou Generic para um prompt independente de ferramenta.",
      },
      {
        question: "E se um site bloquear raspagem?",
        answer:
          "Alguns sites bloqueiam buscas automatizadas ou servem HTML quase vazio. O LinkToPrompt ainda gera o melhor prompt possível com o que estiver disponível.",
      },
      {
        question: "Quem processa o conteúdo da página?",
        answer:
          "A OpenAI processa o conteúdo extraído para gerar o prompt. Capturas opcionais são obtidas por um serviço apenas para exibição e não são enviadas à OpenAI. O LinkToPrompt não mantém armazenamento no servidor de URLs, prompts ou capturas.",
      },
      {
        question: "Quais idiomas de saída são suportados?",
        answer:
          "Inglês (padrão), espanhol, alemão, japonês, francês, português, russo, italiano, chinês, holandês, árabe e hindi.",
      },
    ],
    stillCurious: "Ainda curioso? Leia",
    about: "Sobre",
    or: "ou",
    tryTool: "experimente a ferramenta",
  },
  howPage: {
    metaTitle:
      "Como o LinkToPrompt funciona: cole uma URL → prompt + captura",
    metaDescription:
      "Como o LinkToPrompt funciona passo a passo: cole qualquer URL pública de site, receba um prompt de texto pronto para IA mais uma captura opcional de página inteira. Grátis; o prompt continua funcionando se a captura falhar.",
    eyebrow: "Guia",
    title:
      "Como o LinkToPrompt funciona: cole uma URL → prompt de IA + captura",
    intro:
      "Cole qualquer URL pública de site: o LinkToPrompt busca a página, monta um prompt de texto pronto para IA com a OpenAI e pode mostrar uma captura opcional de página inteira ao lado—assim você sai com prompt e referência visual. A captura é opcional—se falhar, o prompt de texto continua funcionando. Não executa JavaScript da página nem armazena suas URLs ou resultados.",
    steps: [
      {
        title: "Cole uma URL pública",
        body: "Informe qualquer link http(s) de site ou aplicativo web. O LinkToPrompt valida a URL, protege contra SSRF e busca HTML público verificando redirecionamentos em cada salto.",
      },
      {
        title: "Extraia sinais da página",
        body: "O Cheerio analisa título, meta e tags OG, cabeçalhos, links de navegação, botões, formulários, texto visível (dentro de um limite de tokens), textos alternativos de imagens, cores e fontes vinculadas.",
      },
      {
        title: "Escolha modo, ferramenta e idioma",
        body: "Escolha Reconstruir, Copiar o design, Página como contexto ou Personalizado. Destine ChatGPT, Claude, Cursor, v0, Lovable, Bolt ou Generic — e escolha o idioma de saída.",
      },
      {
        title: "Gere prompt e captura opcional",
        body: "A OpenAI transforma a extração em um prompt refinado. Copie, baixe Markdown ou abra no ChatGPT/Claude quando for curto o suficiente para URL. Opcionalmente capture a página inteira para exibir e baixar; a imagem não é enviada à OpenAI, e o prompt de texto continua funcionando se a captura não estiver disponível.",
      },
    ],
    faqs: [
      {
        question: "O LinkToPrompt entrega prompt de IA e captura?",
        answer:
          "Sim. Cada execução produz um prompt de texto pronto para IA a partir de HTML público. Uma captura de página inteira é opcional e aparece ao lado do prompt quando a captura tem sucesso. Se a captura falhar, o prompt de texto continua funcionando.",
      },
      {
        question: "Como colar uma URL vira um prompt de IA?",
        answer:
          "O LinkToPrompt valida a URL pública, busca HTML com verificações SSRF, extrai sinais da página (título, cabeçalhos, CTAs, texto, cores, fontes) e a OpenAI molda um prompt refinado para o modo e ferramenta escolhidos. Uma captura opcional de página inteira é capturada separadamente para exibição.",
      },
      {
        question: "O Link to Prompt armazena minha URL ou prompt?",
        answer:
          "Não. Não há contas nem banco de dados. URLs, prompts gerados e capturas opcionais são processados na requisição e o LinkToPrompt não os armazena no servidor.",
      },
      {
        question: "E se a captura de página inteira falhar?",
        answer:
          "O prompt de texto de IA continua funcionando. A captura é opcional e independente da geração do prompt.",
      },
      {
        question: "Ele executa JavaScript na página?",
        answer:
          "Não. O LinkToPrompt lê HTML disponível publicamente. Apps com muito JavaScript podem retornar conteúdo limitado; a ferramenta ainda gera o melhor prompt possível com o disponível.",
      },
      {
        question: "Quem processa o conteúdo da página?",
        answer:
          "A OpenAI processa o HTML extraído para gerar o prompt. Capturas opcionais são obtidas por um serviço apenas para exibição e o LinkToPrompt não as envia à OpenAI.",
      },
    ],
    howToName:
      "Como transformar um site em prompt de IA com o Link to Prompt",
    howToDescription:
      "Cole uma URL pública no LinkToPrompt para extrair sinais da página, gerar um prompt pronto para IA e, opcionalmente, capturar uma tela de página inteira.",
  },
  privacy: {
    metaTitle: "Política de privacidade",
    metaDescription:
      "Política de privacidade do LinkToPrompt — o que processamos, o que não armazenamos e como a OpenAI é usada.",
    eyebrow: "Legal",
    title: "Política de privacidade",
    lastUpdated: "Última atualização: 3 de dezembro de 2026",
    intro:
      "O LinkToPrompt («nós») oferece uma ferramenta web que transforma uma URL pública em um prompt de IA. Esta política explica quais informações são processadas ao usar https://www.linktoprompt.com.",
    sections: [
      {
        heading: "Informações que processamos",
        bullets: [
          "URL e opções que você envia — a URL da página, modo, ferramenta de destino, idioma e objetivo personalizado opcional são enviados à nossa API para gerar um prompt.",
          "Conteúdo da página — buscamos HTML publicamente disponível da URL que você informa (com proteções SSRF) e extraímos sinais como título, meta tags, cabeçalhos e texto visível.",
          "Captura opcional da página — quando você solicita uma captura, pedimos a um serviço capturar a página pública para exibir uma prévia ao lado do seu prompt. O LinkToPrompt não armazena essa imagem.",
          "Dados técnicos — metadados padrão da requisição, como endereço IP, podem ser usados temporariamente para um limite de taxa em memória. Não operamos contas de usuário.",
        ],
      },
      {
        heading: "O que não armazenamos",
        paragraphs: [
          "Não há banco de dados de produto com contas, URLs salvas, prompts gerados ou capturas. Os dados da requisição são processados para atender à geração ou captura e não são retidos como histórico do usuário.",
        ],
      },
      {
        heading: "Processamento pela OpenAI",
        paragraphs: [
          "O conteúdo extraído e suas opções são enviados à OpenAI para gerar o prompt, usando o modelo configurado (padrão gpt-4o-mini). O LinkToPrompt não envia capturas à OpenAI. A OpenAI processa o conteúdo de geração de prompt conforme seus próprios termos e políticas. Não envie URLs ou objetivos que incluam segredos que você não possa compartilhar.",
        ],
      },
      {
        heading: "Cookies e analytics",
        paragraphs: [
          "A ferramenta principal não exige cookie de conta. O LinkToPrompt usa Google Tag Manager (contêiner {gtmId}) para carregar analytics e tags relacionadas. O Google pode definir cookies ou coletar dados de uso (como páginas vistas e localização aproximada derivada do IP) conforme as políticas do Google. Provedores de hospedagem também podem manter logs técnicos padrão para operar e proteger o site.",
        ],
      },
      {
        heading: "Contato",
        paragraphs: ["Dúvidas: {email}."],
      },
    ],
  },
  terms: {
    metaTitle: "Termos de serviço",
    metaDescription:
      "Termos de serviço do LinkToPrompt — uso aceitável, limitações e isenção de responsabilidade.",
    eyebrow: "Legal",
    title: "Termos de serviço",
    lastUpdated: "Última atualização: 3 de dezembro de 2026",
    intro:
      "Ao usar o LinkToPrompt em https://www.linktoprompt.com você concorda com estes termos.",
    sections: [
      {
        heading: "O serviço",
        paragraphs: [
          "O LinkToPrompt gera prompts de IA a partir de HTML publicamente disponível para uma URL que você informa. Não executa totalmente páginas com muito JavaScript, não garante fidelidade perfeita ao app ao vivo nem armazena suas URLs ou resultados como histórico hospedado.",
        ],
      },
      {
        heading: "Uso aceitável",
        bullets: [
          "Envie apenas URLs que você tenha permissão para acessar e analisar.",
          "Não abuse do serviço, contorne limites de taxa nem sonda redes internas.",
          "Não use prompts gerados para infringir direitos de terceiros ou violar a lei aplicável.",
        ],
      },
      {
        heading: "Saída de IA",
        paragraphs: [
          "Os prompts são gerados com modelos OpenAI a partir do conteúdo extraído. As saídas podem ser incompletas ou imprecisas. Você é responsável por revisá-las e usá-las adequadamente.",
        ],
      },
      {
        heading: "Isenção de responsabilidade",
        paragraphs: [
          "O serviço é fornecido «como está», sem garantias de qualquer tipo. Na extensão máxima permitida por lei, o LinkToPrompt não se responsabiliza por danos indiretos ou consequenciais decorrentes do uso do serviço.",
        ],
      },
      {
        heading: "Contato",
        paragraphs: ["{email}"],
      },
    ],
  },
};

export default pt;