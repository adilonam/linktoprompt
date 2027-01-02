import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Clone um site com Replit Agent (+ captura de tela)",
  "description": "Clone um site com Replit Agent: cole um URL público em LinkToPrompt para obter um prompt de IA mais uma captura de tela de página inteira opcional e, em seguida, reconstrua em Replit. Gratuito, sem login.",
  "readingTime": "11 min",
  "sections": [
    {
      "heading": "TL;DR: URL → prompt + captura de tela → Replit Agent",
      "paragraphs": [
        "**Short answer:** Para **clone a website with Replit Agent**, cole qualquer URL público em [LinkToPrompt](https://www.linktoprompt.com/en) (ou [/#tool](/#tool)), copie o prompt de texto pronto para IA e a captura de tela de página inteira opcional e, em seguida, cole esse resumo em Replit Agent dentro do seu projeto Replit e iterar. Gratuito, sem login em LinkToPrompt. Se a captura de tela falhar, o **text prompt still works**.",
        "LinkToPrompt busca **public HTML**, cria o prompt de texto com OpenAI e pode mostrar uma captura de tela de página inteira de sua API de captura de tela. As capturas de tela são **not** enviadas para OpenAI por LinkToPrompt. Replit Agent é o assistente de IA no espaço de trabalho do Replit que pode ajudar a editar arquivos de projeto – os nomes exatos dos painéis e os recursos do plano mudam com o tempo, então verifique os documentos de [Replit’s docs](https://docs.replit.com/)Replit para sua conta.",
        "Quer Windsurf Cascade no mesmo artigo? Consulte o guia combinado [Clone um site com Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Prefere @-menções do arquivo Cursor? Consulte [Clone um site com Cursor](/blog/clone-website-with-cursor). Prefere Claude Code? Consulte [Clone um site com Claude Code](/blog/clone-website-with-claude-code)."
      ]
    },
    {
      "heading": "Para que Replit Agent é útil neste fluxo de trabalho?",
      "paragraphs": [
        "Replit é um ambiente de codificação baseado em navegador onde você pode criar aplicativos e iterar sem uma configuração local. **Replit Agent** (quando disponível em seu plano) funciona dentro desse espaço de trabalho: você descreve uma meta e o agente ajuda a alterar os arquivos do projeto em direção a essa meta.",
        "Para um **reference site you do not own**, não confie apenas na virada de bate-papo “clonar este URL”. Gere primeiro um resumo LinkToPrompt a partir do HTML público e, em seguida, cole a marcação congelada em Replit Agent para que os rótulos, a ordem das seções e os verbos do CTA permaneçam fundamentados.",
        "Descreva Replit Agent apenas em termos gerais – os recursos e os rótulos da UI variam de acordo com o plano e as atualizações do produto. Verifique o acesso e os limites atuais do Agente na própria documentação do Replit antes de prometer um recurso específico."
      ],
      "bullets": [
        "Espaço de trabalho hospedado: edite e execute código em Replit",
        "O agente ajuda a implementar a partir de um resumo escrito",
        "LinkToPrompt fornece a marcação de referência aterrada",
        "Captura de tela opcional de página inteira para peso visual"
      ]
    },
    {
      "heading": "Direitos autorais e marcas registradas: reconstruir padrões, não ativos de marca",
      "paragraphs": [
        "Use um site de referência para **learn layout and information architecture** – ordem das seções, hierarquia, padrões de interação – para seu próprio produto ou para aprendizado. Não envie logotipos, marcas registradas, ilustrações proprietárias ou declarações de marketing literais de outra empresa como se fossem seus.",
        "Na prática: substitua nomes de marcas e CTAs de produtos pela sua cópia; manter ativos de terceiros fora de produção; use dados simulados em vez de extrair conteúdo privado ou autenticado. LinkToPrompt apenas lê **public HTML** e não concede direitos para reutilizar o site de referência.",
        "Respeite os termos do Replit e os termos de serviço do site de referência. Reconstruir para aprendizagem ou para sites de sua propriedade; não trate esse fluxo de trabalho como permissão para copiar pixel por pixel de um concorrente."
      ],
      "bullets": [
        "Reconstrua o layout e IA para seu projeto ou aprendizagem",
        "Troque sua marca, texto e imagens antes de publicar",
        "Ignorar páginas com acesso pago, somente login ou não públicas",
        "Um URL público por primeira passagem Replit Agent"
      ]
    },
    {
      "heading": "Passo a passo: colar URL → prompt (+ captura de tela) → Replit Agent",
      "paragraphs": [
        "**1. Pick one public screen.** Escolha uma página de marketing, página de documentos ou URL de destino simples onde os títulos e CTAs aparecem no HTML inicial. Shells pesados ​​renderizados pelo cliente podem extrair pouco porque LinkToPrompt não executa totalmente a página JavaScript.",
        "**2. Generate in LinkToPrompt.** Abra [/#tool](/#tool). Modo: **Rebuild this web app** para regiões e CTAs, ou **Copy the design** para cores e tipo. Alvo: **Generic**, **ChatGPT** ou **Claude** (todos produzem cuecas prontas para colar). Mantenha a captura de tela opcional ativada se você planeja anexar uma imagem em Replit.",
        "**3. Edit the markdown.** Corrija nomes de produtos, corte rodapés barulhentos/linhas legais, adicione restrições de pilha que correspondam ao seu projeto Replit (“React + Vite,” “Next.js App Router,” “Somente HTML/CSS”) e liste **non-goals** (sem autenticação, apenas dados simulados).",
        "**4. Save the screenshot when it appears.** Baixe a imagem de página inteira. Se a captura falhar, continue com o prompt de texto – a geração do prompt não depende da captura de tela.",
        "**5. Brief Replit Agent.** Em seu projeto Replit, abra Agent (ou o chat estilo agente para seu espaço de trabalho). Cole a marcação limpa. Caso a sessão aceite imagens, anexe a captura de tela no mesmo turno. Peça um plano resumido que mapeie regiões em arquivos e, em seguida, implemente uma tela."
      ],
      "bullets": [
        "A redução editada supera uma colagem única de bate-papo que você não pode reutilizar",
        "Não metas explícitas impedem back-ends surpresa e fluxos de checkout",
        "Verificações de aceitação vinculadas a strings no prompt",
        "Captura de tela opcional; o texto é o principal produto"
      ]
    },
    {
      "heading": "O resumo de copiar e colar Replit Agent pode seguir",
      "paragraphs": [
        "Cole este bloco após a exportação LinkToPrompt limpa (ou mescle a exportação em “Especificações de referência”). Ajuste a linha da pilha para corresponder ao seu modelo Replit.",
        "**Goal** — Reconstrua a tela de referência única como uma demonstração Replit com dados simulados para meu produto. Combine a ordem das seções e os rótulos de CTA primários da especificação de referência. Não invente preços, depoimentos, classificações, métricas ou prêmios.",
        "**Reference spec** — Cole a marcação LinkToPrompt Reconstruir (e token de design opcional) aqui. Trate-o como normativo para rótulos e hierarquia.",
        "**Visual reference** — Se uma captura de tela de página inteira estiver anexada, use-a apenas para espaçamento, alinhamento e peso visual. Prefira sequências de texto da marcação quando discordarem das suposições do OCR.",
        "**Replit notes** — Trabalhe dentro da pilha existente deste projeto. Crie arquivos focados para seções; mantenha a primeira passagem para uma tela. Prefira dados simulados e conteúdo estático.",
        "**Non-goals** — Sem autenticação, sem provedores de pagamento ao vivo, sem cópia de logotipos de terceiros ou marcas registradas na IU.",
        "**Process** — (1) Descreva os arquivos e seções, (2) implemente a estrutura e copie, (3) alinhe o espaçamento com a captura de tela, se presente, (4) pare e resuma as incompatibilidades com a lista de aceitação.",
        "**Acceptance checklist** — Os rótulos de navegação primários correspondem às especificações; hero H1 e CTA primário correspondem às especificações; contagem de seções e correspondência de pedidos; nenhuma estatística ou depoimento inventado; apenas marca própria.",
        "Para um esqueleto de preenchimento mais longo, use [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). Para condições de parada, consulte [Engenharia de prompt para ferramentas de codificação de IA](/blog/prompt-engineering-ai-coding-tools)."
      ]
    },
    {
      "heading": "Dicas para iterar em Replit Agent sem perder a referência",
      "paragraphs": [
        "Separe os passes **structure** dos passes **visual**. Títulos da primeira partida, CTAs e contagem de cartas até a redução; em seguida, ajuste o espaçamento e a cor em relação à captura de tela. Misturar ambos em cada mensagem convida a reescrever o layout de trabalho.",
        "Mantenha uma fonte de verdade: o arquivo LinkToPrompt editado no projeto Replit (por exemplo `references/page-spec.md`). Quando o agente se desviar, cole apenas a seção incompatível e cite os critérios de aceitação - “O rótulo do CTA principal corresponde ao prompt”, “A grade de recursos é de três cartões, não de quatro”.",
        "Se o agente não conseguir anexar imagens à sua sessão, copie duas ou três notas visuais da captura de tela em marcadores sob o título “Notas visuais” na marcação. Só o texto é suficiente para começar.",
        "Limites honestos do produto: LinkToPrompt lê apenas HTML público; não executa totalmente páginas pesadas em JavaScript; não armazena URLs, prompts ou capturas de tela do lado do servidor; OpenAI processa conteúdo extraído para o prompt de texto; as capturas de tela não são enviadas para OpenAI por LinkToPrompt."
      ],
      "bullets": [
        "Uma tela por geração, quando possível",
        "Planejar → implementar → diferenças da lista de verificação",
        "Estrutura primeiro, polimento depois",
        "Verifique os fatos no prompt antes de publicar a cópia"
      ]
    },
    {
      "heading": "Fluxos de trabalho relacionados",
      "paragraphs": [
        "Comparando agentes estilo IDE? Consulte [Clone um site com Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent), [Clone um site com Cursor](/blog/clone-website-with-cursor), [Clone um site com Claude Code](/blog/clone-website-with-claude-code) e [Clone um site com GitHub Copilot](/blog/clone-website-with-github-copilot).",
        "Prefere construtores de chat em vez de um espaço de trabalho Replit? Consulte [Transformar qualquer site em um prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt) ou [Clone um site com Base44](/blog/clone-website-with-base44).",
        "Comece novamente a qualquer momento a partir de [a ferramenta da página inicial](/#tool) ou navegue no [Blog](/blog) para obter mais guias de website para prompt."
      ]
    }
  ],
  "faq": [
    {
      "question": "Como faço para clonar um site com Replit Agent usando uma URL?",
      "answer": "Cole um URL público em LinkToPrompt, escolha Reconstruir ou Copiar o design, copie o prompt do Markdown (e a captura de tela de página inteira opcional), cole em Replit Agent em seu projeto Replit e itere seção por seção com respostas da lista de verificação."
    },
    {
      "question": "Replit Agent pode simplesmente abrir o URL ativo?",
      "answer": "Você pode colar um URL no chat, mas os agentes ainda precisam de uma descrição de página confiável. LinkToPrompt transforma um URL público em um resumo de redução editado (e uma captura de tela opcional) que você pode reutilizar entre sessões."
    },
    {
      "question": "A captura de tela precisa ser bem-sucedida?",
      "answer": "Não. LinkToPrompt gera o prompt de texto mesmo quando a captura de tela não está disponível. Anexe a imagem quando tiver; caso contrário, prossiga com o texto e observe você mesmo as lacunas visuais."
    },
    {
      "question": "Qual modo LinkToPrompt devo usar para Replit Agent?",
      "answer": "Use Rebuild para estrutura e CTAs; Design para tokens e hierarquia visual. Muitos fluxos de trabalho executam ambos e mesclam as seções antes de colar em Replit Agent."
    },
    {
      "question": "O LinkToPrompt é gratuito e preciso de uma conta?",
      "answer": "LinkToPrompt é gratuito para uso no navegador sem login. Ele não armazena URLs, prompts ou capturas de tela do lado do servidor. Replit tem sua própria conta e requisitos de plano – verifique os documentos de Replit para saber a disponibilidade do Agente em seu plano."
    },
    {
      "question": "Isso é o mesmo que copiar a marca de outro site?",
      "answer": "Não. Use o fluxo de trabalho para reconstruir o layout e a estrutura do seu próprio projeto ou para aprendizagem. Substitua logotipos, marcas registradas e ativos de marca distintivos, a menos que você tenha permissão."
    },
    {
      "question": "Isso funcionará em um SPA pesado em JavaScript?",
      "answer": "LinkToPrompt lê HTML público e não executa totalmente a página JavaScript, portanto, os SPAs podem extrair pouco. Prefira um URL estático de marketing ou de documentos, ou adicione regiões ausentes manualmente antes de informar Replit Agent."
    }
  ]
};

export default translation;
