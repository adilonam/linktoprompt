import type { Dictionary } from "../types";

const zh: Dictionary = {
  meta: {
    title:
      "LinkToPrompt – 将任意网站链接转为 AI 提示词 + 整页截图",
    titleTemplate: "%s | LinkToPrompt — 提示词 + 截图",
    description:
      "LinkToPrompt（Link to Prompt）将任意网站链接转为可供 AI 使用的文本提示词和整页截图—适用于 ChatGPT、Claude、Cursor、v0、Lovable 或 Bolt。",
    keywords: [
      "link to prompt",
      "LinkToPrompt",
      "linktoprompt",
      "链接转提示词",
      "网站转提示词",
      "将网站转为 AI 提示词",
      "网站截图",
      "AI 提示词生成器",
      "用 AI 克隆网站",
      "用 Cursor 克隆网站",
      "用 Gemini 克隆网站",
      "ChatGPT 提示词",
      "Claude 提示词",
      "Cursor 提示词",
      "Gemini 提示词",
      "v0 提示词",
      "Lovable",
      "Bolt",
    ],
  },
  nav: {
    howItWorks: "工作原理",
    blog: "博客",
    faq: "常见问题",
    about: "关于",
    tryItFree: "免费试用",
    primaryAria: "主要",
    language: "语言",
  },
  footer: {
    tagline:
      "将任意公开 URL 转为可供 AI 使用的文本提示词，以及可选的整页截图，适用于 ChatGPT、Claude、Cursor、Copilot、v0、Lovable、Bolt 等。",
    product: "产品",
    learn: "学习",
    company: "公司",
    tryTool: "试用工具",
    howItWorks: "工作原理",
    faq: "常见问题",
    blog: "博客",
    about: "关于",
    privacy: "隐私",
    terms: "条款",
    copyright: "© 2026 LinkToPrompt. 保留所有权利。",
    privacyNote: "仅读取公开 HTML。无需账户。不存储 URL 或结果。",
    guideLinks: {
      websiteToPrd: "网站转 PRD 提示词",
      lovableToNextjs: "Lovable 转 Next.js 提示词",
      promptEngineering: "提示词工程",
      cloneCopilot: "用 GitHub Copilot 克隆",
      websiteToAi: "网站转 AI 提示词",
      lovableBoltV0: "Lovable、Bolt 与 v0 提示词",
      cloneCursor: "用 Cursor 克隆网站",
    },
  },
  home: {
    brand: "LinkToPrompt",
    headline: "将任意网站链接转为 AI 提示词",
    subhead:
      "在 Link to Prompt 中粘贴公开网站 URL，选择重建、设计、上下文或自定义—然后将可供 AI 使用的文本提示词和可选整页截图复制到 ChatGPT、Claude、Cursor、v0、Lovable 或 Bolt。",
    ctaTry: "免费试用",
    ctaHow: "工作原理",
    ctaBlog: "博客指南",
    featureList: [
      "将任意公开 URL 转为可供 AI 使用的提示词",
      "捕获网站的整页截图",
      "模式：重建、设计、上下文、自定义",
      "目标：ChatGPT、Claude、Cursor、v0、Lovable、Bolt",
    ],
  },
  howSection: {
    eyebrow: "工作原理",
    title: "从链接到提示词三步走",
    subtitle:
      "无需账户。服务端不存储任何内容—您的 URL 和生成的提示词仅存在于本次请求中。",
    fullGuide: "完整使用指南",
    stepLabel: "第 {n} 步",
    steps: [
      {
        title: "粘贴任意公开 URL",
        body: "输入网站或 Web 应用链接。LinkToPrompt 获取公开 HTML 并提取结构、文案和设计信号。",
      },
      {
        title: "选择模式和工具",
        body: "重建、复制设计、将页面作为上下文，或描述自定义目标。为 ChatGPT、Claude、Cursor、v0 等调整提示词。",
      },
      {
        title: "复制精炼的提示词",
        body: "获得可直接粘贴的提示词，含字数统计、下载，以及提示词足够短时的可选「在 ChatGPT / Claude 中打开」链接。",
      },
    ],
  },
  useCases: {
    eyebrow: "使用场景",
    title: "为构建者、设计师和好奇的读者打造",
    subtitle:
      "一个工具、四种模式—同一链接可成为重建简报、设计系统或页面上下文。",
    items: [
      {
        title: "重建参考应用",
        body: "将实时产品页转为适用于 Cursor、v0、Lovable 或 Bolt 的详细构建简报—含页面、组件和验收标准。",
      },
      {
        title: "借鉴设计系统",
        body: "将版式、字体、颜色和组件样式提取为可交给任何 UI 导向 AI 的设计提示词。",
      },
      {
        title: "就页面提问",
        body: "生成简洁的上下文包，总结页面内容，让 ChatGPT 或 Claude 基于页面上实际存在的信息回答。",
      },
      {
        title: "将模式适配到您的产品",
        body: "使用自定义模式说明需求—例如受 SaaS 英雄区启发的面包店落地页—并获得量身定制的提示词。",
      },
    ],
  },
  faqSection: {
    eyebrow: "常见问题",
    title: "问题解答",
    introBefore: "想看完整列表？请访问",
    faqPage: "常见问题页",
    introMid: "，阅读",
    howItWorks: "工作原理",
    introOr: "，或浏览",
    blog: "博客",
    introEnd: "。",
    items: [
      {
        question: "LinkToPrompt 做什么？",
        answer:
          "LinkToPrompt 获取您提供的 URL 的公开 HTML，提取有用的页面信号，并生成可粘贴到 ChatGPT、Claude、Cursor、v0、Lovable 或 Bolt 等工具的精炼 AI 提示词。",
      },
      {
        question: "会在页面上执行 JavaScript 吗？",
        answer:
          "不会。它只读取公开可用的 HTML。重度依赖 JavaScript 的应用可能返回有限内容。此时 LinkToPrompt 仍会基于标题、元标签和找到的任何静态 HTML 生成最佳可能的提示词。",
      },
      {
        question: "会存储我的 URL 或提示词吗？",
        answer:
          "不会。没有账户，也没有数据库。URL、生成的提示词和可选截图仅为处理本次请求而处理，LinkToPrompt 不会在服务端存储。OpenAI 处理页面内容以生成提示词（不包括截图）。",
      },
      {
        question: "会捕获页面截图吗？",
        answer:
          "可以，按需。启用截图生成提示词时，LinkToPrompt 可捕获公开页面并在提示词旁显示。LinkToPrompt 不存储该图像，也不发送给 OpenAI。若截图不可用，提示词仍可使用。",
      },
      {
        question: "有哪些模式？",
        answer:
          "重建此 Web 应用、复制设计、页面作为上下文和自定义。您还可选择目标工具和输出语言。",
      },
      {
        question: "LinkToPrompt 可以免费试用吗？",
        answer:
          "可以—您可在首页使用工具而无需创建账户。基本的按 IP 速率限制有助于保持服务公平。",
      },
    ],
  },
  guidesSection: {
    eyebrow: "热门指南",
    title: "学习网站转提示词工作流",
    viewAll: "查看全部文章",
    readGuide: "阅读指南",
  },
  tool: {
    heading: "粘贴链接。获得 AI 提示词。",
    subheading: "选择模式、目标工具和语言—然后将结果复制到您喜爱的 AI。",
    urlLabel: "网站或 Web 应用 URL",
    urlPlaceholder: "example.com 或 https://example.com",
    modeLabel: "模式",
    modeAria: "提示词模式",
    modes: {
      rebuild: "重建此 Web 应用",
      design: "复制设计",
      context: "页面作为上下文",
      custom: "自定义",
    },
    customGoalLabel: "您的目标",
    customGoalPlaceholder: '例如："为我的面包店写一份像这样的落地页"',
    targetToolLabel: "目标工具",
    outputLanguageLabel: "输出语言",
    languages: {
      en: "英语",
      es: "西班牙语",
      de: "德语",
      ja: "日语",
      fr: "法语",
      pt: "葡萄牙语",
      ru: "俄语",
      it: "意大利语",
      zh: "中文",
      nl: "荷兰语",
      ar: "阿拉伯语",
      hi: "印地语",
    },
    includeScreenshotTitle: "包含可选截图",
    includeScreenshotBody:
      "在提示词旁显示公开页面的预览。生成从不等待此步骤，图像不会发送给 OpenAI。若预览失败，您仍会获得文本提示词。",
    chatAttachTip:
      "提示：生成后下载截图，并在 {tool} 中与提示词一起粘贴或附加，以获得更好的视觉效果。",
    generate: "生成提示词",
    generating: "正在生成…",
    invalidUrl:
      "请输入有效的网站 URL（例如 example.com 或 https://example.com）。",
    generationFailed: "生成失败。",
    somethingWrong: "出了点问题。",
    generatedPrompt: "生成的提示词",
    charsWords: "{chars} 个字符 · {words} 个词",
    streaming: "正在流式输出提示词…",
    promptPlaceholder: "提示词将显示在这里。",
    copy: "复制",
    copied: "已复制",
    downloadMd: "下载 .md",
    openChatgpt: "在 ChatGPT 中打开",
    openClaude: "在 Claude 中打开",
    attachHint:
      "在聊天中附上已下载的截图及已复制的提示词，以增强视觉上下文。",
    screenshot: "截图",
    capturing: "正在捕获页面…",
    screenshotAlt: "所分析网站的截图",
    openLarger: "放大查看",
    previewUnavailable: "预览不可用",
    screenshotAfterGenerate: "生成后将显示截图。",
    enableScreenshot: "启用「在提示词中包含截图」以捕获预览。",
    download: "下载",
    openTab: "打开标签页",
    lightboxAria: "截图灯箱",
    closeScreenshot: "关闭截图",
    enlargedAlt: "放大的网站截图",
    screenshotsNotConfigured: "未配置截图",
    screenshotUnavailable: "截图不可用",
  },
  blog: {
    eyebrow: "博客",
    title: "网站转提示词工作流指南",
    description:
      "关于 AI 提示词和整页截图的实用文章—重建、设计系统、逆向工程、页面上下文，以及 Cursor、GitHub Copilot、Lovable、Bolt、v0 等工具。从",
    home: "首页",
    readArticle: "阅读文章",
    rss: "RSS",
    startTool: "首页工具",
    orRead: "开始，或阅读",
    howItWorks: "工作原理",
    orSubscribe: "，或通过",
    metaTitle: "博客：网站转提示词与整页截图指南",
    metaDescription:
      "浏览 LinkToPrompt 指南：将任意公开 URL 转为 AI 提示词和可选整页截图—重建、设计、逆向工程、Cursor、Copilot、v0、Lovable 和 Bolt。",
    collectionName: "LinkToPrompt 博客",
    collectionDescription:
      "面向 ChatGPT、Claude、Cursor 和 AI 应用构建器的 URL 转提示词工作流与整页截图指南。",
    updated: "更新",
    read: "阅读",
    faqHeading: "常见问题",
    tryTitle: "试用 LinkToPrompt",
    tryBody: "粘贴 URL，几秒内生成重建、设计、上下文或自定义提示词。",
    openTool: "打开工具",
    related: "相关指南",
    breadcrumbAria: "面包屑",
  },
  about: {
    metaTitle: "关于",
    metaDescription:
      "关于 LinkToPrompt — 将公开网页转为即用 AI 提示词的专注工具。",
    eyebrow: "关于",
    title: "关于 LinkToPrompt",
    paragraphs: [
      "LinkToPrompt 帮助您将任意公开链接或 Web 应用转为即用 AI 提示词。粘贴 URL，选择重建、复制设计、将页面作为上下文或描述自定义目标—即可获得适用于 ChatGPT、Claude、Cursor、v0、Lovable、Bolt 及类似工具的精炼提示词。",
      "产品刻意保持简单：无账户、无数据库、不在服务端存储 URL 或生成结果。它读取公开 HTML，提取有用信号，并请 OpenAI 起草提示词。重度 JavaScript 页面可能内容有限；此时您会看到提示，并仍会根据找到的内容获得最佳可能的提示词。",
      "我们在产品文案或生成指南中不捏造统计数据、用户评价、评分或奖项。对限制的诚实说明是产品的一部分。",
      "联系：{email}（占位收件箱）。",
    ],
    tryLink: "试用 LinkToPrompt",
  },
  faqPage: {
    metaTitle: "常见问题",
    metaDescription:
      "关于 LinkToPrompt 的常见问题—获取、隐私、模式、限制和 AI 工具。",
    eyebrow: "常见问题",
    title: "常见问题",
    intro: "关于 LinkToPrompt 做什么—和不做什么—的直白回答。",
    extra: [
      {
        question: "可以在 Cursor、v0、Lovable 或 Bolt 中使用提示词吗？",
        answer:
          "可以。选择匹配的目标工具以使提示词风格适合该环境，或选择 Generic 获得与工具无关的提示词。",
      },
      {
        question: "如果网站阻止抓取怎么办？",
        answer:
          "有些网站阻止自动获取或只提供几乎为空的 HTML 外壳。LinkToPrompt 仍会根据可用内容生成最佳可能的提示词。",
      },
      {
        question: "谁处理页面内容？",
        answer:
          "OpenAI 处理提取的内容以生成提示词。可选截图通过截图服务捕获，仅用于显示，不会发送给 OpenAI。LinkToPrompt 本身不在服务端保存 URL、提示词或截图。",
      },
      {
        question: "支持哪些输出语言？",
        answer:
          "英语（默认）、西班牙语、德语、日语、法语、葡萄牙语、俄语、意大利语、中文、荷兰语、阿拉伯语和印地语。",
      },
    ],
    stillCurious: "还有疑问？阅读",
    about: "关于",
    or: "或",
    tryTool: "试用工具",
  },
  howPage: {
    metaTitle: "LinkToPrompt 如何工作：粘贴 URL → 提示词 + 截图",
    metaDescription:
      "LinkToPrompt 分步说明：粘贴任意公开网站 URL，获得可供 AI 使用的文本提示词以及可选整页截图。免费；捕获失败时提示词仍可用。",
    eyebrow: "指南",
    title: "LinkToPrompt 如何工作：粘贴 URL → AI 提示词 + 截图",
    intro:
      "粘贴任意公开网站 URL：LinkToPrompt 获取页面，用 OpenAI 构建可供 AI 使用的文本提示词，并可在旁显示可选整页截图—您同时获得提示词和视觉参考。截图为可选；若捕获失败，文本提示词仍可用。不执行页面 JavaScript，也不存储您的 URL 或结果。",
    steps: [
      {
        title: "粘贴公开 URL",
        body: "输入任意 http(s) 网站或 Web 应用链接。LinkToPrompt 验证 URL、防范 SSRF，并在每一跳检查重定向后获取公开 HTML。",
      },
      {
        title: "提取页面信号",
        body: "Cheerio 解析标题、元信息与 OG 标签、标题层级、导航链接、按钮、表单、可见文本（在 token 预算内）、图片 alt、颜色和链接字体。",
      },
      {
        title: "选择模式、工具和语言",
        body: "选择重建、复制设计、页面作为上下文或自定义。目标 ChatGPT、Claude、Cursor、v0、Lovable、Bolt 或 Generic—并选择输出语言。",
      },
      {
        title: "生成提示词和可选截图",
        body: "OpenAI 将提取内容转为精炼提示词。复制、下载 Markdown，或在足够短以放入 URL 时在 ChatGPT/Claude 中打开。可选捕获整页截图供查看和下载；图像不发送给 OpenAI，截图不可用时文本提示词仍可用。",
      },
    ],
    faqs: [
      {
        question: "LinkToPrompt 会同时提供 AI 提示词和截图吗？",
        answer:
          "会。每次运行都会从公开 HTML 生成可供 AI 使用的文本提示词。整页截图为可选，捕获成功时显示在提示词旁。失败时文本提示词仍可用。",
      },
      {
        question: "粘贴的 URL 如何变成 AI 提示词？",
        answer:
          "LinkToPrompt 验证公开 URL，在 SSRF 检查后获取 HTML，提取页面信号（标题、标题层级、CTA、文本、颜色、字体），然后 OpenAI 根据所选模式和目标工具塑造精炼提示词。可选整页截图单独捕获用于显示。",
      },
      {
        question: "Link to Prompt 会存储我的 URL 或提示词吗？",
        answer:
          "不会。没有账户，也没有数据库。URL、生成的提示词和可选截图仅为处理本次请求而处理，LinkToPrompt 不会在服务端存储。",
      },
      {
        question: "整页截图失败怎么办？",
        answer:
          "AI 文本提示词仍可用。截图捕获是可选的，与提示词生成相互独立。",
      },
      {
        question: "会在页面上执行 JavaScript 吗？",
        answer:
          "不会。LinkToPrompt 读取公开 HTML。重度 JavaScript 应用可能返回有限内容；工具仍会根据可用内容生成最佳可能的提示词。",
      },
      {
        question: "谁处理页面内容？",
        answer:
          "OpenAI 处理提取的 HTML 以生成提示词。可选截图通过截图服务捕获，仅用于显示，LinkToPrompt 不会发送给 OpenAI。",
      },
    ],
    howToName: "如何用 Link to Prompt 将网站转为 AI 提示词",
    howToDescription:
      "在 LinkToPrompt 中粘贴公开 URL，提取页面信号，生成可供 AI 使用的提示词，并可选择捕获整页截图。",
  },
  privacy: {
    metaTitle: "隐私政策",
    metaDescription:
      "LinkToPrompt 隐私政策—我们处理什么、不存储什么，以及如何使用 OpenAI。",
    eyebrow: "法律",
    title: "隐私政策",
    lastUpdated: "最后更新：2026 年 12 月 3 日",
    intro:
      "LinkToPrompt（「我们」）提供将公开 URL 转为 AI 提示词的 Web 工具。本政策说明您使用 https://www.linktoprompt.com 时处理的信息。",
    sections: [
      {
        heading: "我们处理的信息",
        bullets: [
          "您提交的 URL 和选项—页面 URL、模式、目标工具、语言和可选自定义目标会发送到我们的 API 以生成提示词。",
          "页面内容—我们从您提供的 URL 获取公开 HTML（含 SSRF 防护），并提取标题、元标签、标题层级和可见文本等信号。",
          "可选页面截图—当您请求截图时，我们请截图服务捕获公开页面，以便在提示词旁显示预览。LinkToPrompt 不存储该图像。",
          "技术数据—标准请求元数据（如 IP 地址）可能临时用于内存中的速率限制。我们不运营用户账户。",
        ],
      },
      {
        heading: "我们不存储的内容",
        paragraphs: [
          "没有包含账户、已保存 URL、生成提示词或截图的产品数据库。请求数据仅为完成生成或截图请求而处理，不作为用户历史功能保留。",
        ],
      },
      {
        heading: "OpenAI 处理",
        paragraphs: [
          "提取的页面内容和您的选项会发送给 OpenAI 以生成提示词，使用配置的模型（默认 gpt-4o-mini）。LinkToPrompt 不向 OpenAI 发送截图。OpenAI 根据其条款和政策处理提示词生成内容。请勿提交包含无权分享的机密的 URL 或目标。",
        ],
      },
      {
        heading: "Cookie 与分析",
        paragraphs: [
          "核心工具不需要账户 Cookie。LinkToPrompt 使用 Google Tag Manager（容器 {gtmId}）加载分析和相关标签。Google 可能根据 Google 政策设置 Cookie 或收集使用数据（如浏览页面和由 IP 推导的大致位置）。托管提供商也可能保留用于运营和保护网站的标准技术日志。",
        ],
      },
      {
        heading: "联系",
        paragraphs: ["问题：{email}。"],
      },
    ],
  },
  terms: {
    metaTitle: "服务条款",
    metaDescription:
      "LinkToPrompt 服务条款—可接受使用、限制和免责声明。",
    eyebrow: "法律",
    title: "服务条款",
    lastUpdated: "最后更新：2026 年 12 月 3 日",
    intro: "使用 https://www.linktoprompt.com 上的 LinkToPrompt 即表示您同意本条款。",
    sections: [
      {
        heading: "服务",
        paragraphs: [
          "LinkToPrompt 根据您提供的 URL 的公开 HTML 生成 AI 提示词。它不会完整执行重度 JavaScript 页面，不保证与线上应用完全一致，也不将 URL 或结果作为托管历史存储。",
        ],
      },
      {
        heading: "可接受使用",
        bullets: [
          "仅提交您有权访问和分析的 URL。",
          "请勿滥用服务、绕过速率限制或探测内部网络。",
          "请勿使用生成的提示词侵犯他人权利或违反适用法律。",
        ],
      },
      {
        heading: "AI 输出",
        paragraphs: [
          "提示词由 OpenAI 模型根据提取内容生成。输出可能不完整或不准确。您有责任审核并适当使用。",
        ],
      },
      {
        heading: "免责声明",
        paragraphs: [
          "服务按「现状」提供，不作任何保证。在法律允许的最大范围内，LinkToPrompt 不对因使用服务而产生的间接或后果性损害承担责任。",
        ],
      },
      {
        heading: "联系",
        paragraphs: ["{email}"],
      },
    ],
  },
};

export default zh;