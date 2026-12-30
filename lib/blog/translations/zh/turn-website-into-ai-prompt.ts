import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "将网站转为 AI 提示词（+ 全页截图）",
  description:
    "粘贴任意公开 URL，将网站转为 AI 提示词及可选全页截图。免费链接转提示词工具——无需登录；截图失败时文本仍可用。",
  "readingTime": "11 分钟",
  "sections": [
    {
      "heading": "TL;DR：将任何网站转换为 AI 提示（+ 可选全页截图）",
      "paragraphs": [
        "**TL;DR —** 要**将任何网站转换为 AI 提示**，只需将公开 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/)（或[首页工具](/#tool)），选择模式和目标工具，即可获得结构化的 AI 准备好 Markdown 以及**可选的全页截图**。免费，无需登录。如果截图失败，**文本提示仍然有效**。可导出用于 ChatGPT、Claude、Cursor、Bolt、Lovable、v0 及类似工具。刚接触本品牌？请参见[什么是 LinkToPrompt？](/blog/what-is-linktoprompt)。 先在对话中粘贴：[面向 ChatGPT 与 Claude 的网站转提示词](/blog/website-to-prompt-chatgpt-claude)。",
        "当你希望 AI 模型理解网页时，直觉通常是粘贴截图或手动复制可见文本。截图会丢失结构：标题、按钮标签和表单字段变成模型必须猜测的像素。浏览器复制粘贴则得到无层级的碎片，且常包含你不关心的导航元素。优先使用 URL 转提示文本；比较两种方法请见[仅截图 vs URL 转提示](/blog/screenshot-to-code-vs-url-to-prompt)。",
        "构建者粘贴路径：[网站到 Lovable、Bolt 或 v0 提示](/blog/website-to-lovable-bolt-v0-prompt)。本地代理路径：[用 Cursor 克隆网站](/blog/clone-website-with-cursor)。多工具 UI 重建：[网页应用克隆：用 AI 复制任何 UI](/blog/clone-web-app-ui-with-ai)。Figma / 线框交接：[网站 URL 到 Figma 提示](/blog/website-to-figma-prompt)。",
        "另外三个玩法复用相同导出：[用 Bolt.new 克隆网站](/blog/clone-website-with-bolt)；[用 v0 克隆网站](/blog/clone-website-with-v0)；[GitHub Copilot 代理模式](/blog/clone-website-with-github-copilot)。将构建者预览迁移到 App Router？请见[Lovable.dev 到 Next.js](/blog/lovable-to-nextjs-prompt)。规范清单：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。视觉配对：[截图转提示](/blog/screenshot-to-prompt-website-rebuild)。更多内容请浏览[博客](/blog)。"
      ]
    },
    {
      "heading": "LinkToPrompt 读取什么——跳过什么？",
      "paragraphs": [
        "LinkToPrompt 通过 HTTP 获取**公开可用的 HTML**。它解析文档结构——标题、段落、链接、带有替代文本的图片和常见元标签，并在 CSS 或内联样式中出现时总结设计信号，如主色和字体族。",
        "它**不**像完整浏览器那样执行 JavaScript。单页应用几乎全部客户端渲染时，可能返回内容稀疏。付费墙页面、登录专用仪表盘和 localhost URL 不在范围内。该服务也**不**存储你的 URL 或生成的提示；每次运行从你的会话视角看都是临时的。",
        "提前了解这些限制能节省时间。如果提取的文本看起来为空，请在无痕窗口打开相同 URL，且不登录。如果仍然内容稀少，请用你自己的笔记或静态营销 URL 补充提示，而非认证的应用壳。"
      ],
      "bullets": [
        "适用：营销网站、博客、文档、简单的落地页",
        "效果不一：重度客户端渲染应用；尝试公开的落地页或文档 URL",
        "不适用：需要认证的页面或非 HTML 响应"
      ]
    },
    {
      "heading": "如何将 URL 转换为可用的克隆提示？",
      "paragraphs": [
        "从**目标**开始，而非 URL。重建整个产品需要 Rebuild 模式和面向编码的目标工具如 Cursor。向 ChatGPT 解释页面以做销售简报需要 Context 模式。复制外观和感觉需要 Design 模式。工具会根据意图调整输出中的章节标题和说明。",
        "粘贴 URL 并生成。检查 Markdown 是否缺少主文案、导航标签错误或页脚链接重复。在发送之前直接编辑输出中的这些行——小修正胜过给模型模糊的后续消息。",
        "在消息顶部用一小段添加约束：技术栈、“不虚构价格”、响应式断点或无障碍要求。提取的页面给出**存在的内容**；你的约束告诉模型**如何使用**这些内容。",
        "对于编码工具，将生成的提示与仓库或框架说明（“Next.js App Router，Tailwind”）配对。对于聊天工具，要求模型在起草前确认假设。如果你在克隆 UI 模式，请阅读[如何用 AI 克隆网页应用 UI](/blog/clone-web-app-ui-with-ai)获取工具特定措辞。"
      ]
    },
    {
      "heading": "应该选择哪个模式和目标工具？",
      "paragraphs": [
        "**Rebuild** 强调布局区域、组件边界和交互元素，便于代理重建可用界面。**Design** 注重令牌——颜色、字体比例、间距——及视觉层级，用于设计系统工作；详见[用 AI 复制网站设计系统](/blog/copy-website-design-system-ai)。**Context** 将页面扁平化为适合分析、摘要或产品问题的可读叙述，适用于 ChatGPT 和 Claude——详见[ChatGPT 和 Claude 的网站转提示](/blog/website-to-prompt-chatgpt-claude)。**Custom** 允许你用自定义指令行引导。",
        "目标工具预设调整语气：Cursor 提示提及文件和组件；v0、Lovable 和 Bolt 偏向 UI 生成；通用保持中立。你仍可编辑最终文本；预设是起点，不是限制。构建者专用粘贴步骤请见[如何将任何网站转为 Lovable、Bolt 或 v0 的提示](/blog/website-to-lovable-bolt-v0-prompt)。"
      ],
      "bullets": [
        "Rebuild → 从参考页面生成新代码库或功能等价",
        "Design → 从现有站点生成样式指南或 Tailwind 主题",
        "Context → 从实时文案进行研究、批评或内容重写",
        "Custom → 特殊任务（无障碍审核大纲、竞争对手拆解）"
      ]
    },
    {
      "heading": "发送前应做哪些质量检查？",
      "paragraphs": [
        "核实**关键字符串**：产品名称、价格、法律声明和 CTA 文案。提取可能遗漏图片或画布元素内的文本；需手动替换。",
        "去除噪音：超大菜单和重复的博客侧边栏增加无价值的令牌。删除多余部分或在前言中让模型忽略导航/页脚。",
        "检查**链接和资源**：标注哪些图片对品牌忠实度重要，哪些是装饰性素材。字体错误时，添加正确的 Google Fonts 或 Adobe 字体包名称。",
        "如果页面是你计划重建的落地页，请结合[如何写提示重建落地页](/blog/rebuild-landing-page-prompt)的工作流程，确保结构和转化元素明确。"
      ]
    },
    {
      "heading": "何时应重新生成，何时应手动编辑？",
      "paragraphs": [
        "更改模式或目标工具时应重新生成——这会重写提示顶部的框架段落。结构正确但部分事实错误时手动编辑更快，也能保持模型已识别的章节边界稳定。",
        "在编码代理中迭代设计时，将清理后的提示保存为仓库文件（如 `reference-page.md`），并对比不同版本的编辑。代理对文件上下文的处理优于反复粘贴聊天内容。",
        "提取后提示质量依然重要。使用[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)中的清单，添加验收标准、文件边界和测试步骤，防止模型偏离主题。",
        "将网站转为提示不是魔法——它是带有意图的结构化复制。LinkToPrompt 诚实地处理繁琐的抓取和解析步骤；你提供判断、约束和希望 AI 执行的下一步操作。"
      ]
    },
    {
      "heading": "更多指南",
      "paragraphs": [
        "需要提取后的可复用骨架？请见[网页应用克隆提示：复制粘贴模板](/blog/web-app-clone-prompt-template)。偏好产品规格简报？请见[网站到 PRD：AI 构建者的产品规格提示](/blog/website-to-prd-prompt)。偏好编码前的结构拆解？请见[如何用 AI 逆向工程网站](/blog/reverse-engineer-website-with-ai)。将 Lovable/Bolt/v0 预览转换为 Next.js？请见[Lovable.dev 到 Next.js：AI 提示工作流](/blog/lovable-to-nextjs-prompt)。想用 AI 现代化自己的网站？请见[用 AI 重新设计网站](/blog/redesign-website-with-ai-prompt)。重建商店页面？请见[用 Bolt 或 Lovable 重建在线商店](/blog/rebuild-online-store-bolt-lovable)。只复制一个 UI 区块？请见[从网站复制任何 UI](/blog/copy-ui-section-from-website-ai)。比较仅图片与 HTML 简报？请见[仅截图 vs URL 转提示](/blog/screenshot-to-code-vs-url-to-prompt)。Figma 线框图：[网站 URL 到 Figma 提示](/blog/website-to-figma-prompt)。",
        "代理交接：[Bolt.new](/blog/clone-website-with-bolt)、[Lovable](/blog/clone-website-with-lovable)、[v0](/blog/clone-website-with-v0)、[Cursor](/blog/clone-website-with-cursor)、[GitHub Copilot](/blog/clone-website-with-github-copilot)、[Claude Code](/blog/clone-website-with-claude-code)、[Windsurf 或 Replit Agent](/blog/clone-website-with-windsurf-replit-agent)、[Gemini / Google AI Studio](/blog/clone-website-with-gemini)、[复制任何 UI](/blog/clone-web-app-ui-with-ai)。免费截图：[截图我的网站](/blog/full-page-website-screenshot-free)。规范纪律：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。浏览完整[博客](/blog)索引。"
      ]
    }
  ],
  "faq": [
    {
      "question": "我如何将网站转换为 AI 提示？",
      "answer": "将公开 URL 粘贴到 LinkToPrompt，选择模式和目标工具，然后复制结构化 Markdown。该网站转提示/链接转提示步骤生成标题、CTA、布局线索和文案信号——以及文本旁的可选全页截图。免费，无需登录。"
    },
    {
      "question": "什么是网站转提示或链接转提示生成器？",
      "answer": "你粘贴公开页面 URL，LinkToPrompt 获取 HTML 并生成 AI 准备好的 Markdown（及可选全页截图）。然后你将该冻结简报粘贴到 ChatGPT、Claude、Cursor 或其他工具，而不是指望模型能浏览实时链接。"
    },
    {
      "question": "LinkToPrompt 会提供克隆提示和截图吗？",
      "answer": "会。每次运行都会从公开 HTML 生成 AI 准备好的文本提示。全页截图为可选，截图成功时显示在提示旁边。截图失败时，文本克隆提示仍然有效。"
    },
    {
      "question": "LinkToPrompt 能访问登录后的页面吗？",
      "answer": "不能。它只获取公开 HTML。如果内容仅登录后可见，请手动导出所需内容或使用公开的预发布 URL。"
    },
    {
      "question": "它会运行页面上的 JavaScript 吗？",
      "answer": "不会。它解析初始 HTML 响应。客户端渲染的网站可能需要不同的公开 URL 或你额外提供的说明。"
    },
    {
      "question": "我的 URL 会被保存在你们服务器上吗？",
      "answer": "LinkToPrompt 设计上不会存储提交的 URL 或生成的提示文本以供后续检索。请像对待任何敏感草稿一样保存输出到你偏好的位置。"
    },
    {
      "question": "我应该先使用哪个模式？",
      "answer": "探索未知页面时用 Context，视觉提取用 Design，想要代码结构时用 Rebuild。你可以切换模式并比较输出。"
    },
    {
      "question": "我可以商业使用这些提示吗？",
      "answer": "提示描述的是第三方网站的公开内容。请尊重你所引用网站的商标、版权和使用条款；LinkToPrompt 不授予复制该网站的权利。"
    },
    {
      "question": "什么是 LinkToPrompt？",
      "answer": "LinkToPrompt 是一款免费网页工具，将任何公开网站 URL 转换为 AI 准备好的文本提示及可选的全页截图。无需登录，且不在服务器端存储 URL、提示或截图。"
    }
  ]
};

export default translation;
