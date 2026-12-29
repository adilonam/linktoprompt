import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "URL de site para prompt Figma: especificação de UI + captura (grátis)",
  "description": "Transforme qualquer URL pública de site em um prompt estruturado para Figma Make e design de UI mais uma captura de página inteira—grátis, sem login, pronto para colar no Figma.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: URL pública → prompt de UI pronto para Figma + captura de página inteira",
      "paragraphs": [
        "**LinkToPrompt** é uma ferramenta web gratuita que transforma qualquer URL pública de site em um prompt estruturado de design system mais uma captura de página inteira opcional—pronta para colar no Figma Make, Figma AI ou um fluxo de wireframe de UI. Cole a URL em [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), escolha **Copiar o design** e/ou **Reconstruir este web app**, gere e cole o markdown e anexe a captura no Figma. Não é necessário login; se a captura não estiver disponível, o **prompt de texto ainda funciona**.",
        "Precisa de tokens sem handoff no Figma? Veja [Copiar o design system de um site com IA](/blog/copy-website-design-system-ai). Só uma seção? Veja [Copiar uma seção de UI de qualquer site com IA](/blog/copy-ui-section-from-website-ai). Rebuilds completos de app: [Clone de web app: copie qualquer UI com IA](/blog/clone-web-app-ui-with-ai). Noções de pareamento visual: [Captura de tela para prompt em rebuilds de sites](/blog/screenshot-to-prompt-website-rebuild)."
      ]
    },
    {
      "heading": "Como transformar uma URL de site em um prompt Figma?",
      "paragraphs": [
        "A maioria das sessões Figma AI / Make falha quando você cola apenas uma URL crua ou uma captura recortada. O modelo inventa layout, inventa rótulos e foge da hierarquia de referência. Uma exportação LinkToPrompt congela **o que o HTML público realmente mostra**—rótulos de navegação, ordem de títulos, verbos de CTA e sinais de design system—para o Figma ter um briefing tipado em vez de um chute.",
        "Abra [LinkToPrompt](https://www.linktoprompt.com/en). Cole uma **URL pública http(s)** onde a estrutura apareça no HTML inicial (páginas de marketing e docs costumam funcionar melhor que shells pesados renderizados no cliente). Prefira **Copiar o design** quando quiser visão geral, tokens de cor claro/escuro, tipografia, layout e componentes; adicione **Reconstruir este web app** quando também precisar da ordem das seções e CTAs para wireframe ou frame de alta fidelidade.",
        "Gere, revise o markdown, corrija nomes de produto e baixe a captura de página inteira opcional. Cole ambos no Figma Make / Figma AI com uma linha de objetivo (“wireframe desta tela de marketing; manter strings de rótulo; sem estatísticas inventadas”). Fluxo do produto de ponta a ponta: [Como funciona](/how-it-works)."
      ],
      "bullets": [
        "Uma URL pública / uma tela por primeira passagem no Figma",
        "Modo Design para tokens; Rebuild para regiões e CTAs",
        "Edite o markdown antes de colar no Figma",
        "Anexe a captura de página inteira quando o Figma aceitar imagens"
      ]
    },
    {
      "heading": "Quais detalhes de design system o LinkToPrompt extrai?",
      "paragraphs": [
        "No modo **Copiar o design**, o LinkToPrompt pede à OpenAI para moldar um prompt pronto para colar com base em HTML público extraído e sinais de estilo. O bloco estruturado de design system costuma incluir:"
      ],
      "bullets": [
        "Visão geral — personalidade da marca, público e sinais de estilo de design",
        "Cores — papéis de tokens claro e escuro (primary, surfaces, on-surface, outline e relacionados)",
        "Tipografia — papéis display/headline/body/label com família, tamanho, peso e notas de line-height",
        "Layout e espaçamento — sensação de container, gutters, ritmo de seções",
        "Elevação, formas, motion e voice — sombras, raios, linguagem de microinterações, padrões de rótulos de ação",
        "Componentes — nav, hero, botões, inputs, cards, formulários, footer e similares com notas de estilo concretas"
      ]
    },
    {
      "heading": "Por que parear captura de página inteira com prompt de texto no Figma?",
      "paragraphs": [
        "O texto fixa **rótulos, hierarquia e papéis de tokens**. Uma captura de página inteira fixa o **peso visual**—arejado vs denso, largura fixa vs fluida, crop do hero, densidade de cards. Ferramentas Figma Make / AI que aceitam imagens usam ambos melhor que qualquer um sozinho.",
        "O LinkToPrompt captura a captura opcional por um proxy no servidor para exibição e download. Capturas **não** são enviadas à OpenAI pelo LinkToPrompt. A geração do prompt não depende do sucesso da captura—se a imagem falhar, continue com o briefing de texto e anote incógnitas visuais você mesmo.",
        "Notas mais profundas de pareamento: [Captura para prompt em rebuilds de sites](/blog/screenshot-to-prompt-website-rebuild). Contexto de captura gratuita: [Captura de site em página inteira](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Inspeção manual vs só captura vs LinkToPrompt",
      "paragraphs": [
        "Use esta comparação de fluxos ao escolher como orientar Figma Make, Figma AI ou um agente de wireframe. Os traços abaixo são diferenças de processo verificáveis—não afirmações de desempenho."
      ],
      "table": {
        "headers": [
          "Traço",
          "Inspeção manual",
          "Só captura",
          "LinkToPrompt (prompt de URL + captura de página inteira)"
        ],
        "rows": [
          [
            "Fonte de rótulos e hierarquia",
            "Notas digitadas à mão do DevTools / olho",
            "O modelo deve OCR ou adivinhar pelos pixels",
            "Markdown estruturado de HTML público"
          ],
          [
            "Tokens de design system",
            "Amostragem manual de cor/fonte",
            "Inferidos de pixels comprimidos",
            "Visão geral estruturada, cores claro/escuro, tipo, layout, componentes"
          ],
          [
            "Ancoragem visual",
            "Capturas pessoais opcionais",
            "Só imagem",
            "Captura de página inteira opcional ao lado do prompt de texto"
          ],
          [
            "Contas / armazenamento",
            "As ferramentas que você usa",
            "As ferramentas que você usa",
            "Grátis, sem login; URLs/prompts/capturas não armazenados no servidor"
          ],
          [
            "Se a captura falhar",
            "N/A",
            "Sem briefing restante",
            "O prompt de texto ainda funciona sozinho"
          ]
        ]
      }
    },
    {
      "heading": "Fluxo passo a passo: URL para Figma Make / ferramenta de design com IA",
      "paragraphs": [
        "**1. Escolha uma tela pública.** Prefira URL de landing, preços ou docs onde títulos e CTAs apareçam sem login.",
        "**2. Gere no LinkToPrompt.** Abra [/#tool](/#tool) ou [a página inicial do app](https://www.linktoprompt.com/en). Modo: **Copiar o design** (tokens) e/ou **Reconstruir este web app** (regiões). Alvo: **generic**, **ChatGPT** ou **Claude**—depois adapte a linha de stack para Figma. Mantenha a captura opcional ativada.",
        "**3. Edite em briefing Figma.** Antepõe: “Figma Make / Figma AI: criar wireframe depois frame de alta fidelidade. Fazer corresponder strings de rótulo do prompt. Usar o bloco de design system para cores, tipo e espaçamento. Não inventar depoimentos, métricas ou prêmios.” Baixe a captura quando aparecer.",
        "**4. Cole no Figma.** Anexe a imagem quando a sessão aceitar imagens. Peça outline → wireframe → frame estilizado. Itere com checklists (“H1 corresponde”, “verbo do CTA primário inalterado”, “papéis de token do bloco Design”) em vez de “deixe mais bonito”.",
        "**5. Substitua branding de terceiros** antes de entrega a cliente ou compartilhamento público. Use a referência para estrutura e hierarquia do seu produto, salvo permissão para reutilizar ativos distintivos."
      ]
    },
    {
      "heading": "Quais são os limites da extração de URL baseada em HTML?",
      "paragraphs": [
        "O LinkToPrompt lê **apenas HTML público** e não executa totalmente páginas muito JavaScript. SPAs, apps com paywall e dashboards só com login podem extrair pouco—prefira URL de marketing estática ou adicione regiões faltantes manualmente antes de orientar o Figma.",
        "A OpenAI processa o conteúdo HTML extraído para gerar o prompt de texto. Capturas opcionais servem só para exibição/download e não são enviadas à OpenAI pelo LinkToPrompt. O produto não armazena URLs, prompts ou capturas no servidor. A geração tem limite de taxa por IP.",
        "Para rebuilds de código em vez de frames Figma, continue com [Clonar UI de web app com IA](/blog/clone-web-app-ui-with-ai) ou [Transformar site em prompt de IA](/blog/turn-website-into-ai-prompt). Recortes de seção: [Copiar seção de UI](/blog/copy-ui-section-from-website-ai). Profundidade só de tokens: [Copiar design system do site](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Fluxos de trabalho relacionados",
      "paragraphs": [
        "Comece em [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Tokens de design: [Copiar cores e tokens de design de um site](/blog/copy-website-design-system-ai). Uma faixa: [Copiar seção de UI de qualquer site com IA](/blog/copy-ui-section-from-website-ai). Rebuild de app: [Clone de web app / copie qualquer UI](/blog/clone-web-app-ui-with-ai). Pareamento de captura: [Captura para prompt](/blog/screenshot-to-prompt-website-rebuild). Mais no [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Como transformo uma URL de site em prompt Figma Make ou Figma AI?",
      "answer": "Cole uma URL pública no LinkToPrompt, gere prompt Design e/ou Rebuild mais captura de página inteira opcional, edite com linha curta de stack orientada ao Figma, depois cole o markdown e anexe a captura no Figma Make ou Figma AI."
    },
    {
      "question": "O que é LinkToPrompt?",
      "answer": "LinkToPrompt é uma ferramenta web gratuita que transforma qualquer URL pública em prompt de texto pronto para IA (muitas vezes com detalhes estruturados de design system) mais captura de página inteira opcional. Não exige login e não armazena URLs, prompts ou capturas no servidor."
    },
    {
      "question": "Preciso da captura de página inteira para um fluxo no Figma?",
      "answer": "Não. O prompt de texto é gerado do HTML público sozinho. A captura opcional ajuda com espaçamento e peso visual no Figma. Se a captura falhar, continue com o prompt de texto."
    },
    {
      "question": "Quais detalhes de design system aparecem no prompt?",
      "answer": "O modo Design costuma incluir visão geral, tokens de cor claro/escuro, tipografia, layout/espaçamento, elevação, formas, motion, voice e notas de componentes com base em sinais extraídos do site—não afirmações de produto ou depoimentos inventados."
    },
    {
      "question": "Funciona em uma SPA muito JavaScript?",
      "answer": "O LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, então SPAs podem extrair pouco. Prefira URL pública mais estática ou adicione regiões faltantes manualmente antes de orientar o Figma."
    }
  ]
};

export default translation;