import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URL para prompt shadcn/ui + Tailwind (+ captura)",
  description:
    "Transforme qualquer URL pública de site num prompt de IA shadcn/ui + Tailwind mais captura de página inteira opcional—pronto para colar no Cursor, v0, Lovable, Bolt ou Claude Code.",
  readingTime: "11 min",
  sections: [
    {
      heading: "TL;DR: URL pública → prompt shadcn/ui + Tailwind + captura opcional",
      paragraphs: [
        "O **LinkToPrompt** é uma ferramenta web gratuita (sem login) que transforma qualquer URL pública de site num prompt de texto pronto para IA—muitas vezes com detalhes estruturados de design system fundamentados em sinais extraídos do site—mais captura de página inteira opcional. Cole a URL no [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), escolha **Copiar o design** e/ou **Reconstruir este app web**, gere e mapeie o brief para **primitivos shadcn/ui + Tailwind** no Cursor, v0, Lovable, Bolt ou Claude Code. Se a captura não estiver disponível, o **prompt de texto ainda funciona**.",
        "Recortes só de seção: [Copiar uma seção de UI de qualquer site com IA](/blog/copy-ui-section-from-website-ai). React + Tailwind genérico sem shadcn: [URL para prompt React e Tailwind](/blog/url-to-tailwind-react-prompt). Fluxo nativo v0: [Clonar site com v0](/blog/clone-website-with-v0). Rebuilds de tela inteira: [Clone de app web: copiar qualquer UI com IA](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "Como converter a URL de um site em componentes shadcn/ui?",
      paragraphs: [
        "A maioria dos chats «reconstrua isto em shadcn» falha quando você só cola uma URL crua. O modelo inventa grades de Card, variantes de Button e strings de rótulo que ignoram a hierarquia de referência. Uma exportação LinkToPrompt congela **o que o HTML público realmente mostra**—rótulos de nav, ordem de títulos, verbos de CTA e pistas de design—para você mapear cada faixa a primitivos shadcn reais (`Button`, `Card`, `Input`, `Dialog`, `Accordion`, `NavigationMenu` e similares) em vez de adivinhar.",
        "Abra o [LinkToPrompt](https://www.linktoprompt.com/en). Cole uma **URL http(s) pública** onde a estrutura aparece no HTML inicial (páginas de marketing e docs costumam funcionar melhor que shells pesados no cliente). Prefira **Reconstruir este app web** para ordem de seções e CTAs; adicione **Copiar o design** quando precisar de papéis de cor/tipo/espaçamento como tokens de tema Tailwind ou variáveis CSS. Alvo **Cursor**, **v0**, **Lovable**, **Bolt**, **Claude** ou **generic**.",
        "Gere, revise o markdown, corrija nomes de produtos e baixe a captura de página inteira opcional. Antepõe uma linha de stack: «Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui. Prefira componentes shadcn existentes; não invente novas APIs de primitivos.» Fluxo de produto ponta a ponta: [Como funciona](/how-it-works).",
      ],
      bullets: [
        "Uma URL pública / uma tela por primeira passagem shadcn",
        "Rebuild para regiões; Design para tokens que você mapeia para Tailwind/`@theme`",
        "Nomeie primitivos shadcn no cabeçalho de stack antes de pedir arquivos",
        "Anexe a captura de página inteira quando a ferramenta aceitar imagens",
      ],
    },
    {
      heading: "Como mapear tokens de design extraídos para Tailwind / variáveis CSS?",
      paragraphs: [
        "No modo **Copiar o design**, o LinkToPrompt pede à OpenAI que molde um prompt pronto para colar fundamentado em HTML público extraído e sinais de estilo. O bloco estruturado de design system costuma incluir visão geral, papéis de tokens de cor claro/escuro, papéis tipográficos, layout/espaçamento, elevação, formas, movimento, voz e notas de componentes—use-os como fonte de verdade, não reivindicações de marca inventadas.",
        "Mapeie papéis de token para Tailwind como em qualquer handoff de design system: primary/surface/on-surface → variáveis CSS ou cores `@theme`; display/headline/body → utilitários de font-size e weight ou chaves de tema; ritmo de seção → escala de espaçamento. Mantenha cores de marca para seu próprio produto ao substituir branding de terceiros—a UI do LinkToPrompt usa **#3880F4** e **#1D1A49**, que é chrome do produto, não afirmação sobre todo site de referência.",
        "Depois vincule as variáveis CSS do shadcn (`--background`, `--primary`, `--radius` e relacionadas) à mesma tabela de tokens para os componentes herdarem um tema. Fluxo de tokens mais profundo sem stack shadcn: [Copiar design system de um site com IA](/blog/copy-website-design-system-ai).",
      ],
    },
    {
      heading: "Quando anexar a captura de página inteira opcional?",
      paragraphs: [
        "O texto fixa **rótulos, hierarquia e papéis de token**. Uma captura de página inteira fixa **peso visual**—aireado vs denso, largura fixa vs fluida, crop do hero, densidade de cards. Anexe a imagem quando a ferramenta de código aceitar entrada multimodal.",
        "**Cursor / Claude Code:** Salve `references/page-spec.md` e `references/page.png`, @-mencione ambos, exija imports shadcn e utilitários Tailwind e critérios de aceite contra rótulos do prompt.",
        "**v0:** Cole uma linha de stack curta + bloco Rebuild/Design aparado; anexe a imagem; peça uma tela que use primitivos estilo shadcn que você possa soltar num repositório Next.js. Companheiro: [Clonar site com v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Lidere com «tela única, React + Tailwind + UI estilo shadcn, só dados fictícios». Anexe a imagem quando disponível. Se a captura falhar, continue com o prompt de texto—o LinkToPrompt nunca bloqueia geração no sucesso da captura.",
        "Capturas são obtidas por proxy de servidor para exibição e download; **não** são enviadas à OpenAI pelo LinkToPrompt. Notas de combinação: [Captura para prompt em rebuilds de site](/blog/screenshot-to-prompt-website-rebuild).",
      ],
    },
    {
      heading: "Padrões comuns de UI web → shadcn/ui + Tailwind (mapeamento factual)",
      paragraphs: [
        "Use este mapeamento ao recortar uma exportação LinkToPrompt em limites de componentes. Lista **correspondências de processo**—não alegações de desempenho, rankings nem métricas fabricadas.",
      ],
      table: {
        headers: [
          "Padrão comum de UI web",
          "Primitivos shadcn/ui típicos",
          "Notas Tailwind / token",
          "Captura opcional ajuda?",
        ],
        rows: [
          [
            "Cabeçalho do site / nav fixa",
            "NavigationMenu, Button, Sheet (mobile)",
            "Linha flex, utilitários gap, sticky top; mapeie CTA principal para variante Button",
            "Sim — densidade, sensação sticky, peso do drawer mobile",
          ],
          [
            "Hero com CTAs primário/secundário",
            "Button, Badge (opcional)",
            "Split grid/flex, max-w prose, escala de tipo dos papéis Design",
            "Sim — crop, equilíbrio de colunas, peso do âncora visual",
          ],
          [
            "Grade de features / cards",
            "Card, CardHeader, CardContent",
            "grid-cols-* breakpoints; gap do ritmo de espaçamento",
            "Sim — densidade de cards e sensação de altura igual",
          ],
          [
            "Faixas de preço",
            "Card, Button, Badge, Separator",
            "Colunas iguais; destaque plano via tokens border/ring—não copy inventada de «mais popular»",
            "Sim — qual faixa é enfatizada visualmente",
          ],
          [
            "Accordion FAQ",
            "Accordion, AccordionItem, AccordionTrigger, AccordionContent",
            "Igualar strings de pergunta ao prompt; sem Q&As inventadas",
            "Às vezes — peso visual aberto/fechado",
          ],
          [
            "Formulário de contato / waitlist",
            "Input, Label, Textarea, Button, Form helpers",
            "Ordem de campos dos rótulos Rebuild; submit só fictício",
            "Sim — espaçamento de campos e posição do botão",
          ],
          [
            "CTA em Dialog / modal",
            "Dialog, DialogContent, DialogHeader, Button",
            "Rótulo de trigger dos CTAs da página; mantenha copy do corpo do prompt",
            "Só se o modal estiver visível na captura",
          ],
        ],
      },
    },
    {
      heading: "O que verificar em acessibilidade e responsividade?",
      paragraphs: [
        "Após a primeira passagem shadcn + Tailwind, verifique contra o brief LinkToPrompt—não inventando polimento. Confira: ordem de títulos igual à exportação; verbo do CTA principal inalterado; controles focalizáveis para nav/dialogs; contraste suficiente em tokens primary/surface; teclado para Sheet/Dialog/Accordion; empilhamento responsivo que combine com a sensação mobile da captura quando tiver uma.",
        "Declare não-objetivos cedo («sem auth», «só dados fictícios», «só uma seção») para agentes não expandirem para faixas vizinhas. Para uma faixa em vez de tela inteira, comece com [Copiar uma seção de UI de qualquer site com IA](/blog/copy-ui-section-from-website-ai). Condições de parada de spec: [Engenharia de prompt para ferramentas de código com IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "Strings de rótulo e ordem de seções do prompt de texto vencem vibes",
        "Primitivos shadcn herdam tokens de tema—corrija a tabela de tokens primeiro",
        "Mobile: uma coluna antes de multi-coluna; teste triggers Sheet",
        "Substitua logos e marcas de terceiros antes de qualquer publicação",
      ],
    },
    {
      heading: "Quais são os limites da extração de URL baseada em HTML?",
      paragraphs: [
        "O LinkToPrompt lê apenas **HTML público** e não executa completamente páginas pesadas em JavaScript. SPAs, apps com paywall e dashboards só com login podem extrair pouco—prefira URL de marketing estática ou adicione regiões ausentes manualmente antes de pedir componentes shadcn.",
        "A OpenAI processa conteúdo HTML extraído para gerar o prompt de texto. Capturas opcionais são só para exibição/download e não são enviadas à OpenAI pelo LinkToPrompt. O produto não armazena URLs, prompts ou capturas no servidor. Geração é limitada por IP.",
        "Caminho HTML/CSS puro: [URL para prompt HTML e CSS](/blog/url-to-html-css-prompt). React + Tailwind mais amplo sem nomear shadcn: [URL para React e Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Fluxos relacionados",
      paragraphs: [
        "Comece no [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Uma faixa: [Copiar uma seção de UI](/blog/copy-ui-section-from-website-ai). React + Tailwind: [URL para prompt React Tailwind](/blog/url-to-tailwind-react-prompt). v0: [Clonar com v0](/blog/clone-website-with-v0). UI de app completa: [Clonar UI de app web com IA](/blog/clone-web-app-ui-with-ai). Mais no [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Como transformo a URL de um site em componentes shadcn/ui + Tailwind com IA?",
      answer:
        "Cole uma URL pública no LinkToPrompt, gere um prompt Rebuild e/ou Design mais captura de página inteira opcional, antepõe uma linha de stack Next.js + Tailwind + shadcn/ui, depois cole no Cursor, v0, Lovable, Bolt ou Claude Code e mapeie cada faixa da página para primitivos shadcn.",
    },
    {
      question: "O que é LinkToPrompt?",
      answer:
        "LinkToPrompt é uma ferramenta web gratuita que transforma qualquer URL pública de site num prompt de texto pronto para IA (muitas vezes com detalhes estruturados de design system) mais captura de página inteira opcional. Não exige login e não armazena URLs, prompts ou capturas no servidor.",
    },
    {
      question: "Preciso da captura de página inteira para um rebuild shadcn?",
      answer:
        "Não. O prompt de texto é gerado do HTML público por conta própria. A captura opcional ajuda com espaçamento e peso visual. Se a captura falhar, continue com o prompt de texto.",
    },
    {
      question: "Devo usar Rebuild ou Copiar o design para shadcn/ui?",
      answer:
        "Use Rebuild para ordem de seções, marcos e CTAs que você mapeará para componentes. Use Copiar o design para papéis de cor, tipo e espaçamento que você mapeará para tokens de tema Tailwind ou variáveis CSS que alimentam shadcn. Muitas equipes mesclam ambos num arquivo de referência.",
    },
    {
      question: "Como isso difere de um prompt React + Tailwind genérico?",
      answer:
        "A exportação LinkToPrompt é o mesmo brief congelado; a diferença é seu cabeçalho de stack e mapeamento de componentes. Este guia mapeia explicitamente padrões comuns de UI para primitivos shadcn/ui. Para React com classes utilitárias sem nomear shadcn, veja o guia URL para React e Tailwind.",
    },
    {
      question: "Isso funciona num SPA pesado em JavaScript?",
      answer:
        "O LinkToPrompt lê HTML público e não executa completamente o JavaScript da página, então SPAs podem extrair pouco. Prefira URL pública mais estática ou adicione regiões ausentes manualmente antes do prompt.",
    },
    {
      question: "Posso publicar a UI reconstruída com o branding do site de referência?",
      answer:
        "Não. Use o fluxo para estrutura e hierarquia do seu próprio projeto ou para aprendizado. Substitua logos, marcas e ativos de marca distintivos a menos que tenha permissão.",
    },
  ],
};

export default translation;