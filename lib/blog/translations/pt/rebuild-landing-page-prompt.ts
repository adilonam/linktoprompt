import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt para Landing Page de Ferramentas de Codificação com IA",
  "description": "Prompt para landing page de ferramentas de IA: mapa de seções, CTAs e critérios de aceitação. Comece a partir de uma URL pública para estrutura — além de uma captura de tela opcional de página inteira.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Resposta curta: prompt para landing page / prompt para reconstrução de landing page",
      "paragraphs": [
        "Um **prompt para landing page** (ou **prompt para reconstrução de landing page**) informa a uma ferramenta de codificação com IA o mapa de conversão — CTA principal, ordem das seções, blocos de prova e critérios de aceitação — para que ela não invente um layout genérico de herói com três colunas. Comece a partir de uma URL de referência real quando precisar extrair: [LinkToPrompt](https://www.linktoprompt.com/en) no modo **Rebuild** (ou [a ferramenta da homepage](/#tool)) captura a ordem das seções, títulos, listas e rótulos de botões do HTML público em um prompt de texto pronto para IA, além de uma **captura de tela opcional de página inteira**; combine isso com suas próprias anotações “sagrado vs decorativo”. Se a captura falhar, o **prompt de texto ainda funciona**.",
        "Uma landing page não é uma homepage genérica. Ela tem uma **ação primária única**, provas de suporte e um arco narrativo: problema, solução, credibilidade, tratamento de objeções, CTA. Explique esse arco, ou o modelo preencherá as lacunas com padrões de template.",
        "Precisa do **URL → v0 / Lovable / Bolt / Cursor handoff** primeiro? Veja [Prompt para landing page a partir de uma URL](/blog/landing-page-prompt-from-url). Se nunca converteu uma URL antes, leia [Transforme um site em um prompt para IA](/blog/turn-website-into-ai-prompt). Modernizando seu **próprio** site desatualizado (mantendo IA, atualizando UI)? Veja [Redesenhe seu site com IA](/blog/redesign-website-with-ai-prompt) — este artigo sobre landing page trata da estrutura de conversão, não de um refresh completo de marca. Prefere um briefing de especificação de produto antes do código UI? Veja [Site para PRD: prompt de especificação de produto para construtores de IA](/blog/website-to-prd-prompt). Prefere uma desmontagem da estrutura primeiro? Veja [Como reverter a engenharia de um site com IA](/blog/reverse-engineer-website-with-ai). Precisa apenas do herói ou da faixa de preços — não da landing completa? Veja [Copie uma seção UI de qualquer site com IA](/blog/copy-ui-section-from-website-ai). Para um esqueleto reutilizável de **prompt clone** multi-seção, veja [Prompt clone de app web: um template de copiar e colar](/blog/web-app-clone-prompt-template). Reconstruindo uma loja em vez de uma landing de marketing? Veja [Reconstrua uma loja online com Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Convertendo uma prévia Lovable/Bolt/v0 para App Router? Veja [Lovable.dev para Next.js: fluxo de trabalho de prompt para IA](/blog/lovable-to-nextjs-prompt). Disciplina de especificação: [Engenharia de prompt para ferramentas de codificação com IA](/blog/prompt-engineering-ai-coding-tools). Este artigo foca na camada de reconstrução de landing page sobre a extração."
      ]
    },
    {
      "heading": "Inventarie as seções antes de criar o prompt",
      "paragraphs": [
        "Percorra a referência de cima a baixo e rotule as faixas: herói, prova social, grade de recursos, tabela comparativa, teaser de preços, FAQ, CTA no rodapé. Anote **CTAs primários e secundários** com o texto exato do botão extraído do markdown.",
        "Marque partes dinâmicas ou enganosas: depoimentos rotativos que você substituirá por espaços reservados, contadores que sugerem métricas ao vivo, embeds que precisam de componentes substitutos. LinkToPrompt lê HTML estático e não executa widgets ricos; você deve descrever as substituições.",
        "Decida o comportamento responsivo em prosa: empilhar cartões de recurso em `md`, navegação fixa sim/não, barra de CTA móvel. A fidelidade da landing quebra primeiro em celulares; diga isso explicitamente."
      ],
      "bullets": [
        "Texto e destino do CTA primário (âncora da seção ou rota)",
        "CTA secundário e onde aparece",
        "Elementos de prova: logos, citações, estatísticas — rotule quais são espaços reservados",
        "Legal: link de privacidade, nota de cookies se exigido na sua jurisdição"
      ]
    },
    {
      "heading": "Esqueleto de prompt que ferramentas de codificação entendem",
      "paragraphs": [
        "Comece com **stack e escopo**: “Next.js, Tailwind, uma página, sem CMS, sem autenticação.” Siga com **não objetivos**: blog, busca em docs, internacionalização.",
        "Insira o bloco de reconstrução do LinkToPrompt sob `## Reference content`. Adicione `## Layout rules`: largura máxima, ritmo vertical das seções, proporções de imagem para herói e faixa de logos.",
        "Adicione `## Acceptance criteria` como checkboxes: “Hero H1 corresponde à string de referência,” “CTA primário usa verbo X,” “FAQ tem N perguntas com acordeão.” Critérios transformam o subjetivo “deixe bonito” em tarefas revisáveis — detalhado em [Engenharia de prompt para ferramentas de codificação com IA](/blog/prompt-engineering-ai-coding-tools).",
        "Para tokens visuais sem precisar reescrever CSS, anexe um trecho curto do modo Design ou veja [Copie o sistema de design de um site com IA](/blog/copy-website-design-system-ai) para um parágrafo de tokens reutilizável."
      ]
    },
    {
      "heading": "Blocos de herói, prova e objeção",
      "paragraphs": [
        "Seções de herói carregam **título, subtítulo, CTA primário e âncora visual**. No prompt, repita cada string e descreva o tipo de âncora visual: screenshot do produto, ilustração ou gradiente abstrato — não apenas “imagem à direita.”",
        "Faixas de prova social podem misturar logos, avaliações por estrelas e citações. Especifique quais elementos usam ativos substitutos que você trocará depois. A extração estática frequentemente lista texto alternativo sem URLs de imagem; anote dimensões ou proporção para o layout.",
        "Tratamento de objeções pode estar em FAQ, tabela comparativa ou faixa de garantia. Vincule cada objeção a um id de seção para que edições posteriores atinjam a faixa correta.",
        "Teasers de preços em landing pages às vezes linkam para uma rota separada `/pricing`. Decida no escopo se o preço fica na página ou é um link substituto; agentes inserem níveis imaginários inline caso contrário."
      ],
      "bullets": [
        "Herói: H1, subtítulo, rótulos de CTA, tipo visual",
        "Prova: contagem de logos, espaços para citações, UI de avaliação sim/não",
        "Objeções: mapeadas para FAQ ou linhas de recurso",
        "Preços: tabela na página versus link externo"
      ]
    },
    {
      "heading": "Fidelidade da cópia versus branding original",
      "paragraphs": [
        "Você pode querer **estrutura sem plagiar a cópia**. Declare essa regra: “Corresponder à ordem das seções e tipos de componentes; reescrever o corpo do texto com nossa voz; manter o nome do produto placeholder Acme.” Caso contrário, modelos colam frases de concorrentes.",
        "Para o refresh do seu próprio site, permita reutilização literal de linhas legais e de preços, mas sinalize qualquer coisa que precise acompanhar faturamento ao vivo.",
        "Ao analisar a cópia primeiro no chat, use o modo Context e [Website-to-prompt para ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude) para definir o tom antes de codificar."
      ]
    },
    {
      "heading": "Modos comuns de falha e correções",
      "paragraphs": [
        "**Escopo inflado**: o modelo adiciona fluxos de cadastro e dashboards. Reforce o escopo de página única em cada follow-up até finalizar.",
        "**FAQ reduzida**: a extração perdeu itens do acordeão porque eram só JS. Cole o texto da FAQ manualmente abaixo do bloco de referência.",
        "**Herói genérico**: adicione restrições no tratamento de fundo (ângulo do gradiente, posição da imagem) a partir da saída do Design ou uma nota visual curta — não confie em “moderno e limpo.”",
        "**Navegação móvel quebrada**: peça uma linha de aceitação dedicada: “Hambúrguer abre menu em tela cheia listando os mesmos cinco links do desktop.”",
        "Se a referência for uma página interna de app em vez de marketing, mude para [Como clonar UI de app web com IA](/blog/clone-web-app-ui-with-ai) para enquadramento de componentes."
      ]
    },
    {
      "heading": "Espaços reservados para performance e analytics",
      "paragraphs": [
        "Reconstruções de landing frequentemente precisam de **ganchos de analytics** e padrões leves de performance. Especifique se deve adicionar atributos de dados para rastreamento de eventos sem integrar um fornecedor, ou pular analytics totalmente na v1.",
        "A estratégia de imagens afeta LCP: prioridade da imagem do herói, lazy loading para logos abaixo da dobra, largura e altura explícitas para reduzir deslocamento de layout. Peça isso nos critérios de aceitação quando se importar com Lighthouse, não só aparência.",
        "O carregamento de fontes pode alterar a percepção da correspondência da marca. Se a extração do Design nomeou webfonts, inclua a estratégia `font-display` e fallbacks na seção stack do prompt.",
        "Banners de cookies e UIs de consentimento variam por região. Se a extração incluiu um banner, declare se deve reproduzir um placeholder estático ou omitir a UI de consentimento até revisão legal."
      ]
    },
    {
      "heading": "Entrega, revisão e iteração",
      "paragraphs": [
        "Revise no navegador contra o **mapa de conversão**, não por diferença de pixels contra um concorrente. Verifique ordem de foco, hierarquia de títulos e se o CTA primário é acessível sem rolagem em viewports comuns de laptop.",
        "Capture um Loom curto ou screenshots para stakeholders; mantenha o arquivo do prompt em controle de versão com a URL e data da captura em um cabeçalho de comentário.",
        "Mensagens de iteração devem referenciar **IDs dos critérios de aceitação** (“AC-3 FAQ acordeão”) em vez de reabrir toda a especificação.",
        "Prompts de reconstrução são documentos vivos. Quando o site ao vivo mudar, regenere a partir do LinkToPrompt e mescle diffs deliberadamente em vez de empilhar instruções contraditórias. Aperfeiçoe condições de parada com [Engenharia de prompt para ferramentas de codificação com IA](/blog/prompt-engineering-ai-coding-tools), ou entregue o mesmo briefing no [modo agente GitHub Copilot](/blog/clone-website-with-github-copilot)."
      ]
    }
  ],
  "faq": [
    {
      "question": "O que é um prompt para landing page (ou prompt para reconstrução de landing page)?",
      "answer": "É um briefing estruturado para ferramentas de codificação com IA que mapeia seções de conversão, CTAs primários e secundários, blocos de prova e critérios de aceitação — frequentemente iniciado a partir de uma URL pública via modo Rebuild do LinkToPrompt mais uma captura de tela opcional de página inteira."
    },
    {
      "question": "Devo usar o modo Rebuild ou Design para uma landing page?",
      "answer": "Rebuild para estrutura de seções e CTAs; Design para cores, fontes e espaçamentos. A maioria dos projetos de reconstrução usa ambas as saídas mescladas em um único prompt."
    },
    {
      "question": "O LinkToPrompt fornece prompt para landing page e captura de tela?",
      "answer": "Sim. O modo Rebuild retorna um prompt de texto pronto para IA a partir do HTML público, e uma captura de tela opcional de página inteira aparece ao lado quando a captura é bem-sucedida. Se a captura falhar, o prompt de texto ainda funciona."
    },
    {
      "question": "O LinkToPrompt consegue extrair tabelas de preços?",
      "answer": "Ele extrai texto HTML visível. Preços interativos complexos podem ficar incompletos; cole as linhas da tabela manualmente se o HTML inicial for escasso."
    },
    {
      "question": "Como faço prompt para metadados SEO?",
      "answer": "Peça título, descrição e tags og nos critérios de aceitação. Extraia valores iniciais das meta tags quando presentes."
    },
    {
      "question": "E se a referência usar animações?",
      "answer": "Descreva o movimento em palavras (fade-in ao rolar, duração) ou adie a animação para uma segunda iteração após passar o layout estático."
    },
    {
      "question": "Preciso de uma biblioteca de componentes?",
      "answer": "Declare uma na linha de stack. Prompts não especificados frequentemente usam kits React populares que podem não corresponder à sua configuração de produção."
    }
  ]
};

export default translation;
