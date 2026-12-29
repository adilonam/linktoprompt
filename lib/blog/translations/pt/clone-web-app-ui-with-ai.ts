import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt de Clone de Aplicativo Web: Copie Qualquer UI com IA",
  "description": "Prompt de clone de aplicativo web / clonagem de site: transforme uma URL pública em um breve resumo de reconstrução, mais uma captura de tela opcional, para Cursor, v0, Lovable ou Bolt. Grátis.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "TL;DR: o que é um prompt de clone de aplicativo web / clonagem de site?",
      "paragraphs": [
        "**TL;DR —** Um **clone de aplicativo web** com IA (ou um **prompt de clonagem de site**) começa transformando uma URL pública em um breve resumo de reconstrução congelado — mais uma **captura de tela de página inteira** opcional — e depois colando isso no Cursor, GitHub Copilot, v0, Lovable ou Bolt. Use [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool) no modo **Rebuild**. Um vago “faça parecer com este aplicativo” falha porque os modelos inventam cartões genéricos; uma **URL para prompt** congela a estrutura, hierarquia e rótulos. Se a captura falhar, o **prompt de texto ainda funciona**.",
        "Edite a stack, não-objetivos e rótulos antes de colar. Baixe a captura de tela opcional e anexe ambos quando o construtor aceitar imagens. Visão geral da marca: [O que é LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Prefere HTML e CSS estáticos? Veja [URL para prompt de HTML e CSS](/blog/url-to-html-css-prompt). Precisa apenas de tokens? Veja [Copie cores e tokens de design de sites com IA](/blog/copy-website-design-system-ai). Recortes com escopo de seção: [Copie uma seção de UI de qualquer site com IA](/blog/copy-ui-section-from-website-ai). Mapa de conversão de landing page: [Prompt de landing page a partir de uma URL](/blog/landing-page-prompt-from-url)."
      ],
      "bullets": [
        "Cole uma URL pública → Prompt de reconstrução + captura de tela de página inteira opcional",
        "Edite rótulos, não-objetivos e stack antes de colar em uma ferramenta de IA",
        "Combine a hierarquia primeiro; refine cores e sombras em segundo",
        "Substitua a marca de terceiros antes de qualquer implantação pública"
      ]
    },
    {
      "heading": "Como você prepara a referência antes de usar o prompt?",
      "paragraphs": [
        "Escolha uma **única tela** primeiro: página inicial do painel, painel de configurações ou etapa de integração — não um produto inteiro. LinkToPrompt lê HTML público e não executa totalmente shells pesados em JS, então escolha uma URL onde o texto e a estrutura críticos apareçam no documento inicial.",
        "Após a geração, edite o prompt: remova itens de navegação duplicados, corrija a nomenclatura do produto e marque regiões opcionais. Adicione notas de viewport e stack (“React + Tailwind”, “HTML/CSS puro” ou seu framework). Liste **não-objetivos** explicitamente: sem autenticação, sem API ao vivo, use dados simulados.",
        "Para fidelidade visual sem profundidade total de reconstrução, cole um pequeno bloco de tokens de [Copie o sistema de design de um site com IA](/blog/copy-website-design-system-ai)."
      ],
      "bullets": [
        "Uma tela por iteração de prompt",
        "Dados simulados nomeados no prompt",
        "Não-objetivos explícitos (autenticação, faturamento, administração)",
        "Markdown editado, não saída bruta da ferramenta"
      ]
    },
    {
      "heading": "Como o prompt de clonagem de site muda por ferramenta de IA?",
      "paragraphs": [
        "**Cursor:** Defina os limites dos arquivos (`components/sidebar.tsx`, `app/(dashboard)/page.tsx`, `lib/mock-data.ts`). Cole o bloco de reconstrução do LinkToPrompt como `reference spec`. Combine a hierarquia antes do polimento. Lista de verificação completa: [Clone um site com Cursor](/blog/clone-website-with-cursor).",
        "**v0:** Reduza para o hero, grade de recursos e um widget; coloque os tokens de design no topo; anexe a captura de tela. Caminho dedicado: [Clone um site com v0](/blog/clone-website-with-v0).",
        "**Lovable / Bolt:** Alimente a linguagem do produto — histórias de usuários, campos e regiões “Screen: Settings” do HTML. Delimite os bancos de dados de forma restrita. Lado a lado: [Site para Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt).",
        "**GitHub Copilot / Claude Code / Windsurf / Gemini:** Mesmo padrão de markdown congelado + captura de tela; veja os guias específicos da ferramenta em Fluxos de trabalho relacionados."
      ]
    },
    {
      "heading": "Como você mapeia regiões HTML para componentes?",
      "paragraphs": [
        "Leia a saída da reconstrução como uma **lista de regiões**: cabeçalho, marcos principais, barra lateral, cartões repetidos, clusters de formulários. Nomeie os componentes pela função (`PricingCard`), não pela profundidade do DOM. Mapeie cada botão para uma intenção: enviar, navegar, abrir modal.",
        "Declare as dependências de dados por região: “Os itens da grade de recursos são `{ title, description, iconName }[]` de dados simulados.” Especifique quais strings devem corresponder à referência literalmente para QA."
      ],
      "bullets": [
        "Um componente por faixa visual na referência",
        "Interface de props no primeiro prompt para seções orientadas a dados",
        "Notas de comportamento para elementos não visíveis em HTML estático",
        "Lista de fidelidade de strings para rótulos críticos de QA"
      ]
    },
    {
      "heading": "O que você deve verificar antes de considerar o clone pronto?",
      "paragraphs": [
        "Compare a **arquitetura da informação**: mesma contagem de navegação primária, ordem das seções e níveis de cabeçalho. Observe a **lógica de negócios** inventada — níveis de preços, métricas falsas, selos de conformidade — e exclua-os, a menos que você tenha adicionado isenções de responsabilidade fictícias de propósito.",
        "Aprimore as condições de parada com [Engenharia de prompt para ferramentas de codificação de IA](/blog/prompt-engineering-ai-coding-tools). Capturas gratuitas: [Miniatura de site e captura de tela de página inicial gratuitas](/blog/full-page-website-screenshot-free). Handoff do App Router: [Prompt de conversão de HTML para Next.js](/blog/url-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Quais fluxos de trabalho relacionados se combinam com um clone de aplicativo web?",
      "paragraphs": [
        "Caminho estático: [URL para prompt de HTML e CSS](/blog/url-to-html-css-prompt). Tokens: [Copiar sistema de design de site](/blog/copy-website-design-system-ai). Modelo: [Modelo de prompt de clone de aplicativo web](/blog/web-app-clone-prompt-template). Engenharia reversa primeiro: [Engenharia reversa de um site com IA](/blog/reverse-engineer-website-with-ai).",
        "Caminhos de ferramentas: [v0](/blog/clone-website-with-v0), [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code), [Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Gemini](/blog/clone-website-with-gemini), [Lovable para Next.js](/blog/lovable-to-nextjs-prompt). Mais no [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "O que significa “clone de aplicativo web” ou “prompt de clonagem de site” aqui?",
      "answer": "Significa transformar uma URL pública em um prompt de reconstrução mais uma captura de tela de página inteira opcional, e então colar esse resumo congelado no Cursor, Copilot, v0, Lovable ou Bolt — não pedir ao modelo para navegar no site ao vivo sem ajuda."
    },
    {
      "question": "Como copio qualquer UI com IA e uma captura de tela de página inteira?",
      "answer": "Cole a URL pública no LinkToPrompt no modo Rebuild, baixe a captura de tela de página inteira opcional quando ela aparecer, edite a stack e os não-objetivos no markdown e, em seguida, cole ambos na sua ferramenta de codificação de IA. Se a captura falhar, continue com o prompt de texto."
    },
    {
      "question": "Posso copiar qualquer UI de um aplicativo web público com IA?",
      "answer": "Você pode gerar um prompt de reconstrução estruturado a partir de uma URL pública e usá-lo como um auxílio de especificação. LinkToPrompt lê apenas HTML público; branding distintivo, logotipos e ativos protegidos ainda exigem suas próprias substituições, a menos que você tenha direitos."
    },
    {
      "question": "É legal clonar a UI de outro site?",
      "answer": "HTML público ajuda você a descrever o layout para aprendizado e prototipagem. Direitos autorais, marcas registradas e trade dress ainda se aplicam a designs distintivos. Use clones privadamente para prática ou com branding original, a menos que você tenha permissão."
    },
    {
      "question": "Por que meu aplicativo pesado em JS é extraído de forma deficiente?",
      "answer": "LinkToPrompt não executa o ambiente JavaScript completo do navegador. Use uma URL de marketing estática, página de documentação ou adicione cópia manual para regiões ausentes."
    },
    {
      "question": "Devo usar o modo Rebuild ou Design para um clone de aplicativo web?",
      "answer": "Rebuild para estrutura de componentes e regiões de tela; Design para tokens e hierarquia visual. Muitas equipes executam ambos e mesclam as seções em um prompt mestre."
    },
    {
      "question": "Posso clonar para HTML e CSS puros em vez de React?",
      "answer": "Sim. Use a mesma exportação do LinkToPrompt com um cabeçalho de stack HTML e CSS estático. Consulte o guia de prompt de URL para HTML e CSS para modelos de copiar e colar."
    },
    {
      "question": "O LinkToPrompt fornece um prompt e uma captura de tela?",
      "answer": "Sim. Cada execução produz um prompt de texto pronto para IA a partir de HTML público. Uma captura de tela de página inteira é opcional e mostrada ao lado do prompt quando a captura é bem-sucedida. Se a captura falhar, o prompt de texto ainda funciona."
    }
  ]
};

export default translation;
