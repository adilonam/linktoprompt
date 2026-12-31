import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "GitHub Copilot：从 URL 克隆网站",
  "description": "用 GitHub Copilot 代理模式克隆网站：将 URL 粘贴到 LinkToPrompt，获取 AI 提示词 + 可选整页截图，然后在 VS Code 中迭代。",
  "readingTime": "12 分钟",
  "sections": [
    {
      "heading": "简短回答：URL 转提示词，然后 Copilot 代理模式",
      "paragraphs": [
        "要使用 URL 转提示词工作流**通过 GitHub Copilot（代理模式）克隆网站**：将公共 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/)（或[主页工具](/#tool)），复制生成的 AI 就绪文本提示词和可选的全页截图，然后将这些内容提供给 VS Code 中处于**代理模式**的 Copilot 并进行迭代。一个简单的“克隆此网站”聊天会让代理猜测标签和布局；一个固定的简报能让它保持专注。",
        "LinkToPrompt 获取公共 HTML，使用 OpenAI 构建文本提示词，并能通过其截图 API 显示全页截图。LinkToPrompt **不会**将截图发送给 OpenAI。截图是可选的——如果捕获失败，**文本提示词仍然有效**。",
        "本指南重点介绍 VS Code 中的 GitHub Copilot 代理模式。对于 Cursor 文件 @-提及，请参阅[Cursor 克隆提示词](/blog/clone-website-with-cursor)。对于 Claude Code，请参阅[如何使用 Claude Code 克隆网站](/blog/clone-website-with-claude-code)。对于 Windsurf 或 Replit Agent，请参阅[使用 Windsurf 或 Replit Agent 克隆网站](/blog/clone-website-with-windsurf-replit-agent)。对于 Gemini / Google AI Studio，请参阅[使用 Gemini 克隆网站](/blog/clone-website-with-gemini)。对于可重用骨架，请参阅[Web 应用克隆提示词：一个复制粘贴模板](/blog/web-app-clone-prompt-template)。规格清单：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。Lovable/Bolt/v0 → App Router：[Lovable.dev 到 Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new 到 Next.js](/blog/bolt-to-nextjs-prompt)。正在现代化您的网站？请参阅[使用 AI 重新设计您的网站](/blog/redesign-website-with-ai-prompt)。提取基础知识：[将网站转换为 AI 提示词](/blog/turn-website-into-ai-prompt)。"
      ]
    },
    {
      "heading": "版权和商标：重建模式，而非品牌资产",
      "paragraphs": [
        "使用参考网站来**学习布局和信息架构**——部分顺序、层级、交互模式——用于您自己的产品。不要将其他公司的标志、商标、专有插图或逐字营销声明作为您自己的内容发布。",
        "实际上：用您自己的文案替换品牌名称和产品 CTA；将第三方资产排除在生产之外；使用模拟数据而不是抓取私人或需要认证的内容。LinkToPrompt 只读取**公共 HTML**，不授予重用参考网站的权利。",
        "如果您正在练习，请一次重建一个屏幕并记录您所做的更改。这个习惯也能防止代理进入“像素完美克隆”模式，而您可能只需要一个起始构图。"
      ],
      "bullets": [
        "为您的项目或学习重建布局和 IA",
        "在发布前替换为您的品牌、文案和图像",
        "跳过付费墙、仅限登录或非公开页面",
        "每个代理首次处理一个公共 URL"
      ]
    },
    {
      "heading": "分步操作：粘贴 URL → 提示词（+ 截图）→ Copilot",
      "paragraphs": [
        "**1. 选择一个公共屏幕。** 选择一个营销页面、文档页面或简单的着陆页 URL，其中标题和 CTA 出现在初始 HTML 中。由于 LinkToPrompt 不会完全运行页面 JavaScript，重度客户端渲染的 Shell 可能会提取得很少。",
        "**2. 在 LinkToPrompt 中生成。** 打开 [/#tool](/#tool)。模式：对于区域和 CTA，选择**重建此 Web 应用**；对于颜色和类型，选择**复制设计**。目标：**Cursor** 或 **Generic**（两者都适用于面向编码的简报）。如果您计划在聊天中附加图像，请保持可选截图启用。",
        "**3. 编辑 Markdown。** 修复产品名称，修剪嘈杂的页脚/法律行，添加堆栈约束（“Next.js App Router, TypeScript, Tailwind”），并列出**非目标**（无认证，仅模拟数据）。将其保存为仓库中的文件——例如 `references/page-spec.md`。",
        "**4. 截图出现时保存。** 下载全页图像（例如 `references/page.png`）。如果捕获失败，请继续使用文本提示词并自行记录视觉未知项——提示词生成不依赖于截图。",
        "**5. 在代理模式下向 Copilot 简报。** 在 VS Code 中，打开 Copilot Chat 视图，将模式下拉菜单切换到**代理**，附加或 `#`-引用清理过的 Markdown（以及当您的设置接受图像时附加图像），请求一个将区域映射到文件的简短计划，然后实施。先结构，后润色。"
      ],
      "bullets": [
        "Git 中编辑过的 Markdown 优于一次性聊天粘贴",
        "明确的非目标可阻止意外的后端",
        "验收检查与提示词中的字符串绑定",
        "截图可选；文本是核心交付物"
      ]
    },
    {
      "heading": "GitHub Copilot 代理模式：如何运行循环",
      "paragraphs": [
        "在 VS Code 中，打开 Copilot Chat 视图，并从代理/模式下拉菜单中选择**代理**（标签可能会更改；如果您的 UI 不同，请查阅当前的 GitHub Copilot 文档）。代理模式专为多步骤工作而设计：它可以搜索工作区，提出文件编辑建议，并运行您批准的终端命令，直到任务完成或您将其重定向。",
        "最好将简报放在仓库中，以便 Copilot 可以读取稳定的路径。使用 `#file` / 添加文件附加 `references/page-spec.md`，或将文件拖入聊天。告诉 Copilot Markdown 对于**标签和部分顺序**是规范的；截图（如果已附加）对于**间距和视觉权重**是规范的；禁止发明文本中不存在的推荐语、指标或定价。",
        "当您想要控制时，从仅计划请求开始：阅读参考资料，列出组件和文件，暂时不要编写代码。确认计划，然后要求它实施。后续操作应精确——“匹配规范中的 H1 字符串”，“收紧英雄区域间隙以匹配截图”——而不是“重做整个页面”。",
        "当代理运行时，您可以通过后续操作进行引导，批准或拒绝终端命令，并撤消您不想要的编辑。将代理模式视为交互式的：迭代而不是期望一次完美的首次通过。",
        "将 Copilot 仅概括性地描述为 GitHub 的 AI 编码助手，在 IDE 中具有代理风格的聊天。确切的面板名称、模型选择器和图像附件支持因版本和计划而异——请参考当前产品文档以获取按钮标签。"
      ]
    },
    {
      "heading": "良好迭代循环的技巧",
      "paragraphs": [
        "将**结构**通过与**视觉**通过分开。首先将标题、CTA 和卡片数量与 Markdown 匹配；然后根据截图调整间距和颜色。在每条消息中混合两者会导致对有效布局的重写。",
        "保持一个单一的事实来源：编辑过的 LinkToPrompt 文件。当代理偏离时，只粘贴不匹配的部分并引用验收标准——“主要 CTA 标签与提示词匹配”，“侧边栏在重建部分列出了五个项目”。",
        "停止条件很重要。在开始之前定义完成：导航标签匹配，英雄 H1 匹配，部分顺序匹配，没有虚构的统计数据。使用[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)扩展该清单。",
        "诚实的产品限制：LinkToPrompt 只读取公共 HTML；不完全运行 JavaScript-heavy 页面；不在服务器端存储 URL、提示词或截图；OpenAI 处理提取的内容以生成文本提示词；LinkToPrompt 不会将截图发送给 OpenAI。"
      ],
      "bullets": [
        "尽可能每次生成一个屏幕",
        "计划 → 实施 → 清单差异",
        "先结构，后润色",
        "在发布文案之前验证提示词中的事实"
      ]
    },
    {
      "heading": "相关工作流",
      "paragraphs": [
        "偏好 Cursor 特定的 @-提及习惯？请参阅[如何使用 Cursor 克隆网站](/blog/clone-website-with-cursor)。偏好 Claude Code 或 Windsurf？请参阅[如何使用 Claude Code 克隆网站](/blog/clone-website-with-claude-code)和[使用 Windsurf 或 Replit Agent 克隆网站](/blog/clone-website-with-windsurf-replit-agent)。偏好 Gemini？请参阅[使用 Gemini 克隆网站](/blog/clone-website-with-gemini)。",
        "正在 Lovable、Bolt 或 v0 中构建？请参阅[将网站转换为 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。在任何代理之前想要一个填充骨架？请参阅[Web 应用克隆提示词：一个复制粘贴模板](/blog/web-app-clone-prompt-template)。停止条件：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。",
        "随时从[主页工具](/#tool)重新开始，或浏览[博客](/blog)以获取更多网站转提示词指南。"
      ]
    }
  ],
  "faq": [
    {
      "question": "Copilot 可以直接打开实时 URL 吗？",
      "answer": "您可以将 URL 粘贴到聊天中，但代理仍然需要可靠的页面描述。LinkToPrompt 将公共 URL 转换为可编辑的 Markdown 简报（和可选截图），您可以将其版本化到 Git 中并持续附加。"
    },
    {
      "question": "截图必须成功吗？",
      "answer": "不必。即使截图不可用，LinkToPrompt 也会生成文本提示词。有图像时附加它；否则继续使用文本并自行记录视觉空白。"
    },
    {
      "question": "我应该为 Copilot 代理模式使用哪种 LinkToPrompt 模式？",
      "answer": "对于结构和 CTA，使用“重建”模式；对于令牌和视觉层级，使用“设计”模式。许多工作流会同时运行这两种模式，并在提示 Copilot 之前将这些部分合并到一个参考文件中。"
    },
    {
      "question": "这和复制其他网站的品牌是一回事吗？",
      "answer": "不是。使用此工作流为您自己的项目或学习重建布局和结构。除非获得许可，否则请替换标志、商标和独特的品牌资产。"
    },
    {
      "question": "这适用于 JavaScript-heavy 的 SPA 吗？",
      "answer": "LinkToPrompt 只读取公共 HTML，不会完全执行页面 JavaScript，因此 SPA 可能会提取得很少。最好选择静态营销或文档 URL，或者在向 Copilot 简报之前手动添加缺失的区域。"
    }
  ]
};

export default translation;
