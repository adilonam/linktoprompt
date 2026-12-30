import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Prompt para clonar site com Claude Artifacts (+ captura)",
  "description": "Prompt para clonar um site para Claude Artifacts: cole um URL público no LinkToPrompt para obter texto de IA e captura de ecrã de página inteira opcional.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: o que é um prompt para clonar um site para Claude Artifacts?",
      "paragraphs": [
        "**TL;DR —** Um **prompt para clonar um site** (ou **prompt para clonar uma página**) é um briefing estruturado que fixa a ordem das secções, CTAs e sinais de design de uma página pública para que uma ferramenta de IA reconstrua **um ecrã** para o seu produto. Para **Claude Artifacts**, cole um URL público em [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), gere um prompt de texto pronto para IA mais uma **captura de ecrã de página inteira opcional**, edite stack/não-objectivos e cole num chat Claude que possa abrir um Artifact. Grátis, sem login. Se a captura falhar, **o prompt de texto continua a funcionar**.",
        "Este guia é a **passagem URL → Claude Artifacts**. Agentes de repositório que editam ficheiros no local são diferentes: [Claude Code](/blog/clone-website-with-claude-code), [Cursor](/blog/clone-website-with-cursor). Esqueleto reutilizável para preencher (não específico de Artifacts): [Modelo de prompt para clonar aplicação web](/blog/web-app-clone-prompt-template). Colagem em construtores para v0/Lovable/Bolt: [Site para Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt)."
      ]
    },
    {
      "heading": "Por que um prompt de clonagem congelado vence «clone este site» no Claude?",
      "paragraphs": [
        "Um pedido simples «clone este site» mais um URL muitas vezes faz o Claude adivinhar rótulos, inventar cartões ou esperar por navegação que pode não devolver o HTML esperado. Um **prompt de clonagem** do LinkToPrompt fixa o que o **HTML público** realmente mostra—rótulos de nav, ordem dos títulos, verbos dos botões—para o Artifact corresponder à estrutura em vez de inventar uma landing genérica.",
        "O LinkToPrompt obtém HTML público (com verificações SSRF), molda um briefing pronto para IA com OpenAI e pode mostrar uma captura de página inteira opcional junto ao texto. A captura é **para si**, para anexar no Claude quando o chat aceitar imagens; o LinkToPrompt **não** envia capturas para a OpenAI. A geração do prompt não espera pelo sucesso da captura.",
        "Limites honestos: SPAs com muito JavaScript podem extrair-se de forma escassa; URLs só de login e localhost estão fora de âmbito; URLs, prompts e capturas não são armazenados no servidor. Fluxo do produto: [Como funciona](/how-it-works)."
      ],
      "bullets": [
        "Markdown editado = fonte de verdade para rótulos e ordem das secções",
        "Captura de página inteira opcional = espaçamento e peso visual",
        "Um ecrã público por primeira passagem de Artifact",
        "O prompt de texto funciona se a captura falhar"
      ]
    },
    {
      "heading": "Como gerar um prompt para clonar um site no LinkToPrompt?",
      "paragraphs": [
        "1. Abra [LinkToPrompt](https://www.linktoprompt.com/en#tool)—sem conta.",
        "2. Cole um URL http(s) **público** onde a estrutura apareça no HTML inicial (páginas de marketing e documentação costumam funcionar melhor que shells pesados no cliente).",
        "3. Escolha **Rebuild this web app** para regiões e CTAs; adicione **Copy the design** quando precisar de papéis de cor/tipo/espaçamento. Alvo **Claude** ou **generic**.",
        "4. Mantenha a captura opcional ligada se planeia anexar imagem no Claude.",
        "5. Gere e edite: nome do produto, verbos do CTA principal, stack («React de ficheiro único + Tailwind para um Artifact» ou a stack Artifact preferida) e não-objectivos («sem auth, apenas dados simulados, sem estatísticas ou testemunhos inventados»).",
        "6. Copie o markdown limpo. Descarregue a captura quando aparecer."
      ]
    },
    {
      "heading": "Como colar o prompt de clonagem no Claude Artifacts?",
      "paragraphs": [
        "Inicie um chat Claude que possa criar um **Artifact** (painel de pré-visualização interativo). Coloque **instruções primeiro**, depois o markdown do LinkToPrompt sob um título claro como `## Reference spec`. Peça ao Claude para abrir um único Artifact para **um ecrã**—não uma app multi-rota na primeira passagem.",
        "Quando o chat aceitar imagens, anexe a captura de página inteira no **mesmo turno** que o primeiro pedido de construção. Diga ao Claude: o markdown manda nas cadeias e ordem das secções; a imagem manda no espaçamento e peso visual. Se faltar a imagem, continue com texto e note as incógnitas visuais.",
        "Seguimentos devem ser cirúrgicos—«corresponder à cadeia H1 na spec», «apertar o espaço do hero para coincidir com a captura»—não «refazer a página toda». Quando ultrapassar Artifacts e precisar de um repositório, leve o mesmo briefing para [Cursor](/blog/clone-website-with-cursor) ou [Claude Code](/blog/clone-website-with-claude-code)."
      ],
      "bullets": [
        "Instruções + não-objectivos acima da exportação colada",
        "Um Artifact = um ecrã (ou uma faixa principal)",
        "Anexar captura quando disponível; não bloquear por ela",
        "Verificações de aceitação ligadas aos rótulos do prompt"
      ]
    },
    {
      "heading": "O que deve constar em cada prompt para clonar um site (checklist pronta a copiar)?",
      "paragraphs": [
        "**Objetivo** — Uma frase: que ecrã está a reconstruir e porquê (exemplo: reconstruir a página pública de preços como demo Artifact estática com dados simulados para o meu produto).",
        "**Páginas / secções (por ordem)** — Lista numerada da exportação LinkToPrompt limpa: rótulos header/nav; hero (título, subcópia, CTAs); cada faixa de conteúdo; colunas de rodapé relevantes.",
        "**Layout e stack** — Viewport alvo, largura de conteúdo e a stack compatível com Artifact (por exemplo um componente React único com classes Tailwind). Nomeie não-objectivos ao lado.",
        "**Tokens de design** — Papéis hex primário/acento, papéis tipográficos, notas de raio do modo Design ou da sua marca—não roxos inventados por defeito.",
        "**Restrições** — Corresponder ordem das secções e rótulos CTA deste briefing; não inventar preços, testemunhos, avaliações ou métricas; apenas o seu branding; terminar com três a cinco caixas de aceitação.",
        "Precisa de um esqueleto mais longo com títulos de interações? Use [Modelo de prompt para clonar aplicação web](/blog/web-app-clone-prompt-template). Condições de paragem: [Engenharia de prompts para ferramentas de codificação com IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Como se comparam Claude Artifacts com v0, Lovable, Bolt e Cursor?",
      "paragraphs": [
        "O **prompt para clonar um site** do LinkToPrompt é partilhado. O que muda é **onde cola e o que pede a seguir**. A tabela lista apenas factos de processo—sem rankings nem taxas de sucesso inventadas."
      ],
      "table": {
        "headers": [
          "Ferramenta",
          "O que colar primeiro",
          "Hábito de captura",
          "Primeiro pedido de seguimento"
        ],
        "rows": [
          [
            "Claude Artifacts",
            "Stack + não-objectivos + bloco Rebuild cortado; pedir um Artifact",
            "Anexar quando o chat suportar imagens",
            "Um ecrã; polir rótulos antes de alargar o âmbito"
          ],
          [
            "v0",
            "Linha de stack curta + faixas cortadas (hero → prova → CTA)",
            "Anexar quando disponível",
            "Um ecrã de landing; exportar para a sua app depois"
          ],
          [
            "Lovable / Bolt",
            "Linguagem de produto + mapa de secções; desativar modelos auth/db não usados",
            "Anexar quando disponível; só texto também serve",
            "Página de marketing única; apenas dados simulados"
          ],
          [
            "Cursor",
            "Guardar `references/page-spec.md` (+ PNG) e @-mencionar ambos",
            "Normativo para espaçamento; markdown para cadeias",
            "Mapear faixas para ficheiros; planear depois implementar"
          ]
        ]
      }
    },
    {
      "heading": "Que guias relacionados deve ler a seguir?",
      "paragraphs": [
        "Claude no terminal/repositório: [Clonar um site com Claude Code](/blog/clone-website-with-claude-code). Análise em chat sem Artifact: [Site para prompt ChatGPT e Claude](/blog/website-to-prompt-chatgpt-claude). Clone de UI multi-ferramenta: [Clonar app web: copiar qualquer UI com IA](/blog/clone-web-app-ui-with-ai). Só uma faixa: [Copiar qualquer UI](/blog/copy-ui-section-from-website-ai).",
        "Comece a gerar em [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool). Mais no [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "O que é um prompt para clonar um site (ou prompt para clonar uma página)?",
      "answer": "É um briefing estruturado—normalmente iniciado a partir de um URL público via LinkToPrompt—que fixa ordem das secções, CTAs e sinais de design para que uma ferramenta de IA reconstrua um ecrã para o seu produto. Para Claude Artifacts, cola esse briefing num chat Claude e pede uma pré-visualização de um único Artifact."
    },
    {
      "question": "Como faço um prompt de clonagem para Claude Artifacts?",
      "answer": "Cole um URL público no LinkToPrompt, gere um prompt Rebuild (e Design opcional) mais captura de página inteira opcional, edite stack e não-objectivos, depois cole num chat Claude que possa abrir um Artifact. Anexe a captura quando o chat aceitar imagens. Se a captura falhar, continue com o prompt de texto."
    },
    {
      "question": "É o mesmo que Claude Code ou o modelo de clone de app web?",
      "answer": "Não. Este guia é o caminho de colagem URL → Claude Artifacts. O Claude Code edita ficheiros num repositório. O modelo de prompt para clonar aplicação web é um esqueleto reutilizável utilizável em várias ferramentas, incluindo Artifacts."
    },
    {
      "question": "O LinkToPrompt dá tanto um prompt de clonagem como uma captura?",
      "answer": "Sim. Cada execução produz um prompt de texto pronto para IA a partir de HTML público. Uma captura de página inteira é opcional e aparece junto ao prompt quando a captura tem sucesso. Se a captura falhar, o prompt de texto de clonagem continua a funcionar."
    },
    {
      "question": "Posso usar o mesmo prompt para clonar um site em v0, Lovable, Bolt e Cursor?",
      "answer": "Sim. Comece pela mesma exportação LinkToPrompt e ajuste a colagem: um Artifact para Claude, blocos cortados para v0/Lovable/Bolt ou menções @ de markdown no repositório para Cursor. Mantenha os mesmos não-objectivos em todas as ferramentas."
    },
    {
      "question": "Funcionará num site com muito JavaScript?",
      "answer": "O LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, por isso SPAs podem extrair-se de forma escassa. Prefira um URL público mais estático ou cole manualmente rótulos em falta antes de pedir ao Claude Artifacts."
    },
    {
      "question": "É aceitável publicar o branding de outro site a partir do prompt de clonagem?",
      "answer": "Não. Use o fluxo para reconstruir layout e estrutura para o seu projeto ou para aprender. Substitua logótipos, marcas e ativos de marca distintivos salvo permissão."
    }
  ]
};

export default translation;