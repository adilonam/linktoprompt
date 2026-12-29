import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "如何使用 GitHub Copilot（Agent 模式）克隆网站",
  "description": "在 VS Code 中使用 GitHub Copilot agent 模式克隆网站：将 URL 粘贴到 LinkToPrompt，复制提示词（+ 可选截图），然后在 Copilot 中迭代。",
  "readingTime": "12 分钟",
  "sections": [
    {
      "heading": "简短回答：URL 转提示词，然后 Copilot agent 模式",
      "paragraphs": [
        "要使用 URL 转提示词工作流通过 **GitHub Copilot（agent 模式）克隆网站**：将公开 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/)（或 [首页工具](/#tool)），复制生成的 AI 准备好文本提示词和可选的全页截图，然后在 VS Code 中以 **agent 模式** 将这些内容交给 Copilot 并进行迭代。简单的“克隆此网站”聊天会让 agent 猜测标签和布局；固定的简报则让它有据可依。",
        "LinkToPrompt 会抓取公开 HTML，使用 OpenAI 构建文本提示词，并可通过其截图 API 显示全页截图。截图 **不会** 被 LinkToPrompt 发送给 OpenAI。截图是可选的——如果截图失败，**文本提示词仍然有效**。",
        "本指南重点介绍 VS Code 中的 GitHub Copilot agent 模式。关于 Cursor 文件 @-提及，请参见 [Cursor 克隆提示](/blog/clone-website-with-cursor)。关于 Claude Code，请参见 [如何使用 Claude Code 克隆网站](/blog/clone-website-with-claude-code)。关于 Windsurf 或 Replit Agent，请参见 [使用 Windsurf 或 Replit Agent 克隆网站](/blog/clone-website-with-windsurf-replit-agent)。关于 Gemini / Google AI Studio，请参见 [使用 Gemini 克隆网站](/blog/clone-website-with-gemini)。关于可复用骨架，请参见 [Web 应用克隆提示：复制粘贴模板](/blog/web-app-clone-prompt-template)。规范清单见：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。Lovable/Bolt/v0 → App Router： [Lovable.dev 到 Next.js](/blog/lovable-to-nextjs-prompt)。想要现代化自己的网站？请参见 [用 AI 重新设计网站](/blog/redesign-website-with-ai-prompt)。提取基础知识见：[将网站转为 AI 提示词](/blog/turn-website-into-ai-prompt)。"
      ]
    },
    {
      "heading": "版权和商标：重建模式，而非品牌资产",
      "paragraphs": [
        "使用参考网站来**学习布局和信息架构**——章节顺序、层级、交互模式——用于你自己的产品。不要将其他公司的标志、商标、专有插图或逐字营销声明作为自己的内容发布。",
        "实际上：用你自己的文案替换品牌名称和产品 CTA；生产环境中不要使用第三方资产；使用模拟数据，避免抓取私有或需认证的内容。LinkToPrompt 仅读取**公开 HTML**，不授予重用参考网站的权利。",
        "如果你在练习，建议一次重建一个页面并记录所做更改。这个习惯还能避免 agent 进入“像素级克隆”模式，而你其实只需要一个起始布局。"
      ],
      "bullets": [
        "为你的项目或学习重建布局和信息架构",
        "发布前替换为你的品牌、文案和图像",
        "跳过付费墙、登录限制或非公开页面",
        "每次 agent 运行只用一个公开 URL"
      ]
    },
    {
      "heading": "逐步操作：粘贴 URL → 生成提示词（+截图）→ Copilot",
      "paragraphs": [
        "**1. 选择一个公开页面。** 选择营销页、文档页或简单的落地页 URL，确保标题和 CTA 出现在初始 HTML 中。重度客户端渲染的壳可能提取内容较少，因为 LinkToPrompt 不会完全执行页面 JavaScript。",
        "**2. 在 LinkToPrompt 生成。** 打开 [/#tool](/#tool)。模式选择：针对区域和 CTA 选“重建此 Web 应用”，针对颜色和字体选“复制设计”。目标选择：**Cursor** 或 **Generic**（两者都适合作为面向编码的简报）。如果计划在聊天中附加图片，保持截图选项开启。",
        "**3. 编辑 Markdown。** 修正产品名称，删减冗余的页脚/法律信息，添加技术栈限制（“Next.js App Router、TypeScript、Tailwind”），并列出**非目标**（无认证，仅模拟数据）。保存为仓库中的文件，例如 `references/page-spec.md`。",
        "**4. 截图出现时保存。** 下载全页图片（例如 `references/page.png`）。如果截图失败，继续使用文本提示词，并自行记录视觉未知点——提示词生成不依赖截图。",
        "**5. 在 agent 模式下简报 Copilot。** 在 VS Code 中打开 Copilot Chat，将模式下拉切换到 **Agent**，附加或用 `#` 引用已清理的 Markdown（以及支持图片时的截图），请求一个映射区域到文件的简短计划，然后开始实现。先搭结构，再细化。"
      ],
      "bullets": [
        "Git 中编辑的 Markdown 优于一次性聊天粘贴",
        "明确非目标可避免意外后端实现",
        "验收检查与提示词中的字符串挂钩",
        "截图可选；文本是核心交付物"
      ]
    },
    {
      "heading": "GitHub Copilot agent 模式：如何运行循环",
      "paragraphs": [
        "在 VS Code 中打开 Copilot Chat 视图，从代理/模式下拉菜单选择 **Agent**（标签可能变化；若界面不同，请查阅最新 GitHub Copilot 文档）。Agent 模式适合多步骤工作：它可以搜索工作区、提出文件编辑建议，并执行你批准的终端命令，直到任务完成或你重新指示。",
        "建议将简报放入仓库，以便 Copilot 读取稳定路径。用 `#file` / 添加文件附加 `references/page-spec.md`，或将文件拖入聊天。告诉 Copilot Markdown 是**标签和章节顺序**的规范；截图（若附加）是**间距和视觉权重**的规范；禁止它凭空编造推荐、指标或文本中未出现的价格信息。",
        "如果你想掌控流程，先只请求计划：阅读参考，列出组件和文件，暂不写代码。确认计划后，再请求实现。后续操作应精准——“匹配规范中的 H1 字符串”、“调整主视觉间距以符合截图”——而非“重做整个页面”。",
        "运行时，你可以用后续指令引导，批准或拒绝终端命令，撤销不想要的编辑。将 agent 模式视为交互式：迭代改进，而非期待一次完美。",
        "描述 Copilot 时，只需笼统称其为 GitHub 的 AI 编码助手，带有 IDE 中的 agent 式聊天。具体面板名称、模型选择器和图片附件支持因版本和计划不同而异——请依赖最新产品文档确认按钮标签。"
      ]
    },
    {
      "heading": "良好迭代循环的技巧",
      "paragraphs": [
        "将**结构**调整与**视觉**调整分开。先匹配标题、CTA 和卡片数量与 Markdown；再根据截图调整间距和颜色。每条消息混合两者容易导致已正常布局被反复重写。",
        "保持唯一可信源：编辑后的 LinkToPrompt 文件。当 agent 偏离时，只粘贴不匹配的部分并引用验收标准——“主 CTA 标签与提示词匹配”、“侧边栏列出五项重建内容”。",
        "停止条件很重要。开始前定义完成标准：导航标签匹配，主视觉 H1 匹配，章节顺序匹配，无虚构统计。可参考 [AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools) 扩展清单。",
        "产品限制须诚实说明：LinkToPrompt 仅读取公开 HTML；不完全执行重度 JavaScript 页面；不在服务器端存储 URL、提示词或截图；OpenAI 仅处理提取的文本内容；截图不会被 LinkToPrompt 发送给 OpenAI。"
      ],
      "bullets": [
        "尽可能一次生成一个页面",
        "计划 → 实现 → 清单差异检查",
        "先结构，后润色",
        "发布文案前核实提示词中的事实"
      ]
    },
    {
      "heading": "相关工作流",
      "paragraphs": [
        "偏好 Cursor 特定的 @-提及习惯？请参见 [如何使用 Cursor 克隆网站](/blog/clone-website-with-cursor)。偏好 Claude Code 或 Windsurf？请参见 [如何使用 Claude Code 克隆网站](/blog/clone-website-with-claude-code) 和 [使用 Windsurf 或 Replit Agent 克隆网站](/blog/clone-website-with-windsurf-replit-agent)。偏好 Gemini？请参见 [使用 Gemini 克隆网站](/blog/clone-website-with-gemini)。",
        "正在使用 Lovable、Bolt 或 v0 构建？请参见 [将网站转为 Lovable、Bolt 或 v0 提示词](/blog/website-to-lovable-bolt-v0-prompt)。想要在任何 agent 之前获得填充骨架？请参见 [Web 应用克隆提示：复制粘贴模板](/blog/web-app-clone-prompt-template)。停止条件见：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。",
        "随时可从 [首页工具](/#tool) 重新开始，或浏览 [博客](/blog) 获取更多网站转提示词指南。"
      ]
    }
  ],
  "faq": [
    {
      "question": "Copilot 能直接打开实时 URL 吗？",
      "answer": "你可以在聊天中粘贴 URL，但 agent 仍需要可靠的页面描述。LinkToPrompt 会将公开 URL 转换为编辑过的 Markdown 简报（和可选截图），你可以在 git 中版本控制并稳定附加。"
    },
    {
      "question": "截图必须成功吗？",
      "answer": "不必。即使截图不可用，LinkToPrompt 也会生成文本提示词。有截图时附加图片；否则继续用文本并自行记录视觉缺失。"
    },
    {
      "question": "Copilot agent 模式应使用哪个 LinkToPrompt 模式？",
      "answer": "结构和 CTA 用“重建”模式；令牌和视觉层级用“设计”模式。许多工作流会同时运行两者，并在提示 Copilot 前合并成一个参考文件。"
    },
    {
      "question": "这是不是等同于复制别人的品牌？",
      "answer": "不是。请用该工作流重建你自己的项目或学习用的布局和结构。除非获得许可，否则替换标志、商标和独特品牌资产。"
    },
    {
      "question": "这方法适用于重度 JavaScript 单页应用（SPA）吗？",
      "answer": "LinkToPrompt 读取公开 HTML，不会完全执行页面 JavaScript，因此 SPA 可能提取内容较少。建议使用静态营销页或文档页 URL，或在简报 Copilot 前手动补充缺失区域。"
    }
  ]
};

export default translation;
