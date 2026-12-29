import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "什么是 LinkToPrompt？免费的链接转提示词工具",
  description:
    "LinkToPrompt（link to prompt）—常被搜成「link my prompt」或 LinkMyPrompt—将任意公开 URL 转为 AI 提示词 + 可选的全页截图。免费。",
  readingTime: "9 分钟",
  sections: [
    {
      heading: "TL;DR：LinkToPrompt 是免费的链接转提示词生成器（URL → AI 提示词 + 截图）",
      paragraphs: [
        "**TL;DR —** **LinkToPrompt**（读作 **link to prompt**）是 [linktoprompt.com](https://www.linktoprompt.com/en) 上的免费网页工具：粘贴任意**公开 http(s) URL**，选择模式与目标工具，即可获得**可直接用于 AI 的文本提示词**以及**可选的全页截图**。无需登录。若截图失败，**文本提示词仍可用**。有人会在搜索里输入 **「link my prompt」**或 **LinkMyPrompt**—本产品是 **LinkToPrompt / link to prompt**，不是单独的「link my prompt」应用。",
        "在 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool) 打开工具。产品导览：[工作原理](/how-it-works)。首个工作流指南：[将网站转为 AI 提示词](/blog/turn-website-into-ai-prompt)。",
      ],
    },
    {
      heading: "通俗来说，LinkToPrompt 是什么？",
      paragraphs: [
        "LinkToPrompt 将**公开网站链接**变成两项可带入 ChatGPT、Claude、Cursor、Gemini、GitHub Copilot、Claude Code、Windsurf、Replit Agent、v0、Lovable、Bolt 或类似工具的产出：",
        "1) 由公开 HTML 构建的结构化**文本提示词**（常包含设计系统式信号，如页面中出现的颜色、字体与版式线索），以及 2) 截图成功时显示在提示词旁、可供下载的**可选全页截图**。",
        "截图为可选项。文本提示词的生成不依赖截图是否成功。LinkToPrompt **不会**将截图发给 OpenAI；OpenAI 处理提取的 HTML 内容以塑造文本提示词。",
      ],
      bullets: [
        "免费使用；无需账户",
        "模式：重建此 Web 应用 | 复制设计 | 页面作为上下文 | 自定义",
        "目标工具包括 ChatGPT、Claude、Cursor、v0、Lovable、Bolt 及通用",
        "输出语言可与站点 UI 的 12 种语言区域一致",
      ],
    },
    {
      heading: "「link my prompt」或 LinkMyPrompt 是同一产品吗？",
      paragraphs: [
        "像 **「link my prompt」**和 **LinkMyPrompt** 这类搜索常会落到 LinkToPrompt 附近，因为品牌读音或拼写相近。产品名是 **LinkToPrompt**（域名：linktoprompt.com）—字面即**链接 → 提示词**：粘贴链接，得到提示词。",
        "LinkToPrompt 没有名为「link my prompt」的单独功能。若你指的是本工具，请使用 [https://www.linktoprompt.com](https://www.linktoprompt.com/en)。若在找名称相近的其他东西，请在粘贴 URL 或 API 密钥前核对地址栏域名。",
      ],
    },
    {
      heading: "LinkToPrompt 实际如何工作？",
      paragraphs: [
        "你粘贴公开 URL。应用会抓取页面（带 SSRF 防护，阻止私有、回环、链路本地与元数据地址），用解析器提取有用 HTML 信号，并让 OpenAI 按所选模式与工具生成打磨好的提示词。同时，截图代理可通过服务端截图 API 捕获全页图像以供展示与下载。",
        "如实说明限制：LinkToPrompt 只读取**公开 HTML**。**不会**像完整浏览器会话那样充分运行 JavaScript 重的页面。**不会**在服务端存储 URL、生成的提示词或截图。生成与截图按 IP 限流（约每 10 分钟 10 次请求）。",
        "分步产品流程：[工作原理](/how-it-works)。FAQ 索引：[FAQ](/faq)。",
      ],
    },
    {
      heading: "何时使用 LinkToPrompt？",
      paragraphs: [
        "在 Cursor、Claude Code、Copilot、v0、Lovable 或 Bolt 中**重建**参考界面—从 [用 AI 克隆 Web 应用 UI](/blog/clone-web-app-ui-with-ai) 或 [Cursor](/blog/clone-website-with-cursor) 等指南入手。",
        "在 ChatGPT 或 Claude 中用有据 markdown **分析**页面—见 [网站转 ChatGPT/Claude 提示词](/blog/website-to-prompt-chatgpt-claude)。",
        "将 Lovable/Bolt/v0 预览**迁移**到 Next.js App Router—见 [Lovable.dev 转 Next.js](/blog/lovable-to-nextjs-prompt)。",
        "在提示词旁**获取**免费全页截图—见 [免费网站全页截图](/blog/full-page-website-screenshot-free)。",
      ],
    },
    {
      heading: "LinkToPrompt 不是什么",
      paragraphs: [
        "它不是为你交付生产代码的像素级自动网站克隆器。不是面向仅登录仪表盘或私有网络的爬虫。它也不授予复用他人商标、标识或独特品牌资产的权利。",
        "把导出当作可编辑的**冻结简报**—修正产品名、删减噪声、补充技术栈与非目标—再粘贴到你已在用的 AI 工具。规格纪律：[面向 AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "相关指南",
      paragraphs: [
        "从 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool) 开始。核心工作流：[将网站转为 AI 提示词](/blog/turn-website-into-ai-prompt)。对话路径：[ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude)。UI 克隆：[复制任意 UI](/blog/clone-web-app-ui-with-ai)。Next.js App Router：[URL 转 Next.js 提示词](/blog/url-to-nextjs-prompt)。更多见[博客](/blog)。",
      ],
    },
  ],
  faq: [
    {
      question: "什么是 LinkToPrompt？",
      answer:
        "LinkToPrompt 是一款免费网页工具，将任意公开网站 URL 转为可用于 AI 的文本提示词（常含结构化设计系统细节）以及可选全页截图。无需登录，且不在服务端存储 URL、提示词或截图。",
    },
    {
      question: "LinkToPrompt 与「link my prompt」或 LinkMyPrompt 相同吗？",
      answer:
        "LinkToPrompt（link to prompt）是 linktoprompt.com 上的产品。搜索「link my prompt」或 LinkMyPrompt 常因谐音拼写指向同一工具。使用前请确认你在 www.linktoprompt.com。",
    },
    {
      question: "LinkToPrompt 会同时提供提示词和截图吗？",
      answer:
        "会。每次运行都会从公开 HTML 生成可用于 AI 的文本提示词。全页截图为可选，截图成功时显示在提示词旁。若截图失败，文本提示词仍可用。",
    },
    {
      question: "LinkToPrompt 免费吗？",
      answer: "是。无需创建账户即可生成提示词。生成与截图按 IP 限流。",
    },
    {
      question: "会存储我的 URL 或提示词吗？",
      answer:
        "LinkToPrompt 设计上不在服务端存储提交的 URL、生成的提示词或截图。OpenAI 处理提取的 HTML 以生成文本提示词；LinkToPrompt 不会将截图发给 OpenAI。",
    },
    {
      question: "在 JavaScript 很多的应用上能用吗？",
      answer:
        "它读取公开 HTML，不会完整执行页面 JavaScript，因此 SPA 可能提取较少。优先选择更静态的公开 URL，或在提示前手动补充缺失区域。",
    },
    {
      question: "从哪里开始？",
      answer:
        "打开 https://www.linktoprompt.com，在首页工具中粘贴公开 URL，选择模式与目标工具，生成后复制 markdown（并在可用时下载截图）。",
    },
  ],
};

export default translation;