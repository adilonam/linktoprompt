import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "如何用 Claude Code 克隆网站（+ 截图）",
  "description": "如何用 Claude Code 克隆网站：粘贴公开 URL 获取 AI 提示词 + 可选整页截图，将两者存入仓库，重建单个页面。",
  "readingTime": "12 分钟",
  "sections": [
    {
      "heading": "TL;DR：用 Claude Code 克隆网站（URL → 提示词 + 截图）",
      "paragraphs": [
        "**TL;DR —** 要**用 Claude Code 克隆网站**，将**公开 http(s) URL** 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/) / [首页工具](/#tool)，选择 **Rebuild**（或 **Design**），目标设为 **Claude** 或 **Generic**，生成 AI 就绪文本提示词及**可选整页截图**。将两者保存到仓库，用文件路径和非目标向 Claude Code 说明需求，再为你的产品重建一个页面。仅凭裸 URL 让 Claude Code「克隆这个网站」常会卡住：代理可能无法按预期抓取 live 页面，或臆造版式与文案。若图片不可用，**文本提示词仍可用**。LinkToPrompt **不会**将截图发送给 OpenAI。",
        "更清晰的路径是 **URL → 结构化提示词（+ 可选整页截图）→ Claude Code**，让模型在编辑仓库前先获得固定标签、区块顺序和视觉线索。品牌概览：[什么是 LinkToPrompt？](/blog/what-is-linktoprompt)。",
        "本指南面向 **Claude Code**。Cursor 文件 @ 提及见 [如何用 Cursor 克隆网站](/blog/clone-website-with-cursor)。GitHub Copilot 代理模式见 [如何用 GitHub Copilot 克隆网站](/blog/clone-website-with-github-copilot)。Windsurf Cascade 或 Replit Agent 见 [用 Windsurf 或 Replit Agent 克隆网站](/blog/clone-website-with-windsurf-replit-agent)。React + Tailwind 技术栈说明见 [网站 URL 转 React 与 Tailwind 代码](/blog/url-to-tailwind-react-prompt)。可复用骨架见 [Web 应用克隆提示词：复制粘贴模板](/blog/web-app-clone-prompt-template)。"
      ]
    },
    {
      "heading": "版权与范围：重建版式，而非品牌资产",
      "paragraphs": [
        "将参考站视为**结构灵感**—区块顺序、层级与交互模式—用于你自己的产品。勿将他人公司的标识、商标、专有插图或逐字营销说法当作自己的上线。",
        "实践中：替换品牌名与产品 CTA 文案；生产环境勿用第三方资产；用模拟数据而非抓取私密或需登录内容。LinkToPrompt 仅读取**公开 HTML**，不授予复用参考站的权利。",
        "若在学习版式系统，一次重建一个页面并记录改动。这也有助于避免代理陷入「像素级克隆」模式，而你只需起步构图。"
      ],
      "bullets": [
        "为项目重建版式与信息架构",
        "上线前换上你的品牌、文案与图片",
        "跳过付费墙、仅登录或非公开页面",
        "首次代理轮次每个公开 URL 一个"
      ]
    },
    {
      "heading": "分步：面向 Claude Code 的 URL → 提示词 + 截图",
      "paragraphs": [
        "**1. 选一个公开页面。** 营销页、文档页或简单落地页，标题与 CTA 出现在初始 HTML 中。重度客户端渲染外壳可能提取很薄，因 LinkToPrompt 不会完整执行页面 JavaScript。",
        "**2. 在 LinkToPrompt 生成。** 打开 [/#tool](/#tool)。模式：**Rebuild this web app**（区域与 CTA）或 **Copy the design**（颜色与字体）。目标：**Claude** 或 **Generic**。若计划在 Claude Code 中附图，保持可选截图开启。",
        "**3. 编辑 Markdown。** 修正产品名、删减嘈杂的页脚/法律行，添加技术栈约束（「Next.js App Router, TypeScript, Tailwind」）并列出**非目标**（无认证、仅模拟数据）。存为仓库中的 `references/page-spec.md`。",
        "**4. 截图出现时保存。** 下载整页图（例如 `references/page.png`）。若抓取失败，继续用文本提示词并自行记录视觉未知项—提示词生成不依赖截图。",
        "**5. 向 Claude Code 说明。** 附加或粘贴 Markdown（工具支持图像时一并附上）。要求简短计划将区域映射到文件，再实现。先结构，后打磨。"
      ],
      "bullets": [
        "Git 中编辑过的 Markdown 优于一次性聊天粘贴",
        "明确非目标可避免意外后端",
        "验收检查与提示词中的字符串绑定",
        "截图可选；文本是核心交付物"
      ]
    },
    {
      "heading": "Claude Code 复制粘贴提示词模板",
      "paragraphs": [
        "在清理后的 LinkToPrompt 导出后粘贴此块（或将导出合并到「Reference spec」标题下）。按仓库调整路径与技术栈。",
        "**目标** — 将单一参考页面重建为带模拟数据的静态演示（我的产品）。区块顺序与主 CTA 标签与参考规格一致。勿臆造定价、推荐、评分、指标或奖项。",
        "**参考规格** — 在此粘贴 LinkToPrompt Rebuild（及可选 Design token）Markdown。作为标签与层级的规范依据。",
        "**视觉参考** — 若附加 `references/page.png`，仅用于间距、对齐与视觉权重。与 OCR 猜测不一致时优先采用 Markdown 文本。",
        "**要创建或更新的文件** — 列出具体路径（示例：`app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`）。每个视觉带优先小组件。",
        "**技术栈** — 写明框架、语言、样式与包管理器。示例：Next.js App Router, TypeScript, Tailwind CSS, pnpm。",
        "**非目标** — 无认证、无 live API、无支付、勿将第三方标识或注册商标词复制进 UI。",
        "**流程** — (1) 勾勒组件与 props，(2) 实现结构与文案，(3) 若有截图则对齐间距，(4) 停止并总结与验收列表的差异。",
        "**验收清单** — 主导航标签符合规格；hero H1 与主 CTA 符合规格；区块数量与顺序一致；无臆造数据或推荐；仅自有品牌。",
        "更长骨架（含 token 与交互标题）见 [Web 应用克隆提示词：复制粘贴模板](/blog/web-app-clone-prompt-template)。工程停止条件见 [面向 AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。Tailwind 优先技术栈行见 [URL 转 React 与 Tailwind 提示词](/blog/url-to-tailwind-react-prompt)。"
      ]
    },
    {
      "heading": "Claude Code：如何向代理说明",
      "paragraphs": [
        "在 Claude Code 中打开项目。优先将 `references/page-spec.md`（及可用的 `references/page.png`）放入仓库，以便指向稳定路径，而非每轮重复粘贴。",
        "先发仅计划消息：「Read `references/page-spec.md`. Propose files and component boundaries. Do not write code yet.」确认计划后再要求实现。后续应精准—“match the H1 string in the spec,” “tighten the hero gap to match the screenshot”—而非「重做整页」。",
        "若 Claude Code 支持图像，在首次实现请求的同一轮附加整页截图。说明文案以 Markdown 为准；间距与权重以图像为准。",
        "LinkToPrompt 目标 **Claude** 偏向聊天友好指令；仍可编辑导出。需中性措辞用 **Generic**。无论哪种，模板中的技术栈与非目标行比预设标签更重要。",
        "之后将构建器预览迁入 App Router？见 [Lovable.dev 转 Next.js：AI 提示词工作流](/blog/lovable-to-nextjs-prompt)。更倾向 VS Code 或 GitHub 的 Copilot 代理模式？见 [用 GitHub Copilot 克隆网站](/blog/clone-website-with-github-copilot)。"
      ]
    },
    {
      "heading": "宣布重建完成前的检查清单",
      "paragraphs": [
        "先比较**信息架构**：与清理后提示词相同的主导航标签、区块顺序、标题层级。再在你简报中指定的桌面宽度下对照截图检查视觉层级。",
        "删除臆造业务文案—虚假数据、奖项或推荐。公开 HTML 是参考字符串的允许来源，除非你换成自己的产品语气。",
        "确认未上线第三方品牌资产。任何公开部署前替换标识与注册商标名。",
        "需牢记的产品限制：LinkToPrompt 仅读公开 HTML；不完整执行 JavaScript 重型页面；不在服务端存储 URL、提示词或截图；OpenAI 处理提取内容以生成文本提示词；LinkToPrompt 不向 OpenAI 发送截图。文本与截图为何搭配良好见 [网站重建的截图转提示词](/blog/screenshot-to-prompt-website-rebuild)。更多工作流见 [博客](/blog)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "Claude Code 能否直接打开 live URL？",
      "answer": "可在聊天中粘贴 URL，但代理仍需要可靠的页面描述。LinkToPrompt 将公开 URL 转为可编辑 Markdown 简报（及可选截图），可在 Git 中版本化并在会话间复用。"
    },
    {
      "question": "截图必须成功吗？",
      "answer": "不必。截图不可用时 LinkToPrompt 仍会生成文本提示词。有图则附加；否则继续用文本并自行记录视觉缺口。"
    },
    {
      "question": "与 Claude Code 搭配应使用哪种 LinkToPrompt 模式？",
      "answer": "Rebuild 用于结构与 CTA；Design 用于 token 与视觉层级。许多团队两者都跑，并在向 Claude Code 提示前合并到一个参考文件。"
    },
    {
      "question": "JavaScript 很重的 SPA 能用吗？",
      "answer": "LinkToPrompt 读取公开 HTML 且不完整执行页面 JavaScript，SPA 可能提取很薄。优先更静态的营销或文档 URL，或在向代理说明前手动补全缺失区域。"
    },
    {
      "question": "可以复制其他网站的品牌吗？",
      "answer": "不可以。用此工作流为自己的项目或学习重建版式与结构。除非有许可，否则用自有资产替换标识、商标与特有品牌素材。"
    },
    {
      "question": "如何用 Claude Code 克隆网站？",
      "answer": "将公开 URL 粘贴到 LinkToPrompt，生成 Rebuild（或 Design）提示词及可选整页截图，两者存入仓库，再用技术栈、文件路径、非目标与验收检查向 Claude Code 说明。为你的产品重建版式—勿上线第三方品牌。"
    }
  ]
};

export default translation;