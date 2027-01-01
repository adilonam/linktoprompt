import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Clone um site com Bolt.new (+ captura)",
  "description": "Clone um site com Bolt.new: cole uma URL pública no LinkToPrompt para um prompt Markdown pronto para Bolt + captura de página inteira opcional e reconstrua no bolt.new.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "Resposta curta: URL → prompt Bolt.new (+ captura)",
      "paragraphs": [
        "Para **clonar um site com Bolt.new**, cole um URL público no [LinkToPrompt](https://www.linktoprompt.com/) (ou [a ferramenta da página inicial](/#tool)), escolha o modo **Reconstruir este aplicativo web** ou **Copiar o design**, defina a ferramenta de destino como **Bolt** e copie o prompt Markdown pronto para IA. Cole esse briefing no Bolt.new e, opcionalmente, anexe a captura de página inteira do LinkToPrompt no mesmo turno do chat para fidelidade de layout. Itere seção por seção (cabeçalho/navegação, hero, recursos, preços ou grade da loja, rodapé) e refine com respostas em checklist—não pedidos vagos do tipo «deixe mais parecido».",
        "Uma mensagem crua «clone este site no Bolt» deixa o modelo adivinhando rótulos e hierarquia. Um briefing congelado **website to prompt** / **bolt.new website clone prompt** fixa o que o HTML público realmente mostra. O LinkToPrompt **não** envia capturas para a OpenAI; se a captura falhar, **o prompt de texto ainda funciona**.",
        "Este guia é **específico do Bolt.new**. Para comparação lado a lado de construtores (Bolt, Lovable e v0), veja [Transforme qualquer site em prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Para shells de loja, veja [Reconstruir uma loja online com Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Guias irmãos: [Clonar um site com Lovable](/blog/clone-website-with-lovable) e [Clonar um site com v0](/blog/clone-website-with-v0). Fundamentos de extração: [Transforme um site em prompt de IA](/blog/turn-website-into-ai-prompt). Explore mais no [Blog](/blog). Guia irmão Bolt: [Bolt.new para Next.js](/blog/bolt-to-nextjs-prompt)."
      ]
    },
    {
      "heading": "Por que um fluxo dedicado no Bolt.new supera um vago «clone este URL»",
      "paragraphs": [
        "O Bolt.new é forte em estruturar shells completos de app e landing a partir de um briefing com cara de produto. Ele não rastreia com confiabilidade um concorrente ao vivo no meio do chat. Entregar uma exportação do LinkToPrompt—estrutura, textos de CTA e imagem de página inteira opcional—transforma «faça algo assim» em um briefing de reconstrução fundamentado.",
        "O LinkToPrompt busca **HTML público**, monta o prompt de texto com a OpenAI e pode exibir captura de página inteira pela API de screenshot. Não executa totalmente SPAs pesadas em JavaScript; não armazena URLs, prompts ou capturas no servidor. Prefira URLs de marketing, documentação, landing ou loja pública onde títulos e CTAs apareçam no HTML inicial.",
        "Respeite direitos autorais e marcas: reconstrua layout e arquitetura da informação para seu próprio produto ou para aprender. Substitua logos, ativos de marca distintos e afirmações de marketing literais salvo permissão."
      ],
      "bullets": [
        "Um URL público / uma tela por primeira passagem no Bolt",
        "Ferramenta de destino em **Bolt** para o enquadramento combinar com o construtor",
        "Captura de página inteira opcional anexada no mesmo turno do chat quando disponível",
        "Marca própria antes de qualquer deploy público"
      ]
    },
    {
      "heading": "Passo a passo: colar URL → prompt Bolt → reconstruir",
      "paragraphs": [
        "**1. Cole um URL público no LinkToPrompt.** Abra [/#tool](/#tool). Use uma página em que o copy crítico esteja no HTML inicial—not um painel só com login.",
        "**2. Escolha modo e ferramenta de destino `Bolt`.** **Reconstruir este aplicativo web** para ordem de seções, regiões e CTAs. **Copiar o design** quando você precisa sobretudo de cores, papéis tipográficos e espaçamento. Ferramenta de destino **Bolt**. Idioma de saída se necessário.",
        "**3. Copie o Markdown (e a captura).** Edite nomes de produto, corte linhas barulhentas de rodapé/legal, adicione notas de stack («React + Tailwind», «apenas dados mock», «sem auth»). Baixe a captura de página inteira quando aparecer. Se a captura falhar, continue só com texto.",
        "**4. Cole no Bolt.new.** Coloque o Markdown limpo como primeira mensagem no chat do construtor do Bolt. Opcionalmente anexe a captura do LinkToPrompt no **mesmo** turno. Peça ao Bolt para listar as seções que construirá antes de escrever código e confirme.",
        "**5. Itere seção por seção.** Reconstrua cabeçalho/nav, depois hero, recursos, preços ou grade de produtos/loja, depois rodapé. Responda só com divergências—«O rótulo do CTA principal coincide com o prompt», «A grade de recursos tem três cards, não quatro»—em vez de reescrever todo o briefing.",
        "**6. Mantenha restrições duráveis nos follow-ups.** Reafirme padrões de stack, não objetivos e «não invente depoimentos ou métricas» quando o fio desviar. Para uma segunda tela do mesmo produto, gere um novo briefing LinkToPrompt para esse URL em vez de pedir ao Bolt para «lembrar» um link concorrente."
      ],
      "bullets": [
        "Markdown editado supera um colar único de chat que não dá para reutilizar",
        "Captura opcional; o texto é o entregável principal",
        "Uma faixa por iteração quando a primeira passagem em tela cheia desvia",
        "Checagens de aceitação ligadas a strings do prompt"
      ]
    },
    {
      "heading": "Checklist prática de prompt para Bolt.new",
      "paragraphs": [
        "Comece com um objetivo de uma linha, depois o bloco Rebuild (e opcional Design) do LinkToPrompt. Exemplo: «Reconstrua esta única tela de marketing como demo com dados mock. React + Tailwind. Sem auth. Não invente depoimentos, métricas ou prêmios.»",
        "Modele a colagem como um **briefing de produto** que o Bolt segue bem: nome da tela, trabalho do usuário, campos e ações principais. Antepõe stack e não objetivos, depois o corpo LinkToPrompt limpo. Coloque tokens de design no topo se também rodou Copiar o design.",
        "Quando o Bolt deriva para grades genéricas de cards, cole só a seção desalinhada e cite critérios de aceitação—«A nav tem cinco itens listados na seção rebuild», «O H1 coincide com a string do prompt». Estrutura primeiro; espaçamento e cor depois contra a captura.",
        "Para páginas de loja ou coleção, prefira o checklist de storefront em [Reconstruir uma loja online com Bolt ou Lovable](/blog/rebuild-online-store-bolt-lovable). Para condições de parada e não objetivos, veja [Engenharia de prompt para ferramentas de codificação com IA](/blog/prompt-engineering-ai-coding-tools). Comparar construtores? [Site para prompt Lovable, Bolt e v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ],
      "bullets": [
        "Objetivo + stack + não objetivos acima da exportação LinkToPrompt",
        "Strings exatas de CTA do prompt—sem copy de marketing inventada",
        "Captura para espaçamento/peso; markdown para rótulos e ordem",
        "Respostas checklist superam «deixe mais premium»"
      ]
    },
    {
      "heading": "Limitações honestas",
      "paragraphs": [
        "O LinkToPrompt lê **apenas HTML público**. Páginas com auth, paywalls e URLs localhost ficam fora do escopo. SPAs pesadas em JavaScript podem extrair pouco porque o JS da página não é totalmente executado—prefira um URL estático de marketing, docs ou loja pública, ou adicione regiões faltantes manualmente antes de colar no Bolt.",
        "A captura opcional ancora espaçamento e peso visual; nunca é obrigatória para gerar o prompt, e o LinkToPrompt não envia capturas para a OpenAI. Sempre substitua logos de terceiros e branding distintivo antes de publicar.",
        "Comparar construtores para shells completos de app/loja? [Site para prompt Lovable, Bolt e v0](/blog/website-to-lovable-bolt-v0-prompt). Prefere Base44? Veja [Clonar um site com Base44](/blog/clone-website-with-base44). Prefere Lovable ou v0? Veja [Clonar um site com Lovable](/blog/clone-website-with-lovable) ou [Clonar um site com v0](/blog/clone-website-with-v0). Comece de novo em [a ferramenta da página inicial](/#tool) ou no [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Como clono um site com Bolt.new usando um URL?",
      "answer": "Cole um URL público no LinkToPrompt, escolha Reconstruir ou Copiar o design, defina a ferramenta de destino como Bolt, copie o prompt Markdown (e a captura de página inteira opcional), cole no Bolt.new e itere seção por seção com respostas em checklist."
    },
    {
      "question": "O que é um bolt.new website clone prompt?",
      "answer": "É um briefing Markdown pronto para IA—estrutura, rótulos e pistas de layout do HTML público—opcionalmente com captura de página inteira. Você cola esse briefing congelado no Bolt.new em vez de esperar que o modelo navegue o site ao vivo no meio do chat."
    },
    {
      "question": "Devo usar Reconstruir ou Copiar o design para Bolt?",
      "answer": "Use Reconstruir para ordem de seções, regiões e CTAs. Use Copiar o design para cores, tipografia e espaçamento. Muitos fluxos executam ambos e fundem as seções antes de colar no Bolt.new."
    },
    {
      "question": "Preciso anexar a captura de página inteira no Bolt.new?",
      "answer": "Não. O prompt de texto é gerado só do HTML público. Anexar a captura no mesmo turno do chat Bolt ajuda a fidelidade de layout quando a captura funciona. Se a imagem não estiver disponível, continue com o prompt de texto."
    },
    {
      "question": "Posso usar isso para um Bolt.new / Lovable AI shop builder prompt?",
      "answer": "Sim para uma única página pública de loja, coleção ou produto. Ferramenta de destino Bolt, modo Reconstruir, apenas produtos mock, sem checkout ao vivo. Para checklist focado em loja, veja o guia de loja online linkado neste artigo."
    },
    {
      "question": "Funciona em SPA pesada em JavaScript ou página com auth?",
      "answer": "O LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, então SPAs podem extrair pouco. Páginas com auth ficam fora do escopo. Prefira um URL público de marketing, docs ou loja, ou adicione regiões faltantes manualmente."
    },
    {
      "question": "É o mesmo que o guia de comparação Bolt / Lovable / v0?",
      "answer": "Não. Esse guia compara Bolt, Lovable e v0 para apps e lojas. Este artigo é um fluxo dedicado Bolt.new: LinkToPrompt → prompt Bolt (+ captura) → iteração por seções."
    }
  ]
};

export default translation;
