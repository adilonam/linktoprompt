import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "使用 Replit Agent 克隆网站（+ 屏幕截图）",
  "description": "使用Replit Agent克隆网站：将公共URL粘贴到LinkToPrompt以获得AI提示以及可选的全页屏幕截图，然后在Replit中重建。免费，无需登录。",
  "readingTime": "11 分钟",
  "sections": [
    {
      "heading": "TL;DR：网址→提示+截图→Replit Agent",
      "paragraphs": [
        "**Short answer:** 至 **clone a website with Replit Agent**，将任何公共 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/en)（或 [/#tool](/#tool)），复制 AI 就绪文本提示和可选的全页屏幕截图，然后将该摘要粘贴到 Replit 项目内的 Replit Agent 中，迭代。免费，无需登录LinkToPrompt。如果截图失败，**text prompt still works**。",
        "LinkToPrompt获取**public HTML**，使用OpenAI构建文本提示，并可以通过其截图API显示全页截图。截图由LinkToPrompt**not**发送至OpenAI。 Replit Agent 是 Replit 的工作区人工智能助手，可以帮助编辑项目文件 - 确切的面板名称和计划功能会随着时间的推移而变化，因此请检查 [Replit 的文档](https://docs.replit.com/) 的帐户。",
        "想要同一篇文章中的Windsurf Cascade吗？请参阅组合指南[使用Windsurf或Replit Agent](/blog/clone-website-with-windsurf-replit-agent)克隆网站。更喜欢 Cursor 文件@提及？请参阅[使用Cursor](/blog/clone-website-with-cursor)克隆网站。更喜欢Claude Code？请参阅[使用Claude Code](/blog/clone-website-with-claude-code)克隆网站。"
      ]
    },
    {
      "heading": "Replit Agent 在此工作流程中有何用处？",
      "paragraphs": [
        "Replit 是一个基于浏览器的编码环境，您可以在其中创建应用程序并进行迭代，而无需进行本地设置。 **Replit Agent**（当您的计划中可用时）在该工作空间内工作：您描述一个目标，代理帮助更改项目文件以实现该目标。",
        "对于 **reference site you do not own**，不要依赖于纯粹的“克隆此 URL”聊天轮。首先从公共 HTML 生成 LinkToPrompt 简介，然后将冻结的 Markdown 粘贴到 Replit Agent 中，以便标签、部分顺序和 CTA 动词保持接地。",
        "仅笼统地描述 Replit Agent — 功能和 UI 标签因计划和产品更新而异。在承诺特定功能之前，请在 Replit 自己的文档中验证当前代理的访问权限和限制。"
      ],
      "bullets": [
        "托管工作区：在 Replit 中编辑并运行代码",
        "代理根据书面简报帮助实施",
        "LinkToPrompt 提供接地参考降价",
        "可选的整页屏幕截图以显示视觉权重"
      ]
    },
    {
      "heading": "版权和商标：重建模式，而不是品牌资产",
      "paragraphs": [
        "使用**learn layout and information architecture**（部分顺序、层次结构、交互模式）的参考站点，用于您自己的产品或学习。请勿将其他公司的徽标、商标、专有插图或逐字营销声明视为您的徽标、商标、专有插图或逐字营销声明。",
        "实践中：用您的文案替换品牌名称和产品 CTA；阻止第三方资产投入生产；使用模拟数据而不是抓取私有或经过身份验证的内容。 LinkToPrompt 仅读取**public HTML**，并不授予重用参考站点的权利。",
        "尊重Replit的条款和参考网站的服务条款。为学习或您拥有的网站而重建；请勿将此工作流程视为逐像素复制竞争对手的权限。"
      ],
      "bullets": [
        "为您的项目或学习重建布局和 IA",
        "在发布之前交换您的品牌、文案和图像",
        "跳过付费页面、仅限登录页面或非公开页面",
        "每个 Replit Agent 通行证一个公共 URL"
      ]
    },
    {
      "heading": "操作步骤：粘贴网址→提示（+截图）→Replit Agent",
      "paragraphs": [
        "**1. Pick one public screen.** 选择营销页面、文档页面或简单的登陆 URL，其中标题和 CTA 出现在初始 HTML 中。繁重的客户端渲染 shell 可能会稀疏提取，因为 LinkToPrompt 无法完全运行页面 JavaScript。",
        "**2. Generate in LinkToPrompt.** 打开[/#tool](/#tool)。模式：**Rebuild this web app** 适用于区域和 CTA，或 **Copy the design** 适用于颜色和类型。目标：**Generic**、**ChatGPT** 或 **Claude**（均生产可粘贴的三角裤）。如果您计划在 Replit 中附加图像，请启用可选屏幕截图。",
        "**3. Edit the markdown.** 修复产品名称，修剪嘈杂的页脚/法律行，添加与您的 Replit 项目匹配的堆栈约束（“React + Vite”、“Next.js App Router”、“仅限 HTML/CSS”），并列出 **non-goals**（无身份验证，仅模拟数据）。",
        "**4. Save the screenshot when it appears.** 下载整页图像。如果捕获失败，请继续使用文本提示 — 提示的生成不依赖于屏幕截图。",
        "**5. Brief Replit Agent.** 在您的Replit 项目中，打开代理（或工作区的代理风格聊天）。粘贴清理后的 Markdown。如果会话接受图像，请同时附上屏幕截图。要求制定一个将区域映射到文件的简短计划，然后实施一个屏幕。"
      ],
      "bullets": [
        "编辑后的 ​​Markdown 胜过无法重复使用的一次性聊天粘贴",
        "明确的非目标可以阻止意外的后端和结账流程",
        "与提示中的字符串相关的验收检查",
        "屏幕截图可选；文本是核心可交付成果"
      ]
    },
    {
      "heading": "复制粘贴简介Replit Agent可以遵循",
      "paragraphs": [
        "在清理后的 LinkToPrompt 导出后粘贴此块（或将导出合并到“参考规范”下）。调整堆栈行以匹配您的 Replit 模板。",
        "**Goal** — 使用我的产品的模拟数据将单个参考屏幕重建为 Replit 演示。匹配参考规范中的部分顺序和主要 CTA 标签。不要发明定价、推荐、评级、指标或奖项。",
        "**Reference spec** — 将 LinkToPrompt 重建（和可选的设计令牌）标记粘贴到此处。将其视为标签和层次结构的规范。",
        "**Visual reference** — 如果附加了整页屏幕截图，则仅将其用于间距、对齐和视觉粗细。当文本字符串与 OCR 猜测不一致时，首选 Markdown 中的文本字符串。",
        "**Replit notes** — 在该项目的现有堆栈中工作。为各部分创建重点文件；将第一遍保留在一个屏幕上。更喜欢模拟数据和静态内容。",
        "**Non-goals** — 无需身份验证，无需实时支付提供商，无需将第三方徽标或商标文字标记复制到 UI 中。",
        "**Process** — (1) 大纲文件和部分，(2) 实现结构和复制，(3) 将间距与屏幕截图（如果存在）对齐，(4) 停止并总结与验收列表不匹配的情况。",
        "**Acceptance checklist** — 主要导航标签符合规范； Hero H1 和主要 CTA 符合规范；部分计数和顺序匹配；没有发明的统计数据或推荐；仅限自有品牌。",
        "对于较长的填充骨架，请使用 [Web 应用程序克隆提示：复制粘贴模板](/blog/web-app-clone-prompt-template)。停止条件请参见[AI编码工具快速工程](/blog/prompt-engineering-ai-coding-tools)。"
      ]
    },
    {
      "heading": "在 Replit Agent 中迭代而不丢失引用的技巧",
      "paragraphs": [
        "将 **structure** 通道与 **visual** 通道分开。首次匹配标题、CTA 和卡片计数降价；然后根据屏幕截图调整间距和颜色。在每条消息中混合两者会导致重写工作布局。",
        "保留一个事实来源：Replit 项目中已编辑的LinkToPrompt 文件（例如`references/page-spec.md`）。当客服人员出现偏差时，仅粘贴不匹配的部分并引用接受标准——“主要 CTA 标签与提示匹配”、“功能网格是三张卡片，而不是四张。”",
        "如果代理无法在会话中附加图像，请将屏幕截图中的两个或三个视觉注释复制到 Markdown 中“视觉注释”标题下的项目符号中。仅文本就足以开始。",
        "诚实的产品限制：LinkToPrompt仅读取公共HTML；无法完全运行 JavaScript 重型页面；不在服务器端存储 URL、提示或屏幕截图； OpenAI处理提取的文本提示内容； LinkToPrompt 不会将屏幕截图发送至OpenAI。"
      ],
      "bullets": [
        "如果可能的话，每一代一个屏幕",
        "计划→实施→清单差异",
        "结构第一，打磨第二",
        "在发布副本之前根据提示验证事实"
      ]
    },
    {
      "heading": "相关工作流程",
      "paragraphs": [
        "比较 IDE 风格的代理？请参阅[使用Windsurf或Replit Agent](/blog/clone-website-with-windsurf-replit-agent)克隆网站、[使用Cursor](/blog/clone-website-with-cursor)克隆网站、[使用Claude Code](/blog/clone-website-with-claude-code)克隆网站，以及[使用GitHub Copilot](/blog/clone-website-with-github-copilot)克隆网站。",
        "更喜欢聊天构建器而不是 Replit 工作区？请参阅[将任何网站变成Lovable、Bolt或v0提示](/blog/website-to-lovable-bolt-v0-prompt)或[使用Base44](/blog/clone-website-with-base44)克隆网站。",
        "随时从[主页工具](/#tool)重新开始或浏览[博客](/blog)以获取更多网站提示指南。"
      ]
    }
  ],
  "faq": [
    {
      "question": "如何使用 URL 克隆带有 Replit Agent 的网站？",
      "answer": "将公共 URL 粘贴到 LinkToPrompt，选择“重建”或“复制设计”，复制 Markdown 提示（以及可选的全页屏幕截图），粘贴到 Replit 项目中的 Replit Agent，然后使用清单回复逐节迭代。"
    },
    {
      "question": "Replit Agent 可以直接打开实时网址吗？",
      "answer": "您可以将 URL 粘贴到聊天中，但客服人员仍然需要可靠的页面描述。 LinkToPrompt 将公共 URL 转换为编辑后的 ​​Markdown 简介（和可选的屏幕截图），您可以在会话中重复使用。"
    },
    {
      "question": "一定要截图成功吗？",
      "answer": "不会。即使屏幕截图不可用，LinkToPrompt也会生成文本提示。当你有图像时附上它；否则继续处理文本并自己注意视觉间隙。"
    },
    {
      "question": "Replit Agent 应该使用哪种 LinkToPrompt 模式？",
      "answer": "使用 Rebuild 进行结构和 CTA；令牌和视觉层次结构的设计。许多工作流程都会运行这两个部分，并在粘贴到 Replit Agent 之前合并这些部分。"
    },
    {
      "question": "LinkToPrompt是免费的吗？我需要一个帐户吗？",
      "answer": "LinkToPrompt无需登录即可在浏览器中免费使用。它不会在服务器端存储 URL、提示或屏幕截图。 Replit 有自己的帐户和计划要求 - 请检查 Replit 的文档以了解您计划中的代理可用性。"
    },
    {
      "question": "这与复制其他网站的品牌相同吗？",
      "answer": "不需要。使用工作流程为您自己的项目或学习重建布局和结构。除非获得许可，否则更换徽标、商标和独特的品牌资产。"
    },
    {
      "question": "这适用于 JavaScript 重的 SPA 吗？",
      "answer": "LinkToPrompt 读取公共 HTML 并且不完全执行页面 JavaScript，因此 SPA 可能会进行稀疏提取。首选静态营销或文档 URL，或者在介绍之前手动添加缺失的区域 Replit Agent。"
    }
  ]
};

export default translation;
