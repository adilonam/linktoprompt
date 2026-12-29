import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Prompt de landing page a partir de uma URL (construtores de IA)",
  description:
    "Escreva um prompt de landing page a partir de uma URL de referência real para v0, Lovable, Bolt ou Cursor—mais uma captura de página inteira opcional. Grátis, sem login.",
  readingTime: "10 min",
  sections: [
    {
      heading: "TL;DR: como escrever um prompt de landing page a partir de uma URL?",
      paragraphs: [
        "**TL;DR —** Um **prompt de landing page** (ou **prompt for landing page** para rebuilds) funciona melhor quando começa numa **URL de referência pública real**, não num pedido vago «faça uma landing moderna». Cole a URL no [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool) no modo **Rebuild**, gere um briefing de texto pronto para IA mais uma **captura de página inteira opcional**, edite stack/não objetivos/CTAs e cole em **v0, Lovable, Bolt ou Cursor**. Grátis, sem login. Se a captura falhar, o **prompt de texto continua a funcionar**.",
        "Este guia é a **entrega URL → construtor**. Para um esqueleto mais profundo de mapa de conversão / critérios de aceitação (hero, prova, FAQ, condições de paragem), veja [Prompt de landing page para ferramentas de codificação com IA](/blog/rebuild-landing-page-prompt). Básicos de extração: [Transformar um site num prompt de IA](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "Por que começar um prompt de landing a partir de uma URL de referência real?",
      paragraphs: [
        "Pedidos simples de «prompt for landing page» convidam a layouts de modelo: hero genérico, três cartões de funcionalidades, testemunhos inventados. Uma URL pública fixa **ordem das secções, títulos, verbos de CTA e formas dos blocos de prova** a partir do HTML que realmente vê.",
        "O LinkToPrompt obtém HTML público (com verificações SSRF), extrai sinais úteis da página e usa a OpenAI para moldar um prompt de rebuild polido para a sua ferramenta alvo. A captura opcional é um complemento visual para espaçamento e densidade—**não** é enviada à OpenAI pelo LinkToPrompt, e a geração do texto não espera pelo sucesso da captura.",
        "Limites honestos: páginas com muito JavaScript podem extrair pouco; URLs só de login e localhost ficam fora do âmbito; URLs, prompts e capturas não são armazenados no servidor. Fluxo do produto: [Como funciona](/how-it-works).",
      ],
      bullets: [
        "URL de referência → etiquetas e ordem das secções fixas",
        "Captura de página inteira opcional para peso visual",
        "Edite branding e não objetivos antes de colar num construtor",
        "O prompt de texto continua a funcionar se a captura falhar",
      ],
    },
    {
      heading: "Como gerar o prompt de landing no LinkToPrompt?",
      paragraphs: [
        "1. Abra [LinkToPrompt](https://www.linktoprompt.com/en#tool)—sem conta.",
        "2. Cole uma URL de marketing ou landing **pública** em que o texto apareça no HTML inicial.",
        "3. Escolha **Rebuild this web app** (adicione **Copy the design** se precisar de papéis de token). Destino **v0**, **Lovable**, **Bolt**, **Cursor** ou **generic**.",
        "4. Mantenha a captura opcional se o construtor aceitar imagens.",
        "5. Gere e edite: texto do CTA principal, quais blocos de prova são placeholders, stack («Next.js + Tailwind» ou padrão do construtor) e não objetivos («página única, sem auth, só dados mock, sem estatísticas inventadas»).",
        "6. Cole o markdown limpo no construtor; anexe a captura no mesmo turno quando disponível.",
      ],
    },
    {
      heading: "Como devem v0, Lovable, Bolt e Cursor consumir o mesmo prompt?",
      paragraphs: [
        "A exportação do LinkToPrompt é partilhada. O que muda é **como cola e o que pede a seguir**. A tabela lista apenas factos de processo—sem rankings nem taxas de sucesso inventadas.",
      ],
      table: {
        headers: [
          "Construtor",
          "O que colar primeiro",
          "Hábito de captura",
          "Primeiro follow-up",
        ],
        rows: [
          [
            "v0",
            "Linha de stack curta + bloco Rebuild reduzido (hero → prova → CTA)",
            "Anexar quando o chat suportar imagens",
            "Um ecrã de landing; exportar para a app depois",
          ],
          [
            "Lovable",
            "Linguagem de produto + mapa de secções; desativar templates auth/db não usados",
            "Anexar quando disponível; só texto também serve",
            "Página de marketing única; só dados mock",
          ],
          [
            "Bolt",
            "Mesmo briefing Rebuild; nomear rotas/secções explicitamente",
            "Anexar quando disponível; só texto também serve",
            "Âmbito de uma página; sem níveis de preço inventados",
          ],
          [
            "Cursor",
            "Guardar `references/landing-spec.md` (+ PNG) e @-mencionar ambos",
            "Normativo para espaçamento; markdown para strings",
            "Mapear faixas para `app/page.tsx` + componentes; planear depois implementar",
          ],
        ],
      },
    },
    {
      heading: "O que deve constar em cada prompt para rebuilds de landing?",
      paragraphs: [
        "Indique a **ação principal única** e CTAs secundários com texto exato do botão da exportação. Liste faixas de cima a baixo: hero, prova social, grelha de funcionalidades, comparação ou teaser de preços, FAQ, CTA no rodapé.",
        "Marque sagrado vs decorativo: quais strings devem coincidir com a referência para QA, quais reescreverá com a voz da marca. Proíba testemunhos, prémios e métricas inventadas que não estejam no briefing de texto.",
        "Adicione notas responsivas em prosa (empilhar cartões em `md`, nav fixa sim/não). Para checklist de conversão mais completa e padrões de critérios de aceitação: [Prompt de landing page para ferramentas de codificação com IA](/blog/rebuild-landing-page-prompt). Condições de paragem: [Engenharia de prompt para ferramentas de codificação com IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "Verbo do CTA principal + destino (âncora ou rota)",
        "Ordem das secções como a referência",
        "Regras de placeholder para logótipos, citações e estatísticas",
        "Não objetivos explícitos (auth, CMS, navegação multipágina)",
      ],
    },
    {
      heading: "Quando anexar a captura de página inteira opcional?",
      paragraphs: [
        "Anexe a imagem quando espaçamento, corte do hero ou densidade dos cartões importam e o construtor aceita entrada multimodal. Mantenha o markdown como fonte de verdade para **etiquetas e ordem das secções**; use a imagem para o **aspeto**.",
        "Se a captura falhar, continue com o prompt de texto e anote por si os desconhecidos visuais. Opções gratuitas e alternativas de browser: [Miniatura de site e captura da homepage gratuitas](/blog/full-page-website-screenshot-free). Racional do par: [Só captura vs URL para prompt](/blog/screenshot-to-code-vs-url-to-prompt).",
      ],
    },
    {
      heading: "Que guias relacionados ler a seguir?",
      paragraphs: [
        "Detalhes de colagem no construtor: [Site para prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Fluxo de ficheiros no Cursor: [Copiar / clonar um site com Cursor](/blog/clone-website-with-cursor). Scaffold App Router: [Prompt de conversão HTML para Next.js](/blog/url-to-nextjs-prompt). Clone de UI multi-ferramenta: [Prompt de clone de UI de app web](/blog/clone-web-app-ui-with-ai). Análise no chat primeiro: [Gerador de prompt a partir de site](/blog/website-to-prompt-chatgpt-claude).",
        "Comece em [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Mais no [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "O que é um prompt de landing page (ou prompt for landing page)?",
      answer:
        "Um briefing estruturado para construtores de IA que mapeia secções de conversão, CTAs primários e secundários, blocos de prova e não objetivos—melhor iniciado a partir de uma URL de referência pública via modo Rebuild do LinkToPrompt mais captura de página inteira opcional.",
    },
    {
      question: "Como escrevo um prompt de landing a partir de uma URL?",
      answer:
        "Cole uma URL de landing ou marketing pública no LinkToPrompt, gere um prompt Rebuild (e captura opcional), edite stack, CTAs e não objetivos e cole em v0, Lovable, Bolt ou Cursor. Se a captura falhar, continue com o prompt de texto.",
    },
    {
      question: "Em que difere do guia rebuild landing page prompt?",
      answer:
        "Este artigo foca a entrega URL → v0/Lovable/Bolt/Cursor. O guia rebuild landing page prompt aprofunda mapas de conversão, inventário de secções e critérios de aceitação depois de já ter um briefing.",
    },
    {
      question: "O LinkToPrompt dá prompt de landing e captura?",
      answer:
        "Sim. O modo Rebuild devolve um prompt de texto pronto para IA a partir de HTML público, e uma captura de página inteira opcional aparece ao lado quando a captura tem sucesso. Se a captura falhar, o prompt de texto continua a funcionar.",
    },
    {
      question: "Qual modo do LinkToPrompt devo usar para uma landing?",
      answer:
        "Use Rebuild para estrutura de secções e CTAs; adicione Copy the design quando precisar de papéis de cor, tipo e espaçamento. Muitas equipas fundem ambos num único prompt antes de colar num construtor.",
    },
    {
      question: "Posso usar o mesmo prompt em v0, Lovable, Bolt e Cursor?",
      answer:
        "Sim. Comece na mesma exportação LinkToPrompt e ajuste como cola: blocos reduzidos para v0/Lovable/Bolt ou @-menções markdown no repositório para Cursor. Mantenha um CTA principal e os mesmos não objetivos em todas as ferramentas.",
    },
    {
      question: "Isto funciona numa landing com muito JavaScript?",
      answer:
        "O LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, por isso SPAs podem extrair pouco. Prefira uma URL pública mais estática ou cole manualmente linhas de FAQ/preços em falta antes de pedir o prompt.",
    },
  ],
};

export default translation;