import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Como clonar um site com Claude Code (+ captura de tela)",
  "description": "Como clonar um site com Claude Code: cole uma URL pública para um prompt de IA + captura de página inteira opcional, salve ambos no repositório e reconstrua uma tela.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "TL;DR: como clonar um site com Claude Code (URL → prompt + captura)",
      "paragraphs": [
        "**TL;DR —** Para **clonar um site com Claude Code**, cole uma **URL pública http(s)** em [LinkToPrompt](https://www.linktoprompt.com/) / [a ferramenta da página inicial](/#tool), escolha **Rebuild** (ou **Design**), defina o alvo **Claude** ou **Generic** e gere um prompt de texto pronto para IA mais uma **captura de página inteira opcional**. Salve ambos no repositório, instrua o Claude Code com caminhos de arquivo e não objetivos e reconstrua uma tela para o seu produto. Pedir ao Claude Code para “clonar este site” a partir de uma URL nua costuma travar: o agente pode não buscar a página ao vivo como você espera ou inventar layout e textos. Se a imagem não estiver disponível, **o prompt de texto ainda funciona**. As capturas **não** são enviadas à OpenAI pelo LinkToPrompt.",
        "Um caminho mais claro é **URL → prompt estruturado (+ captura de página inteira opcional) → Claude Code**, para o modelo receber rótulos fixos, ordem de seções e pistas visuais antes de editar seu repositório. Visão da marca: [O que é o LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Este guia é para **Claude Code**. Para menções @ de arquivo no Cursor, veja [Como clonar um site com Cursor](/blog/clone-website-with-cursor). Para o modo agente do GitHub Copilot, veja [Como clonar um site com GitHub Copilot](/blog/clone-website-with-github-copilot). Para Windsurf Cascade ou Replit Agent, veja [Clonar um site com Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Para um briefing de stack React + Tailwind, veja [URL do site para código React e Tailwind](/blog/url-to-tailwind-react-prompt). Para um esqueleto reutilizável, veja [Prompt de clone de app web: modelo para copiar e colar](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Direitos autorais e escopo: reconstruir layout, não ativos de marca",
      "paragraphs": [
        "Trate a referência como **inspiração para estrutura**—ordem das seções, hierarquia e padrões de interação—para o seu produto. Não publique logotipos, marcas, ilustrações proprietárias nem textos de marketing literais de outra empresa como se fossem seus.",
        "Na prática: substitua nomes de marca e textos de CTA do produto pelos seus; mantenha ativos de terceiros fora da produção; use dados simulados em vez de extrair conteúdo privado ou autenticado. O LinkToPrompt só lê **HTML público** e não concede direitos de reutilizar o site de referência.",
        "Se está aprendendo sistemas de layout, reconstrua uma tela por vez e documente o que mudou. Esse hábito também impede que agentes entrem em modo “clone pixel-perfect” quando você só precisava de uma composição inicial."
      ],
      "bullets": [
        "Reconstruir layout e arquitetura da informação para o seu projeto",
        "Inserir seu branding, textos e imagens antes de publicar",
        "Pular páginas com paywall, só login ou não públicas",
        "Uma URL pública por primeira passagem do agente"
      ]
    },
    {
      "heading": "Passo a passo: URL para prompt + captura para Claude Code",
      "paragraphs": [
        "**1. Escolha uma tela pública.** Página de marketing, documentação ou landing simples onde títulos e CTAs aparecem no HTML inicial. Shells muito renderizados no cliente podem extrair pouco porque o LinkToPrompt não executa totalmente o JavaScript da página.",
        "**2. Gere no LinkToPrompt.** Abra [/#tool](/#tool). Modo: **Rebuild this web app** para regiões e CTAs, ou **Copy the design** para cores e tipografia. Alvo: **Claude** ou **Generic**. Mantenha a captura opcional ativada se planeja anexar imagem no Claude Code.",
        "**3. Edite o markdown.** Corrija nomes de produto, corte ruído de rodapé/legal, adicione restrições de stack (“Next.js App Router, TypeScript, Tailwind”) e liste **não objetivos** (sem auth, só dados simulados). Salve como `references/page-spec.md` no seu repositório.",
        "**4. Salve a captura quando aparecer.** Baixe a imagem de página inteira (por exemplo `references/page.png`). Se a captura falhar, continue com o prompt de texto e anote lacunas visuais você mesmo—a geração do prompt não depende da captura.",
        "**5. Instrua o Claude Code.** Anexe ou cole o markdown (e a imagem quando a ferramenta aceitar imagens). Peça um plano curto que mapeie regiões para arquivos e implemente. Estrutura primeiro, polimento depois."
      ],
      "bullets": [
        "Markdown editado no git supera colar único no chat",
        "Não objetivos explícitos evitam backends surpresa",
        "Verificações de aceitação ligadas a strings no prompt",
        "Captura opcional; texto é a entrega principal"
      ]
    },
    {
      "heading": "Modelo de prompt para copiar e colar no Claude Code",
      "paragraphs": [
        "Cole este bloco após sua exportação limpa do LinkToPrompt (ou mescle a exportação sob o título “Reference spec”). Ajuste caminhos e stack ao seu repositório.",
        "**Objetivo** — Reconstruir a única tela de referência como demo estática com dados simulados para meu produto. Corresponder ordem de seções e rótulos do CTA principal da spec de referência. Não inventar preços, depoimentos, avaliações, métricas ou prêmios.",
        "**Spec de referência** — Cole aqui o markdown LinkToPrompt Rebuild (e token Design opcional). Trate como normativo para rótulos e hierarquia.",
        "**Referência visual** — Se `references/page.png` estiver anexada, use só para espaçamento, alinhamento e peso visual. Prefira strings do markdown quando discordarem de suposições de OCR.",
        "**Arquivos a criar ou atualizar** — Liste caminhos concretos (exemplo: `app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`). Prefira componentes pequenos por faixa visual.",
        "**Stack** — Nomeie framework, linguagem, estilo e gerenciador de pacotes. Exemplo: Next.js App Router, TypeScript, Tailwind CSS, pnpm.",
        "**Não objetivos** — Sem autenticação, sem APIs ao vivo, sem pagamentos, sem copiar logotipos de terceiros ou marcas registradas na UI.",
        "**Processo** — (1) Esboçar componentes e props, (2) implementar estrutura e textos, (3) alinhar espaçamento à captura se presente, (4) parar e resumir divergências em relação à lista de aceitação.",
        "**Lista de aceitação** — Rótulos da nav principal batem com a spec; H1 do hero e CTA principal batem com a spec; contagem e ordem de seções batem; sem stats ou depoimentos inventados; só branding próprio.",
        "Para esqueleto maior com títulos de tokens e interações, use [Prompt de clone de app web: modelo para copiar e colar](/blog/web-app-clone-prompt-template). Para condições de parada de engenharia, veja [Engenharia de prompt para ferramentas de código com IA](/blog/prompt-engineering-ai-coding-tools). Para linha de stack focada em Tailwind, veja [URL para prompt React e Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Claude Code: como instruir o agente",
      "paragraphs": [
        "Abra seu projeto no Claude Code. Prefira colocar `references/page-spec.md` (e `references/page.png` quando disponível) no repositório para apontar caminhos estáveis ao agente em vez de recolar a cada turno.",
        "Comece com mensagem só de plano: “Read `references/page-spec.md`. Propose files and component boundaries. Do not write code yet.” Confirme o plano e peça implementação. Follow-ups devem ser cirúrgicos—“match the H1 string in the spec,” “tighten the hero gap to match the screenshot”—não “redo the whole page.”",
        "Se sua configuração do Claude Code suporta imagens, anexe a captura de página inteira no mesmo turno da primeira solicitação de implementação. Diga que o markdown vence para textos; a imagem vence para espaçamento e peso.",
        "O alvo LinkToPrompt **Claude** molda o enquadramento para instruções amigáveis ao chat; você ainda pode editar a exportação. Alvo **Generic** para redação neutra. De qualquer forma, suas linhas de stack e não objetivos no modelo importam mais que o rótulo do preset.",
        "Migrar depois uma prévia de builder para App Router? Veja [Lovable.dev para Next.js: fluxo com prompt de IA](/blog/lovable-to-nextjs-prompt). Prefere modo agente Copilot no VS Code ou GitHub? Veja [Clonar um site com GitHub Copilot](/blog/clone-website-with-github-copilot)."
      ]
    },
    {
      "heading": "Checklist de revisão antes de considerar a reconstrução pronta",
      "paragraphs": [
        "Compare primeiro a **arquitetura da informação**: mesmos rótulos de nav principal, mesma ordem de seções, mesmos níveis de título do prompt limpo. Depois verifique hierarquia visual contra a captura na largura de desktop que você nomeou no briefing.",
        "Remova textos de negócio inventados—stats falsas, prêmios ou depoimentos. HTML público é sua fonte permitida para strings de referência, salvo se substituí-las pela voz do seu produto.",
        "Confirme que não está publicando ativos de marca de terceiros. Troque logotipos e nomes registrados antes de qualquer deploy público.",
        "Limites honestos do produto: LinkToPrompt só lê HTML público; não executa totalmente páginas pesadas em JavaScript; não armazena URLs, prompts nem capturas no servidor; OpenAI processa conteúdo extraído para o prompt de texto; capturas não são enviadas à OpenAI pelo LinkToPrompt. Por que texto e captura combinam bem: [Captura para prompt em reconstruções de sites](/blog/screenshot-to-prompt-website-rebuild). Mais fluxos no [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "O Claude Code pode simplesmente abrir a URL ao vivo?",
      "answer": "Você pode colar uma URL no chat, mas agentes ainda precisam de descrição confiável da página. O LinkToPrompt transforma uma URL pública em briefing markdown editável (e captura opcional) que você versiona no git e reutiliza entre sessões."
    },
    {
      "question": "A captura de tela precisa funcionar?",
      "answer": "Não. O LinkToPrompt gera o prompt de texto mesmo quando a captura não está disponível. Anexe a imagem quando tiver; caso contrário siga com texto e anote lacunas visuais você mesmo."
    },
    {
      "question": "Qual modo do LinkToPrompt usar com Claude Code?",
      "answer": "Rebuild para estrutura e CTAs; Design para tokens e hierarquia visual. Muitos times rodam ambos e fundem as seções em um arquivo de referência antes de solicitar ao Claude Code."
    },
    {
      "question": "Funciona em uma SPA muito carregada de JavaScript?",
      "answer": "O LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, então SPAs podem extrair pouco. Prefira URL de marketing ou docs mais estática, ou adicione regiões faltantes manualmente antes de instruir o agente."
    },
    {
      "question": "É aceitável copiar o branding de outro site?",
      "answer": "Não. Use o fluxo para reconstruir layout e estrutura para seu projeto ou aprendizado. Substitua logotipos, marcas e ativos distintivos pelos seus, salvo permissão."
    },
    {
      "question": "Como clonar um site com Claude Code?",
      "answer": "Cole uma URL pública no LinkToPrompt, gere prompt Rebuild (ou Design) mais captura de página inteira opcional, salve ambos no repositório e instrua o Claude Code com stack, caminhos de arquivo, não objetivos e verificações de aceitação. Reconstrua layout para seu produto—não publique branding de terceiros."
    }
  ]
};

export default translation;