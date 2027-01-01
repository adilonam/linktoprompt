import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "HTML 转 Next.js 提示词（任意 URL）",
  "description": "任意公开 URL 的 HTML 转 Next.js 提示词：App Router 简报（layout.tsx、page.tsx、Server vs Client）及可选全页截图。免费。",
  "readingTime": "13 分钟",
  "sections": [
    {
      "heading": "TL;DR：什么是从 URL 得到的 HTML 转 Next.js 转换提示词？",
      "paragraphs": [
        "**TL;DR —** **HTML 转 Next.js 转换提示词**把公开页面提取的 HTML 信号变成 Next.js App Router 重建简报—`app/layout.tsx`、`app/page.tsx`、Server 与 Client Components、Metadata API、Tailwind 令牌—以及可选整页截图。在 [LinkToPrompt](https://www.linktoprompt.com/en)（或 [/#tool](/#tool)）粘贴 URL，选择 **重建此 Web 应用** 和/或 **复制设计**，生成后让 Cursor、v0、Claude Code、Lovable、Bolt 或 GitHub Copilot 搭建 App Router 骨架。免费、无需登录。若截图不可用，**文本提示词仍可使用**。",
        "将 **Lovable/Bolt/v0 预览** 迁入 App Router 是另一篇指南：[Lovable.dev 转 Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new 到 Next.js](/blog/bolt-to-nextjs-prompt)。无 App Router 约定的通用 React + Tailwind：[URL 转 React & Tailwind 提示词](/blog/url-to-tailwind-react-prompt)。shadcn 优先映射：[URL 转 shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)。"
      ]
    },
    {
      "heading": "如何根据网站 URL 编写 HTML 转 Next.js 转换提示词？",
      "paragraphs": [
        "多数「用 Next.js 重建」对话在只粘贴裸 URL 时会失败。模型会编造路由和文案，并忽略 App Router 边界。LinkToPrompt 导出会固定 **公开 HTML 实际展示的内容**—导航标签、标题顺序、CTA 动词与设计线索—便于将各区块映射到 `layout.tsx` / `page.tsx` / 聚焦组件，而不是猜测。",
        "打开 [LinkToPrompt](https://www.linktoprompt.com/en)。粘贴 **公开 http(s) URL**，且结构出现在初始 HTML 中（营销页和文档通常比重度客户端渲染外壳更合适）。区块顺序与 CTA 优先用 **重建此 Web 应用**；需要把颜色/字体/间距角色表达为 Tailwind 主题令牌或 CSS 变量时，加上 **复制设计**。",
        "生成后浏览 Markdown、修正产品名称，并下载可选整页截图。前置一行技术栈：「Next.js App Router、TypeScript、Tailwind CSS。默认 Server Components；仅交互处加 `'use client'`。用 Metadata API 设置标题/描述。」产品流程：[工作原理](/how-it-works)。"
      ],
      "bullets": [
        "每个 App Router 首轮：一个公开 URL / 一个屏幕",
        "Rebuild 管区域；Design 管映射到 Tailwind/`@theme` 的令牌",
        "在技术栈头中写明 `app/layout.tsx`、`app/page.tsx` 及组件文件名",
        "工具支持图片时附上整页截图"
      ]
    },
    {
      "heading": "HTML 转 Next.js 转换提示词应向编码智能体要求什么？",
      "paragraphs": [
        "拿到 LinkToPrompt 简报后，告诉编码智能体要产出哪些 App Router 部分。请求保持 **架构形态**—文件边界与渲染规则—而非编造的产品声称。",
        "实用头部示例：根 `app/layout.tsx`（字体、全局 CSS、共享 chrome）、本屏 `app/page.tsx`、默认 Server Components、仅菜单/表单/对话框用 Client Components，以及 `export const metadata`（或 `generateMetadata`）与简报中的页面标题/描述一致。润色前将 Design 模式的颜色/字体/间距角色映射到 Tailwind 工具类或主题令牌。",
        "Cursor 文件习惯：[用 Cursor 克隆网站](/blog/clone-website-with-cursor)。v0 → Next.js 导出：[用 v0 克隆网站](/blog/clone-website-with-v0)。规格停止条件：[面向 AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。"
      ],
      "bullets": [
        "`layout.tsx` = 共享外壳；`page.tsx` = 本屏组合",
        "默认 Server Components；仅交互用 Client Components",
        "用 Metadata API 从固定简报取标题/描述",
        "首轮仅模拟数据；不要鉴权或线上 API"
      ]
    },
    {
      "heading": "HTML 转 Next.js 转换提示词（可复制粘贴模板）",
      "paragraphs": [
        "在清理 LinkToPrompt 导出后，将此作为可复用的 **HTML 转 Next.js 转换提示词**。把该块粘贴到 Cursor、Claude Code、GitHub Copilot、v0、Lovable 或 Bolt，并在工具支持图像时附上可选整页截图。",
        "**目标** — 将参考屏转为带模拟数据的 Next.js App Router 演示。区块顺序与主 CTA 文案须与参考规格一致。勿编造价格、证言、评分、指标或奖项。",
        "**参考规格** — 在此粘贴已清理的 LinkToPrompt Rebuild（及可选 Design）Markdown。将其视为标签、层级与 CTA 动词的规范依据。",
        "**视觉参考** — 若附整页截图，仅用于间距、对齐与视觉重量。与 OCR 猜测冲突时优先采用 Markdown 中的文本字符串。",
        "**技术栈** — Next.js App Router、TypeScript、Tailwind CSS。根 `app/layout.tsx` 负责字体、全局 CSS 与共享 chrome。`app/page.tsx` 对应本屏。默认 Server Components；仅菜单、表单、对话框等交互处加 `'use client'`。图片用 `next/image`，站内导航用 `next/link`。将 Design 模式的颜色/字体/间距角色映射到 Tailwind 工具类或主题令牌。",
        "**Metadata** — 添加 `export const metadata`（或 `generateMetadata`），使 title/description 与固定简报一致。勿编造简报中不存在的 SEO 说法。",
        "**非目标** — 不要鉴权、线上 API、支付，也不要在 UI 中复制第三方标识或注册商标字样。",
        "**流程** — (1) 列出文件与组件，(2) 实现 `layout.tsx` / `page.tsx` 结构与文案，(3) 接入 `next/link` + `next/image`，(4) 若有截图则对齐间距，(5) 停止并对照验收清单总结偏差。",
        "**验收清单** — 主导航标签与规格一致；hero H1 与主 CTA 与规格一致；区块数量与顺序一致；默认 Server Components，仅在需要处有 Client 岛；无编造数据或证言；仅使用自有品牌。"
      ],
      "bullets": [
        "在向工具要文件之前，先把 LinkToPrompt Markdown 贴在参考规格下",
        "在技术栈头中写明 `app/layout.tsx`、`app/page.tsx`、`next/image` 与 `next/link`",
        "先结构，后视觉润色",
        "每个公开 URL / 首轮转换只做一屏"
      ]
    },
    {
      "heading": "如何用三个简短步骤完成转换？",
      "paragraphs": [
        "**1. 固定页面。** 在 [LinkToPrompt](https://www.linktoprompt.com/en) 从公开 URL 生成 Rebuild（+ 可选 Design）导出，改好产品名，并在可用时下载截图。",
        "**2. 粘贴模板。** 把上方可复制块放入编码工具，在参考规格下插入已清理的 Markdown，并在工具接受图像时附上截图。",
        "**3. 核对验收。** 在任何润色轮之前，对照提示词确认导航标签、H1、CTA 动词与区块顺序。可用 [面向 AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools) 扩展停止条件。"
      ]
    },
    {
      "heading": "HTML/CSS、React + Tailwind 与 Next.js App Router 如何改变提示词？",
      "paragraphs": [
        "LinkToPrompt 导出是同一份固定简报。差异在 **技术栈头与文件映射**。下表仅列 **架构事实**—无排名、基准或虚构性能说法。"
      ],
      "table": {
        "headers": [
          "目标技术栈",
          "典型文件 / 输出重点",
          "提示词应强调的内容",
          "相关 LinkToPrompt 指南"
        ],
        "rows": [
          [
            "静态 HTML 与 CSS",
            "单页 markup + 样式表",
            "地标、类名、无框架运行时",
            "URL 转 HTML & CSS 提示词"
          ],
          [
            "React + Tailwind（通用）",
            "组件 + 工具类",
            "组件树、props、模拟数据；与框架无关",
            "URL 转 React & Tailwind 提示词"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`、`app/page.tsx`、Server/Client 拆分、Metadata",
            "路由段、RSC 默认、metadata、Tailwind 令牌",
            "本篇（HTML 转 Next.js 转换提示词）"
          ],
          [
            "Lovable/Bolt/v0 预览 → Next.js",
            "将构建器预览 URL 迁入 App Router",
            "公开预览 URL 为源；再搭 App Router 骨架",
            "Lovable.dev 转 Next.js"
          ]
        ]
      }
    },
    {
      "heading": "何时附上可选整页截图？",
      "paragraphs": [
        "文本锁定 **标签、层级与令牌角色**。整页截图锁定 **视觉重量**—疏朗或密集、固定或流式宽度、主视觉裁切、卡片密度。编码工具支持多模态时附上图片。",
        "**Cursor / Claude Code / GitHub Copilot：** 保存 `references/page-spec.md` 与 `references/page.png`，@ 提及两者，要求 App Router 路径与 Tailwind 工具类，并按提示词标签做验收检查。",
        "**v0 / Lovable / Bolt：** 粘贴简短技术栈行 + 精简 Rebuild/Design 块；附图；只要一个屏幕。若抓取失败，继续用文本提示词—LinkToPrompt 不会因截图成功与否阻断生成。",
        "截图经服务器代理用于展示与下载；LinkToPrompt **不会** 将其发给 OpenAI。搭配阅读：[网站重建的截图转提示词](/blog/screenshot-to-prompt-website-rebuild)。免费抓取：[网站缩略图与首页截图](/blog/full-page-website-screenshot-free)。"
      ]
    },
    {
      "heading": "基于 HTML 的 URL 提取有哪些限制？",
      "paragraphs": [
        "LinkToPrompt 只读 **公开 HTML**，不会完整执行重度 JavaScript 页面。SPA、付费应用与仅登录仪表板可能提取很薄—优先用静态营销 URL，或在索要 App Router 文件前手动补全缺失区域。",
        "OpenAI 处理提取的 HTML 以生成文本提示词。可选截图仅用于展示/下载，LinkToPrompt 不会发给 OpenAI。产品不在服务端存储 URL、提示词或截图。按 IP 限流生成。",
        "需要在 App Router 上用 shadcn 基元？见 [URL 转 shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)。更想要不指名 Next.js 路由的通用 React 树？见 [URL 转 React & Tailwind](/blog/url-to-tailwind-react-prompt)。"
      ]
    },
    {
      "heading": "哪些相关工作流适合这篇转换提示词？",
      "paragraphs": [
        "从 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool) 开始。产品导览：[工作原理](/how-it-works)。Lovable 预览 → App Router：[Lovable 转 Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new 到 Next.js](/blog/bolt-to-nextjs-prompt)。落地页构建器：[从 URL 生成落地页提示词](/blog/landing-page-prompt-from-url)。Cursor：[用 Cursor 克隆](/blog/clone-website-with-cursor)。更多见 [博客](/blog)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "什么是 HTML 转 Next.js 转换提示词？",
      "answer": "这是一份结构化重建简报—通常通过 LinkToPrompt 从公开 URL 开始—要求 AI 编码工具根据提取的公开 HTML 生成 Next.js App Router 骨架（layout.tsx、page.tsx、Server 与 Client Components、Metadata API、Tailwind），并可选整页截图。"
    },
    {
      "question": "如何把网站 URL 变成 Next.js App Router 提示词？",
      "answer": "在 LinkToPrompt 粘贴公开 URL，生成 Rebuild 和/或 Design 提示词及可选整页截图，前置 Next.js App Router + TypeScript + Tailwind 技术栈行（layout.tsx、page.tsx、Server 与 Client Components、Metadata API），再粘贴到 Cursor、v0、Claude Code、Lovable、Bolt 或 GitHub Copilot。"
    },
    {
      "question": "LinkToPrompt 是什么？",
      "answer": "LinkToPrompt 是一款免费 Web 工具，将任意公开网站 URL 转为 AI 可用的文本提示词（常含结构化设计系统细节）及可选整页截图。无需登录，不在服务端存储 URL、提示词或截图。"
    },
    {
      "question": "与 Lovable 转 Next.js 或 React + Tailwind 指南有何不同？",
      "answer": "本篇从任意公开网站 URL 出发，面向 Next.js App Router 约定（HTML 转 Next.js 转换提示词）。Lovable 转 Next.js 专门用于迁移 Lovable/Bolt/v0 预览 URL。React + Tailwind 在路由与 Metadata 上保持与框架无关。"
    },
    {
      "question": "Next.js 重建是否必须整页截图？",
      "answer": "不必。文本提示词单独由公开 HTML 生成。可选截图有助于间距与视觉重量。抓取失败时继续用文本提示词。"
    },
    {
      "question": "Next.js App Router 用 Rebuild 还是复制设计？",
      "answer": "Rebuild 用于区块顺序、地标与 CTA，映射到页面和组件文件。复制设计用于颜色、字体与间距角色，映射到 Tailwind 主题令牌或 CSS 变量。许多团队将两者合并进一份参考文件。"
    },
    {
      "question": "重度 JavaScript 的 SPA 能用吗？",
      "answer": "LinkToPrompt 读公开 HTML，不会完整执行页面 JavaScript，SPA 可能提取很薄。优先更静态的公开 URL，或在提示前手动补区域。"
    },
    {
      "question": "能否用参考站品牌发布重建 UI？",
      "answer": "不能。请把该流程用于自己项目的结构层级或学习。除非获授权，请替换标识、商标与鲜明品牌素材。"
    },
    {
      "question": "HTML 转 Next.js 转换提示词应包含什么？",
      "answer": "清晰的 App Router 技术栈头（layout.tsx、page.tsx、Server 与 Client Components、Metadata API）、对 next/image 与 next/link 的期望、Tailwind 或主题令牌映射、非目标（无鉴权/线上 API）、已清理的 LinkToPrompt 参考 Markdown，以及与简报标签绑定的验收清单。"
    },
    {
      "question": "首轮转换是否应使用 next/image 与 next/link？",
      "answer": "当编码工具生成真实 App Router 脚手架时应使用。对位图要求 next/image、对站内路由要求 next/link，使首轮遵循 Next.js 约定而非原生 img/a——除非你刻意只做静态 HTML 原型。"
    },
    {
      "question": "可复制模板与只向 Cursor 粘贴 URL 有何不同？",
      "answer": "裸 URL 会让模型编造路由与文案。模板冻结 LinkToPrompt 从公开 HTML 得到的标签、点名 App Router 文件并设置验收检查，使智能体重建单屏而非猜测多页应用。"
    }
  ]
};

export default translation;
