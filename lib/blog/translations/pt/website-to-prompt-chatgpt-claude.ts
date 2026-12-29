import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Gerador de Prompt a partir de Website (ChatGPT & Claude)",
  "description": "Gerador de prompt a partir de website / link para prompt: transforme uma URL pública em um resumo pronto para colar no ChatGPT ou Claude, além de uma captura de tela opcional de página inteira. Gratuito.",
  "readingTime": "10 min",
  "sections": [
    {
      "heading": "TL;DR: o que é um gerador de prompt a partir de website / link para prompt?",
      "paragraphs": [
        "**TL;DR —** Um **gerador de prompt a partir de website** (ou **gerador de link para prompt**) transforma uma URL pública de página em markdown pronto para colar no ChatGPT ou Claude — além de uma captura de tela opcional de página inteira. Use [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool) no modo **Context** (ou Rebuild/Design quando for codificar em seguida). Gratuito, sem login. Se a captura de tela não estiver disponível, o **prompt de texto ainda funciona**. Visão geral da marca: [O que é LinkToPrompt?](/blog/what-is-linktoprompt).",
        "Uma URL simples é apenas uma string; a maioria dos chats não buscará a página para você de forma confiável. Uma exportação limpa do Context é mais fácil de fundamentar: instrua o modelo a citar os títulos das seções e a informar quando faltar informação.",
        "Transferências de código após análise em chat: [Transforme um website em um prompt de IA](/blog/turn-website-into-ai-prompt), [Prompt para clonar app web](/blog/clone-web-app-ui-with-ai), [Prompt para landing page a partir de URL](/blog/landing-page-prompt-from-url), [Miniatura e captura de tela gratuita de homepage](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Como ChatGPT e Claude diferem ao colar uma exportação de website para prompt?",
      "paragraphs": [
        "Ambas as ferramentas consomem a mesma exportação do LinkToPrompt. As diferenças abaixo são **características do processo** — como você cola o texto e se anexa a captura de tela opcional — não rankings de qualidade ou benchmarks inventados."
      ],
      "table": {
        "headers": [
          "Característica",
          "ChatGPT",
          "Claude"
        ],
        "rows": [
          [
            "Colagem do prompt de texto",
            "Instruções primeiro, depois markdown PAGE CONTEXT",
            "Bloco curto de tarefa + tags opcionais estilo XML <page_context>"
          ],
          [
            "Upload opcional da captura de tela",
            "Anexe quando o chat suportar imagens; texto funciona sozinho",
            "Anexe quando o chat suportar imagens; texto funciona sozinho"
          ],
          [
            "Melhor modo inicial do LinkToPrompt",
            "Context para análise; Rebuild/Design antes da codificação",
            "Context para análise; Rebuild/Design antes da codificação"
          ],
          [
            "Hábito de fundamentação",
            "“Cite títulos das seções; informe quando faltar informação”",
            "Mesma regra de fundamentação; delimitadores ajudam comparações multi-seção"
          ]
        ]
      }
    },
    {
      "heading": "Quais são os limites honestos da extração de HTML?",
      "paragraphs": [
        "LinkToPrompt lê HTML acessível publicamente. Ele não faz login em sites, não executa renderização completa do lado do cliente e não retém sua URL ou saída no servidor para consultas posteriores. Essas restrições protegem a privacidade, mas significam que você deve escolher URLs com sabedoria.",
        "Se o markdown extraído parecer uma concha vazia, a página pode depender de pacotes JavaScript para o texto. Tente uma URL de artigo para impressão, um caminho `/docs` ou cole parágrafos faltantes você mesmo abaixo do bloco gerado.",
        "Sempre trate preços, datas e textos legais extraídos como **informações pontuais**. Verifique antes de reutilizar para clientes. Modelos vão elaborar com confiança números desatualizados, a menos que você peça para citar apenas o que aparece no bloco de contexto."
      ],
      "bullets": [
        "Somente páginas públicas — sem dashboards autenticados",
        "Sem runtime JS completo — saída esparsa indica app pesado em renderização",
        "Sem armazenamento no servidor das suas submissões",
        "Verifique fatos antes da publicação externa"
      ]
    },
    {
      "heading": "Como estruturar a mensagem no ChatGPT?",
      "paragraphs": [
        "Coloque **instruções primeiro**, contexto depois. Exemplo de abertura: “Use apenas o PAGE CONTEXT abaixo. Cite títulos das seções ao responder. Se faltar informação, informe.” Depois cole a saída Context do LinkToPrompt.",
        "Peça **respostas fundamentadas**: tabelas que citem nomes de títulos, resumos em tópicos por seção ou uma lista de perguntas abertas que a página deixa sem resposta. Fundamentação reduz listas inventadas comuns em análises genéricas de concorrentes.",
        "Para páginas longas, divida o contexto em mensagens com um esboço compartilhado. Quando seu objetivo mudar de análise para construção, mude o modo no LinkToPrompt ou leia [Como clonar a UI de um app web com IA](/blog/clone-web-app-ui-with-ai)."
      ]
    },
    {
      "heading": "Como estruturar a mensagem no Claude?",
      "paragraphs": [
        "Claude lida bem com janelas de contexto grandes — ainda assim, **corte rodapés padrão** e navegação duplicada para economizar tokens para conteúdo relevante. Mantenha o bloco de instrução curto e imperativo.",
        "Use tags estilo XML se preferir: `<page_context>…</page_context>` envolvendo o markdown, mais `<task>…</task>` para a tarefa. Claude costuma respeitar delimitadores ao comparar múltiplas seções.",
        "Para fluxos de trabalho com documentos, peça ao Claude para gerar **formatos editáveis**: resumos em Markdown, títulos prontos para Notion ou JSON com chaves explícitas por seção. Solicite que toda afirmação inclua um fragmento citado do contexto.",
        "Se precisar de fidelidade visual depois, combine um resumo curto do Context com saída do modo Design da mesma URL — veja [Copie o sistema de design de um website com IA](/blog/copy-website-design-system-ai)."
      ]
    },
    {
      "heading": "Como controlar o uso de tokens?",
      "paragraphs": [
        "Páginas longas de políticas e hubs de documentação podem exceder tamanhos confortáveis de contexto. **Divida por título**: cole uma subárvore H2 por mensagem com um preâmbulo de instrução compartilhado salvo na primeira mensagem.",
        "Adicione antes de cada trecho `SOURCE: URL` e `SECTION: texto do título` para que as respostas não misturem seções. Remova elementos visuais antes de colar: consentimento de cookies, trocadores de idioma e barras laterais de blog raramente ajudam na análise.",
        "Se precisar comparar duas páginas, gere duas exportações Context e rotule como `SITE_A` e `SITE_B`. Proíba o modelo de mesclar afirmações entre sites em uma frase sem uma tabela de comparação."
      ]
    },
    {
      "heading": "Quais casos de uso se encaixam no fluxo website-para-prompt?",
      "paragraphs": [
        "**Análises competitivas**: extraia a página de posicionamento de um concorrente, peça ângulos de diferenciação sem inventar o roadmap deles. **Redução de suporte**: transforme uma FAQ pública em templates de email para clientes com links preservados. **Revisão de políticas**: resuma seções de termos; sinalize linguagem ambígua sem aconselhamento jurídico.",
        "**Operações de conteúdo**: reescreva manchetes para tom mantendo afirmações factuais vinculadas às sentenças fonte. **Habilitação de vendas**: crie respostas a objeções a partir do texto de produto e preços realmente no site.",
        "Não indicados: páginas de status em tempo real, visualizações personalizadas de conta e SPAs onde o texto de marketing carrega após HTML vazio. Escolha outra URL ou complemente manualmente."
      ]
    },
    {
      "heading": "Como passar do chat de contexto para um prompt de construção?",
      "paragraphs": [
        "Quando a análise em chat terminar, promova conclusões para **prompts de construção**. Uma atualização de landing page pode começar no Context e depois mudar para Rebuild para [prompt de landing page a partir de URL](/blog/landing-page-prompt-from-url) ou o mergulho profundo no mapa de conversão [Prompt de landing page para ferramentas de codificação AI](/blog/rebuild-landing-page-prompt).",
        "Salve o arquivo de contexto finalizado com a data da captura no título. Revise as respostas da IA para **conectores alucinados** — afirmações que a página nunca fez. Abra [LinkToPrompt](https://www.linktoprompt.com/en) ou [/#tool](/#tool) para gerar um prompt ChatGPT/Claude agora."
      ]
    }
  ],
  "faq": [
    {
      "question": "O que é um gerador de prompt a partir de website ou link para prompt?",
      "answer": "É uma ferramenta que transforma uma URL pública de website em markdown pronto para colar (e frequentemente uma captura de tela opcional de página inteira) que você pode usar no ChatGPT, Claude ou outro chat de IA como contexto fundamentado — em vez de depender apenas de um link simples."
    },
    {
      "question": "Como transformo um website em um prompt para ChatGPT ou Claude?",
      "answer": "Cole uma URL pública no LinkToPrompt, gere um prompt Context (ou Rebuild/Design) mais captura de tela opcional de página inteira, coloque as instruções primeiro e o markdown depois, então cole no ChatGPT ou Claude. Anexe a captura de tela quando o chat suportar imagens."
    },
    {
      "question": "O que é LinkToPrompt?",
      "answer": "LinkToPrompt é uma ferramenta web gratuita que transforma qualquer URL pública de website em um prompt de texto pronto para IA (frequentemente incluindo detalhes estruturados do sistema de design) mais uma captura de tela opcional de página inteira. Não requer login e não armazena URLs, prompts ou capturas no servidor."
    },
    {
      "question": "O ChatGPT navega na URL se eu colar só o link?",
      "answer": "Uma URL simples não substitui o conteúdo da página na maioria dos fluxos de trabalho. Cole o markdown extraído ou habilite a navegação se seu plano permitir, depois confirme o que foi realmente recuperado."
    },
    {
      "question": "O LinkToPrompt gera prompt e captura de tela?",
      "answer": "Sim. Cada execução produz um prompt de texto pronto para IA a partir do HTML público. A captura de tela de página inteira é opcional e exibida ao lado do prompt quando a captura é bem-sucedida. Se a captura falhar, o prompt de texto ainda funciona para ChatGPT ou Claude."
    },
    {
      "question": "O modo Context é diferente do modo Rebuild?",
      "answer": "Sim. O modo Context é otimizado para leitura e análise em chat. O modo Rebuild enfatiza layout e componentes para agentes de codificação."
    },
    {
      "question": "Posso combinar várias páginas em um chat?",
      "answer": "Gere um prompt por URL, rotule cada bloco e instrua o modelo a manter as fontes separadas. Mescle resumos apenas após existirem notas por página."
    },
    {
      "question": "Como reduzo o uso de tokens?",
      "answer": "Apague navegação, banners de cookies e seções de comentários do markdown. Resuma arquivos repetitivos de blog antes de colar."
    }
  ]
};

export default translation;
