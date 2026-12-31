import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Lovable.dev 转 Next.js 转换提示词",
  "description": "从公开预览 URL 生成 Lovable.dev 到 Next.js 转换提示词：AI 可用 Markdown + 可选整页截图，然后在 Cursor 中搭建 App Router。",
  "readingTime": "12 分钟",
  "sections": [
    {
      "heading": "简要回答：从公开 URL 获取 Lovable.dev 转 Next.js 转换提示词",
      "paragraphs": [
        "**简要回答：** **Lovable.dev 转 Next.js 转换提示词**（**Lovable 转 Next.js 转换提示词**或 Bolt/v0 同理）先把**已部署的公开预览 URL** 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/en)（或 [/#tool](/#tool)）。你会得到描述可见页面的 AI 就绪 Markdown，以及**可选的全页截图**。把该简报粘贴到 Cursor、Claude Code 或其他智能体，请求 **Next.js App Router** + Tailwind 脚手架。",
        "这不是 Lovable/Bolt/v0 源码导出器。LinkToPrompt 读取**公开 HTML**，构建结构化简报，代码生成交给你的智能体。若截图不可用，**文本提示词仍可用**。 Bolt 姊妹篇：[Bolt.new 到 Next.js](/blog/bolt-to-nextjs-prompt)。",
        "反向流程——把竞品或营销 URL 喂给 Lovable/Bolt/v0——见 [Website to Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt)。Cursor 文件习惯见 [Cursor clone prompt](/blog/clone-website-with-cursor)。更想用 Gemini 聊天或 AI Studio 而非 IDE 智能体？见 [Clone a website with Gemini](/blog/clone-website-with-gemini)。导出后的规格纪律：[Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools)。先现代化自己的线上站点？见 [Redesign your website with AI](/blog/redesign-website-with-ai-prompt)。可复用骨架：[Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template)。"
      ]
    },
    {
      "heading": "何时适用此工作流",
      "paragraphs": [
        "团队常在 Lovable、Bolt 或 v0 中做原型，之后想要**自有仓库**：App Router 路由、共享组件、CI，以及在 Vercel 等处的部署控制。导出按钮与「下载代码」因构建器与套餐而异；即使你已有部分生成文件，冻结的**页面形提示词**仍然有用。",
        "当你在意**对齐实时预览**——区块顺序、标签、CTA 与版式线索——在全新或既有 Next.js 代码库中时，走此路径。若只需留在构建器内的一次性演示，可跳过。"
      ],
      "bullets": [
        "你有公开的 Lovable/Bolt/v0 预览 URL",
        "目标技术栈为 Next.js App Router + Tailwind",
        "会在请智能体写文件前编辑提示词",
        "接受后端、认证与隐藏 JS 逻辑不在范围内"
      ]
    },
    {
      "heading": "分步：从已部署 URL 到 Next.js 脚手架",
      "paragraphs": [
        "**1. 发布或打开预览。** 使用无需登录即可看到重要文案的公开 http(s) URL。私有工作区与 localhost 不在 LinkToPrompt 范围内。",
        "**2. 生成提示词。** 打开 [/#tool](/#tool)，粘贴 URL，选择 **Rebuild this web app**，目标工具选 **Cursor**（或 **generic**），若计划附图则保持可选截图开启。生成后浏览 markdown，检查缺失的 hero 文案、错误的导航标签或嘈杂的页脚。",
        "**3. 为 Next.js 编辑。** 前置简短技术栈块：「Next.js App Router、TypeScript、Tailwind CSS。创建 `app/page.tsx` 与 `components/` 下的聚焦组件。仅 mock 数据；无认证；无实时 API。」组件名保持功能性（`Hero`、`PricingCard`），并明确列出非目标。",
        "**4. 在智能体中脚手架。** 在 Cursor 或 Claude Code 中创建或打开空的 Next.js App Router 仓库。粘贴清理后的提示词（工具支持图像时附上截图）。先索要计划：路由、组件与 mock 夹具——再实现。",
        "**5. 用 diff 迭代。** 将导航标签与 CTA 动词与提示词对比。用清单式差异回复（「功能网格是三张卡片，不是四张」），而非「更接近一点」。先结构；再对照截图做视觉打磨。"
      ],
      "bullets": [
        "首轮一次一屏或一个落地页",
        "仓库内编辑后的 markdown（例如 `reference/lovable-preview.md`）",
        "截图可选；文本提示词必填",
        "打磨前先定验收标准"
      ]
    },
    {
      "heading": "提示词结构示例（LinkToPrompt 之后）",
      "paragraphs": [
        "生成并裁剪导出后，目标是一份智能体可用 @ 引用的单文件简报。实用结构："
      ],
      "bullets": [
        "目标：将此公开预览重建为 Next.js App Router + Tailwind；仅 mock 数据",
        "技术栈：TypeScript、`app/` 目录、默认 server components、仅在需要处 client",
        "非目标：认证、支付、真实 API、CMS、像素级动画",
        "参考：粘贴 LinkToPrompt rebuild 区块（nav、hero、带状区、CTA、footer）",
        "令牌：如有主色/辅色与字体族；否则注明未知项",
        "验收：区块顺序一致；H1 与主 CTA 字符串一致；无捏造统计"
      ]
    },
    {
      "heading": "保持组件与 Tailwind 合理",
      "paragraphs": [
        "在写出巨大单文件 `page.tsx` 之前，请智能体**将区域映射为组件**。页眉、hero、功能网格、定价、FAQ 与页脚各应一文件。共享按钮与卡片放在 `components/ui` 或类似目录。",
        "优先使用反映提示词与截图间距线索的**工具类 Tailwind**，而非再造第二套设计系统。若需更细致提取令牌，对同一 URL 运行 Design 模式并仅粘贴颜色/字体块——见 [Copy a website’s design system with AI](/blog/copy-website-design-system-ai)。",
        "构建器使用通用卡片布局时，用参考字符串命名 props（`title`、`description`、`ctaLabel`），使 Tailwind 类绑定真实内容，而非日后忘记替换的占位拉丁文。"
      ]
    },
    {
      "heading": "坦诚限制",
      "paragraphs": [
        "LinkToPrompt 描述**可见的公开页面**。**不会**导出 Lovable/Bolt/v0 项目源码、server actions、数据库模式或构建器专有配置。**不会**完整运行重度 JS 外壳；SPA 可能提取很薄——优先营销或文档 URL，或手动补全缺失区域。",
        "可选全页截图仅作视觉锚定。截图**不会**由 LinkToPrompt 发送给 OpenAI；OpenAI 处理提取的 HTML 以生成文本提示词。LinkToPrompt 不在服务端存储 URL、提示词或截图。",
        "版权、商标与商业外观仍然适用。除非你对参考 UI 与文案有权利，否则应以自有产品身份重建。"
      ]
    },
    {
      "heading": "相关工作流",
      "paragraphs": [
        "从[首页工具](/#tool)开始转换。构建器优先粘贴步骤见 [Lovable, Bolt & v0 prompt from any website](/blog/website-to-lovable-bolt-v0-prompt)。多工具 UI 克隆见 [Web app clone prompt: copy any UI with AI](/blog/clone-web-app-ui-with-ai)。",
        "智能体路径：[Cursor](/blog/clone-website-with-cursor)、[GitHub Copilot](/blog/clone-website-with-github-copilot)、[Claude Code](/blog/clone-website-with-claude-code)。规格纪律：[Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools)。结构拆解：[How to reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai)。浏览 [Blog](/blog)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "什么是 Lovable.dev 转 Next.js 转换提示词？",
      "answer": "它是公开 Lovable（或 Bolt/v0）预览页面的 AI 就绪 Markdown 简报——通过将 live URL 粘贴到 LinkToPrompt 生成——外加可选全页截图。你将该简报粘贴到 Cursor 或其他智能体并请求 Next.js App Router + Tailwind 脚手架。不是下载构建器私有源码。"
    },
    {
      "question": "如何获得 Lovable 转 Next.js 转换提示词？",
      "answer": "发布或打开公开预览 URL，在 LinkToPrompt 中以 Rebuild 模式粘贴，下载或复制 Markdown，前置 Next.js App Router + TypeScript + Tailwind 技术栈行，粘贴到 Cursor（或 Claude Code）并在写文件前先索要计划。"
    },
    {
      "question": "LinkToPrompt 能导出我的 Lovable 或 Bolt 源码吗？",
      "answer": "不能。它获取公开 HTML 并生成 AI 就绪文本提示词（加可选全页截图）。你的编码智能体用该简报搭建 Next.js——不会收到构建器私有项目文件。"
    },
    {
      "question": "转 Next.js 是否必须截图成功？",
      "answer": "不必。文本提示词会单独生成。有全页截图时附上以辅助间距与视觉权重；若捕获失败，继续用 markdown 并自行记录视觉缺口。"
    },
    {
      "question": "应使用哪种 LinkToPrompt 模式？",
      "answer": "Rebuild 用于面向 Next.js 的区块结构、CTA 与组件区域。Design 当你主要需要颜色、字体与间距时。许多转换先 Rebuild，再粘贴简短 Design 摘录提取令牌。"
    },
    {
      "question": "这会重现 Lovable 的认证、数据库或 API 路由吗？",
      "answer": "不会。提示词只描述公开页面上可见内容。列出非目标（无认证、仅 mock 数据），避免智能体造出半套后端。真实数据在后续阶段接入。"
    },
    {
      "question": "Bolt.new 与 v0 预览也适用吗？",
      "answer": "适用。任何公开预览 URL 都可同样粘贴。在编辑后的提示词中将目标技术栈设为 Next.js App Router，与由哪个构建器托管预览无关。"
    }
  ]
};

export default translation;
