import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "使用 Windsurf 或 Replit Agent 克隆网站",
  "description": "使用 Windsurf Cascade 或 Replit Agent 克隆网站：将 URL 粘贴到 LinkToPrompt，复制提示词（+ 可选截图），然后在 agent 中迭代。",
  "readingTime": "12 分钟",
  "sections": [
    {
      "heading": "简短回答：URL 转提示词，然后用 Windsurf 或 Replit Agent",
      "paragraphs": [
        "要使用 URL 到提示词的工作流程通过 **Windsurf 或 Replit Agent 克隆网站**：将公开 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/)（或 [主页工具](/#tool)），复制生成的 AI 准备好文本提示词和可选的全页截图，然后将这些内容粘贴到 Windsurf 的 Cascade 聊天或 Replit Agent 中并进行迭代。仅发送“克隆此网站”的简短信息会让 agent 猜测标签和布局；一个固定的简报能让它们保持准确。",
        "LinkToPrompt 会获取公开 HTML，使用 OpenAI 构建文本提示词，并可显示来自其截图 API 的全页截图。截图 **不会** 被 LinkToPrompt 发送给 OpenAI。截图是可选的——如果截图失败，**文本提示词仍然有效**。",
        "本指南重点介绍 Windsurf Cascade 和 Replit Agent。有关 Cursor 文件 @-mentions，请参见 [如何用 Cursor 克隆网站](/blog/clone-website-with-cursor)。有关 GitHub Copilot agent 模式，请参见 [如何用 GitHub Copilot 克隆网站](/blog/clone-website-with-github-copilot)。有关 Claude Code（及 Windsurf 重叠路径），请参见 [如何用 Claude Code 克隆网站](/blog/clone-website-with-claude-code)。有关 Lovable、Bolt 和 v0，请参见 [将网站转换为 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。有关可复用骨架，请参见 [Web 应用克隆提示词：复制粘贴模板](/blog/web-app-clone-prompt-template)。"
      ]
    },
    {
      "heading": "版权和商标：重建模式，而非品牌资产",
      "paragraphs": [
        "使用参考网站来**学习布局和信息架构**——章节顺序、层级、交互模式——用于你自己的产品。不要将其他公司的标志、商标、专有插图或逐字营销声明作为自己的内容发布。",
        "实际操作中：用你自己的文案替换品牌名称和产品 CTA；生产环境中避免使用第三方资产；使用模拟数据而非抓取私有或需认证的内容。LinkToPrompt 仅读取**公开 HTML**，不授予重用参考网站的权利。",
        "如果你在练习，建议一次重建一个屏幕并记录所做更改。这个习惯还能防止 agent 进入“像素级完美克隆”模式，而你其实只需要一个起始布局。"
      ],
      "bullets": [
        "为你的项目或学习重建布局和信息架构",
        "发布前替换为你的品牌、文案和图像",
        "跳过付费墙、登录限制或非公开页面",
        "每个首次 agent 传递只用一个公开 URL"
      ]
    },
    {
      "heading": "逐步操作：粘贴 URL → 提示词（+ 截图）→ agent",
      "paragraphs": [
        "**1. 选择一个公开屏幕。** 选择一个营销页、文档页或简单的落地页 URL，确保标题和 CTA 出现在初始 HTML 中。重度客户端渲染的壳可能提取内容较少，因为 LinkToPrompt 不会完全执行页面 JavaScript。",
        "**2. 在 LinkToPrompt 生成。** 打开 [/#tool](/#tool)。模式：选择 **Rebuild this web app** 以重建区域和 CTA，或选择 **Copy the design** 以获取颜色和排版。目标：选择 **Generic**（如果你喜欢聊天式框架，也可选 Claude）。如果计划在 agent 中附加图片，保持可选截图开启。",
        "**3. 编辑 markdown。** 修正产品名称，删减杂乱的页脚/法律信息，添加技术栈限制（“Next.js App Router, TypeScript, Tailwind” 或 “Replit web app with …”），并列出**非目标**（无认证，仅模拟数据）。当工具支持工作区文件系统时，保存为项目文件。",
        "**4. 截图出现时保存。** 下载全页图片。如果截图失败，继续使用文本提示词，并自行记录视觉未知点——提示词生成不依赖截图。",
        "**5. 简报 Windsurf 或 Replit Agent。** 粘贴或附加清理后的提示词（以及工具支持时的图片）。请求一个简短计划，将区域映射到文件，然后开始实现。先搭结构，再打磨细节。"
      ],
      "bullets": [
        "编辑后的 markdown 优于一次性聊天粘贴",
        "明确非目标避免意外后端实现",
        "验收检查与提示词中的字符串绑定",
        "截图可选；文本是核心交付物"
      ]
    },
    {
      "heading": "Windsurf Cascade：如何运行循环",
      "paragraphs": [
        "在 Windsurf 中，打开你的项目，使用 Cascade 处理清理后的 markdown（和可选截图）。建议将简报放入仓库中，例如 `references/page-spec.md`，这样 Cascade 可以读取稳定路径，而不是每次都长时间重复粘贴。",
        "先请求仅包含计划的回复：阅读参考，列出组件和文件，暂不写代码。确认计划后再实现。后续请求应针对性强——“匹配规范中的 H1 字符串”，“调整主视觉间距以匹配截图”——而非“重做整页”。",
        "如果你的会话中 Cascade 无法附加图片，可从截图中复制两三个视觉笔记（内容宽度感、卡片密度、主视觉裁剪）作为 markdown 中“视觉笔记”标题下的项目符号。仅文本足以启动。",
        "仅将 Windsurf 描述为带有 agent 式聊天（Cascade）的 AI 编码环境。功能和 UI 标签会随时间变化；请参考当前产品文档获取准确按钮名称。"
      ]
    },
    {
      "heading": "Replit Agent：如何运行循环",
      "paragraphs": [
        "在 Replit 项目中，打开 Agent（或工作区的 agent 式聊天），将清理后的 LinkToPrompt 导出内容作为首次简报粘贴。以与你期望的 Replit 应用结构相符的技术栈和非目标开头——语言、框架和“仅模拟数据”。",
        "当 Agent UI 支持图片时，附加或上传全页截图。告诉它 markdown 版本优先于文案和章节顺序；图片优先于间距和视觉权重；不要凭空添加提示词中没有的价格、推荐或指标。",
        "当 Agent 提供规划步骤时，先请求章节计划。首次生成后，回复时列出与提示词不符的检查清单，而非模糊的“让它更接近”。持续迭代单屏幕，直到验收检查通过。",
        "仅将 Replit Agent 一般描述为工作区内的 AI 助手，能编辑项目文件。具体面板名称和功能各异；请查阅 Replit 当前文档以制定计划。"
      ]
    },
    {
      "heading": "良好迭代循环的技巧",
      "paragraphs": [
        "将**结构**调整与**视觉**调整分开。先匹配标题、CTA 和卡片数量与 markdown；再根据截图调整间距和颜色。每条消息混合两者容易导致已完成布局被重写。",
        "保持唯一事实来源：编辑后的 LinkToPrompt 文件。当 agent 偏离时，仅粘贴不匹配的部分并引用验收标准——“主 CTA 标签匹配提示词”，“侧边栏列出重建章节中的五项”。",
        "停止条件很重要。开始前定义完成标准：导航标签匹配，主视觉 H1 匹配，章节顺序匹配，无凭空添加的统计数据。可参考 [AI 编码工具的提示词工程](/blog/prompt-engineering-ai-coding-tools) 扩展该清单。",
        "诚实的产品限制：LinkToPrompt 仅读取公开 HTML；不完全执行重度 JavaScript 页面；不在服务器端存储 URL、提示词或截图；OpenAI 处理提取的文本内容；截图不会被 LinkToPrompt 发送给 OpenAI。"
      ],
      "bullets": [
        "尽可能每次生成一个屏幕",
        "计划 → 实现 → 检查清单差异",
        "先结构后打磨",
        "发布文案前核实提示词中的事实"
      ]
    },
    {
      "heading": "相关工作流程",
      "paragraphs": [
        "需要 Cursor 特定的 @-mention 习惯？请参见 [如何用 Cursor 克隆网站](/blog/clone-website-with-cursor)。喜欢在 VS Code 中用 GitHub Copilot？请参见 [如何用 GitHub Copilot 克隆网站](/blog/clone-website-with-github-copilot)。偏好 Claude Code 及共享 Windsurf 路径？请参见 [如何用 Claude Code 克隆网站](/blog/clone-website-with-claude-code)。",
        "想用 Lovable、Bolt 或 v0 构建？请参见 [将网站转换为 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。想在任何 agent 之前先用填充骨架？请参见 [Web 应用克隆提示词：复制粘贴模板](/blog/web-app-clone-prompt-template)。",
        "随时可从 [主页工具](/#tool) 重新开始，或浏览 [博客](/blog) 获取更多网站转提示词指南。"
      ]
    }
  ],
  "faq": [
    {
      "question": "Windsurf 或 Replit Agent 能直接打开实时 URL 吗？",
      "answer": "你可以在聊天中粘贴 URL，但 agent 仍然需要可靠的页面描述。LinkToPrompt 会将公开 URL 转换为编辑过的 markdown 简报（和可选截图），你可以跨会话重复使用。"
    },
    {
      "question": "截图必须成功吗？",
      "answer": "不必。即使截图不可用，LinkToPrompt 也会生成文本提示词。有截图时附加图片；否则继续用文本并自行记录视觉缺失。"
    },
    {
      "question": "我应该为 Windsurf 或 Replit Agent 使用哪个 LinkToPrompt 模式？",
      "answer": "结构和 CTA 用 Rebuild 模式；令牌和视觉层级用 Design 模式。许多工作流程会同时运行两者，并在提示 agent 前合并成一个参考文件。"
    },
    {
      "question": "这是不是等同于复制另一个网站的品牌？",
      "answer": "不是。使用该工作流程重建你自己的项目或学习的布局和结构。除非获得许可，否则请替换标志、商标和独特品牌资产。"
    },
    {
      "question": "这能用于 JavaScript 重度的 SPA 吗？",
      "answer": "LinkToPrompt 读取公开 HTML，不会完全执行页面 JavaScript，因此 SPA 可能提取内容较少。建议使用静态营销页或文档页 URL，或在简报 agent 前手动补充缺失区域。"
    }
  ]
};

export default translation;
