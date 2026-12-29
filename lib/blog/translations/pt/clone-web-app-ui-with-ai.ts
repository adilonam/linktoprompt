import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de Clone de Aplicativo Web: Copie Qualquer UI Com AI",
  "description": "Prompt de clone de aplicativo web / clonagem de site: transforme uma URL pública em um resumo de reconstrução, além de uma captura de tela opcional para Cursor, v0, Lovable ou Bolt. Grátis.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "TL;DR: o que é um prompt de clone de aplicativo web / clonagem de site?",
      "paragraphs": [
        "**TL;DR —** Um **clone de aplicativo web** com AI (ou um **prompt de clonagem de site**) começa transformando uma URL pública em um resumo de reconstrução congelado—além de uma **captura de tela de página inteira** opcional—e, em seguida, colando isso no Cursor, GitHub Copilot, v0, Lovable ou Bolt. Use [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool) no modo **Rebuild**. Um vago “faça parecer com este aplicativo” falha porque os modelos inventam cartões genéricos; uma **URL para prompt** congela estrutura, hierarquia e rótulos em vez disso. Se a captura falhar, o **prompt de texto ainda funciona**.",
        "Edite pilha, não-objetivos e rótulos antes de colar. Baixe a captura de tela opcional e anexe ambas quando o construtor aceitar imagens. Visão geral da marca: [O que é LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Prefere HTML & CSS estáticos? Veja [URL para HTML & CSS prompt](/blog/url-to-html-css-prompt). Precisa apenas de tokens? Veja [Copie cores de site e tokens de design com AI](/blog/copy-website-design-system-ai). Exclusões específicas de seção: [Copie uma seção de UI de qualquer site com AI](/blog/copy-ui-section-from-website-ai). Mapa de conversão de landing: [Prompt de página de destino a partir de uma URL](/blog/landing-page-prompt-from-url)."
      ],
      "bullets": [
        "Cole uma URL pública → Prompt de reconstrução + captura de tela de página inteira opcional",
        "Edite rótulos, não-objetivos e pilha antes de colar em uma ferramenta de AI",
        "Combine a hierarquia primeiro; polir cores e sombras em segundo lugar",
        "Substitua a marca de terceiros antes de qualquer implantação pública"
      ]
    },
    {
      "heading": "Como você prepara a referência antes de fazer o prompt?",
      "paragraphs": [
        "Escolha uma **única tela** primeiro: painel inicial, painel de configurações ou etapa de onboarding—não um produto inteiro. O LinkToPrompt lê HTML público e não executa completamente shells pesados em JS, então escolha uma URL onde cópias e estruturas críticas apareçam no documento inicial.",
        "Após a geração, edite o prompt: remova itens de navegação duplicados, corrija a nomenclatura do produto e marque regiões opcionais. Adicione notas de viewport e pilha (“React + Tailwind”, “HTML/CSS simples” ou seu framework). Liste **não-objetivos** explicitamente: sem autenticação, sem API ao vivo, use dados fictícios.",
        "Para fidelidade visual sem profundidade total de reconstrução, cole um bloco curto de tokens de [Copie o sistema de design de um site com AI](/blog/copy-website-design-system-ai)."
      ],
      "bullets": [
        "Uma tela por iteração de prompt",
        "Dados fictícios nomeados no prompt",
        "Não-objetivos explícitos (autenticação, cobrança, administração)",
        "Markdown editado, não saída bruta da ferramenta"
      ]
    },
    {
      "heading": "Como o prompt de clonagem de site muda conforme a ferramenta de AI?",
      "paragraphs": [
        "**Cursor:** Defina limites de arquivo (`components/sidebar.tsx`, `app/(dashboard)/page.tsx`, `lib/mock-data.ts`). Cole o bloco de reconstrução do LinkToPrompt como `reference spec`. Combine a hierarquia antes de polir. Lista mais completa: [Clone um site com Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Corte para herói, grade de recursos e um widget; coloque tokens de design no topo; anexe a captura de tela. Caminho dedicado: [Clone um site com v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Alimente a linguagem do produto—histórias de usuários, campos e regiões “Tela: Configurações” do HTML. Delimite bancos de dados de forma restrita. Lado a lado: [Site para Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**GitHub Copilot / Claude Code / Windsurf / Gemini:** Mesmo padrão de markdown congelado + captura de tela; veja os guias específicos da ferramenta em Fluxos de trabalho relacionados."
      ],
      "bullets": []
    },
    {
      "heading": "Como você mapeia regiões HTML para componentes?",
      "paragraphs": [
        "Leia a saída de reconstrução como uma **lista de regiões**: cabeçalho, marcos principais, lateral, cartões repetidos, clusters de formulários. Nomeie componentes de acordo com a função (`PricingCard`), não pela profundidade do DOM. Mapeie cada botão para uma intenção: enviar, navegar, abrir modal.",
        "Declare dependências de dados por região: “Os itens da grade de recursos são `{ title, description, iconName }[]` de dados fictícios.” Especifique quais strings devem corresponder à referência verbatim para QA."
      ],
      "bullets": [
        "Um componente por faixa visual na referência",
        "Interface de props no primeiro prompt para seções orientadas a dados",
        "Notas de comportamento para elementos não visíveis em HTML estático",
        "Lista de fidelidade de strings para rótulos críticos de QA"
      ]
    },
    {
      "heading": "O que você deve verificar antes de considerar o clone concluído?",
      "paragraphs": [
        "Compare a **arquitetura da informação**: mesmo número de navegação primária, ordem das seções e níveis de cabeçalho. Fique atento à lógica de **negócios** inventada—níveis de preços, métricas falsas, emblemas de conformidade—e exclua-os, a menos que você tenha adicionado isenções fictícias de propósito.",
        "Aperfeiçoe as condições de parada com [Engenharia de Prompt para ferramentas de codificação AI](/blog/prompt-engineering-ai-coding-tools). Capturas gratuitas: [Miniatura gratuita de site e captura de tela da página inicial](/blog/full-page-website-screenshot-free). Transferência do App Router: [Prompt de conversão de HTML para Next.js](/blog/url-to-nextjs-prompt)."
      ],
      "bullets": []
    },
    {
      "heading": "Quais fluxos de trabalho relacionados combinam com um clone de aplicativo web?",
      "paragraphs": [
        "Caminho estático: [URL para HTML & CSS prompt](/blog/url-to-html-css-prompt). Tokens: [Copie o sistema de design do site](/blog/copy-website-design-system-ai). Template: [Template de prompt de clone de aplicativo web](/blog/web-app-clone-prompt-template). Engenharia reversa primeiro: [Engenharia reversa de um site com AI](/blog/reverse-engineer-website-with-ai).",
        "Caminhos de ferramentas: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini), [Lovable para Next.js](/blog/lovable-to-nextjs-prompt). Mais no [Blog](/blog)."
      ],
      "bullets": []
    }
  ],
  "faq": [
    {
      "question": "O que significa “clone de aplicativo web” ou “prompt de clonagem de site” aqui?",
      "answer": "Significa transformar uma URL pública em um prompt de reconstrução, além de uma captura de tela de página inteira opcional, e colar esse resumo congelado no Cursor, Copilot, v0, Lovable ou Bolt—não pedir ao modelo para navegar pelo site ao vivo sem ajuda."
    },
    {
      "question": "Como posso copiar qualquer UI com AI e uma captura de tela de página inteira?",
      "answer": "Cole a URL pública no LinkToPrompt no modo Rebuild, baixe a captura de tela de página inteira opcional quando ela aparecer, edite a pilha e os não-objetivos no markdown e, em seguida, cole ambos na sua ferramenta de codificação AI. Se a captura falhar, continue com o prompt de texto."
    },
    {
      "question": "Posso copiar qualquer UI de um aplicativo web público com AI?",
      "answer": "Você pode gerar um prompt de reconstrução estruturado a partir de uma URL pública e usá-lo como um auxílio de especificação. O LinkToPrompt lê apenas HTML público; marcas, logotipos e ativos protegidos ainda exigem suas próprias substituições, a menos que você tenha direitos."
    },
    {
      "question": "É legal clonar a UI de outro site?",
      "answer": "HTML público ajuda você a descrever o layout para aprendizado e prototipagem. Direitos autorais, marcas registradas e trade dress ainda se aplicam a designs distintos. Use clones privadamente para prática ou com branding original, a menos que você tenha permissão."
    },
    {
      "question": "Por que meu aplicativo pesado em JS extrai mal?",
      "answer": "O LinkToPrompt não executa o ambiente completo de JavaScript do navegador. Use uma URL de marketing estática, página de docs ou adicione cópia manual para regiões ausentes."
    },
    {
      "question": "Devo usar o modo Rebuild ou Design para um clone de aplicativo web?",
      "answer": "Rebuild para estrutura de componentes e regiões de tela; Design para tokens e hierarquia visual. Muitas equipes executam ambos e mesclam as seções em um prompt mestre."
    },
    {
      "question": "Posso clonar para HTML e CSS simples em vez de React?",
      "answer": "Sim. Use a mesma exportação do LinkToPrompt com um cabeçalho de pilha HTML & CSS estático. Veja o guia de prompt de URL para HTML & CSS para modelos de copiar e colar."
    },
    {
      "question": "O LinkToPrompt fornece tanto um prompt quanto uma captura de tela?",
      "answer": "Sim. Cada execução produz um prompt de texto pronto para AI a partir de HTML público. Uma captura de tela de página inteira é opcional e exibida ao lado do prompt quando a captura é bem-sucedida. Se a captura de tela falhar, o prompt de texto ainda funciona."
    }
  ]
};

export default translation;
