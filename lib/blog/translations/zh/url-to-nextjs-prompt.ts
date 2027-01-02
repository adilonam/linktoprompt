import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "HTML 到 Next.js 转换提示（免费）",
  "description": "从任何公共 URL（App Router 文件、服务器与客户端、元数据）获取 HTML 到 Next.js 转换提示，以及可选的全页屏幕截图。免费工具。",
  "readingTime": "13 分钟",
  "sections": [
    {
      "heading": "TL;DR：什么是从 URL 到 Next.js 的 HTML 转换提示？",
      "paragraphs": [
        "**TL;DR —** **HTML to Next.js conversion prompt** 将公共页面提取的 HTML 信号转换为 Next.js App Router 重建概要 — `app/layout.tsx`、`app/page.tsx`、服务器与 Client Components、Metadata API、Tailwind 令牌 — 以及可选的全页屏幕截图。将URL粘贴到[LinkToPrompt](https://www.linktoprompt.com/en)（或[/#tool](/#tool)），选择**Rebuild this web app**和/或**Copy the design**，生成，然后询问Cursor，v0，Claude Code， Lovable、Bolt 或 GitHub Copilot 用于 App Router 脚手架。免费，无需登录。如果无法截图，**text prompt still works**。",
        "将**Lovable/Bolt/v0 preview**迁移到App Router是一个不同的指南：[Lovable.dev到Next.js](/blog/lovable-to-nextjs-prompt)·[Bolt.new到Next.js](/blog/bolt-to-nextjs-prompt)。通用 React + Tailwind，没有 App Router 约定：[React URL 和 Tailwind 提示](/blog/url-to-tailwind-react-prompt)。 shadcn-首次映射：[URL 到shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)。"
      ]
    },
    {
      "heading": "如何从网站 URL 编写 HTML 到 Next.js 转换提示？",
      "paragraphs": [
        "当您仅粘贴裸露 URL 时，大多数“在 Next.js 中重建此”聊天都会失败。该模型发明了路线，发明了副本，并跳过了App Router边界。 LinkToPrompt 导出会冻结 **what the public HTML actually shows**（导航标签、标题顺序、CTA 动词和设计提示），因此您可以将每个频段映射到 `layout.tsx` / `page.tsx` / 聚焦组件，而无需猜测。",
        "打开[LinkToPrompt](https://www.linktoprompt.com/en)。在初始 HTML 中出现结构的位置粘贴 **public http(s) URL**（营销页面和文档通常比繁重的客户端渲染 shell 效果更好）。对于部分顺序和 CTA，首选 **Rebuild this web app**；当您需要颜色/类型/间距角色来表示为 Tailwind 主题标记或 CSS 变量时，添加 **Copy the design** 。",
        "生成、浏览降价、修复产品名称并下载可选的全页屏幕截图。前置堆栈行：“Next.js App Router、TypeScript、Tailwind CSS。默认情况下首选 Server Components；添加 `'use client'` 仅用于交互性。使用 Metadata API 作为标题/描述。”产品流程：[工作原理](/how-it-works)。"
      ],
      "bullets": [
        "每个第一个 App Router 通行证一个公共 URL / 一个屏幕",
        "重建区域；设计映射到 Tailwind/`@theme` 的代币",
        "命名`app/layout.tsx`、`app/page.tsx`以及堆栈头中的组件文件",
        "当工具接受图像时附上整页屏幕截图"
      ]
    },
    {
      "heading": "HTML 到 Next.js 的转换提示应该向编码代理询问什么？",
      "paragraphs": [
        "获得 LinkToPrompt 简介后，告诉编码代理要生产哪些 App Router 件。保留询问**architecture-shaped**——文件边界和渲染规则——而不是发明的产品声明。",
        "实用的标题如下所示：根`app/layout.tsx`（字体，全局CSS，共享镶边），`app/page.tsx`用于屏幕，Server Components默认情况下，Client Components仅用于菜单/表单/对话框，`export const metadata`（或`generateMetadata`）与摘要中的页面标题/描述对齐。在完善之前将设计模式颜色/类型/间距角色映射到Tailwind实用程序或主题标记中。",
        "对于Cursor文件习惯：[使用Cursor](/blog/clone-website-with-cursor)克隆网站。对于v0→Next.js导出：[使用v0](/blog/clone-website-with-v0)克隆网站。规范停止条件：[AI 编码工具的快速工程](/blog/prompt-engineering-ai-coding-tools)。"
      ],
      "bullets": [
        "`layout.tsx` = 共享外壳； `page.tsx` = 此屏幕的构成",
        "Server Components默认； Client Components 仅用于交互",
        "Metadata API 冻结简报中的标题/描述",
        "仅模拟数据；第一次通过时没有身份验证或实时 API"
      ]
    },
    {
      "heading": "HTML 到 Next.js 转换提示（复制粘贴模板）",
      "paragraphs": [
        "清理 LinkToPrompt 导出后，将其用作可重复使用的 **HTML to Next.js conversion prompt**。将块粘贴到 Cursor、Claude Code、GitHub Copilot、v0、Lovable 或 Bolt，然后在工具接受图像时附加可选的全页屏幕截图。",
        "**Goal** — 将参考屏幕转换为带有模拟数据的 Next.js App Router 演示。匹配参考规范中的部分顺序和主要 CTA 标签。不要发明定价、推荐、评级、指标或奖项。",
        "**Reference spec** — 将清理后的 LinkToPrompt 重建（和可选设计）标记粘贴到此处。将其视为标签、层次结构和 CTA 动词的规范。",
        "**Visual reference** — 如果附加了整页屏幕截图，则仅将其用于间距、对齐和视觉粗细。当文本字符串与 OCR 猜测不一致时，首选 Markdown 中的文本字符串。",
        "**Stack** — Next.js App Router、TypeScript、Tailwind CSS。根 `app/layout.tsx` 用于字体、全局 CSS 和共享镶边。 `app/page.tsx` 用于此屏幕。默认优先选择Server Components；仅为菜单、表单、对话框或其他交互添加 `'use client'`。使用 `next/image` 用于图像，使用 `next/link` 用于内部导航。将设计模式颜色/类型/间距角色映射到 Tailwind 实用程序或主题标记。",
        "**Metadata** — 添加`export const metadata`（或`generateMetadata`），使标题/描述与冻结的摘要相匹配。不要发明提示中没有的 SEO 声明。",
        "**Non-goals** — 无需身份验证、无需实时 API、无需付款、不得将第三方徽标或商标文字标记复制到 UI 中。",
        "**Process** — (1) 大纲文件和组件，(2) 实现 `layout.tsx` / `page.tsx` 结构并复制，(3) 连接 `next/link` + `next/image`，(4) 将间距与屏幕截图对齐（如果存在），(5) 停止并总结与验收列表不匹配的情况。",
        "**Acceptance checklist** — 主要导航标签符合规范； Hero H1 和主要 CTA 符合规范；部分计数和顺序匹配； Server Components 默认情况下仅在需要时使用客户端岛；没有发明的统计数据或推荐；仅限自有品牌。"
      ],
      "bullets": [
        "在请求文件之前，将 LinkToPrompt markdown 粘贴到参考规范下",
        "堆栈头中的名称 `app/layout.tsx`、`app/page.tsx`、`next/image` 和 `next/link`",
        "结构第一，视觉打磨第二",
        "每个第一次转化通过一个公共 URL/一个屏幕"
      ]
    },
    {
      "heading": "如何通过三个简短的步骤进行转换？",
      "paragraphs": [
        "**1. Freeze the page.** 从 [LinkToPrompt](https://www.linktoprompt.com/en) 中的公共 URL 生成重建（+可选设计）导出，编辑产品名称，并下载屏幕截图（如果有）。",
        "**2. Paste the template.** 将上面的复制粘贴块放入编码工具中，在参考规范下插入清理后的 Markdown，并在工具接受图像时附上屏幕截图。",
        "**3. Check acceptance.** 在进行任何润色之前，根据提示确认导航标签、H1、CTA 动词和部分顺序。使用[AI编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)扩展停止条件。"
      ]
    },
    {
      "heading": "HTML 到 Next.js 转换提示与 Lovable.dev 到 Next.js — 哪个指南？",
      "paragraphs": [
        "如果您搜索**HTML to Next.js conversion prompt**，此页面是正确的起点：将**any public website URL**粘贴到[LinkToPrompt](https://www.linktoprompt.com/en)（或[/#tool](/#tool)），将公共HTML冻结到重建概要（+可选的全页屏幕截图）中，然后向您的编码代理索要App Router脚手架（`layout.tsx`、`page.tsx`、服务器与Client Components、Metadata API）。",
        "如果您搜索 **Lovable.dev to Next.js conversion prompt**（或 Bolt/v0 预览 → App Router 路径），请改用专用迁移指南：[Lovable.dev 至 Next.js](/blog/lovable-to-nextjs-prompt) 和 [Bolt.new 至Next.js](/blog/bolt-to-nextjs-prompt)。这些从您已经发布的**builder preview URL**开始；本指南从正常的公共营销/文档/产品 URL 开始，该 URL 不是 Lovable/Bolt/v0 导出。",
        "在这两种情况下，LinkToPrompt仅读取**public HTML**，使用OpenAI构建文本提示，并且可以显示发送到OpenAI的可选屏幕截图。先留在建造者里面？请参阅[网站至Lovable、Bolt或v0提示](/blog/website-to-lovable-bolt-v0-prompt)。"
      ],
      "bullets": [
        "任何公共 HTML URL → 此 HTML 到 Next.js 转换提示指南",
        "Lovable/Bolt/v0 预览 URL → Lovable 或 Bolt 至 Next.js 指南",
        "无论哪种方式，都使用相同的 LinkToPrompt 工具：粘贴 URL → 提示（+ 可选屏幕截图）",
        "免费，无需登录；如果屏幕截图失败，文本提示仍然有效"
      ]
    },
    {
      "heading": "HTML/CSS vs React + Tailwind vs Next.js App Router 如何更改提示？",
      "paragraphs": [
        "LinkToPrompt 出口是相同的冷冻简报。不同之处在于你的**stack header and file map**。下表列出了**architecture facts only**——没有排名、基准测试或发明的性能声明。"
      ],
      "table": {
        "headers": [
          "目标堆栈",
          "典型文件/输出焦点",
          "提示应强调什么",
          "相关LinkToPrompt指南"
        ],
        "rows": [
          [
            "静态 HTML 和 CSS",
            "单页标记+样式表",
            "地标、类命名、无框架运行时",
            "HTML 和 CSS 提示的 URL"
          ],
          [
            "React + Tailwind（通用）",
            "组件+实用程序类",
            "组件树、道具、模拟数据；与框架无关",
            "React 的 URL 和 Tailwind 提示"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`、`app/page.tsx`、服务器/客户端拆分、元数据",
            "路由段、RSC 默认值、元数据、Tailwind 令牌",
            "本指南（HTML 到 Next.js 转换提示）"
          ],
          [
            "Lovable/Bolt/v0预览 → Next.js",
            "将构建器预览 URL 迁移到 App Router",
            "公开预览 URL 作为来源；然后App Router脚手架",
            "Lovable.dev 至 Next.js"
          ]
        ]
      }
    },
    {
      "heading": "什么时候应该附上可选的全页屏幕截图？",
      "paragraphs": [
        "文本锁**labels, hierarchy, and token roles**。全页屏幕截图锁定**visual weight**——通风与密集、固定宽度与流体宽度、英雄裁剪、卡片密度。当编码工具接受多模式输入时附加图像。",
        "**Cursor / Claude Code / GitHub Copilot:**保存`references/page-spec.md`和`references/page.png`，@-提及两者，需要App Router文件路径和Tailwind实用程序，并根据提示标签进行验收检查。",
        "**v0 / Lovable / Bolt:** 粘贴短堆叠线+修剪后的重建/设计块；附上图像；要求一个屏幕。如果捕获失败，则继续执行文本提示 — LinkToPrompt 永远不会阻止屏幕截图成功生成。",
        "通过服务器代理捕获屏幕截图以供显示和下载；它们由 LinkToPrompt **not** 发送到 OpenAI。配对注意事项：[提示网站重建的截图](/blog/screenshot-to-prompt-website-rebuild)。免费截图选项：[网站缩略图和主页截图](/blog/full-page-website-screenshot-free)。"
      ]
    },
    {
      "heading": "基于 HTML 的 URL 提取有哪些限制？",
      "paragraphs": [
        "LinkToPrompt 仅读取 **public HTML**，不会完全运行 JavaScript 重型页面。 SPA、付费应用程序和仅登录仪表板可能会进行精简提取 - 更喜欢静态营销 URL 或在提示输入 App Router 文件之前手动添加缺失的区域。",
        "OpenAI 处理提取的 HTML 内容以生成文本提示。可选屏幕截图仅供显示/下载，不会由LinkToPrompt发送至OpenAI。该产品不会在服务器端存储 URL、提示或屏幕截图。每个 IP 的生成速率受到限制。",
        "需要在 App Router 之上添加 shadcn 原语吗？请参阅[URL 至shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)。更喜欢通用的 React 树而不命名 Next.js 路由？请参阅 [React URL 和 Tailwind](/blog/url-to-tailwind-react-prompt)。"
      ]
    },
    {
      "heading": "哪些相关工作流程与此转换提示配对？",
      "paragraphs": [
        "从 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool) 开始。产品展示：[工作原理](/how-it-works)。构建器预览→App Router：[Lovable到Next.js](/blog/lovable-to-nextjs-prompt)·[Bolt.new到Next.js](/blog/bolt-to-nextjs-prompt)。登陆构建器：[来自 URL](/blog/landing-page-prompt-from-url) 的登陆页面提示。 Cursor：[与Cursor](/blog/clone-website-with-cursor)克隆。更多关于[博客](/blog)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "什么是 HTML 到 Next.js 转换提示？",
      "answer": "它是一个结构化的重建简报，通常通过 LinkToPrompt 从公共 URL 开始，要求 AI 编码工具根据提取的公共 HTML 以及可选的全页屏幕截图提供 Next.js App Router 脚手架（layout.tsx、page.tsx、服务器 vs Client Components、Metadata API、Tailwind）。"
    },
    {
      "question": "如何将网站 URL 变成 Next.js App Router 提示？",
      "answer": "将公共 URL 粘贴到 LinkToPrompt，生成重建和/或设计提示以及可选的全页屏幕截图，在前面添加 Next.js App Router + TypeScript + Tailwind 堆栈行（layout.tsx、page.tsx、服务器 vs Client Components、Metadata API），然后粘贴到 Cursor、v0、Claude Code、Lovable、Bolt 或 GitHub Copilot。"
    },
    {
      "question": "什么是LinkToPrompt？",
      "answer": "LinkToPrompt 是一款免费的网络工具，可将任何公共网站 URL 转换为人工智能就绪的文本提示（通常包括结构化设计系统详细信息）以及可选的全页屏幕截图。无需登录，也不在服务器端存储 URL、提示或屏幕截图。"
    },
    {
      "question": "这与 Lovable 到 Next.js 或 React + Tailwind 指南有何不同？",
      "answer": "本指南从任何公共网站 URL 开始，并针对 Next.js App Router 约定（HTML 到 Next.js 转换提示）。 Lovable 到 Next.js 指南专门用于迁移 Lovable/Bolt/v0 预览 URL。 React + Tailwind 指南在路由和元数据方面与框架无关。"
    },
    {
      "question": "我搜索了 Lovable.dev 到 Next.js 转换提示 - 这是正确的页面吗？",
      "answer": "使用此页面可从任何公共网站 URL 获取 HTML 到 Next.js 的转换提示。对于已发布的 Lovable.dev（或 Bolt/v0）预览 URL，请改用专用的 Lovable 至 Next.js 或 Bolt 至 Next.js 指南。两个工作流程均从主页工具上的 LinkToPrompt 开始。"
    },
    {
      "question": "我需要整页屏幕截图来重建 Next.js 吗？",
      "answer": "不会。文本提示是根据公共 HTML 自行生成的。可选的屏幕截图有助于间距和视觉重量。如果捕获失败，请按照文本提示继续。"
    },
    {
      "question": "我应该使用重建还是复制Next.jsApp Router的设计？",
      "answer": "使用“重建”来重建部分顺序、地标和 CTA，您将映射到页面和组件文件。使用复制颜色、类型和间距角色的设计，您将映射到 Tailwind 主题标记或 CSS 变量。许多团队将两者合并到一个参考文件中。"
    },
    {
      "question": "这适用于 JavaScript 重的 SPA 吗？",
      "answer": "LinkToPrompt 读取公共 HTML，并且不完全执行页面 JavaScript，因此 SPA 可能会进行稀疏提取。首选更静态的公共 URL 或在提示前手动添加缺失的区域。"
    },
    {
      "question": "我可以发送带有参考站点品牌的重建 UI 吗？",
      "answer": "不需要。将工作流程用于您自己的项目或学习的结构和层次结构。除非获得许可，否则更换徽标、商标和独特的品牌资产。"
    },
    {
      "question": "HTML 到 Next.js 的转换提示应包含哪些内容？",
      "answer": "清晰的 App Router 堆栈标头（layout.tsx、page.tsx、服务器与 Client Components、Metadata API）、下一个/图像和下一个/链接期望、Tailwind 或主题令牌映射、非目标（无身份验证/实时 API）、清理后的 LinkToPrompt 参考 markdown，以及与摘要中的标签相关的验收清单。"
    },
    {
      "question": "我应该在第一个转换过程中使用 next/image 和 next/link 吗？",
      "answer": "是的，当编码工具生成真正的App Router脚手架时。请求位图资源的 next/image 和内部路由的 next/link，以便第一遍遵循 Next.js 约定，而不是原始 img/a 标签 - 除非您有意仅对静态 HTML 进行原型设计。"
    },
    {
      "question": "复制粘贴模板与仅将 URL 粘贴到 Cursor 有何不同？",
      "answer": "裸露的 URL 让模型去发明路由和复制。该模板冻结 LinkToPrompt 中的公共 HTML 标签，命名 App Router 文件，并设置验收检查，以便代理重建一个屏幕，而不是猜测多页应用程序。"
    }
  ]
};

export default translation;
