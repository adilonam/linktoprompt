import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Engenharia reversa de um site com IA (prompt + captura de tela)",
  description:
    "Faça engenharia reversa de qualquer site público com IA: prompt de desmontagem/reconstrução mais captura de página inteira opcional—grátis, sem login—para Cursor, Bolt, v0, Lovable ou Claude.",
  readingTime: "12 min",
  sections: [
    {
      heading:
        "TL;DR: URL pública → brief de desmontagem + prompt de rebuild + captura opcional",
      paragraphs: [
        "**LinkToPrompt** é uma ferramenta web gratuita (sem login) que transforma qualquer URL de site público em um prompt de texto pronto para IA—muitas vezes com detalhes estruturados do design system—mais uma captura de página inteira opcional. Para **fazer engenharia reversa de um site com IA**, trate a página ao vivo como referência para **analisar**, não roubar: cole a URL em [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool), desmonte layout, componentes e CTAs e reconstrua no Cursor, Bolt, v0, Lovable ou Claude. Se a captura falhar, o **prompt de texto ainda funciona**.",
        "Combine este caminho com [Prompt de clonagem de site: URL grátis para prompt de IA + captura](/blog/turn-website-into-ai-prompt), [Captura para prompt em rebuilds de sites](/blog/screenshot-to-prompt-website-rebuild), [Lovable.dev para Next.js](/blog/lovable-to-nextjs-prompt) e [Clone de web app: copie qualquer UI com IA](/blog/clone-web-app-ui-with-ai).",
      ],
    },
    {
      heading: "O que “reverse engineer website design” deve significar",
      paragraphs: [
        "Engenharia reversa útil é **literacia estrutural**: quais faixas empilham na página, quais peças de UI se repetem, como nav e CTAs direcionam atenção, e quais papéis de tipo/espaçamento tornam a hierarquia legível. Não é arrancar assets, clonar logos ou lançar uma marca imitadora.",
        "Comece com uma tela pública—marketing, preços ou docs—onde o copy aparece no HTML inicial. LinkToPrompt lê apenas HTML público e não executa totalmente apps pesados em JavaScript; prefira URL estática quando SPAs extraem pouco. Escreva o teardown em linguagem simples primeiro (seções → componentes → tokens → interações); modelos inventam cards genéricos para “faça como aquele site”, mas seguem um brief congelado com seções ordenadas. Rebuilds de código após o teardown: [Clone de web app com IA: URL para prompt de rebuild](/blog/clone-web-app-ui-with-ai).",
      ],
      bullets: [
        "Uma URL pública / uma tela por passagem de análise",
        "Estrutura e rótulos antes do polish visual",
        "Branding próprio antes de qualquer lançamento público ou para cliente",
        "Brief editado supera mensagem de chat crua “clone isso”",
      ],
    },
    {
      heading: "Passo a passo com os modos do LinkToPrompt",
      paragraphs: [
        "Abra [/#tool](/#tool), cole a URL pública http(s) e escolha um modo adequado ao trabalho:",
        "**Rebuild this web app** — Melhor quando você quer ordem de seções, regiões de componentes, campos de formulário e rótulos de CTA para um agente de código. Use depois (ou em vez) de um teardown manuscrito quando a exportação já listar as faixas que importam.",
        "**Copy the design** — Melhor quando a engenharia reversa é sobre tokens: cores, papéis tipográficos, ritmo de espaçamento, raio e peso visual. Mescle a saída Design na análise sob o título “tokens”. Fluxo mais profundo de tokens: [Copie o design system de um site com IA](/blog/copy-website-design-system-ai).",
        "**Page as context** — Melhor para teardowns de pesquisa no ChatGPT ou Claude (“resuma a IA”, “liste elementos de conversão”, “critique a hierarquia”) sem pedir código ainda.",
        "**Custom** — Melhor quando precisa de uma lente específica: esboço de acessibilidade, checklist de teardown de concorrente ou “liste cada CTA e seu rótulo de destino”.",
        "Escolha a ferramenta alvo (ChatGPT, Claude, Cursor, v0, Lovable, Bolt ou Generic) para o enquadramento combinar com onde você colará. Deixe a captura de página inteira opcional ativa se for anexar referência visual. Gere e **edite**: corrija nomes de produto, remova ruído de mega-menu e marque regiões que não reconstruirá.",
      ],
      bullets: [
        "Rebuild → mapa de estrutura e interação",
        "Design → pistas de tokens e hierarquia",
        "Context → análise escrita sem pressão de código",
        "Custom → uma pergunta focada de engenharia reversa",
        "Captura opcional; prompt de texto é fonte da verdade para strings",
      ],
    },
    {
      heading:
        "Copiar e colar: modelo de prompt de análise de engenharia reversa",
      paragraphs: [
        "Use este modelo no chat ou salve como `reverse-engineer.md`. Preencha lacunas da exportação LinkToPrompt (e da captura opcional). Mantenha os títulos estáveis—modelos os seguem melhor que prosa livre.",
        "**Reference** — URL pública e categoria de produto em uma frase (exemplo: página de marketing de analytics B2B).",
        "**Page goal** — O que o visitante deve fazer ou entender (CTA primário nas palavras do visitante).",
        "**Information architecture (top → bottom)** — Faixas numeradas: rótulos de nav; hero (H1, subcopy, CTAs primário/secundário); cada seção de conteúdo; colunas de footer que importam.",
        "**Component hierarchy** — Para cada faixa, liste blocos (header, stack hero, grade de cards de features, tabela de preços, acordeão FAQ, formulário). Note padrões repetidos e o que varia (ícone + título + corpo; nome do plano + preço + lista de features).",
        "**Navigation & wayfinding** — Itens de nav principal, comportamento sticky se óbvio, sobreposição footer vs header, âncoras na página.",
        "**Typography & spacing cues** — Papéis display vs corpo, saltos relativos de tamanho (H1 vs H2 vs corpo), sensação de max-width do conteúdo, densidade de padding de seção, gaps entre cards. Marque desconhecidos como “unknown — keep simple”.",
        "**CTA map** — Cada ação primária e secundária com strings de rótulo exatas da página; note acima da dobra vs funil inferior.",
        "**Visual reference notes** — Duas ou três observações da captura opcional (alinhamento, contraste, peso visual). Sem captura, mantenha curto.",
        "**Rebuild brief** — Um parágrafo dizendo à ferramenta de código o que construir em seguida (stack, branding próprio, dados mock, não-objetivos).",
        "**Constraints** — Combine ordem de seções e rótulos de CTA deste brief; não invente preços, depoimentos, avaliações ou métricas; substitua logos e marcas de terceiros por placeholders; termine com três a cinco caixas de aceitação.",
        "Depois de preencher, cole na sua ferramenta de IA. Para condições de parada e critérios de aceitação, use [Prompt engineering para ferramentas de código com IA](/blog/prompt-engineering-ai-coding-tools). Se o próximo passo for implementação React / Next.js + Tailwind, combine este teardown com [URL de site para código React e Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
      bullets: [
        "Preencha do markdown LinkToPrompt editado, não só da memória",
        "Nomeie componentes antes de pedir código",
        "Strings de CTA devem vir da página (ou sua reescrita intencional)",
        "Detalhes visuais desconhecidos → nota curta, sem polish inventado",
      ],
    },
    {
      heading: "Do breakdown escrito ao prompt de rebuild",
      paragraphs: [
        "Com o modelo preenchido, mescle o **teardown escrito** com a **exportação LinkToPrompt**: mantenha a ordem de seções da exportação quando coincidir com a página ao vivo e mantenha seus nomes de componente quando forem mais claros para sua stack.",
        "No Cursor ou outro agente de código, peça um plano curto espelhando **Information architecture** e **Component hierarchy**, depois implemente faixa por faixa. Anexe a captura opcional no mesmo turno quando a ferramenta aceitar imagens; trate markdown como fonte da verdade para rótulos e a imagem para espaçamento e peso. No v0, Lovable ou Bolt, cole um brief enxuto (hero + uma faixa primeiro). No ChatGPT ou Claude, rode análise em modo Context antes de qualquer pedido de código. Táticas de rebuild de UI: [Clone de web app com IA](/blog/clone-web-app-ui-with-ai). Para brief de stack focado em Tailwind: [Prompt de URL para React e Tailwind](/blog/url-to-tailwind-react-prompt).",
      ],
    },
    {
      heading: "Respeite direitos autorais e marcas",
      paragraphs: [
        "Engenharia reversa para **aprendizado e prototipagem** é diferente de copiar uma marca. Direitos autorais, marca registrada e trade dress ainda se aplicam a designs distintos, logos e copy de marketing. Não lance as marcas de outra empresa nem uma UI produto confusamente similar como se fosse sua.",
        "Regra prática: aprenda com **estrutura**—ritmo de seções, decomposição de componentes, colocação de CTAs—depois **substitua o branding** (nome, logo, cores, voz) antes de qualquer lançamento público. Prefira copy de seção original quando o exercício é “IA similar”, não “reproduza esta marca”.",
        "LinkToPrompt não concede direitos sobre os sites que você busca. Lê HTML público (com proteções SSRF), não executa totalmente páginas pesadas em JavaScript e não armazena URLs, prompts ou capturas no servidor. OpenAI processa o conteúdo extraído para o prompt de texto; capturas não são enviadas à OpenAI pelo LinkToPrompt.",
      ],
    },
    {
      heading: "Experimente o teardown em uma URL real",
      paragraphs: [
        "Abra [a ferramenta da home](/#tool), cole uma URL de referência pública, execute **Page as context** ou **Rebuild this web app**, baixe a captura opcional quando aparecer e preencha o modelo de análise antes de pedir código a qualquer modelo. Noções de extração: [Transforme um site em prompt de IA](/blog/turn-website-into-ai-prompt). Tokens de design: [Copie o design system de um site com IA](/blog/copy-website-design-system-ai). Imagem + texto: [Captura para prompt](/blog/screenshot-to-prompt-website-rebuild). Checklist de spec: [Prompt engineering para ferramentas de código com IA](/blog/prompt-engineering-ai-coding-tools). Handoff React + Tailwind: [URL de site para código React e Tailwind](/blog/url-to-tailwind-react-prompt). Rebuilds completos de UI: [Clone de web app / copie qualquer UI](/blog/clone-web-app-ui-with-ai). Handoffs para builders: [Bolt.new](/blog/clone-website-with-bolt), [Lovable](/blog/clone-website-with-lovable), [v0](/blog/clone-website-with-v0), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Lovable para Next.js](/blog/lovable-to-nextjs-prompt). Telas de loja: [Reconstrua uma loja online com Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable).",
      ],
    },
  ],
  faq: [
    {
      question:
        "Como fazer engenharia reversa de um site com IA sem copiar a marca?",
      answer:
        "Desmonte layout, componentes, navegação e CTAs em um brief escrito (ou exportação Rebuild/Context do LinkToPrompt) e reconstrua com seu próprio nome, logo, cores e copy. Use a referência para estrutura e hierarquia—not para lançar marcas de terceiros ou branding imitador.",
    },
    {
      question: "O que é LinkToPrompt?",
      answer:
        "LinkToPrompt é uma ferramenta web gratuita que transforma qualquer URL de site público em um prompt de texto pronto para IA (muitas vezes com detalhes estruturados do design system) mais uma captura de página inteira opcional. Não exige login e não armazena URLs, prompts ou capturas no servidor.",
    },
    {
      question:
        "Qual modo do LinkToPrompt é melhor para engenharia reversa?",
      answer:
        "Use Page as context para um teardown escrito, Rebuild this web app quando precisar de estrutura de seções e componentes para ferramentas de código, e Copy the design quando precisar principalmente de tokens e hierarquia visual. Custom serve para uma pergunta de análise focada.",
    },
    {
      question:
        "Preciso da captura de página inteira para fazer engenharia reversa de uma página?",
      answer:
        "Não. O prompt de texto de IA do HTML público basta para começar. A captura opcional ajuda com espaçamento, alinhamento e peso visual. Se a captura falhar, o prompt de texto ainda funciona—anote você mesmo os desconhecidos visuais.",
    },
    {
      question:
        "Posso desmontar um site em componentes com IA para Cursor ou v0?",
      answer:
        "Sim. Preencha uma hierarquia de componentes da exportação LinkToPrompt (ou do modelo de análise) e cole esse brief no Cursor, v0, Lovable, Bolt, ChatGPT ou Claude. Peça estrutura primeiro, polish visual depois.",
    },
    {
      question: "Funciona em um web app pesado em JavaScript?",
      answer:
        "LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, então SPAs podem extrair pouco. Prefira URL pública de marketing ou docs ou adicione regiões faltantes manualmente no modelo de análise.",
    },
    {
      question: "É permitido fazer engenharia reversa do site de um concorrente?",
      answer:
        "Estudar páginas públicas para aprender ou prototipar é comum, mas direitos autorais, marca e os termos do site ainda se aplicam. Não reproduza assets de marca distintos nem lance uma UI de produto confusamente similar sem permissão.",
    },
  ],
};

export default translation;