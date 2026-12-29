import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "网站到PRD：为AI构建者提供的产品规格提示",
  "description": "网站到PRD：将任何公共网页应用URL转换为产品规格提示及可选截图——为AI构建者提供的故事、需求和验收标准。",
  "readingTime": "12 分钟",
  "sections": [
    {
      "heading": "简短回答：从公共URL生成网站到PRD",
      "paragraphs": [
        "一个**网站到PRD**的工作流程将公共网页应用或营销URL转换为**产品规格提示**——问题陈述、用户、待完成的工作、屏幕要求、数据字段和验收标准——在你要求AI构建者编写代码之前。将URL粘贴到[LinkToPrompt](https://www.linktoprompt.com/)（或[主页工具](/#tool)），生成一个AI准备好的文本提示以及**可选的全页截图**，然后将该导出重塑为构建者可以执行的PRD。如果捕获失败，**文本提示仍然有效**。",
        "这与像素重建简报不同。重建指南冻结标签和布局以进行UI克隆；而PRD冻结**产品意图**——它是为谁服务的，必须工作的内容，以及哪些内容超出范围——以便Cursor、Claude、Copilot、Lovable、Bolt或v0不会仅凭美观的截图来发明功能。",
        "从[如何将网站转换为AI提示](/blog/turn-website-into-ai-prompt)开始提取基础知识。更喜欢在需求之前进行结构拆解？请参见[如何使用AI逆向工程网站](/blog/reverse-engineer-website-with-ai)。当你准备好编写UI代码时，继续阅读[Web应用克隆：使用AI复制任何UI](/blog/clone-web-app-ui-with-ai)、[如何使用Cursor克隆网站](/blog/clone-website-with-cursor)或[网站到Lovable、Bolt和v0提示](/blog/website-to-lovable-bolt-v0-prompt)。在PRD之后的规格纪律： [AI编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。"
      ]
    },
    {
      "heading": "当PRD提示优于重建提示时",
      "paragraphs": [
        "当实时页面是*产品功能*的参考，而不是必须逐像素匹配的设计时，使用**产品规格提示**。典型情况：将竞争对手的拆解转化为自己的路线图，将竞争对手的营销网站转化为待办事项，或在选择技术栈之前给AI构建者简报。",
        "当布局、CTA和视觉层次的保真度是目标时，请保持重建或设计导出——这些路径在[AI编码工具的着陆页提示](/blog/rebuild-landing-page-prompt)和[使用AI复制网站颜色和字体](/blog/copy-website-design-system-ai)中有详细说明。",
        "诚实的产品限制仍然适用：LinkToPrompt仅读取**公共HTML**，无法完全运行JavaScript重的应用程序，并且不在服务器端存储URL、提示或截图。请优先选择公共营销、定价或文档URL，其中副本出现在初始文档中。"
      ],
      "bullets": [
        "PRD优先：范围不明确，利益相关者众多，或在你的品牌中进行绿地重建",
        "重建优先：一个屏幕，紧密匹配部分顺序和标签",
        "设计优先：没有完整产品语言的标记和视觉角色",
        "在将其称为PRD之前，始终编辑LinkToPrompt导出"
      ]
    },
    {
      "heading": "步骤1：生成页面简报（+可选截图）",
      "paragraphs": [
        "打开[/#tool](/#tool)。粘贴一个**公共http(s) URL**。当你想要区域、CTA和字段标签时选择**重建**；当你主要需要可读叙述进行研究时选择**上下文**。将目标工具设置为你将要简报的构建者（Cursor、Lovable、Bolt、v0、ChatGPT、Claude或通用）。",
        "生成后，浏览markdown：修正产品名称，删除嘈杂的页脚/法律行，并注意缺失的区域，这些区域是客户端渲染的。当可选的全页截图出现时下载——稍后将其附加为视觉基础，而不是作为需求的替代品。截图不会通过LinkToPrompt发送给OpenAI。",
        "有关提取→提取→生成的产品演示，请参见[它是如何工作的](/how-it-works)。有关免费的捕获替代方案，请参见[从任何URL获取免费的全页网站截图](/blog/full-page-website-screenshot-free)。"
      ],
      "bullets": [
        "每个初始PRD传递一个URL / 一个主要屏幕",
        "编辑后的markdown是事实来源；实时网站明天可能会更改",
        "截图是可选的；文本提示是PRD框架所需的"
      ]
    },
    {
      "heading": "步骤2：将导出重塑为PRD框架",
      "paragraphs": [
        "将LinkToPrompt部分保留为**证据**，然后将文档顶部重写为产品规格。一个可靠的框架看起来像这样："
      ],
      "bullets": [
        "问题：一段关于页面暗示的用户痛点的描述",
        "用户与工作：谁来到这里，他们尝试完成什么",
        "范围内/范围外：屏幕、认证、支付、管理——要明确",
        "功能需求：从CTA、表单和导航推断出的编号行为",
        "内容与数据：字段、列表、空状态、仅限模拟数据",
        "非功能性：你关心的技术栈、可访问性、响应式断点",
        "验收标准：与提示相关的检查清单字符串（无虚构指标）",
        "参考：清理后的LinkToPrompt markdown + 可选截图附加说明"
      ]
    },
    {
      "heading": "步骤3：编写AI构建者可以执行的需求",
      "paragraphs": [
        "将可见的UI转换为**可测试的需求**，而不是感觉。“主要CTA开始试用”变为“主要按钮标签与参考字符串匹配；点击打开`/signup`存根并显示模拟成功。”表单变为字段列表：名称、类型、必填、验证提示。",
        "禁止虚构的社会证明：如果参考中显示的推荐或统计数据你不会发布，请将其标记为**占位符以替换**或**在v1中省略**。绝不要要求模型发明评分、用户数量或奖项。",
        "当目标是编码代理时，命名文件或路由边界：`app/page.tsx`、`components/hero.tsx`、`lib/mock-data.ts`。构建者优先的工具（Lovable、Bolt、v0）更喜欢产品语言和屏幕名称而非文件路径——请参见[网站到Lovable、Bolt和v0提示](/blog/website-to-lovable-bolt-v0-prompt)。",
        "对于IDE代理，将PRD保存为`docs/prd-reference.md`并在[Cursor](/blog/clone-website-with-cursor)或[GitHub Copilot代理模式](/blog/clone-website-with-github-copilot)中@提及它。稍后将完成的构建者预览导出到App Router？请参见[从Lovable.dev到Next.js：AI提示工作流程](/blog/lovable-to-nextjs-prompt)。"
      ]
    },
    {
      "heading": "示例PRD提示块（从你的导出中填写）",
      "paragraphs": [
        "清理后，前置一个简短的块，如下所示，然后在`## 参考页面提取`标题下粘贴LinkToPrompt主体："
      ],
      "bullets": [
        "目标：将这个单一公共屏幕重建为我们的产品演示，使用模拟数据",
        "用户：首次访问者评估报价；工作=理解价值并采取主要CTA",
        "超出范围：认证、计费、实时API、管理、超出列出链接的多页面导航",
        "技术栈：Next.js App Router、TypeScript、Tailwind（或你的构建者默认）",
        "验收：H1和主要CTA与参考字符串匹配；部分顺序匹配；无虚构统计",
        "视觉：仅在附加时使用可选截图进行间距/权重"
      ]
    },
    {
      "heading": "在交给AI构建者之前的审核清单",
      "paragraphs": [
        "确认每个验收行映射到清理后的提取或你自己的产品声音中的某个内容——而不是猜测的竞争对手指标。确认非目标出现两次：一次在PRD头部，一次在给构建者的第一条聊天消息中。",
        "如果页面主要是转换着陆页，请合并来自[AI编码工具的着陆页提示](/blog/rebuild-landing-page-prompt)的转换结构。如果在PRD之后仍然需要填充克隆框架，请使用[Web应用克隆提示：复制粘贴模板](/blog/web-app-clone-prompt-template)。",
        "停止条件应在同一文件中：什么是“完成”，什么不应重构，以及要运行哪些测试或手动检查。通过[AI编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)扩展该层。"
      ]
    },
    {
      "heading": "相关工作流程",
      "paragraphs": [
        "提取概述：[如何将网站转换为AI提示](/blog/turn-website-into-ai-prompt)。结构拆解：[使用AI逆向工程网站](/blog/reverse-engineer-website-with-ai)。UI克隆路径：[Web应用克隆](/blog/clone-web-app-ui-with-ai)、[Cursor](/blog/clone-website-with-cursor)、[GitHub Copilot](/blog/clone-website-with-github-copilot)、[Claude Code](/blog/clone-website-with-claude-code)、[Windsurf或Replit Agent](/blog/clone-website-with-windsurf-replit-agent)、[Gemini](/blog/clone-website-with-gemini)。",
        "构建者：[Lovable、Bolt和v0](/blog/website-to-lovable-bolt-v0-prompt)、[Lovable到Next.js](/blog/lovable-to-nextjs-prompt)。聊天上下文：[ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude)。免费捕获：[全页网站截图](/blog/full-page-website-screenshot-free)。浏览[博客](/blog)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "什么是“网站到PRD”？",
      "answer": "这意味着将公共网站或网页应用URL转换为产品需求风格的提示——用户、范围、需求和验收标准——以便AI构建者可以实现你的产品，而不是仅凭裸露的URL或截图进行猜测。"
    },
    {
      "question": "PRD提示与重建提示有什么不同？",
      "answer": "重建提示强调布局区域、标签和视觉层次以克隆屏幕。PRD提示强调产品意图、范围和可测试的需求。你通常从相同的LinkToPrompt导出开始，并重写文档的顶部。"
    },
    {
      "question": "LinkToPrompt会自动输出完成的PRD吗？",
      "answer": "不。它从公共HTML生成一个AI准备好的页面简报以及可选的全页截图。你需要将该简报重塑为PRD部分和验收标准，然后再交给构建者。"
    },
    {
      "question": "在网站到PRD工作流程中，我需要截图吗？",
      "answer": "不。文本提示足以起草需求。当你想要视觉基础以支持间距和层次时，附加可选截图。如果捕获失败，请继续使用文本提示。"
    },
    {
      "question": "我应该使用哪个LinkToPrompt模式来创建PRD？",
      "answer": "当CTA、表单和部分结构对需求很重要时，请使用重建。当你主要需要可读的页面叙述进行研究时，请使用上下文。许多团队会先运行一次重建，然后将导出编辑为PRD标题。"
    },
    {
      "question": "我可以将此用于经过身份验证的产品仪表板吗？",
      "answer": "LinkToPrompt仅获取公共HTML。对于仅限登录的应用程序，请使用公共营销或文档URL，或将缺失区域粘贴到PRD中。"
    },
    {
      "question": "AI会在PRD中发明指标或推荐吗？",
      "answer": "可能会，除非你禁止它。声明统计数据、奖项和引用必须来自清理后的参考或你自己批准的副本——并在审核期间删除任何虚构的内容。"
    }
  ]
};

export default translation;
