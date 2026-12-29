import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Clone um Site com Windsurf ou Replit Agent",
  "description": "Clone um site com Windsurf Cascade ou Replit Agent: cole uma URL no LinkToPrompt, copie o prompt (+ screenshot opcional), depois itere no agent.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Resposta curta: URL para prompt, depois Windsurf ou Replit Agent",
      "paragraphs": [
        "Para **clonar um site com Windsurf ou Replit Agent** usando um fluxo de trabalho URL-para-prompt: cole uma URL pública no [LinkToPrompt](https://www.linktoprompt.com/) (ou [a ferramenta da página inicial](/#tool)), copie o prompt de texto pronto para IA gerado e o screenshot opcional de página inteira, depois cole esses artefatos no chat Cascade do Windsurf ou no Replit Agent e itere. Uma mensagem simples “clone este site” deixa os agents adivinhando rótulos e layout; um briefing congelado os mantém focados.",
        "O LinkToPrompt busca o HTML público, constrói o prompt de texto com OpenAI e pode mostrar um screenshot de página inteira da sua API de screenshots. Os screenshots **não** são enviados para OpenAI pelo LinkToPrompt. O screenshot é opcional—se a captura falhar, o **prompt de texto ainda funciona**.",
        "Este guia foca no Windsurf Cascade e no Replit Agent. Para @-menções em arquivos Cursor, veja [Como clonar um site com Cursor](/blog/clone-website-with-cursor). Para o modo agent do GitHub Copilot, veja [Como clonar um site com GitHub Copilot](/blog/clone-website-with-github-copilot). Para Claude Code (e um caminho compartilhado com Windsurf), veja [Como clonar um site com Claude Code](/blog/clone-website-with-claude-code). Para Lovable, Bolt e v0, veja [Transforme um site em um prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Para um esqueleto reutilizável, veja [Prompt para clonar app web: um template de copiar e colar](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Direitos autorais e marcas registradas: reconstrua padrões, não ativos de marca",
      "paragraphs": [
        "Use um site de referência para **aprender layout e arquitetura da informação**—ordem das seções, hierarquia, padrões de interação—para seu próprio produto. Não distribua logos, marcas registradas, ilustrações proprietárias ou declarações de marketing literais de outra empresa como se fossem suas.",
        "Na prática: substitua nomes de marcas e CTAs de produto pelo seu texto; mantenha ativos de terceiros fora da produção; use dados fictícios em vez de raspar conteúdo privado ou autenticado. O LinkToPrompt apenas lê **HTML público** e não concede direitos para reutilizar o site de referência.",
        "Se estiver praticando, reconstrua uma tela por vez e documente o que mudou. Esse hábito também evita que os agents entrem no modo “clone pixel-perfect” quando você só precisava de uma composição inicial."
      ],
      "bullets": [
        "Reconstrua layout e IA para seu projeto ou aprendizado",
        "Troque por sua marca, texto e imagens antes de lançar",
        "Ignore páginas com paywall, login ou não públicas",
        "Uma URL pública por primeira passagem do agent"
      ]
    },
    {
      "heading": "Passo a passo: cole URL → prompt (+ screenshot) → agent",
      "paragraphs": [
        "**1. Escolha uma tela pública.** Escolha uma página de marketing, docs ou landing simples onde títulos e CTAs apareçam no HTML inicial. Shells pesados renderizados no cliente podem extrair pouco porque o LinkToPrompt não executa totalmente o JavaScript da página.",
        "**2. Gere no LinkToPrompt.** Abra [/#tool](/#tool). Modo: **Reconstruir este app web** para regiões e CTAs, ou **Copiar o design** para cores e tipografia. Alvo: **Genérico** (ou Claude se preferir enquadramento em chat). Mantenha o screenshot opcional ativado se planeja anexar imagem no agent.",
        "**3. Edite o markdown.** Corrija nomes de produtos, corte linhas de rodapé/legal ruidosas, adicione restrições de stack (“Next.js App Router, TypeScript, Tailwind” ou “app web Replit com …”), e liste **não-objetivos** (sem autenticação, só dados fictícios). Salve como arquivo no projeto quando a ferramenta suportar sistema de arquivos no workspace.",
        "**4. Salve o screenshot quando aparecer.** Baixe a imagem de página inteira. Se a captura falhar, continue com o prompt de texto e anote visualmente as lacunas você mesmo—geração do prompt não depende do screenshot.",
        "**5. Faça o briefing para Windsurf ou Replit Agent.** Cole ou anexe o prompt limpo (e imagem quando a ferramenta aceitar). Peça um plano curto que mapeie regiões para arquivos, depois implemente. Estruture primeiro, refine depois."
      ],
      "bullets": [
        "Markdown editado vence colar único no chat",
        "Não-objetivos explícitos evitam backends surpresa",
        "Checagens de aceitação ligadas a strings no prompt",
        "Screenshot opcional; texto é o entregável principal"
      ]
    },
    {
      "heading": "Windsurf Cascade: como rodar o ciclo",
      "paragraphs": [
        "No Windsurf, abra seu projeto e use o Cascade com o markdown limpo (e screenshot opcional). Prefira colocar o briefing no repositório—por exemplo `references/page-spec.md`—para que o Cascade leia um caminho estável em vez de colar longo a cada turno.",
        "Comece pedindo só o plano: leia a referência, liste componentes e arquivos, não escreva código ainda. Confirme o plano, depois implemente. Seguimentos devem ser cirúrgicos—“combine a string H1 na especificação,” “aperte o espaçamento do hero para combinar com o screenshot”—não “refaça a página toda.”",
        "Se o Cascade não puder anexar imagens na sua sessão, copie duas ou três notas visuais do screenshot em bullets (sensação de largura do conteúdo, densidade de cards, corte do hero) sob um título “Notas visuais” no markdown. Só o texto já é suficiente para começar.",
        "Descreva o Windsurf apenas como um ambiente de codificação IA com chat estilo agent (Cascade). Recursos e rótulos da UI mudam com o tempo; confie na documentação atual do produto para nomes exatos dos botões."
      ]
    },
    {
      "heading": "Replit Agent: como rodar o ciclo",
      "paragraphs": [
        "Em um projeto Replit, abra o Agent (ou chat estilo agent para seu workspace) e cole a exportação limpa do LinkToPrompt como o primeiro briefing. Comece com stack e não-objetivos que combinem com a estrutura desejada para o app Replit—linguagem, frameworks e “só dados fictícios.”",
        "Anexe ou faça upload do screenshot de página inteira quando a UI do Agent aceitar imagens na sua sessão. Diga que o markdown vence para texto e ordem das seções; a imagem vence para espaçamento e peso visual; não invente preços, depoimentos ou métricas que não estejam no prompt.",
        "Peça um plano de seções antes da geração quando o Agent oferecer essa etapa. Após a primeira passagem, responda com uma lista de verificação dos erros contra o prompt em vez de um vago “deixe mais parecido.” Continue iterando numa tela até as checagens de aceitação passarem.",
        "Descreva o Replit Agent apenas em termos gerais como um assistente IA no workspace que pode editar arquivos do projeto. Nomes exatos de painéis e capacidades variam; consulte a documentação atual do Replit para seu plano."
      ]
    },
    {
      "heading": "Dicas para um bom ciclo de iteração",
      "paragraphs": [
        "Separe passagens de **estrutura** das passagens **visuais**. Primeiro combine títulos, CTAs e contagem de cards com o markdown; depois ajuste espaçamento e cor contra o screenshot. Misturar ambos em toda mensagem convida a reescritas de layout que já funciona.",
        "Mantenha uma fonte única de verdade: o arquivo LinkToPrompt editado. Quando o agent se desviar, cole só a seção com divergência e cite critérios de aceitação—“rótulo do CTA primário bate com o prompt,” “sidebar tem cinco itens listados na seção de reconstrução.”",
        "Condições de parada importam. Defina o que é feito antes de começar: rótulos de navegação batem, hero H1 bate, ordem das seções bate, sem estatísticas inventadas. Expanda essa lista com [Engenharia de prompt para ferramentas de codificação IA](/blog/prompt-engineering-ai-coding-tools).",
        "Limites honestos do produto: LinkToPrompt lê só HTML público; não executa totalmente páginas pesadas em JavaScript; não armazena URLs, prompts ou screenshots no servidor; OpenAI processa conteúdo extraído para o prompt de texto; screenshots não são enviados para OpenAI pelo LinkToPrompt."
      ],
      "bullets": [
        "Uma tela por geração quando possível",
        "Planeje → implemente → diferenças na checklist",
        "Estruture primeiro, refine depois",
        "Verifique fatos do prompt antes de lançar texto"
      ]
    },
    {
      "heading": "Fluxos relacionados",
      "paragraphs": [
        "Precisa de hábitos específicos de @-menção para Cursor? Veja [Como clonar um site com Cursor](/blog/clone-website-with-cursor). Prefere GitHub Copilot no VS Code? Veja [Como clonar um site com GitHub Copilot](/blog/clone-website-with-github-copilot). Prefere Claude Code com caminho compartilhado Windsurf? Veja [Como clonar um site com Claude Code](/blog/clone-website-with-claude-code).",
        "Construindo em Lovable, Bolt ou v0? Veja [Transforme um site em um prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Quer um esqueleto para preencher antes de qualquer agent? Veja [Prompt para clonar app web: um template de copiar e colar](/blog/web-app-clone-prompt-template).",
        "Comece de novo a qualquer momento a partir de [a ferramenta da página inicial](/#tool) ou navegue pelo [Blog](/blog) para mais guias de site para prompt."
      ]
    }
  ],
  "faq": [
    {
      "question": "O Windsurf ou Replit Agent pode simplesmente abrir a URL ao vivo?",
      "answer": "Você pode colar uma URL no chat, mas os agents ainda precisam de uma descrição confiável da página. O LinkToPrompt transforma uma URL pública em um briefing markdown editado (e screenshot opcional) que você pode reutilizar entre sessões."
    },
    {
      "question": "O screenshot precisa obrigatoriamente funcionar?",
      "answer": "Não. O LinkToPrompt gera o prompt de texto mesmo quando o screenshot não está disponível. Anexe a imagem quando tiver; caso contrário, prossiga com o texto e anote as lacunas visuais você mesmo."
    },
    {
      "question": "Qual modo do LinkToPrompt devo usar para Windsurf ou Replit Agent?",
      "answer": "Use Reconstruir para estrutura e CTAs; Design para tokens e hierarquia visual. Muitos fluxos usam ambos e mesclam as seções em um arquivo de referência antes de enviar ao agent."
    },
    {
      "question": "Isso é o mesmo que copiar a marca de outro site?",
      "answer": "Não. Use o fluxo para reconstruir layout e estrutura para seu próprio projeto ou aprendizado. Substitua logos, marcas e ativos de marca distintivos a menos que tenha permissão."
    },
    {
      "question": "Isso funciona em SPA pesado em JavaScript?",
      "answer": "O LinkToPrompt lê HTML público e não executa totalmente JavaScript pesado da página, então SPAs podem extrair pouco. Prefira uma URL estática de marketing ou docs, ou adicione regiões faltantes manualmente antes de fazer o briefing ao agent."
    }
  ]
};

export default translation;
