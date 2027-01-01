import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Clonar um site com Lovable (URL → prompt para Lovable + captura de tela)",
  description:
    "Clone um site com Lovable: cole uma URL pública no LinkToPrompt, gere um prompt Markdown pronto para Lovable mais uma captura de página inteira opcional e reconstrua seção por seção no lovable.dev.",
  readingTime: "11 min",
  sections: [
    {
      heading: "Resposta curta: URL → prompt para Lovable (+ captura)",
      paragraphs: [
        "Para **clonar um site com Lovable** (lovable.dev), cole uma URL pública no [LinkToPrompt](https://www.linktoprompt.com/) (ou [a ferramenta da página inicial](/#tool)), escolha o modo **Rebuild this web app** ou **Copy the design**, defina a ferramenta de destino como **Lovable** e copie o prompt Markdown pronto para IA. Cole esse brief no Lovable e, se quiser, anexe no mesmo turno de chat a captura de página inteira do LinkToPrompt para fidelidade de layout. Itere seção por seção (navbar, hero, preços, dashboard), mantenha regras do produto no Lovable Knowledge quando o projeto suportar e refine com respostas em formato de checklist—não pedidos vagos de “deixe mais parecido”.",
        "Uma mensagem solta “clone este site no Lovable” deixa o modelo adivinhar rótulos e hierarquia. Um brief **website to prompt** / **lovable.dev website clone prompt** congelado fixa o que o HTML público realmente mostra. Capturas **não** são enviadas à OpenAI pelo LinkToPrompt; se a captura falhar, **o prompt de texto continua funcionando**.",
        "Este guia é **específico do Lovable**. Para comparar construtores lado a lado (Bolt, Lovable e v0), veja [Transforme qualquer site em prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Para um caminho dedicado ao v0, veja [Clonar um site com v0](/blog/clone-website-with-v0). Levar uma prévia do Lovable ao App Router: [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt). Lojas / vitrines: [Reconstruir uma loja online com Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Mais no [Blog](/blog).",
      ],
    },
    {
      heading:
        "Por que um fluxo dedicado ao Lovable supera um vago “clone esta URL”",
      paragraphs: [
        "O Lovable é forte em cascas de app e landing guiadas por chat. Ele não rastreia de forma confiável um concorrente ao vivo no meio do chat. Entregar uma exportação do LinkToPrompt—estrutura, textos de CTA e imagem de página inteira opcional—transforma “faça algo assim” em um brief de reconstrução fundamentado.",
        "O LinkToPrompt busca **HTML público**, monta o prompt de texto com a OpenAI e pode exibir uma captura de página inteira via API de screenshot. Não executa totalmente SPAs pesadas em JavaScript; não armazena URLs, prompts nem capturas no servidor. Prefira URLs de marketing, docs ou landing onde títulos e CTAs aparecem no HTML inicial.",
        "Respeite direitos autorais e marcas: reconstrua layout e arquitetura de informação para o seu produto ou para aprender. Substitua logos, ativos de marca distintos e claims de marketing literais, salvo permissão.",
      ],
      bullets: [
        "Uma URL pública / uma tela por primeira passagem no Lovable",
        "Ferramenta de destino em **Lovable** para o enquadramento combinar com o builder",
        "Captura de página inteira opcional no mesmo turno de chat quando disponível",
        "Sua própria marca antes de qualquer deploy público",
      ],
    },
    {
      heading:
        "Passo a passo: colar URL → prompt para Lovable → reconstruir",
      paragraphs: [
        "**1. Cole uma URL pública no LinkToPrompt.** Abra [/#tool](/#tool). Use uma página em que o copy crítico esteja no HTML inicial—não um dashboard só de login.",
        "**2. Escolha modo e ferramenta de destino `Lovable`.** Use **Rebuild this web app** para ordem de seções, regiões e CTAs. Use **Copy the design** quando precisar sobretudo de cores, papéis tipográficos e espaçamento. Defina a ferramenta de destino como **Lovable**. Escolha o idioma de saída se necessário.",
        "**3. Copie o Markdown (e a captura).** Edite nomes de produto, corte linhas ruidosas de rodapé/legal e adicione notas de stack (“React + Tailwind”, “apenas dados mock”, “sem auth”). Baixe a captura de página inteira quando aparecer. Se a captura falhar, continue só com texto.",
        "**4. Cole no Lovable.** Coloque o Markdown limpo no chat do Lovable como primeira mensagem. Opcionalmente anexe a captura do LinkToPrompt no **mesmo** turno. Peça ao Lovable para listar as seções que vai construir antes de escrever código e confirme.",
        "**5. Itere seção por seção.** Reconstrua navbar, depois hero, depois faixas de preços ou dashboard. Responda só com desvios—“O rótulo do CTA principal bate com o prompt”, “O grid de features tem três cards, não quatro”—em vez de reescrever o brief inteiro.",
        "**6. Mantenha regras duráveis no Lovable Knowledge (quando disponível).** Guarde padrões de stack, não objetivos e regras do tipo “não inventar depoimentos ou métricas” no Knowledge do projeto para turnos seguintes alinhados sem colar de novo toda a exportação.",
      ],
      bullets: [
        "Markdown editado supera um colar de chat único que você não reutiliza",
        "Captura opcional; texto é o entregável principal",
        "Uma faixa por iteração quando a primeira passagem em tela cheia desvia",
        "Checagens de aceitação ligadas a strings do prompt",
      ],
    },
    {
      heading: "Dicas de prompting seção por seção para Lovable",
      paragraphs: [
        "Comece com um objetivo de uma linha, depois o bloco Rebuild (e opcionalmente Design) do LinkToPrompt. Exemplo: “Reconstrua esta única tela de marketing como demo com dados mock. React + Tailwind. Sem auth. Não invente depoimentos, métricas ou prêmios.”",
        "Quando o Lovable derivar para grids genéricos de cards, cole só a seção desalinhada e cite critérios de aceitação—“Nav tem cinco itens listados na seção rebuild”, “H1 bate com a string do prompt”. Estrutura primeiro; espaçamento e cor depois contra a captura.",
        "Para páginas de loja ou coleção, prefira a checklist de vitrine em [Reconstruir uma loja online com Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Para handoff ao App Router após prévia Lovable, veja [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt). Para condições de parada e não objetivos, veja [Engenharia de prompts para ferramentas de código com IA](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "Lovable Knowledge e dicas de contexto",
      paragraphs: [
        "Trate o Lovable Knowledge (ou instruções persistentes do projeto) como o lugar de **restrições duráveis**: stack, regras de mock data, voz da marca e “nunca inventar prova social”. Mantenha a exportação LinkToPrompt **específica da página** no chat (ou arquivo fixado) para o Knowledge ficar curto e reutilizável entre telas.",
        "Ao iniciar uma segunda tela do mesmo produto, gere um brief novo do LinkToPrompt para essa URL e reutilize as mesmas regras de Knowledge. Não peça ao Lovable para “lembrar” URL de concorrente—cole o markdown congelado de novo.",
        "Se depois mover a prévia para um repo seu, o mesmo brief limpo vira o prompt de conversão em [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt). Comparando builders lado a lado? Use [Site para prompt Lovable, Bolt e v0](/blog/website-to-lovable-bolt-v0-prompt).",
      ],
    },
    {
      heading: "Limitações honestas",
      paragraphs: [
        "O LinkToPrompt lê apenas **HTML público**. Páginas com auth, paywalls e URLs localhost ficam fora de escopo. SPAs pesadas em JavaScript podem extrair pouco porque o JS da página não é totalmente executado—prefira URL de marketing ou docs estática ou adicione regiões faltantes manualmente antes de colar no Lovable.",
        "A captura opcional ancora espaçamento e peso visual; nunca é obrigatória para gerar o prompt, e o LinkToPrompt não envia capturas à OpenAI. Sempre substitua logos de terceiros e branding distintivo antes de publicar.",
        "Comparando builders para cascas completas de app/loja? Use [Site para prompt Lovable, Bolt e v0](/blog/website-to-lovable-bolt-v0-prompt). Prefere Base44? Veja [Clonar um site com Base44](/blog/clone-website-with-base44). Prefere caminho dedicado ao v0? Veja [Clonar um site com v0](/blog/clone-website-with-v0). Comece de novo em [a ferramenta da página inicial](/#tool) ou navegue o [Blog](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "Como clono um site com Lovable usando uma URL?",
      answer:
        "Cole uma URL pública no LinkToPrompt, escolha Rebuild ou Copy the design, defina a ferramenta de destino como Lovable, copie o prompt Markdown (e a captura de página inteira opcional), cole no Lovable e itere seção por seção com respostas em checklist.",
    },
    {
      question: "O que é um lovable.dev website clone prompt?",
      answer:
        "É um brief Markdown pronto para IA—estrutura, rótulos e pistas de layout do HTML público—opcionalmente com captura de página inteira. Você cola esse brief congelado no Lovable em vez de esperar que o modelo navegue o site ao vivo no chat.",
    },
    {
      question: "Devo usar Rebuild ou Copy the design para Lovable?",
      answer:
        "Use Rebuild para ordem de seções, regiões e CTAs. Use Copy the design para cores, tipografia e espaçamento. Muitos fluxos usam os dois e mesclam as seções antes de colar no Lovable.",
    },
    {
      question: "Preciso anexar a captura de página inteira no Lovable?",
      answer:
        "Não. O prompt de texto é gerado só do HTML público. Anexar a captura no mesmo turno de chat do Lovable ajuda a fidelidade de layout quando a captura funciona. Se a imagem não estiver disponível, continue com o prompt de texto.",
    },
    {
      question:
        "Como usar Lovable Knowledge com uma exportação do LinkToPrompt?",
      answer:
        "Coloque regras duráveis no Knowledge (stack, mock data, sem depoimentos inventados). Mantenha o markdown específico da página do LinkToPrompt no chat para cada tela continuar fundamentada sem inflar o Knowledge.",
    },
    {
      question:
        "Funciona em SPA pesada em JavaScript ou página com auth?",
      answer:
        "O LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, então SPAs podem extrair pouco. Páginas com auth ficam fora de escopo. Prefira URL pública de marketing ou docs ou adicione regiões faltantes manualmente.",
    },
    {
      question:
        "É o mesmo que o guia de comparação Bolt / Lovable / v0?",
      answer:
        "Não. Esse guia compara Bolt, Lovable e v0 para apps e lojas. Este artigo é um fluxo dedicado ao Lovable: LinkToPrompt → prompt Lovable (+ captura) → iteração por seções → handoff opcional para Next.js.",
    },
  ],
};

export default translation;