import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Bolt.new 到 Next.js 转换提示",
  "description": "Bolt.new 到 Next.js 转换提示：将公共 Bolt 预览 URL 粘贴到 LinkToPrompt，生成 AI Markdown + 可选全页截图，然后搭建 App Router。",
  "readingTime": "11 分钟",
  "sections": [
    {
      "heading": "TL;DR：什么是 Bolt.new 到 Next.js 转换提示？",
      "paragraphs": [
        "**TL;DR —** 一个 **Bolt.new 到 Next.js 转换提示** 是从将你的 **公共 Bolt 预览 URL** 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/en)（或 [/#tool](/#tool)）开始。你将获得一个 AI 准备好的可见页面 Markdown 简报以及一个 **可选的全页截图**。在 Next.js App Router 栈行中编辑，然后粘贴到 Cursor、Claude Code 或 Copilot 以搭建 `app/layout.tsx` / `app/page.tsx`。免费，无需登录。如果截图失败，**文本提示仍然有效**。",
        "这 **不是** Bolt 源码导出器。LinkToPrompt 读取 **公共 HTML**，用 OpenAI 构建简报，代码生成由你的代理完成。Lovable 优先的兄弟篇：[Lovable.dev 到 Next.js](/blog/lovable-to-nextjs-prompt)。任意 URL 的 App Router 重建（非构建器迁移）：[HTML 到 Next.js 转换提示](/blog/url-to-nextjs-prompt)。Bolt 内置构建器路径粘贴：[用 Bolt.new 克隆网站](/blog/clone-website-with-bolt)。"
      ]
    },
    {
      "heading": "什么时候应该将 Bolt.new 预览迁移到 Next.js App Router？",
      "paragraphs": [
        "Bolt 非常适合快速 UI 原型。团队通常接下来需要一个 **自己拥有的仓库**：App Router 路由、共享组件、CI 以及在 Vercel 或其他平台的部署控制。导出按钮和“下载代码”选项因构建器和计划而异；即使你已有部分生成文件，一个冻结的 **页面形态提示** 仍然有帮助。",
        "当你关心在新的或现有的 Next.js 代码库中**匹配实时 Bolt 预览**——包括区块顺序、标签、CTA 和布局提示时，使用此路径。如果演示应仅保留在 Bolt 内，则跳过。"
      ],
      "bullets": [
        "你有一个公共 Bolt.new（或类似构建器）预览 URL",
        "你希望以 Next.js App Router + TypeScript + Tailwind 作为目标栈",
        "你会在让代理写文件前编辑提示",
        "你接受后端、认证和隐藏的 JS 逻辑不在范围内"
      ]
    },
    {
      "heading": "如何将 Bolt.new URL 转换为 Next.js 转换提示？",
      "paragraphs": [
        "**1. 发布或打开预览。** 使用一个无需登录即可显示重要文案的公共 http(s) URL。私有工作区和 localhost 不在 LinkToPrompt 范围内。",
        "**2. 在 LinkToPrompt 生成。** 打开 [/#tool](/#tool)，粘贴 Bolt 预览 URL，选择 **Rebuild this web app**，将目标工具设为 **Cursor**（或 **generic**），如果计划附加图片则保持可选截图开启。生成后，快速检查是否缺少主打文案、导航标签错误或页脚杂乱。",
        "**3. 为 Next.js App Router 编辑。** 在前面添加简短的栈块，命名 `app/layout.tsx`、`app/page.tsx`，默认使用 Server Components，交互部分使用 Client Components，包含 Metadata API、TypeScript 和 Tailwind。列出**非目标**：无认证，仅模拟数据，无虚构统计或推荐。",
        "**4. 在你的代理中搭建。** 在 Cursor、Claude Code 或 GitHub Copilot 代理模式下，打开一个空的（或已有的）App Router 仓库。粘贴清理后的提示，工具支持图片时附加截图。先请求计划——路由、组件、模拟数据——然后实现。",
        "**5. 通过清单差异迭代。** 对比导航标签和 CTA 动词与提示内容。回复不匹配项（“功能网格是三张卡片，不是四张”），而非“让它更接近”。先结构化，再根据截图做视觉润色。"
      ],
      "bullets": [
        "每次 App Router 传递处理一个 Bolt 屏幕或登陆页",
        "在仓库内编辑 Markdown（例如 `reference/bolt-preview.md`）",
        "截图可选；文本提示必需",
        "润色前的验收标准"
      ]
    },
    {
      "heading": "可复制的 Bolt.new → Next.js 提示模板是什么样？",
      "paragraphs": [
        "生成并修剪 LinkToPrompt 导出后，在重建区块上方粘贴如下头部，然后在代理中 @ 提及该文件："
      ],
      "bullets": [
        "目标：将此公共 Bolt 预览重建为 Next.js App Router + Tailwind，仅模拟数据",
        "栈：TypeScript；`app/layout.tsx`（字体、全局 CSS、浏览器框架）；`app/page.tsx` 用于此屏幕；默认 Server Components；菜单/表单/对话框使用 `'use client'`；Metadata API 用于标题/描述",
        "非目标：认证、支付、真实 API、CMS、像素级动画、虚构推荐或指标",
        "参考：在 `## Reference spec` 下粘贴 LinkToPrompt 重建区块（导航、主打、区块、CTA、页脚）",
        "标记：主/次色角色和字体族（如果有）；否则注明未知",
        "验收：区块顺序匹配；H1 和主 CTA 字符串匹配；无虚构统计"
      ]
    },
    {
      "heading": "Bolt → Next.js 与 Lovable → Next.js 或 HTML → Next.js 有何不同？",
      "paragraphs": [
        "LinkToPrompt 导出的是同类型的冻结简报。区别在于**起始 URL**和迁移的框架。仅陈述事实——无排名。"
      ],
      "table": {
        "headers": [
          "指南",
          "典型源 URL",
          "主要需求",
          "相关帖子"
        ],
        "rows": [
          [
            "Bolt.new → Next.js",
            "公共 Bolt 预览 / 部署 URL",
            "将构建器预览迁移到你拥有的 App Router 仓库",
            "本指南"
          ],
          [
            "Lovable.dev → Next.js",
            "公共 Lovable 预览 URL",
            "相同迁移模式；Lovable 优先措辞",
            "Lovable.dev 到 Next.js"
          ],
          [
            "HTML → Next.js（任意 URL）",
            "任意公共营销/文档 URL",
            "从公共 HTML 生成 App Router 重建简报（非构建器专用）",
            "HTML 到 Next.js 转换提示"
          ],
          [
            "Bolt 内克隆",
            "竞争对手或参考网站 URL",
            "留在 Bolt.new 内并重建区块",
            "用 Bolt.new 克隆网站"
          ]
        ]
      }
    },
    {
      "heading": "此转换工作流的真实限制是什么？",
      "paragraphs": [
        "LinkToPrompt 描述的是**可见的公共页面**。它**不**导出 Bolt 项目源码、服务器动作、数据库模式或专有构建器配置。它**不**完全运行重度 JavaScript 外壳；SPA 可能提取有限——建议使用营销或文档 URL，或手动补充缺失区域。",
        "可选的全页截图仅作视觉参考。截图**不会**由 LinkToPrompt 发送给 OpenAI；OpenAI 处理提取的 HTML 内容以生成文本提示。LinkToPrompt 不在服务器端存储 URL、提示或截图。",
        "版权、商标和商业外观仍然适用。除非你拥有参考 UI 和文案的权利，否则请用你自己的产品标识重建。"
      ]
    },
    {
      "heading": "哪些相关工作流适合配合 Bolt 到 Next.js 提示？",
      "paragraphs": [
        "从 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool) 开始。Lovable 兄弟篇：[Lovable.dev 到 Next.js](/blog/lovable-to-nextjs-prompt)。任意 URL App Router：[HTML 到 Next.js](/blog/url-to-nextjs-prompt)。留在 Bolt：[用 Bolt.new 克隆](/blog/clone-website-with-bolt)。Cursor 使用习惯：[用 Cursor 克隆](/blog/clone-website-with-cursor)。规范停止条件：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。更多内容见 [博客](/blog)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "什么是 Bolt.new 到 Next.js 转换提示？",
      "answer": "它是一个公共 Bolt 预览页面的 AI 准备 Markdown 简报——通过将实时 URL 粘贴到 LinkToPrompt 生成——加上一个可选的全页截图。你将该简报粘贴到 Cursor 或其他代理，要求其搭建 Next.js App Router + Tailwind。它不是 Bolt 私有源码的下载。"
    },
    {
      "question": "我如何获得 Bolt 到 Next.js 的转换提示？",
      "answer": "发布或打开公共 Bolt 预览 URL，将其粘贴到 LinkToPrompt 并选择重建模式，复制 Markdown，前置 Next.js App Router + TypeScript + Tailwind 栈行（layout.tsx、page.tsx、服务器与客户端、Metadata API），然后粘贴到 Cursor、Claude Code 或 Copilot，先请求计划再写文件。"
    },
    {
      "question": "LinkToPrompt 能导出我的 Bolt.new 源代码吗？",
      "answer": "不能。它抓取公共 HTML 并生成 AI 准备的文本提示（加可选全页截图）。你的编码代理使用该简报搭建 Next.js——不会接收构建器的私有项目文件。"
    },
    {
      "question": "截图必须成功才能将 Bolt 转换为 Next.js 吗？",
      "answer": "不必。文本提示是独立生成的。截图可用于空间和视觉权重；如果截图失败，继续使用 Markdown 并自行注意视觉差异。"
    },
    {
      "question": "这与 Lovable 到 Next.js 或 HTML 到 Next.js 指南有何不同？",
      "answer": "本指南从 Bolt.new 预览 URL 开始，目标是 App Router 迁移。Lovable 指南以 Lovable 优先为主，理念相同。HTML 到 Next.js 指南适用于任何公共网站 URL，非特定构建器预览迁移。"
    },
    {
      "question": "这会重建 Bolt 的认证、数据库或 API 路由吗？",
      "answer": "不会。提示描述的是公共页面可见内容。列出非目标（无认证，仅模拟数据），避免代理虚构半成品后端。真实数据在后续传递中接入。"
    },
    {
      "question": "这对 Lovable 和 v0 预览也适用吗？",
      "answer": "适用。任何公共预览 URL 都可以用同样方式粘贴。若措辞和关键词以 Lovable 优先，建议用 Lovable 专用指南；若源自 Bolt.new，则用本指南。"
    }
  ]
};

export default translation;
