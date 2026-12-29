import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "免费网站缩略图和首页截图",
  "description": "从任何公共 URL 免费获取网站缩略图或首页截图——使用浏览器工具或 LinkToPrompt 获取图片及 AI 准备好的文本提示。",
  "readingTime": "10 分钟",
  "sections": [
    {
      "heading": "TL;DR：如何免费捕获网站缩略图或首页截图？",
      "paragraphs": [
        "**TL;DR —** 要免费获取**网站缩略图捕获**、**首页截图**或“**截图我的网站**”的全页图像：使用 Chrome DevTools 的“捕获全尺寸截图”，Firefox 的“截图 → 保存完整页面”，或将公共 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool) 以获得可选的全页图像**加上**AI 准备好的文本提示——无需扩展，无需注册。LinkToPrompt 的捕获是一个完整的可滚动页面参考（一个大型聊天缩略图），而非小型的 OG 裁剪图。如果捕获失败，**文本提示仍然有效**。",
        "将捕获与 [仅截图 vs URL 转提示](/blog/screenshot-to-code-vs-url-to-prompt)、[截图转提示用于网站重建](/blog/screenshot-to-prompt-website-rebuild) 或针对 [Cursor](/blog/clone-website-with-cursor) 和 [ChatGPT / Claude](/blog/website-to-prompt-chatgpt-claude) 的代理工作流配合使用。更多指南见：[博客](/blog)。"
      ]
    },
    {
      "heading": "网站缩略图捕获和首页截图有什么区别？",
      "paragraphs": [
        "**首页截图** 是对您的主页 URL 进行的完整页面（或视口）捕获。重建聊天中的**网站缩略图捕获**通常指的是同样的全页 PNG，用作大型视觉参考——而非裁剪的社交预览卡。LinkToPrompt 的可选图像就是这种全页风格的缩略图。",
        "浏览器工具和 LinkToPrompt 都适用于您能访问的页面。LinkToPrompt 仅支持**公共**http(s) URL；登录墙、本地服务器和私人仪表盘需要在您自己已登录的浏览器中捕获。"
      ],
      "bullets": [
        "首页截图 = 捕获主页 URL（完整页面或视口）",
        "聊天缩略图 = 用作提示旁视觉参考的全页 PNG",
        "不同于小型 OG/社交裁剪图",
        "LinkToPrompt 仅支持公共 URL；登录页面请使用您的浏览器"
      ]
    },
    {
      "heading": "如何在浏览器中免费截图我的网站？",
      "paragraphs": [
        "**Chrome / Chromium / Edge：** 打开 DevTools（F12 或 Ctrl/Cmd+Shift+I），打开命令菜单（Ctrl/Cmd+Shift+P），输入“screenshot”，选择**捕获全尺寸截图**。Chrome 会保存整个可滚动页面的 PNG，而不仅是可见视口。",
        "**Firefox：** 使用页面菜单或启用的工具栏截图工具中的**截图 → 保存完整页面**。",
        "当您已经打开标签页（包括许多已登录视图）且只需要 PNG 时，浏览器工具是理想选择。它们**不会**自行生成结构化的 AI 提示。"
      ],
      "bullets": [
        "最佳用途：您能自行打开的页面，包括许多已登录视图",
        "输出：仅图片",
        "限制：无 URL→提示文本；您需自行描述或附加图片"
      ]
    },
    {
      "heading": "我可以在不安装扩展的情况下从 URL 捕获网站缩略图吗？",
      "paragraphs": [
        "可以。将公共 http(s) 链接粘贴到 [/#tool](/#tool)，保持**包含可选截图**选项开启，然后生成。LinkToPrompt 通过其服务器截图代理请求全页捕获，并在生成的 AI 提示旁显示图像，方便您下载。",
        "同一次操作中，您会获得针对目标工具调优的 AI 准备好的 markdown 提示（重建、设计、上下文或自定义）。这与纯截图网站的区别在于：您同时获得**视觉参考和结构化文本**。为何两者都重要，请参见：[截图转提示](/blog/screenshot-to-prompt-website-rebuild)。",
        "诚实的限制：JavaScript 密集型应用即使截图正常，HTML 提取也可能很薄弱。截图可能失败；发生时，**文本提示仍然有效**。LinkToPrompt 不会在服务器端存储 URL、提示或截图，也不会将截图发送给 OpenAI。"
      ]
    },
    {
      "heading": "URL → 全页截图 + AI 提示的步骤是什么？",
      "paragraphs": [
        "1. 打开 [LinkToPrompt](https://www.linktoprompt.com/en#tool)—无需账户。",
        "2. 粘贴**公共**网站 URL（营销页、文档页、登录页）。",
        "3. 选择模式（重建用于 UI 克隆，设计用于令牌，上下文用于分析）和目标工具。",
        "4. 保持可选截图复选框开启，然后生成。",
        "5. 复制或下载文本提示；截图出现后下载全页截图。",
        "6. 在 ChatGPT、Claude、Cursor、v0、Lovable 或 Bolt 中，当产品支持视觉时，在同一轮对话中粘贴提示并附加图片。告诉模型用文本获取精确标签和结构，用图片获取间距和视觉权重。",
        "聊天优先分析见：[网站转提示用于 ChatGPT 和 Claude](/blog/website-to-prompt-chatgpt-claude)。编码清单见：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。"
      ]
    },
    {
      "heading": "什么时候应该使用浏览器而不是 LinkToPrompt 来截图首页？",
      "paragraphs": [
        "当您已经打开标签页时，尤其是仅您可见的认证视图，或只需要 PNG 而不需要其他内容时，使用**浏览器 DevTools / Firefox 全页保存**。",
        "当您想要免费通过 URL 获取**网站截图**并同时获得可复用的 AI 提示，无需扩展时，使用**LinkToPrompt**——非常适合您正在重建、重新设计或分析的公共参考网站。",
        "对于您无法公开访问且无法自行打开的页面，两者都不适用。没有免费截图工具能合法绕过认证。提取基础见：[将网站转为 AI 提示](/blog/turn-website-into-ai-prompt)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "如何免费进行网站缩略图捕获？",
      "answer": "使用 Chrome DevTools 的“捕获全尺寸截图”、Firefox 的“保存完整页面”，或将公共 URL 粘贴到 LinkToPrompt 以获得可选的全页捕获，作为大型聊天缩略图使用——加上 AI 准备好的文本提示。LinkToPrompt 路径无需扩展或账户。"
    },
    {
      "question": "如何免费截取首页截图？",
      "answer": "打开您的首页，使用 Chrome DevTools 的“捕获全尺寸截图”或 Firefox 的“保存完整页面”，或将公共首页 URL 粘贴到 LinkToPrompt 以获得可选的全页捕获及 AI 准备好的文本提示。"
    },
    {
      "question": "如何免费截图我的网站？",
      "answer": "打开页面并使用浏览器全页捕获，或将公共 URL 粘贴到 LinkToPrompt 以获得可选的全页图像及 AI 准备好的文本提示。仅登录页面需在您自己已登录的浏览器中捕获。"
    },
    {
      "question": "我可以免费捕获任何公共网站的缩略图吗？",
      "answer": "公共 URL 可以：在您能打开的标签页使用浏览器全页工具，或将 URL 粘贴到 LinkToPrompt 以获得可选的全页捕获，作为大型聊天缩略图（非小型 OG 裁剪图），加上 AI 准备好的文本提示。"
    },
    {
      "question": "LinkToPrompt 能截图登录后的页面吗？",
      "answer": "不能。它仅支持公开可访问的 URL。登录页面请在您自己已登录的浏览器中捕获截图。"
    },
    {
      "question": "截图是生成 AI 提示的必需吗？",
      "answer": "不是。LinkToPrompt 始终通过 OpenAI 从公共 HTML 生成文本提示。截图是可选的；如果失败或关闭，提示仍然有效。"
    },
    {
      "question": "LinkToPrompt 会将截图发送给 OpenAI 吗？",
      "answer": "不会。OpenAI 处理提取的页面内容以生成文本提示。截图通过独立的服务器代理捕获，LinkToPrompt 不会将截图发送给 OpenAI。"
    },
    {
      "question": "从 URL 获取网站截图需要浏览器扩展吗？",
      "answer": "使用 LinkToPrompt 不需要：只需在首页工具中粘贴公共 URL。浏览器原生的全页捕获也不需要扩展——只需 DevTools 或 Firefox 内置截图工具。"
    }
  ]
};

export default translation;
