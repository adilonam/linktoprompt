import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "使用 Gemini / AI Studio 克隆网站（附截图）",
  "description": "粘贴任何公开 URL，获取 Gemini 和 Google AI Studio 重建提示及可选的整页截图——免费，无需登录。即使截图失败，文本仍然有效。",
  "readingTime": "11 分钟",
  "sections": [
    {
      "heading": "TL;DR：公开 URL → Gemini / AI Studio 提示 + 可选截图",
      "paragraphs": [
        "**简短回答：** 将任何公开网站 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/en)（或 [/#tool](/#tool)），复制 AI 准备好的文本提示和可选的整页截图，然后在 **Gemini** 应用、**Google AI Studio** 或 **Gemini CLI** 中重建一个屏幕。免费，无需登录。仅有“克隆此站点”信息会让模型猜测；冻结的简报能让标签和布局更准确。如果截图失败，**文本提示仍然有效**。",
        "**LinkToPrompt** 是一个免费的网页工具，将公开 URL 转换为从提取的公开 HTML（通过 OpenAI）生成的 AI 准备文本提示，并提供可选的整页截图以供展示/下载。它不在服务器端存储 URL、提示或截图，也不会完全执行 JavaScript 重度单页应用。截图不会被 LinkToPrompt 发送给 OpenAI。",
        "偏好 IDE 代理？请参见 [使用 Cursor 克隆网站](/blog/clone-website-with-cursor)。需要 Next.js App Router 栈头？请参见 [网站 URL 转 Next.js App Router 提示](/blog/url-to-nextjs-prompt)。先做聊天分析？请参见 [网站转 ChatGPT/Claude 提示](/blog/website-to-prompt-chatgpt-claude)。可复用骨架模板：[Web 应用克隆提示模板](/blog/web-app-clone-prompt-template)。"
      ]
    },
    {
      "heading": "版权和商标：重建模式，而非品牌资产",
      "paragraphs": [
        "使用参考网站来**学习布局和信息架构**——版块顺序、层级、交互模式——用于你自己的产品。不要将其他公司的标志、商标、专有插图或逐字营销声明当作自己的发布。",
        "实际操作中：用你自己的文案替换品牌名和产品 CTA；生产环境中避免使用第三方资产；使用模拟数据，避免抓取私有或需认证的内容。LinkToPrompt 仅读取**公开 HTML**，不授予重用参考网站的权利。",
        "如果你在练习，建议一次重建一个屏幕并记录所做更改。这个习惯也能避免 Gemini 进入“像素级完美克隆”模式，而你其实只需要一个起始构图。"
      ],
      "bullets": [
        "为你的项目或学习重建布局和信息架构",
        "发布前替换为自己的品牌、文案和图像",
        "跳过付费墙、登录限制或非公开页面",
        "每次 Gemini 处理一个公开 URL"
      ]
    },
    {
      "heading": "逐步操作：粘贴 URL → 提示（+截图）→ Gemini",
      "paragraphs": [
        "**1. 选择一个公开屏幕。** 选择一个营销页、文档页或简单的落地页 URL，确保标题和 CTA 出现在初始 HTML 中。重度客户端渲染的壳可能提取内容较少，因为 LinkToPrompt 不会完全运行页面 JavaScript。",
        "**2. 在 LinkToPrompt 生成。** 打开 [/#tool](/#tool)。模式选择：**重建此 Web 应用** 用于区域和 CTA，或 **复制设计** 用于颜色和排版。目标选择：**Generic**、**ChatGPT** 或 **Claude**（均生成可直接粘贴、Gemini 可跟随的简报）。如果计划附加图片，保持可选截图开启。",
        "**3. 编辑 Markdown。** 修正产品名称，删减冗余的页脚/法律信息，添加栈限制（“Next.js App Router，TypeScript，Tailwind”），列出**非目标**（无认证，仅模拟数据）。将文件保存到可靠位置——笔记、云盘或代码仓库。",
        "**4. 截图出现时保存。** 下载整页图片。如果截图失败，继续使用文本提示并自行标注视觉未知点——提示生成不依赖截图。",
        "**5. 简报 Gemini。** 在 Gemini 应用、Google AI Studio 或 Gemini CLI 中粘贴清理后的 Markdown。支持图片时附加截图。请求简短计划，映射区域到文件或组件，然后开始实现。先结构，后打磨。"
      ],
      "bullets": [
        "编辑后的 Markdown 优于一次性聊天粘贴且不可复用",
        "明确非目标避免意外后端实现",
        "验收检查与提示中的字符串绑定",
        "截图可选；文本是核心交付物"
      ]
    },
    {
      "heading": "Gemini 应用、Google AI Studio 和 Gemini CLI",
      "paragraphs": [
        "**Gemini 应用** — 粘贴 LinkToPrompt 重建部分，若聊天支持图片则附加整页截图。以指令开头：将 Markdown 视为标签和版块顺序的规范；用图片辅助间距和视觉权重；禁止凭空编造推荐、指标或价格信息。",
        "**Google AI Studio** — 适合需要更长结构化提示、系统指令或多轮迭代的场景。在“参考规范”标题下粘贴相同的清理 Markdown。尽量每次对话只处理一个屏幕，避免模型合并无关页面。",
        "**Gemini CLI** — 在终端对本地项目工作时，将 Markdown 粘贴或管道传入支持的 CLI 工作流，指向你想创建或更新的仓库路径。具体参数和多模态行为依 CLI 版本而异，建议参考最新 Google 文档，不要假设图片附加与网页 UI 相同。",
        "各平台均保持声明通用：Gemini 可根据有依据的简报草拟 UI 代码、建议组件边界、优化文案。不要凭空编造模型名称、上下文窗口大小或仅计划功能。"
      ]
    },
    {
      "heading": "Gemini 可跟随的复制粘贴简报",
      "paragraphs": [
        "在清理后的 LinkToPrompt 导出内容后粘贴此块（或将导出合并到“参考规范”下）。调整栈和路径以匹配你的项目。",
        "**目标** — 以静态演示形式重建单个参考屏幕，使用模拟数据。匹配参考规范中的版块顺序和主要 CTA 标签。不要编造价格、推荐、评分、指标或奖项。",
        "**参考规范** — 在此粘贴 LinkToPrompt 重建（及可选设计令牌）Markdown。将其视为标签和层级的规范。",
        "**视觉参考** — 如附有整页截图，仅用于间距、对齐和视觉权重。OCR 识别与 Markdown 文本冲突时优先文本字符串。",
        "**栈** — 指明框架、语言和样式。例如：Next.js App Router，TypeScript，Tailwind CSS。有关 App Router 文件边界，请参见 [网站 URL 转 Next.js App Router 提示](/blog/url-to-nextjs-prompt)。",
        "**非目标** — 无认证、无实时 API、无支付、无复制第三方标志或商标文字到 UI。",
        "**流程** — (1) 概述组件，(2) 实现结构和文案，(3) 若有截图则调整间距，(4) 停止并总结与验收清单的不符项。",
        "**验收清单** — 主要导航标签匹配规范；主视觉 H1 和主要 CTA 匹配规范；版块数量和顺序匹配；无虚构统计或推荐；仅使用自有品牌。",
        "需要更长的填充骨架，请使用 [Web 应用克隆提示：复制粘贴模板](/blog/web-app-clone-prompt-template)。有关停止条件，请参见 [AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。"
      ]
    },
    {
      "heading": "良好迭代循环的建议",
      "paragraphs": [
        "将**结构**迭代与**视觉**迭代分开。先匹配标题、CTA 和卡片数量与 Markdown；再根据截图调整间距和颜色。每条消息混合两者容易导致已完成布局被反复重写。",
        "保持唯一事实源：编辑后的 LinkToPrompt 文件。当 Gemini 偏离时，只粘贴不匹配的部分并引用验收标准——“主要 CTA 标签匹配提示”，“侧边栏列出五个项目，符合重建部分”。",
        "停止条件很重要。开始前定义完成标准：导航标签匹配，主视觉 H1 匹配，版块顺序匹配，无虚构统计。可参考 [AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools) 扩展清单。",
        "诚实的产品限制：LinkToPrompt 仅读取公开 HTML；不完全执行重度 JavaScript 页面；不存储 URL、提示或截图；OpenAI 仅处理提取内容生成文本提示；截图不会被 LinkToPrompt 发送给 OpenAI。"
      ],
      "bullets": [
        "尽量每次生成一个屏幕",
        "计划 → 实现 → 清单差异检查",
        "先结构，后打磨",
        "发布文案前核实提示中的事实"
      ]
    },
    {
      "heading": "相关工作流",
      "paragraphs": [
        "偏好 IDE 代理而非聊天？请参见 [使用 Cursor 克隆网站](/blog/clone-website-with-cursor) 或 [如何用 GitHub Copilot 克隆网站](/blog/clone-website-with-github-copilot)。偏好 Claude Code 或 Windsurf？请参见 [使用 Claude Code 克隆网站](/blog/clone-website-with-claude-code)。",
        "目标是 Next.js App Router 文件边界？请参见 [网站 URL 转 Next.js App Router 提示](/blog/url-to-nextjs-prompt)。需要重建前的聊天分析？请参见 [网站转 ChatGPT 和 Claude 提示](/blog/website-to-prompt-chatgpt-claude)。在 Lovable、Bolt 或 v0 中构建？请参见 [将任意网站转为 Lovable、Bolt 或 v0 提示](/blog/website-to-lovable-bolt-v0-prompt)。",
        "随时从 [主页工具](/#tool) 重新开始，或浏览 [博客](/blog) 获取更多网站转提示指南。"
      ]
    }
  ],
  "faq": [
    {
      "question": "Gemini 能直接打开实时 URL 吗？",
      "answer": "当浏览或支持抓取功能时，你可以在聊天中粘贴 URL，但结果因产品和策略而异。LinkToPrompt 将公开 URL 转换为编辑后的 Markdown 简报（及可选截图），你可以在 Gemini 应用、AI Studio 或 CLI 会话中一致复用。"
    },
    {
      "question": "截图必须成功吗？",
      "answer": "不必。即使截图不可用，LinkToPrompt 也会生成文本提示。有截图时附加图片；否则继续使用文本并自行标注视觉缺失。"
    },
    {
      "question": "我应该用哪个 LinkToPrompt 模式给 Gemini？",
      "answer": "结构和 CTA 用 Rebuild；令牌和视觉层级用 Design；仅需页面文本分析用 Context。许多工作流先运行 Rebuild 和 Design，再合并部分后粘贴到 Gemini。"
    },
    {
      "question": "Google AI Studio 和 Gemini 应用在此工作流中有何不同？",
      "answer": "两者都能接受粘贴的 LinkToPrompt 简报。AI Studio 常用于更长结构化提示和迭代；Gemini 应用适合快速多模态聊天且支持图片附加。简报和验收清单保持一致。"
    },
    {
      "question": "这和复制别人的品牌一样吗？",
      "answer": "不是。此工作流用于为你自己的项目或学习重建布局和结构。除非有许可，否则请替换标志、商标和独特品牌资产。"
    },
    {
      "question": "这适用于 JavaScript 重度 SPA 吗？",
      "answer": "LinkToPrompt 读取公开 HTML，不完全执行页面 JavaScript，因此 SPA 可能提取内容较少。建议使用静态营销页或文档页 URL，或在简报 Gemini 前手动补充缺失区域。"
    }
  ]
};

export default translation;
