import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt Lovable, Bolt e v0 de qualquer site",
  "description": "Transforme qualquer site público em um prompt de reconstrução Lovable, Bolt.new ou v0, além de uma captura de tela de página inteira opcional e cole no construtor. Gratuito, sem login.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: URL do site → Lovable / Bolt.new / v0 prompt + screenshot",
      "paragraphs": [
        "**TL;DR —** Um **website para Lovable**, **Bolt.new** ou **v0** prompt começa da mesma forma: cole uma URL pública em [LinkToPrompt](https://www.linktoprompt.com/) (ou [a ferramenta da homepage](/#tool)), escolha **Rebuild** (ou **Design**), defina a ferramenta de destino e copie o markdown pronto para IA, além de uma **captura de tela de página inteira opcional**. Use-o para páginas de aterrissagem, shells de aplicativos, painéis ou páginas de loja. Um pedido de “clone esta página de aterrissagem SaaS” deixa os construtores adivinhando; um resumo **website-to-prompt** congelado bloqueia o que o HTML público realmente mostra. Se a imagem não estiver disponível, o **prompt de texto ainda funciona**.",
        "Mantenha a captura de tela de página inteira opcional ativada e faça o download para anexar ao lado do texto quando o construtor aceitar imagens—ou capture com ferramentas de navegador como em [screenshot my website free](/blog/full-page-website-screenshot-free).",
        "Prefere uma entrega de design/wireframe no Figma em vez de um construtor de código? Veja [Website URL to Figma prompt](/blog/website-to-figma-prompt). Manual mais amplo de UI multi-ferramenta: [Clone a web app UI with AI](/blog/clone-web-app-ui-with-ai). Entrega de URL focada em landing: [Landing page prompt from a URL](/blog/landing-page-prompt-from-url).",
        "Convertendo uma prévia existente do Lovable, Bolt ou v0 em um repositório Next.js App Router? Use o guia dedicado [Lovable.dev to Next.js conversion prompt](/blog/lovable-to-nextjs-prompt)—não este artigo de colagem de construtor.",
        "Mergulhos profundos específicos da ferramenta: [Clone a website with Bolt.new](/blog/clone-website-with-bolt); [Clone a website with Lovable](/blog/clone-website-with-lovable); [Clone a website with v0](/blog/clone-website-with-v0). Especificação do produto primeiro: [Website to PRD](/blog/website-to-prd-prompt). Páginas de loja: [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable). Uma banda: [Copy a UI section](/blog/copy-ui-section-from-website-ai). Caminho do Cursor: [Clone a website with Cursor](/blog/clone-website-with-cursor). Mais no [Blog](/blog)."
      ]
    },
    {
      "heading": "Passo 1: Gere o prompt (e captura de tela opcional)",
      "paragraphs": [
        "Abra [/#tool](/#tool). Cole uma **URL pública http(s)** onde o texto e layout importantes aparecem no HTML inicial—páginas de marketing e documentos geralmente funcionam melhor do que shells renderizados pesadamente pelo cliente.",
        "Escolha o modo **Rebuild this web app** quando você quiser estrutura, regiões e CTAs. Escolha **Copy the design** quando você precisar principalmente de cores, tipo e dicas de espaçamento. Defina a ferramenta de destino como **Lovable**, **Bolt** ou **v0** para que o texto de estrutura corresponda a esse construtor. Deixe a captura de tela opcional ativada se você planeja anexar uma referência visual.",
        "Gere e, em seguida, revise o markdown: corrija nomes de produtos, exclua ruídos de rodapé/legal e adicione uma linha de stack se necessário (“React + Tailwind”, “mantenha o layout desktop-first”). Faça o download da captura de tela quando ela aparecer. Se a imagem falhar, o **prompt de texto ainda funciona**—a geração não depende da captura de tela."
      ],
      "bullets": [
        "Uma URL de referência pública por primeira passagem",
        "Ferramenta de destino definida como Lovable, Bolt ou v0 antes de gerar",
        "Edite o markdown antes de colar em um construtor",
        "Captura de tela opcional; prompt de texto é o entregável principal"
      ]
    },
    {
      "heading": "Passo 2: O que colar no Lovable",
      "paragraphs": [
        "No chat do Lovable, cole a **exportação editada do LinkToPrompt** como a primeira mensagem. Comece com um objetivo em uma linha: “Reconstruir esta única tela como uma demonstração com dados fictícios; sem autenticação.” Em seguida, cole o bloco completo de markdown.",
        "Se o Lovable aceitar imagens na sua sessão, anexe a captura de tela de página inteira baixada na **mesma** vez. Diga a ele: use o texto para strings exatas e ordem das seções; use a imagem para espaçamento e peso visual; não invente preços, depoimentos ou métricas que não estão no prompt.",
        "Defina o primeiro pedido de forma restrita: uma página de aterrissagem ou uma tela de aplicativo. Peça ao Lovable para listar as seções que ele irá construir antes de escrever o código, e então confirme. Siga com diferenças (“Hero H1 deve corresponder à string do prompt,” “Grade de recursos é três cartões, não quatro”) em vez de “tornar mais próximo.”"
      ]
    },
    {
      "heading": "Passo 3: O que colar no Bolt",
      "paragraphs": [
        "O Bolt funciona bem quando o prompt é lido como um **resumo de produto**: nome da tela, objetivo do usuário, campos e ações principais. Mantenha o corpo da reconstrução do LinkToPrompt, depois adicione duas linhas curtas: a stack que você deseja e objetivos não explícitos (sem pagamentos, sem APIs ao vivo, apenas linhas fictícias).",
        "Cole o prompt limpo no chat do construtor do Bolt. Anexe a captura de tela quando a interface permitir imagens; caso contrário, copie duas notas visuais da captura em bullets (sensação de largura de conteúdo, densidade de cartões, recorte do herói).",
        "Após a primeira geração, compare os rótulos de navegação e verbos de CTA com o prompt. Responda com uma lista de verificação de discrepâncias em vez de uma reescrita completa. Para polir tokens de design, gere um breve trecho em modo Design da mesma URL e cole apenas a seção de tokens—veja [Copy a website’s design system with AI](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Passo 4: O que colar no v0",
      "paragraphs": [
        "O v0 tende a brilhar em prompts de **tamanho de componente**. Corte a exportação do LinkToPrompt para as bandas que você se importa primeiro—herói, grade de recursos, faixa de preços—em vez de despejar um longo conteúdo de várias páginas em uma única mensagem.",
        "Coloque tokens de design perto do topo (código hexadecimal da cor primária, se presente, família de fontes, raio de borda). Cole no v0, anexe a captura de tela se disponível e peça uma única página React ou grupo de componentes que corresponda à ordem das seções no texto.",
        "Trate o v0 como um acelerador de layout: exporte o código para seu repositório, depois corrija lacunas responsivas e acessibilidade localmente. Itere com capturas de tela de pré-visualização locais mais o prompt original—não pedindo ao v0 para “abrir” a URL do concorrente ao vivo no meio da conversa."
      ]
    },
    {
      "heading": "Estrutura de prompt de exemplo que os construtores seguem",
      "paragraphs": [
        "Antes de colar no Lovable, Bolt ou v0, molde a exportação do LinkToPrompt em um breve resumo que o construtor possa executar. Um esqueleto confiável se parece com isto:"
      ],
      "bullets": [
        "Objetivo: uma frase (“Reconstruir esta única tela de marketing como uma demonstração com dados fictícios”)",
        "Stack: React + Tailwind (ou o que o construtor define como padrão), sem autenticação, sem APIs ao vivo",
        "Não objetivos: pagamentos, administração, navegação de várias páginas além do que o prompt lista",
        "Referência: o markdown limpo do LinkToPrompt (seções, CTAs, rótulos)",
        "Visual: anexe a captura de tela de página inteira opcional quando a interface aceitar imagens",
        "Aceitação: H1 corresponde, verbos de CTA correspondem, ordem das seções corresponde, sem estatísticas inventadas"
      ]
    },
    {
      "heading": "Dicas para iterar sem perder a referência",
      "paragraphs": [
        "Mantenha o markdown limpo em um arquivo (`reference.md`) para que cada acompanhamento cite a mesma fonte de verdade. Quando o construtor se desvia, cole apenas a seção que não corresponde—não o documento inteiro novamente—e cite os critérios de aceitação: “Rótulo do CTA primário corresponde ao prompt,” “Barra lateral tem cinco itens listados na seção de reconstrução.”",
        "Separe as passagens de **estrutura** das passagens **visuais**. Primeiro, combine cabeçalhos, CTAs e contagens de cartões; depois ajuste o espaçamento e a cor em relação à captura de tela. Misturar ambos em cada mensagem convida o modelo a reescrever o layout funcional.",
        "Limites honestos: LinkToPrompt lê HTML público e não executa totalmente aplicativos pesados em JavaScript; ele não armazena suas URLs, prompts ou capturas de tela no servidor; OpenAI processa o conteúdo extraído para o prompt de texto, e as capturas de tela não são enviadas para OpenAI pelo LinkToPrompt. Para uma lista de verificação de engenharia geral após a colagem, use [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "Uma tela por geração quando possível",
        "Estrutura primeiro, polir depois",
        "Respostas de lista de verificação superam “tornar melhor” vagas",
        "Verifique os fatos do prompt antes de enviar o texto"
      ]
    },
    {
      "heading": "Fluxos de trabalho relacionados",
      "paragraphs": [
        "Caminhos dedicados de construtores: [Clonar um site com Bolt.new](/blog/clone-website-with-bolt), [Clonar um site com Lovable](/blog/clone-website-with-lovable), [Clonar um site com v0](/blog/clone-website-with-v0), [Clonar um site com Base44](/blog/clone-website-with-base44). Construindo uma vitrine ou grade de produtos? Veja [Rebuild an online store with Bolt or Lovable](/blog/rebuild-online-store-bolt-lovable). Construindo em um agente local em vez disso? Veja [How to clone a website with Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf or Replit Agent](/blog/clone-website-with-windsurf-replit-agent), ou [Gemini / Google AI Studio](/blog/clone-website-with-gemini). Exportando um aplicativo Lovable/Bolt/v0 para Next.js App Router? Veja [Lovable.dev to Next.js: AI prompt workflow](/blog/lovable-to-nextjs-prompt).",
        "Caminho Figma/wireframe: [Website URL to Figma prompt](/blog/website-to-figma-prompt). Clone de UI multi-ferramenta: [Copy any UI with AI](/blog/clone-web-app-ui-with-ai). Esqueleto reutilizável: [Web app clone prompt template](/blog/web-app-clone-prompt-template). Lista de verificação de especificações: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Capturas gratuitas: [Full-page website screenshot](/blog/full-page-website-screenshot-free). Navegue pelo [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "O LinkToPrompt pode gerar um prompt de construtor de IA Bolt.new ou Lovable a partir de um site?",
      "answer": "Sim. Cole uma URL pública, defina a ferramenta de destino como Lovable, Bolt ou v0, e copie o markdown pronto para IA (mais uma captura de tela de página inteira opcional). O mesmo texto limpo pode ser colado em qualquer um dos três construtores."
    },
    {
      "question": "Este é um prompt de construtor de loja de IA Bolt.new / Lovable?",
      "answer": "Pode ser. Use o modo Rebuild em uma URL pública de loja, coleção ou produto, e depois cole no Bolt ou Lovable com produtos fictícios e sem checkout ao vivo. Para uma lista de verificação focada em loja, veja o guia de loja online vinculado neste artigo."
    },
    {
      "question": "Preciso da captura de tela para Lovable, Bolt ou v0?",
      "answer": "Não. O prompt de texto é gerado por conta própria. A captura de tela de página inteira é uma ancoragem visual opcional. Se a captura de tela não estiver disponível, continue com o prompt de texto e anote quaisquer incógnitas visuais você mesmo."
    },
    {
      "question": "Como faço para transformar um aplicativo Lovable.dev em um prompt de conversão para Next.js?",
      "answer": "Esse fluxo está no guia de prompt de conversão Lovable.dev para Next.js: gere um resumo de Rebuild a partir da URL de pré-visualização pública, depois cole no Cursor (ou em outro agente) e peça um scaffold do App Router. Este artigo cobre a colagem no Lovable, Bolt ou v0—não o caminho de exportação do Next.js."
    },
    {
      "question": "Devo usar o modo Rebuild ou Design para essas ferramentas?",
      "answer": "Use Rebuild quando você quiser estrutura de seção, CTAs e regiões de componentes. Use Design quando você precisar principalmente de cores, tipo e espaçamento. Muitos fluxos de trabalho executam Rebuild primeiro, depois colam um breve trecho de Design para tokens."
    },
    {
      "question": "O Lovable, Bolt ou v0 buscará o site ao vivo para mim?",
      "answer": "Não confie nisso. Cole o markdown do LinkToPrompt (e anexe a captura de tela quando puder) para que o construtor tenha um resumo congelado em forma de página em vez de uma URL nua."
    },
    {
      "question": "Posso usar esse fluxo de trabalho para uma página de loja ou vitrine?",
      "answer": "Sim, para uma única listagem de produto pública, coleção ou página de aterrissagem de loja onde o texto aparece no HTML. Defina a primeira passagem para uma tela, use produtos e preços fictícios do prompt e pule o checkout ao vivo. Veja o guia dedicado de loja online para prompts de loja Bolt e Lovable."
    },
    {
      "question": "Isso é o mesmo que clonar um concorrente pixel-perfect?",
      "answer": "Não. O fluxo de trabalho fornece uma ajuda de especificação para reconstruir com sua própria identidade de produto. Direitos autorais, marcas registradas e vestígios comerciais ainda se aplicam a designs distintos. Use referências para aprendizado e prototipagem, a menos que você tenha permissão."
    },
    {
      "question": "E se o Bolt.new ou Lovable inventar depoimentos ou métricas?",
      "answer": "Responda com uma lista de verificação: exclua quaisquer estatísticas, prêmios ou citações que não estão no texto do LinkToPrompt. Prefira “corresponder às strings do prompt” em vez de “tornar mais persuasivo.”"
    }
  ]
};

export default translation;
