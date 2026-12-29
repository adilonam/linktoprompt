import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Clonar um Site com Windsurf ou Replit Agent",
  "description": "Clone um site com Windsurf Cascade ou Replit Agent: cole uma URL no LinkToPrompt, copie o prompt (+ captura de tela opcional) e, em seguida, itere no agente.",
  "readingTime": "12 min",
  "sections": [
    {
      "heading": "Resposta curta: URL para prompt, depois Windsurf ou Replit Agent",
      "paragraphs": [
        "Para **clonar um site com Windsurf ou Replit Agent** usando um fluxo de trabalho de URL para prompt: cole uma URL pública no [LinkToPrompt](https://www.linktoprompt.com/) (ou [na ferramenta da página inicial](/#tool)), copie o prompt de texto gerado pronto para IA e a captura de tela opcional de página inteira, e então cole esses artefatos no chat Cascade do Windsurf ou no Replit Agent e itere. Uma mensagem simples de “clonar este site” deixa os agentes adivinhando rótulos e layout; um resumo bem definido os mantém focados.",
        "LinkToPrompt busca HTML público, constrói o prompt de texto com OpenAI e pode exibir uma captura de tela de página inteira de sua API de captura de tela. As capturas de tela **não** são enviadas para OpenAI pelo LinkToPrompt. A captura de tela é opcional — se a captura falhar, o **prompt de texto ainda funciona**.",
        "Este guia foca em Windsurf Cascade e Replit Agent. Para menções de arquivo @ do Cursor, veja [Como clonar um site com Cursor](/blog/clone-website-with-cursor). Para o modo agente do GitHub Copilot, veja [Como clonar um site com GitHub Copilot](/blog/clone-website-with-github-copilot). Para Claude Code (e um caminho de sobreposição com Windsurf), veja [Como clonar um site com Claude Code](/blog/clone-website-with-claude-code). Para Lovable, Bolt e v0, veja [Transforme um site em um prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Para um esqueleto reutilizável, veja [Prompt de clone de aplicativo web: um modelo de copiar e colar](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Direitos autorais e marcas registradas: reconstrua padrões, não ativos de marca",
      "paragraphs": [
        "Use um site de referência para **aprender layout e arquitetura da informação** — ordem das seções, hierarquia, padrões de interação — para o seu próprio produto. Não distribua logotipos, marcas registradas, ilustrações proprietárias ou declarações de marketing literais de outra empresa como se fossem suas.",
        "Na prática: substitua nomes de marcas e CTAs de produtos pelo seu próprio texto; mantenha ativos de terceiros fora da produção; use dados simulados em vez de raspar conteúdo privado ou autenticado. LinkToPrompt lê apenas **HTML público** e não concede direitos para reutilizar o site de referência.",
        "Se você estiver praticando, reconstrua uma tela por vez e documente o que você mudou. Esse hábito também evita que os agentes entrem no modo de “clone pixel-perfeito” quando você só precisava de uma composição inicial."
      ],
      "bullets": [
        "Reconstrua layout e IA para seu projeto ou aprendizado",
        "Troque por sua marca, texto e imagens antes de lançar",
        "Pule páginas pagas, apenas para login ou não públicas",
        "Uma URL pública por primeira passagem do agente"
      ]
    },
    {
      "heading": "Passo a passo: colar URL → prompt (+ captura de tela) → agente",
      "paragraphs": [
        "**1. Escolha uma tela pública.** Escolha uma página de marketing, página de documentação ou uma URL de landing page simples onde títulos e CTAs apareçam no HTML inicial. Shells pesados renderizados no cliente podem ser extraídos de forma incompleta porque LinkToPrompt não executa totalmente o JavaScript da página.",
        "**2. Gere no LinkToPrompt.** Abra [/#tool](/#tool). Modo: **Reconstruir este aplicativo web** para regiões e CTAs, ou **Copiar o design** para cores e tipografia. Alvo: **Genérico** (ou Claude se você preferir um enquadramento em formato de chat). Mantenha a captura de tela opcional ativada se você planeja anexar uma imagem no agente.",
        "**3. Edite o markdown.** Corrija nomes de produtos, remova linhas de rodapé/legais ruidosas, adicione restrições de pilha (“Next.js App Router, TypeScript, Tailwind” ou “aplicativo web Replit com …”), e liste **não-objetivos** (sem autenticação, apenas dados simulados). Salve como um arquivo no projeto quando a ferramenta suportar um sistema de arquivos de workspace.",
        "**4. Salve a captura de tela quando ela aparecer.** Baixe a imagem de página inteira. Se a captura falhar, continue com o prompt de texto e anote você mesmo as incógnitas visuais — a geração do prompt não depende da captura de tela.",
        "**5. Instrua Windsurf ou Replit Agent.** Cole ou anexe o prompt limpo (e a imagem quando a ferramenta aceitar imagens). Peça um plano curto que mapeie regiões para arquivos, e então implemente. Estrutura primeiro, polimento depois."
      ],
      "bullets": [
        "Markdown editado é melhor do que um colar de chat único",
        "Não-objetivos explícitos evitam backends surpresa",
        "Verificações de aceitação vinculadas a strings no prompt",
        "Captura de tela opcional; texto é o principal entregável"
      ]
    },
    {
      "heading": "Windsurf Cascade: como executar o loop",
      "paragraphs": [
        "No Windsurf, abra seu projeto e use Cascade com o markdown limpo (e captura de tela opcional). Prefira colocar o resumo no repositório — por exemplo, `references/page-spec.md` — para que Cascade possa ler um caminho estável em vez de uma longa repetição a cada vez.",
        "Comece com um pedido apenas de plano: leia a referência, liste componentes e arquivos, não escreva código ainda. Confirme o plano, depois implemente. Os acompanhamentos devem ser cirúrgicos — “corresponder à string H1 na especificação”, “reduzir o espaçamento do hero para corresponder à captura de tela” — e não “refazer a página inteira”.",
        "Se Cascade não conseguir anexar imagens em sua sessão, copie duas ou três notas visuais da captura de tela em marcadores (sensação de largura do conteúdo, densidade do cartão, corte do hero) sob um título “Notas visuais” no markdown. Apenas o texto é suficiente para começar.",
        "Descreva Windsurf apenas como um ambiente de codificação de IA com um chat estilo agente (Cascade). Recursos e rótulos de UI mudam com o tempo; confie na documentação atual do produto para nomes exatos de botões."
      ]
    },
    {
      "heading": "Replit Agent: como executar o loop",
      "paragraphs": [
        "Em um projeto Replit, abra o Agent (ou chat estilo agente para seu workspace) e cole a exportação limpa do LinkToPrompt como o primeiro resumo. Comece com a pilha e os não-objetivos que correspondam à forma como você deseja que o aplicativo Replit seja estruturado — linguagem, frameworks e “apenas dados simulados”.",
        "Anexe ou faça upload da captura de tela de página inteira quando a UI do Agent aceitar imagens em sua sessão. Diga a ele que o markdown prevalece para o texto e a ordem das seções; a imagem prevalece para o espaçamento e o peso visual; não invente preços, depoimentos ou métricas que não estejam no prompt.",
        "Peça um plano de seção antes da geração quando o Agent oferecer uma etapa de planejamento. Após a primeira passagem, responda com uma lista de verificação de inconsistências em relação ao prompt, em vez de um vago “deixe mais parecido”. Continue iterando em uma tela até que as verificações de aceitação sejam aprovadas.",
        "Descreva Replit Agent apenas em termos gerais como um assistente de IA no workspace que pode editar arquivos de projeto. Nomes exatos de painéis e capacidades variam; verifique a documentação atual do Replit para o seu plano."
      ]
    },
    {
      "heading": "Dicas para um bom loop de iteração",
      "paragraphs": [
        "Separe as passagens de **estrutura** das passagens **visuais**. Primeiro, combine títulos, CTAs e contagens de cartões com o markdown; depois, ajuste o espaçamento e a cor em relação à captura de tela. Misturar ambos em cada mensagem convida a reescritas de layouts que já funcionam.",
        "Mantenha uma única fonte de verdade: o arquivo LinkToPrompt editado. Quando o agente se desviar, cole apenas a seção inconsistente e cite os critérios de aceitação — “O rótulo do CTA primário corresponde ao prompt”, “A barra lateral tem cinco itens listados na seção de reconstrução”.",
        "As condições de parada importam. Defina o que está pronto antes de começar: rótulos de navegação correspondem, H1 do hero corresponde, ordem das seções corresponde, sem estatísticas inventadas. Expanda essa lista de verificação com [Engenharia de prompt para ferramentas de codificação de IA](/blog/prompt-engineering-ai-coding-tools).",
        "Limites honestos do produto: LinkToPrompt lê apenas HTML público; não executa totalmente páginas com muito JavaScript; não armazena URLs, prompts ou capturas de tela no lado do servidor; OpenAI processa o conteúdo extraído para o prompt de texto; as capturas de tela não são enviadas para OpenAI pelo LinkToPrompt."
      ],
      "bullets": [
        "Uma tela por geração, quando possível",
        "Planejar → implementar → diferenças na lista de verificação",
        "Estrutura primeiro, polimento depois",
        "Verifique os fatos do prompt antes de enviar o texto"
      ]
    },
    {
      "heading": "Fluxos de trabalho relacionados",
      "paragraphs": [
        "Precisa de hábitos de @-menção específicos do Cursor? Veja [Como clonar um site com Cursor](/blog/clone-website-with-cursor). Prefere GitHub Copilot no VS Code? Veja [Como clonar um site com GitHub Copilot](/blog/clone-website-with-github-copilot). Prefere Claude Code com um caminho compartilhado com Windsurf? Veja [Como clonar um site com Claude Code](/blog/clone-website-with-claude-code).",
        "Construindo em Lovable, Bolt ou v0 em vez disso? Veja [Transforme um site em um prompt Lovable, Bolt ou v0](/blog/website-to-lovable-bolt-v0-prompt). Quer um esqueleto para preencher antes de qualquer agente? Veja [Prompt de clone de aplicativo web: um modelo de copiar e colar](/blog/web-app-clone-prompt-template).",
        "Comece novamente a qualquer momento a partir da [ferramenta da página inicial](/#tool) ou navegue pelo [Blog](/blog) para mais guias de site para prompt."
      ]
    }
  ],
  "faq": [
    {
      "question": "Windsurf ou Replit Agent podem simplesmente abrir a URL ao vivo em vez disso?",
      "answer": "Você pode colar uma URL no chat, mas os agentes ainda precisam de uma descrição de página confiável. LinkToPrompt transforma uma URL pública em um resumo markdown editado (e captura de tela opcional) que você pode reutilizar em várias sessões."
    },
    {
      "question": "A captura de tela precisa ser bem-sucedida?",
      "answer": "Não. LinkToPrompt gera o prompt de texto mesmo quando a captura de tela não está disponível. Anexe a imagem quando a tiver; caso contrário, prossiga com o texto e anote você mesmo as lacunas visuais."
    },
    {
      "question": "Qual modo do LinkToPrompt devo usar para Windsurf ou Replit Agent?",
      "answer": "Use Rebuild para estrutura e CTAs; Design para tokens e hierarquia visual. Muitos fluxos de trabalho executam ambos e mesclam as seções em um único arquivo de referência antes de solicitar o agente."
    },
    {
      "question": "Isso é o mesmo que copiar a marca de outro site?",
      "answer": "Não. Use o fluxo de trabalho para reconstruir o layout e a estrutura para seu próprio projeto ou para aprendizado. Substitua logotipos, marcas registradas e ativos de marca distintivos, a menos que você tenha permissão."
    },
    {
      "question": "Isso funcionará em um SPA com muito JavaScript?",
      "answer": "LinkToPrompt lê HTML público e não executa totalmente o JavaScript da página, então SPAs podem ser extraídos de forma incompleta. Prefira uma URL de marketing ou documentação estática, ou adicione regiões ausentes manualmente antes de instruir o agente."
    }
  ]
};

export default translation;
