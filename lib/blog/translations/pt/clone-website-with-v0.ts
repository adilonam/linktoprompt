import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Clonar um site com v0 (URL → prompt v0 + captura de tela)",
  description:
    "Clonar um site com v0: cole uma URL pública no LinkToPrompt, gere um prompt Markdown pronto para v0 mais captura de página inteira opcional, depois reconstrua com Tailwind e shadcn/ui.",
  readingTime: "11 min",
  sections: [
    {
      heading: "Resposta curta: URL → prompt v0 (+ captura de tela)",
      paragraphs: [
        "Para **clonar um site com v0** (gerador de UI da Vercel), cole uma URL pública no [LinkToPrompt](https://www.linktoprompt.com/) (ou [a ferramenta da página inicial](/#tool)), escolha o modo **Rebuild this web app** ou **Copy the design**, defina a ferramenta alvo como **v0** e copie o prompt Markdown pronto para IA. Cole esse brief no v0 e, opcionalmente, anexe a captura de página inteira do LinkToPrompt na mesma caixa de prompt para fidelidade de layout. Itere seção por seção (navbar, hero, pricing, dashboard) com Tailwind + shadcn/ui, depois exporte ou instale em um projeto Next.js App Router.",
        "Uma mensagem solta “clone este site no v0” deixa o modelo adivinhar rótulos e hierarquia. Um brief congelado **website to prompt** / **v0.dev website clone prompt** fixa o que o HTML público realmente mostra. O LinkToPrompt **não** envia capturas ao OpenAI; se a captura falhar, **o prompt de texto ainda funciona**.",
        "Este guia é **específico do v0**. Para um fluxo dedicado com Lovable, veja [Clonar um site com Lovable](/blog/clone-website-with-lovable). Para comparação lado a lado de builders (Bolt, Lovable e v0 para shells de app/loja), veja [Transforme qualquer site em prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Landing pages para builders de IA: [Prompt de landing page a partir de URL](/blog/landing-page-prompt-from-url). Para enquadramento React + Tailwind entre ferramentas: [URL de site para código React e Tailwind](/blog/url-to-tailwind-react-prompt). Mover preview do builder para App Router: [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt) ou [Prompt de conversão HTML para Next.js](/blog/url-to-nextjs-prompt). Condições de parada de spec: [Engenharia de prompt para ferramentas de código com IA](/blog/prompt-engineering-ai-coding-tools). Veja mais no [Blog](/blog).",
      ],
    },
    {
      heading:
        "Por que um fluxo v0 dedicado vence um vago “clone esta URL”",
      paragraphs: [
        "O v0 é forte em UI do tamanho de componente com Tailwind e padrões shadcn/ui. Não rastreia de forma confiável um concorrente ao vivo no meio do chat. Entregar um export do LinkToPrompt—estrutura, textos de CTA e imagem de página inteira opcional—transforma “faça algo assim” em um brief de reconstrução fundamentado.",
        "O LinkToPrompt busca **HTML público**, constrói o prompt de texto com OpenAI e pode mostrar captura de página inteira via API de screenshot. Não executa totalmente SPAs pesadas em JavaScript; não armazena URLs, prompts ou capturas no servidor. Prefira URLs de marketing, docs ou landing onde títulos e CTAs aparecem no HTML inicial.",
        "Respeite direitos autorais e marcas: reconstrua layout e arquitetura de informação para seu produto ou para aprendizado. Substitua logos, ativos de marca distintos e claims de marketing literais salvo permissão.",
      ],
      bullets: [
        "Uma URL pública / uma tela por primeira passagem no v0",
        "Ferramenta alvo em **v0** para alinhar o enquadramento ao builder",
        "Captura de página inteira opcional anexada no v0 quando disponível",
        "Branding próprio antes de qualquer deploy público",
      ],
    },
    {
      heading:
        "Passo a passo: colar URL → prompt v0 → reconstruir → Next.js",
      paragraphs: [
        "**1. Cole uma URL pública no LinkToPrompt.** Abra [/#tool](/#tool). Use uma página em que o copy crítico está no HTML inicial—não um dashboard só de login.",
        "**2. Escolha modo e ferramenta alvo `v0`.** **Rebuild this web app** para ordem de seções, regiões e CTAs. **Copy the design** quando precisar principalmente de cores, papéis tipográficos e espaçamento. Defina ferramenta alvo **v0**. Idioma de saída se necessário.",
        "**3. Copie o Markdown (e a captura).** Edite nomes de produto, corte linhas ruidosas de rodapé/legal e adicione notas de stack (“Next.js App Router, TypeScript, Tailwind, shadcn/ui”). Baixe a captura de página inteira quando aparecer. Se falhar, continue só com texto.",
        "**4. Cole no v0.** Markdown limpo na caixa de prompt do v0. Opcionalmente anexe a captura do LinkToPrompt para fidelidade visual. Peça uma tela primeiro—não o produto inteiro.",
        "**5. Itere seção por seção.** Reconstrua navbar, depois hero, depois faixas de pricing ou dashboard. Prefira classes utility do Tailwind e primitivos shadcn/ui; sobrescreva padrões em follow-ups quando o brief especificar outro raio, densidade ou ênfase de CTA.",
        "**6. Exporte / instale no Next.js App Router.** Aceite a geração, exporte ou copie componentes no seu repo e conecte rotas em `app/`. Trate o v0 como acelerador de layout; rode checagens responsivas e de acessibilidade localmente.",
      ],
      bullets: [
        "Markdown editado vence um paste único de chat que você não reutiliza",
        "Captura opcional; texto é o entregável principal",
        "Uma faixa por iteração quando a primeira passagem full-screen desvia",
        "Critérios de aceite ligados a strings do prompt",
      ],
    },
    {
      heading:
        "Dicas de refinamento de prompt para Tailwind + shadcn/ui no v0",
      paragraphs: [
        "Comece com um cabeçalho de stack de uma linha, depois o bloco Rebuild (e Design opcional) do LinkToPrompt. Exemplo: “Tela de marketing única. Next.js App Router. Tailwind CSS. Prefira shadcn/ui. Apenas dados mock. Não invente depoimentos, métricas ou prêmios.”",
        "Quando o v0 derivar para grids genéricos de cards, cole só a seção que não bate e cite critérios—“Rótulo do CTA primário corresponde ao prompt”, “Nav tem cinco itens listados na seção rebuild”. Estrutura primeiro; espaçamento e cor depois contra a captura.",
        "Para limites de arquivo React + Tailwind após export: [URL para React e Tailwind](/blog/url-to-tailwind-react-prompt). Para stop conditions e non-goals: [Engenharia de prompt para ferramentas de código com IA](/blog/prompt-engineering-ai-coding-tools). Para handoff App Router após preview do builder: [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt).",
      ],
    },
    {
      heading: "Limitações honestas",
      paragraphs: [
        "O LinkToPrompt lê **apenas HTML público**. Páginas com auth, paywalls e localhost ficam fora de escopo. SPAs pesadas em JS podem extrair pouco porque o JS da página não é totalmente executado—prefira URL estática de marketing ou docs, ou adicione regiões faltantes manualmente antes de colar no v0.",
        "A captura opcional ancora espaçamento e peso visual; nunca é obrigatória para gerar o prompt, e o LinkToPrompt não envia capturas ao OpenAI. Sempre substitua logos de terceiros e branding distintivo antes de publicar.",
        "Comparando builders para shells completos de app/loja? [Site para prompt Lovable, Bolt e v0](/blog/website-to-lovable-bolt-v0-prompt). Prefere agente no IDE? [Clonar site com GitHub Copilot](/blog/clone-website-with-github-copilot). Comece de novo em [a ferramenta da página inicial](/#tool) ou veja o [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Como clono um site com v0 usando uma URL?",
      answer:
        "Cole uma URL pública no LinkToPrompt, escolha Rebuild ou Copy the design, defina ferramenta alvo v0, copie o prompt Markdown (e captura de página inteira opcional), cole no v0, itere com Tailwind e shadcn/ui e exporte para um projeto Next.js App Router.",
    },
    {
      question: "O que é um v0.dev website clone prompt?",
      answer:
        "É um brief Markdown pronto para IA—estrutura, rótulos e pistas de layout do HTML público—opcionalmente com captura de página inteira. Você cola esse brief congelado no v0 em vez de esperar que o modelo navegue o site ao vivo no chat.",
    },
    {
      question: "Devo usar Rebuild ou Copy the design para v0?",
      answer:
        "Use Rebuild para ordem de seções, regiões e CTAs. Use Copy the design para cores, tipo e espaçamento. Muitos fluxos rodam os dois e mesclam as seções antes de colar no v0.",
    },
    {
      question: "Preciso anexar a captura de página inteira no v0?",
      answer:
        "Não. O prompt de texto é gerado do HTML público sozinho. Anexar a captura na caixa de prompt do v0 ajuda a fidelidade de layout quando a captura funciona. Se a imagem não estiver disponível, continue com o prompt de texto.",
    },
    {
      question:
        "Posso transformar a URL de um site em rebuild v0 shadcn/Tailwind?",
      answer:
        "Sim. Gere um brief LinkToPrompt direcionado ao v0, peça ao v0 componentes Tailwind + shadcn/ui que correspondam aos rótulos e hierarquia do prompt, depois exporte para seu repo Next.js App Router. Substitua branding de terceiros antes de publicar.",
    },
    {
      question:
        "Funciona em SPA pesada em JavaScript ou página com auth?",
      answer:
        "O LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, então SPAs podem extrair pouco. Páginas com auth ficam fora de escopo. Prefira URL pública de marketing ou docs, ou adicione regiões faltantes manualmente.",
    },
    {
      question:
        "É o mesmo que o guia de comparação Bolt / Lovable / v0?",
      answer:
        "Não. Esse guia compara Bolt, Lovable e v0 para construir apps e lojas. Este artigo é um fluxo v0 dedicado: LinkToPrompt → prompt v0 (+ captura) → iteração Tailwind/shadcn → export Next.js.",
    },
  ],
};

export default translation;