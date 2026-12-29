import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "使用 Windsurf 或 Replit Agent 克隆网站",
  "description": "使用 Windsurf Cascade 或 Replit Agent 克隆网站：将 URL 粘贴到 LinkToPrompt 中，复制提示（+可选的屏幕截图），然后在代理中迭代。",
  "readingTime": "12 分钟",
  "sections": [
    {
      "heading": "简短回答：URL 转提示，然后使用 Windsurf 或 Replit Agent",
      "paragraphs": [
        "要使用 URL 转提示工作流**通过 Windsurf 或 Replit Agent 克隆网站**：将公共 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/)（或 [主页工具](/#tool)）中，复制生成的 AI 就绪文本提示和可选的全页屏幕截图，然后将这些内容粘贴到 Windsurf 的 Cascade 聊天或 Replit Agent 中并进行迭代。一个简单的“克隆此网站”消息会让代理猜测标签和布局；一个固定的简报能让它们保持专注。",
        "LinkToPrompt 获取公共 HTML，使用 OpenAI 构建文本提示，并可以通过其屏幕截图 API 显示全页屏幕截图。LinkToPrompt **不会**将屏幕截图发送给 OpenAI。屏幕截图是可选的——如果捕获失败，**文本提示仍然有效**。",
        "本指南重点介绍 Windsurf Cascade 和 Replit Agent。有关 Cursor 文件 @ 提及，请参阅 [如何使用 Cursor 克隆网站](/blog/clone-website-with-cursor)。有关 GitHub Copilot 代理模式，请参阅 [如何使用 GitHub Copilot 克隆网站](/blog/clone-website-with-github-copilot)。有关 Claude Code（以及 Windsurf 重叠路径），请参阅 [如何使用 Claude Code 克隆网站](/blog/clone-website-with-claude-code)。有关 Lovable、Bolt 和 v0，请参阅 [将网站转换为 Lovable、Bolt 或 v0 提示](/blog/website-to-lovable-bolt-v0-prompt)。有关可重用骨架，请参阅 [Web 应用克隆提示：复制粘贴模板](/blog/web-app-clone-prompt-template)。"
      ]
    },
    {
      "heading": "版权和商标：重建模式，而非品牌资产",
      "paragraphs": [
        "使用参考网站来**学习布局和信息架构**——部分顺序、层级、交互模式——用于您自己的产品。不要将其他公司的徽标、商标、专有插图或原封不动的营销声明作为您自己的内容发布。",
        "实践中：用您自己的文案替换品牌名称和产品 CTA；将第三方资产排除在生产之外；使用模拟数据而不是抓取私有或需要认证的内容。LinkToPrompt 只读取**公共 HTML**，不授予重用参考网站的权利。",
        "如果您正在练习，请一次重建一个屏幕并记录您所做的更改。这个习惯还可以防止代理进入“像素完美克隆”模式，而您只需要一个起始构图。"
      ],
      "bullets": [
        "为您的项目或学习重建布局和信息架构",
        "在发布前替换为您的品牌、文案和图像",
        "跳过付费墙、仅限登录或非公共页面",
        "每次代理首次处理一个公共 URL"
      ]
    },
    {
      "heading": "逐步操作：粘贴 URL → 提示（+屏幕截图）→ 代理",
      "paragraphs": [
        "**1. 选择一个公共屏幕。** 选择一个营销页面、文档页面或简单的着陆页 URL，其中标题和 CTA 出现在初始 HTML 中。由于 LinkToPrompt 不会完全运行页面 JavaScript，因此大量客户端渲染的外壳可能会提取得不完整。",
        "**2. 在 LinkToPrompt 中生成。** 打开 [/#tool](/#tool)。模式：对于区域和 CTA，选择**重建此 Web 应用**；对于颜色和类型，选择**复制设计**。目标：**通用**（如果您喜欢聊天形式的框架，也可以选择 Claude）。如果您计划在代理中附加图像，请保持可选屏幕截图启用。",
        "**3. 编辑 Markdown。** 修复产品名称，修剪冗余的页脚/法律条款，添加技术栈限制（“Next.js App Router, TypeScript, Tailwind”或“Replit web app with …”），并列出**非目标**（无认证，仅模拟数据）。当工具支持工作区文件系统时，将其保存为项目中的文件。",
        "**4. 屏幕截图出现时保存。** 下载全页图像。如果捕获失败，请继续使用文本提示并自行记录视觉未知项——提示生成不依赖于屏幕截图。",
        "**5. 简要说明 Windsurf 或 Replit Agent。** 粘贴或附加清理后的提示（以及工具接受图像时附加图像）。要求提供一个将区域映射到文件的简短计划，然后实施。先结构，后润色。"
      ],
      "bullets": [
        "编辑过的 Markdown 优于一次性聊天粘贴",
        "明确的非目标可避免意外的后端",
        "验收检查与提示中的字符串相关联",
        "屏幕截图可选；文本是核心交付物"
      ]
    },
    {
      "heading": "Windsurf Cascade：如何运行循环",
      "paragraphs": [
        "在 Windsurf 中，打开您的项目并使用 Cascade 处理清理过的 Markdown（和可选的屏幕截图）。最好将简报放在仓库中——例如 `references/page-spec.md`——这样 Cascade 就可以读取一个稳定的路径，而不是每次都进行冗长的重新粘贴。",
        "从仅计划的请求开始：阅读参考资料，列出组件和文件，暂时不要编写代码。确认计划，然后实施。后续操作应精确——“匹配规范中的 H1 字符串”，“收紧英雄区域间距以匹配屏幕截图”——而不是“重做整个页面”。",
        "如果 Cascade 在您的会话中无法附加图像，请将屏幕截图中的两三个视觉注释（内容宽度感、卡片密度、英雄区域裁剪）复制到 Markdown 中“视觉注释”标题下的项目符号中。仅文本就足以开始。",
        "仅将 Windsurf 描述为一个带有代理式聊天（Cascade）的 AI 编码环境。功能和 UI 标签会随时间变化；请参考当前的产品文档以获取确切的按钮名称。"
      ]
    },
    {
      "heading": "Replit Agent：如何运行循环",
      "paragraphs": [
        "在 Replit 项目中，打开 Agent（或您工作区的代理式聊天），并将清理过的 LinkToPrompt 导出作为第一个简报粘贴。以与您希望 Replit 应用结构相匹配的技术栈和非目标开头——语言、框架和“仅模拟数据”。",
        "当 Agent UI 在您的会话中接受图像时，附加或上传全页屏幕截图。告诉它 Markdown 在文案和部分顺序上占优；图像在间距和视觉权重上占优；不要编造提示中没有的价格、推荐或指标。",
        "当 Agent 提供规划步骤时，在生成之前请求一个部分计划。第一次通过后，回复一个与提示不匹配的清单，而不是模糊的“让它更接近”。继续在一个屏幕上迭代，直到通过验收检查。",
        "仅将 Replit Agent 概括性地描述为一个工作区内的 AI 助手，可以编辑项目文件。确切的面板名称和功能各不相同；请查阅 Replit 的当前文档以了解您的计划。"
      ]
    },
    {
      "heading": "良好迭代循环的技巧",
      "paragraphs": [
        "将**结构**通过与**视觉**通过分开。首先将标题、CTA 和卡片数量与 Markdown 匹配；然后根据屏幕截图调整间距和颜色。在每条消息中混合两者会导致对现有布局的重写。",
        "保持一个单一的事实来源：编辑过的 LinkToPrompt 文件。当代理偏离时，只粘贴不匹配的部分并引用验收标准——“主要 CTA 标签与提示匹配”，“侧边栏在重建部分列出了五个项目”。",
        "停止条件很重要。在开始之前定义完成：导航标签匹配，英雄 H1 匹配，部分顺序匹配，没有编造的统计数据。使用 [AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools) 扩展该清单。",
        "诚实的产品限制：LinkToPrompt 只读取公共 HTML；不完全运行大量 JavaScript 的页面；不在服务器端存储 URL、提示或屏幕截图；OpenAI 处理提取的内容以生成文本提示；LinkToPrompt 不会将屏幕截图发送给 OpenAI。"
      ],
      "bullets": [
        "尽可能每次生成一个屏幕",
        "计划 → 实施 → 清单差异",
        "先结构，后润色",
        "在发布文案之前验证提示中的事实"
      ]
    },
    {
      "heading": "相关工作流",
      "paragraphs": [
        "需要 Cursor 特定的 @ 提及习惯？请参阅 [如何使用 Cursor 克隆网站](/blog/clone-website-with-cursor)。更喜欢 VS Code 中的 GitHub Copilot？请参阅 [如何使用 GitHub Copilot 克隆网站](/blog/clone-website-with-github-copilot)。更喜欢带有共享 Windsurf 路径的 Claude Code？请参阅 [如何使用 Claude Code 克隆网站](/blog/clone-website-with-claude-code)。",
        "改用 Lovable、Bolt 或 v0 构建？请参阅 [将网站转换为 Lovable、Bolt 或 v0 提示](/blog/website-to-lovable-bolt-v0-prompt)。想要在任何代理之前填充骨架？请参阅 [Web 应用克隆提示：复制粘贴模板](/blog/web-app-clone-prompt-template)。",
        "随时从 [主页工具](/#tool) 重新开始，或浏览 [博客](/blog) 获取更多网站转提示指南。"
      ]
    }
  ],
  "faq": [
    {
      "question": "Windsurf 或 Replit Agent 能直接打开实时 URL 吗？",
      "answer": "您可以将 URL 粘贴到聊天中，但代理仍然需要可靠的页面描述。LinkToPrompt 将公共 URL 转换为可跨会话重用的编辑过的 Markdown 简报（和可选的屏幕截图）。"
    },
    {
      "question": "屏幕截图必须成功吗？",
      "answer": "不。即使屏幕截图不可用，LinkToPrompt 也会生成文本提示。当您有图像时附加它；否则，请继续使用文本并自行记录视觉上的缺失。"
    },
    {
      "question": "我应该为 Windsurf 或 Replit Agent 使用哪种 LinkToPrompt 模式？",
      "answer": "对于结构和 CTA，使用“重建”模式；对于令牌和视觉层次结构，使用“设计”模式。许多工作流会同时运行这两种模式，并在提示代理之前将这些部分合并到一个参考文件中。"
    },
    {
      "question": "这和复制其他网站的品牌是一回事吗？",
      "answer": "不。使用此工作流为您自己的项目或学习重建布局和结构。除非获得许可，否则请替换徽标、商标和独特的品牌资产。"
    },
    {
      "question": "这适用于大量使用 JavaScript 的 SPA 吗？",
      "answer": "LinkToPrompt 读取公共 HTML，不会完全执行页面 JavaScript，因此 SPA 可能会提取得不完整。最好选择静态营销或文档 URL，或者在向代理简报之前手动添加缺失的区域。"
    }
  ]
};

export default translation;
