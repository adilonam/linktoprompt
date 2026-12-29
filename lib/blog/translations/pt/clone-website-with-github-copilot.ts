import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Como Clonar um Site com GitHub Copilot (Modo Agente)",
  "description": "Clone um site com o modo agente do GitHub Copilot no VS Code: cole uma URL no LinkToPrompt, copie o prompt (+ captura de tela opcional), depois itere no Copilot.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Resposta curta: URL para prompt, depois modo agente do Copilot",
      "paragraphs": [
        "Para **clonar um site com GitHub Copilot (modo agente)** usando um fluxo de trabalho URL-para-prompt: cole uma URL pública no [LinkToPrompt](https://www.linktoprompt.com/) (ou [a ferramenta da página inicial](/#tool)), copie o prompt de texto pronto para IA gerado e a captura de tela opcional da página inteira, então forneça esses artefatos ao Copilot no **modo agente** no VS Code e itere. Um chat simples “clone este site” deixa o agente adivinhando rótulos e layout; um briefing congelado mantém o foco.",
        "O LinkToPrompt busca o HTML público, constrói o prompt de texto com OpenAI e pode mostrar uma captura de tela da página inteira usando sua API de screenshots. As capturas de tela **não** são enviadas para OpenAI pelo LinkToPrompt. A captura é opcional — se falhar, o **prompt de texto ainda funciona**.",
        "Este guia foca no modo agente do GitHub Copilot no VS Code. Para menções @ em arquivos do Cursor, veja [Cursor clone prompt](/blog/clone-website-with-cursor). Para Claude Code, veja [Como clonar um site com Claude Code](/blog/clone-website-with-claude-code). Para Windsurf ou Replit Agent, veja [Clone um site com Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Para Gemini / Google AI Studio, veja [Clone um site com Gemini](/blog/clone-website-with-gemini). Para um esqueleto reutilizável, veja [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). Checklist de especificações: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Lovable/Bolt/v0 → App Router: [Lovable.dev to Next.js](/blog/lovable-to-nextjs-prompt). Modernizando seu próprio site? Veja [Redesign your website with AI](/blog/redesign-website-with-ai-prompt). Noções básicas de extração: [Turn a website into an AI prompt](/blog/turn-website-into-ai-prompt)."
      ]
    },
    {
      "heading": "Direitos autorais e marcas registradas: reconstrua padrões, não ativos de marca",
      "paragraphs": [
        "Use um site de referência para **aprender layout e arquitetura da informação** — ordem das seções, hierarquia, padrões de interação — para seu próprio produto. Não publique logos, marcas registradas, ilustrações proprietárias ou reivindicações de marketing textuais de outra empresa como se fossem suas.",
        "Na prática: substitua nomes de marcas e CTAs de produtos pela sua cópia; mantenha ativos de terceiros fora da produção; use dados fictícios em vez de raspar conteúdo privado ou autenticado. O LinkToPrompt lê apenas **HTML público** e não concede direitos para reutilizar o site de referência.",
        "Se estiver praticando, reconstrua uma tela por vez e documente o que mudou. Esse hábito também evita que agentes entrem no modo “clone perfeito em pixels” quando você só precisava de uma composição inicial."
      ],
      "bullets": [
        "Reconstrua layout e IA para seu projeto ou aprendizado",
        "Substitua branding, textos e imagens antes de publicar",
        "Ignore páginas com paywall, login ou não públicas",
        "Uma URL pública por primeira passagem do agente"
      ]
    },
    {
      "heading": "Passo a passo: cole URL → prompt (+ captura) → Copilot",
      "paragraphs": [
        "**1. Escolha uma tela pública.** Opte por uma página de marketing, documentação ou landing simples onde títulos e CTAs aparecem no HTML inicial. Estruturas pesadas renderizadas no cliente podem extrair pouco porque o LinkToPrompt não executa totalmente o JavaScript da página.",
        "**2. Gere no LinkToPrompt.** Abra [/#tool](/#tool). Modo: **Rebuild this web app** para regiões e CTAs, ou **Copy the design** para cores e tipografia. Alvo: **Cursor** ou **Generic** (ambos funcionam como briefs orientados a código). Mantenha a captura de tela opcional ativada se planeja anexar imagem no chat.",
        "**3. Edite o markdown.** Corrija nomes de produtos, remova linhas de rodapé/legal ruidosas, adicione restrições de stack (“Next.js App Router, TypeScript, Tailwind”) e liste **não-objetivos** (sem autenticação, apenas dados fictícios). Salve como arquivo no repositório — por exemplo `references/page-spec.md`.",
        "**4. Salve a captura quando aparecer.** Baixe a imagem da página inteira (por exemplo `references/page.png`). Se a captura falhar, continue com o prompt de texto e anote visualmente as lacunas — a geração do prompt não depende da captura.",
        "**5. Faça o briefing para o Copilot no modo agente.** No VS Code, abra o Copilot Chat, mude o modo para **Agent**, anexe ou referencie com `#` o markdown limpo (e a imagem quando seu setup aceitar imagens), peça um plano curto que mapeie regiões para arquivos, depois implemente. Estruture primeiro, refine depois."
      ],
      "bullets": [
        "Markdown editado no git vence um chat único colado",
        "Não-objetivos explícitos evitam backends surpresa",
        "Checagens de aceitação ligadas a strings no prompt",
        "Captura opcional; texto é o entregável principal"
      ]
    },
    {
      "heading": "Modo agente do GitHub Copilot: como rodar o ciclo",
      "paragraphs": [
        "No VS Code, abra a visão do Copilot Chat e selecione **Agent** no dropdown de agentes/modos (rótulos podem mudar; confira a documentação atual do GitHub Copilot se sua UI for diferente). O modo agente é feito para trabalho em múltiplas etapas: pode buscar no workspace, propor edições em arquivos e executar comandos no terminal que você aprovar até a tarefa ser concluída ou você redirecionar.",
        "Prefira colocar o briefing no repositório para que o Copilot leia um caminho estável. Anexe `references/page-spec.md` com `#file` / Add Files, ou arraste o arquivo para o chat. Diga ao Copilot que o markdown é normativo para **rótulos e ordem das seções**; a captura (se anexada) é normativo para **espaçamento e peso visual**; proíba inventar depoimentos, métricas ou preços não presentes no texto.",
        "Comece pedindo só um plano quando quiser controle: leia a referência, liste componentes e arquivos, não escreva código ainda. Confirme o plano, depois peça para implementar. Seguimentos devem ser cirúrgicos — “combine o texto do H1 na especificação”, “aperte o espaçamento do hero para combinar com a captura” — não “refaça a página inteira”.",
        "Enquanto o agente roda, você pode guiar com seguimentos, aprovar ou rejeitar comandos no terminal e desfazer edições indesejadas. Trate o modo agente como interativo: itere em vez de esperar um passe perfeito na primeira vez.",
        "Descreva o Copilot apenas em termos gerais como assistente de codificação IA do GitHub com chat estilo agente na IDE. Nomes exatos de painéis, seletores de modelo e suporte a anexos de imagem variam por versão e plano — baseie-se na documentação atual do produto para rótulos de botões."
      ]
    },
    {
      "heading": "Dicas para um bom ciclo de iteração",
      "paragraphs": [
        "Separe passes de **estrutura** dos passes **visuais**. Primeiro combine títulos, CTAs e contagem de cards com o markdown; depois ajuste espaçamento e cor com base na captura. Misturar ambos em toda mensagem convida a reescrever layouts que já funcionam.",
        "Mantenha uma fonte única de verdade: o arquivo LinkToPrompt editado. Quando o agente se desviar, cole só a seção desalinhada e cite critérios de aceitação — “Rótulo do CTA primário combina com o prompt”, “Sidebar tem cinco itens listados na seção de reconstrução”.",
        "Condições de parada importam. Defina o que é feito antes de começar: rótulos de navegação batem, H1 do hero bate, ordem das seções bate, sem estatísticas inventadas. Expanda essa checklist com [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
        "Limites honestos do produto: LinkToPrompt lê só HTML público; não executa totalmente páginas pesadas em JavaScript; não armazena URLs, prompts ou capturas no servidor; OpenAI processa conteúdo extraído para o prompt de texto; capturas não são enviadas para OpenAI pelo LinkToPrompt."
      ],
      "bullets": [
        "Uma tela por geração quando possível",
        "Planeje → implemente → cheque diferenças",
        "Estruture primeiro, refine depois",
        "Verifique fatos do prompt antes de publicar cópia"
      ]
    },
    {
      "heading": "Fluxos de trabalho relacionados",
      "paragraphs": [
        "Prefere hábitos específicos de menção @ do Cursor? Veja [Como clonar um site com Cursor](/blog/clone-website-with-cursor). Prefere Claude Code ou Windsurf? Veja [Como clonar um site com Claude Code](/blog/clone-website-with-claude-code) e [Clone um site com Windsurf ou Replit Agent](/blog/clone-website-with-windsurf-replit-agent). Prefere Gemini? Veja [Clone um site com Gemini](/blog/clone-website-with-gemini).",
        "Construindo em Lovable, Bolt ou v0? Veja [Turn a website into a Lovable, Bolt or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Quer um esqueleto para preencher antes de qualquer agente? Veja [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template). Condições de parada: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools).",
        "Comece de novo a qualquer momento a partir de [a ferramenta da página inicial](/#tool) ou navegue pelo [Blog](/blog) para mais guias de site-para-prompt."
      ]
    }
  ],
  "faq": [
    {
      "question": "O Copilot pode simplesmente abrir a URL ao vivo em vez disso?",
      "answer": "Você pode colar uma URL no chat, mas agentes ainda precisam de uma descrição confiável da página. O LinkToPrompt transforma uma URL pública em um briefing markdown editado (e captura opcional) que você pode versionar no git e anexar consistentemente."
    },
    {
      "question": "A captura de tela precisa obrigatoriamente funcionar?",
      "answer": "Não. O LinkToPrompt gera o prompt de texto mesmo quando a captura não está disponível. Anexe a imagem quando tiver; caso contrário, prossiga com o texto e anote as lacunas visuais você mesmo."
    },
    {
      "question": "Qual modo do LinkToPrompt devo usar para o modo agente do Copilot?",
      "answer": "Use Rebuild para estrutura e CTAs; Design para tokens e hierarquia visual. Muitos fluxos executam ambos e mesclam as seções em um arquivo de referência antes de solicitar ao Copilot."
    },
    {
      "question": "Isso é o mesmo que copiar a marca de outro site?",
      "answer": "Não. Use o fluxo para reconstruir layout e estrutura para seu próprio projeto ou aprendizado. Substitua logos, marcas e ativos de marca distintivos a menos que tenha permissão."
    },
    {
      "question": "Isso funciona em uma SPA pesada em JavaScript?",
      "answer": "O LinkToPrompt lê HTML público e não executa totalmente páginas pesadas em JavaScript, então SPAs podem extrair pouco. Prefira uma URL estática de marketing ou documentação, ou adicione regiões faltantes manualmente antes de fazer o briefing para o Copilot."
    }
  ]
};

export default translation;
