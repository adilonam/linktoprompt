import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URL 转 Markdown 与 AI 上下文提示（+ 截图）",
  description:
    "将任意公开网站 URL 转为适用于 ChatGPT、Claude 或 Cursor 的干净 Markdown 与 AI 上下文——外加可选整页截图。免费，无需登录。",
  readingTime: "10 分钟",
  sections: [
    {
      heading: "简短回答：公开 URL → Markdown AI 上下文 + 可选截图",
      paragraphs: [
        "**简短回答：** 将任意公开网站 URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/en)（或 [/#tool](/#tool)），选择 **页面作为上下文**，生成后 **Download as Markdown**（下载 Markdown）。你会得到适用于 ChatGPT、Claude 或 Cursor 的干净、LLM 就绪上下文，外加可选整页截图。免费，无需登录。若截图失败，**文本提示仍可用**。",
        "**LinkToPrompt** 是一款免费网页工具，将公开 URL 转为从提取的公开 HTML（经 OpenAI）生成的 AI 就绪文本提示，并提供可选整页截图供展示/下载。它不在服务端存储 URL、提示或截图，也不会完全执行 JavaScript 重度 SPA。",
        "聊天粘贴技巧：[网站转 ChatGPT/Claude 提示](/blog/website-to-prompt-chatgpt-claude)。更广的 URL→提示概览：[将网站转为 AI 提示](/blog/turn-website-into-ai-prompt)。产品规格优先：[网站转 PRD 提示](/blog/website-to-prd-prompt)。",
      ],
    },
    {
      heading: "如何将网站 URL 转为 Markdown AI 上下文？",
      paragraphs: [
        "打开 [LinkToPrompt](https://www.linktoprompt.com/en)。粘贴 **公开 http(s) URL**，重要文案出现在初始 HTML 的页面——文档、文章与产品营销页通常优于重度客户端渲染外壳。",
        "当你需要分析、摘要、对比或有依据的问答——而非 UI 重建——将模式设为 **页面作为上下文**。选择目标工具（**ChatGPT**、**Claude**、**Cursor** 或 **generic**）与输出语言。若计划附加视觉参考，保持可选截图开启。",
        "生成后，浏览 Markdown 是否缺版块或有嘈杂页脚，然后 **Download as Markdown**（或复制）。粘贴到 ChatGPT、Claude 或 Cursor，并附一行任务说明：「仅使用此页面上下文；引用标题；信息缺失时说明。」聊天支持图片时附加截图。",
      ],
      bullets: [
        "首次 Context 轮次每条公开 URL",
        "模式：页面作为上下文（除非下一步写代码，否则不用重建/设计）",
        "Download as Markdown 得到可复用参考文件",
        "截图可选；文本提示是核心交付物",
      ],
    },
    {
      heading: "页面作为上下文 vs 复制设计 vs 重建此 Web 应用？",
      paragraphs: [
        "LinkToPrompt 提供四种模式。下表列出**可验证的流程差异**——各模式优化什么——而非质量排名或捏造基准。",
      ],
      table: {
        headers: [
          "模式",
          "最适合",
          "典型输出侧重",
          "Download as Markdown？",
        ],
        rows: [
          [
            "页面作为上下文",
            "文档、文章、产品页 → LLM 分析 / 问答",
            "供 ChatGPT、Claude、Cursor 使用的可读页面形上下文",
            "是 — 本指南主流程",
          ],
          [
            "复制设计",
            "颜色、字体、间距、设计系统线索",
            "面向视觉重建的 token 导向简报",
            "是 — 相同下载/复制控件",
          ],
          [
            "重建此 Web 应用",
            "版块顺序、CTA、待重建 UI 区域",
            "面向编码代理的结构导向重建简报",
            "是 — 相同下载/复制控件",
          ],
          [
            "自定义",
            "在提取 HTML 之上的自有说明",
            "按你的自定义指令塑形的提示",
            "是 — 相同下载/复制控件",
          ],
        ],
      },
    },
    {
      heading: "如何在 ChatGPT、Claude 或 Cursor 中使用 Markdown 导出？",
      paragraphs: [
        "**ChatGPT / Claude：** 先写一行任务（「摘要价格表述；引用版块标题；标出缺口」），再将下载的 Markdown 作为页面上下文粘贴。聊天支持图片时在同一轮附加可选整页截图。告知模型勿臆造文本中不存在的统计、推荐或功能。",
        "**Cursor：** 将文件保存为 `references/page-context.md`（有截图时另存 `references/page.png`）。在聊天或代理模式中 @ 引用该 Markdown。用 Context 模式做调研；要让 Cursor 接着写 UI 代码时改用重建/设计导出。",
        "聊天特有粘贴习惯见 [网站转 ChatGPT 与 Claude 提示](/blog/website-to-prompt-chatgpt-claude)。拿到文件后的编码代理规格纪律见 [AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "公开 HTML 提取能处理什么 vs JS 渲染页？",
      paragraphs: [
        "LinkToPrompt 仅读取**公开可用 HTML**。不会替你登录站点，不会完全运行 JavaScript 重度页面，也不在服务端存储你的 URL 或输出。OpenAI 处理提取的 HTML 以生成文本提示；可选截图仅供展示/下载，LinkToPrompt **不会**将其发给 OpenAI。",
        "在初始 HTML 中带有实质文案的营销页、文档与文章通常提取良好。SPA、付费应用与仅登录仪表板可能产出较薄 Markdown——优先静态公开 URL，或在粘贴到模型前于导出下方自行补段。",
        "生成按 IP 限流。文本提示与截图独立：截图失败可仅用 Markdown 继续。产品概览：[将网站转为 AI 提示](/blog/turn-website-into-ai-prompt)。规格优先路径：[网站转 PRD](/blog/website-to-prd-prompt)。",
      ],
      bullets: [
        "仅公开 http(s) 页面——无 localhost 或认证墙",
        "无完整 JS 运行时——Markdown 稀疏常表示渲染重度应用",
        "不在服务端存储 URL、提示或截图",
        "复用前核实价格、日期与法律文本",
      ],
    },
    {
      heading: "相关工作流",
      paragraphs: [
        "从 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool) 开始。聊天粘贴：[网站转 ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude)。通用 URL→提示：[将网站转为 AI 提示](/blog/turn-website-into-ai-prompt)。产品简报：[网站转 PRD 提示](/blog/website-to-prd-prompt)。免费截图：[整页网站截图](/blog/full-page-website-screenshot-free)。更多见 [博客](/blog)。",
      ],
    },
  ],
  faq: [
    {
      question: "如何将网站 URL 转为供 ChatGPT、Claude 或 Cursor 使用的 Markdown？",
      answer:
        "将公开 URL 粘贴到 LinkToPrompt，选择页面作为上下文，生成后 Download as Markdown（或复制）。将该文件粘贴到 ChatGPT、Claude 或 Cursor 并附简短任务行。工具接受图片时附加可选整页截图。",
    },
    {
      question: "什么是 LinkToPrompt？",
      answer:
        "LinkToPrompt 是一款免费网页工具（无需登录），将任意公开网站 URL 转为从提取公开 HTML 生成的 AI 就绪文本提示，外加可选整页截图。不在服务端存储 URL、提示或截图。",
    },
    {
      question: "何时用页面作为上下文而非重建或复制设计？",
      answer:
        "分析、摘要、对比或有依据问答时用页面作为上下文。要在代码中重建版块结构与 CTA 时用重建。映射颜色、字体与间距角色时用复制设计。自定义在提取 HTML 之上添加你的说明。",
    },
    {
      question: "截图失败时 Download as Markdown 是否仍可用？",
      answer:
        "可以。文本提示独立从公开 HTML 生成。Download as Markdown 与复制始终指该文本。可选截图不可用时仅用 Markdown 文件即可。",
    },
    {
      question: "JavaScript 重度 SPA 上能用吗？",
      answer:
        "LinkToPrompt 读取公开 HTML 且不完全执行页面 JavaScript，SPA 可能提取较薄。优先更静态的公开文档或营销 URL，或在粘贴到 LLM 前手动补全缺失版块。",
    },
    {
      question: "LinkToPrompt 是否将截图发给 OpenAI？",
      answer:
        "否。OpenAI 处理提取的页面内容以撰写文本提示。可选截图经独立服务端代理捕获以供展示与下载，LinkToPrompt 不会将其发给 OpenAI。",
    },
  ],
};

export default translation;