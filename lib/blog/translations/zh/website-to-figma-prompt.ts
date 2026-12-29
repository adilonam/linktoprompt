import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "网站 URL 转 Figma 提示：UI 规格 + 截图（免费）",
  "description": "将任意公开网站 URL 转为结构化的 Figma Make 与 UI 设计提示，并附完整页面截图—免费、无需登录，可直接粘贴到 Figma。",
  "readingTime": "11 分钟",
  "sections": [
    {
      "heading": "TL;DR：公开 URL → 可用于 Figma 的 UI 提示 + 完整页面截图",
      "paragraphs": [
        "**LinkToPrompt** 是一款免费 Web 工具，可将任意公开网站 URL 转为结构化设计系统提示，并可选附带完整页面截图—可直接粘贴到 Figma Make、Figma AI 或 UI 线框工作流。在 [LinkToPrompt](https://www.linktoprompt.com/en)（或 [/#tool](/#tool)）粘贴 URL，选择 **复制设计** 和/或 **重建此 Web 应用**，生成后将 markdown 粘贴到 Figma 并附上截图。无需登录；若截图不可用，**文本提示仍可使用**。",
        "只要令牌、不做 Figma 交接？见 [用 AI 复制网站设计系统](/blog/copy-website-design-system-ai)。只要一个区块？见 [用 AI 从任意网站复制 UI 区块](/blog/copy-ui-section-from-website-ai)。完整应用重建：[Web 应用克隆：用 AI 复制任意 UI](/blog/clone-web-app-ui-with-ai)。视觉配对基础：[网站重建的截图转提示](/blog/screenshot-to-prompt-website-rebuild)。"
      ]
    },
    {
      "heading": "如何把网站 URL 转成 Figma 提示？",
      "paragraphs": [
        "多数 Figma AI / Make 会话在你只粘贴裸 URL 或裁剪截图时会失败。模型会臆造布局、臆造标签，并偏离参考层级。LinkToPrompt 导出会固定 **公开 HTML 实际呈现的内容**—导航标签、标题顺序、CTA 动词与设计系统线索—让 Figma 拿到有类型的简报而非猜测。",
        "打开 [LinkToPrompt](https://www.linktoprompt.com/en)。粘贴 **公开 http(s) URL**，且结构出现在初始 HTML 中（营销页与文档通常比重度客户端渲染外壳更合适）。需要概览、明暗色令牌、排版、布局与组件时优先 **复制设计**；线框或高保真帧还需要区块顺序与 CTA 时加上 **重建此 Web 应用**。",
        "生成后浏览 markdown、修正产品名称，并下载可选的完整页面截图。在 Figma Make / Figma AI 中粘贴两者，并附一行目标（「将此营销屏做成线框；保留标签字符串；不要编造统计」）。端到端产品流程：[工作原理](/how-it-works)。"
      ],
      "bullets": [
        "首次 Figma 迭代：一个公开 URL / 一屏",
        "设计模式取令牌；重建取区域与 CTA",
        "粘贴到 Figma 前先编辑 markdown",
        "Figma 接受图片时附上完整页面截图"
      ]
    },
    {
      "heading": "LinkToPrompt 会提取哪些设计系统细节？",
      "paragraphs": [
        "在 **复制设计** 模式下，LinkToPrompt 让 OpenAI 基于提取的公开 HTML 与样式信号生成可粘贴提示。结构化设计系统块通常包括："
      ],
      "bullets": [
        "概览 — 品牌个性、受众与设计风格线索",
        "颜色 — 明暗令牌角色（primary、surfaces、on-surface、outline 等）",
        "排版 — display/headline/body/label 角色及字体族、字号、字重、行高说明",
        "布局与间距 — 容器感、沟槽、区块节奏",
        "海拔、形状、动效与语气 — 阴影、圆角、微交互语言、操作标签模式",
        "组件 — nav、hero、按钮、输入、卡片、表单、footer 等及具体样式说明"
      ]
    },
    {
      "heading": "为什么在 Figma 中要同时用完整页面截图与文本提示？",
      "paragraphs": [
        "文本锁定 **标签、层级与令牌角色**。完整页面截图锁定 **视觉重量**—疏朗或紧凑、固定或流式宽度、hero 裁剪、卡片密度。接受图片的 Figma Make / AI 工具两者合用优于单独使用。",
        "LinkToPrompt 通过服务器代理捕获可选截图以供展示与下载。截图 **不会** 由 LinkToPrompt 发送给 OpenAI。提示生成不依赖捕获成功与否—若图片失败，继续用文本简报并自行记录视觉未知项。",
        "更深配对说明：[网站重建的截图转提示](/blog/screenshot-to-prompt-website-rebuild)。免费截图背景：[完整页面网站截图](/blog/full-page-website-screenshot-free)。"
      ]
    },
    {
      "heading": "人工检查 vs 仅截图 vs LinkToPrompt",
      "paragraphs": [
        "在为 Figma Make、Figma AI 或线框智能体写简报时，可用此工作流对比。下列特性为可验证的流程差异—非性能宣称。"
      ],
      "table": {
        "headers": [
          "特性",
          "人工检查",
          "仅截图",
          "LinkToPrompt（URL 提示 + 完整页面截图）"
        ],
        "rows": [
          [
            "标签与层级来源",
            "DevTools 手写笔记 / 目测",
            "模型需 OCR 或从像素猜测",
            "来自公开 HTML 的结构化 markdown"
          ],
          [
            "设计系统令牌",
            "手动取样颜色/字体",
            "从压缩像素推断",
            "结构化概览、明暗色、字体、布局、组件"
          ],
          [
            "视觉锚定",
            "可选个人截图",
            "仅图片",
            "文本提示旁可选完整页面截图"
          ],
          [
            "账号 / 存储",
            "取决于所用工具",
            "取决于所用工具",
            "免费、无需登录；URL/提示/截图不在服务端存储"
          ],
          [
            "若捕获失败",
            "不适用",
            "无简报可用",
            "文本提示仍可单独使用"
          ]
        ]
      }
    },
    {
      "heading": "分步工作流：URL 到 Figma Make / AI 设计工具",
      "paragraphs": [
        "**1. 选一个公开屏幕。** 优先无需登录即可见标题与 CTA 的落地、定价或文档 URL。",
        "**2. 在 LinkToPrompt 生成。** 打开 [/#tool](/#tool) 或 [应用首页](https://www.linktoprompt.com/en)。模式：**复制设计**（令牌）和/或 **重建此 Web 应用**（区域）。目标：**generic**、**ChatGPT** 或 **Claude**—再为 Figma 调整技术栈行。保持可选截图开启。",
        "**3. 编辑为 Figma 简报。** 前置：「Figma Make / Figma AI：先线框再高保真帧。标签字符串与提示一致。用设计系统块定颜色、字体与间距。不要编造证言、指标或奖项。」截图出现后下载。",
        "**4. 粘贴到 Figma。** 会话接受图片时附上。要求大纲 → 线框 → 样式帧。用清单迭代（「H1 一致」「主 CTA 动词不变」「Design 块令牌角色」）而非「更好看一点」。",
        "**5. 客户交付或公开分享前替换第三方品牌。** 除非获准复用显著资产，否则将参考用于自有产品的结构与层级。"
      ]
    },
    {
      "heading": "基于 HTML 的 URL 提取有哪些限制？",
      "paragraphs": [
        "LinkToPrompt 只读取 **公开 HTML**，不会完整运行重度 JavaScript 页面。SPA、付费墙应用与仅登录仪表盘可能提取很薄—优先静态营销 URL，或在提示 Figma 前手动补上缺失区域。",
        "OpenAI 处理提取的 HTML 以生成文本提示。可选截图仅供展示/下载，LinkToPrompt 不会将其发给 OpenAI。产品不在服务端存储 URL、提示或截图。生成按 IP 限流。",
        "若要代码重建而非 Figma 帧，可继续 [用 AI 克隆 Web 应用 UI](/blog/clone-web-app-ui-with-ai) 或 [将网站转为 AI 提示](/blog/turn-website-into-ai-prompt)。区块裁剪：[复制 UI 区块](/blog/copy-ui-section-from-website-ai)。仅令牌深度：[复制网站设计系统](/blog/copy-website-design-system-ai)。"
      ]
    },
    {
      "heading": "相关工作流",
      "paragraphs": [
        "从 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool) 开始。设计令牌：[复制网站颜色与设计令牌](/blog/copy-website-design-system-ai)。单条带：[用 AI 从任意网站复制 UI 区块](/blog/copy-ui-section-from-website-ai)。应用重建：[Web 应用克隆 / 复制任意 UI](/blog/clone-web-app-ui-with-ai)。截图配对：[截图转提示](/blog/screenshot-to-prompt-website-rebuild)。更多见 [Blog](/blog)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "如何把网站 URL 转成 Figma Make 或 Figma AI 提示？",
      "answer": "将公开 URL 粘贴到 LinkToPrompt，生成设计与/或重建提示及可选完整页面截图，用简短的 Figma 导向技术栈行编辑后，在 Figma Make 或 Figma AI 中粘贴 markdown 并附上截图。"
    },
    {
      "question": "什么是 LinkToPrompt？",
      "answer": "LinkToPrompt 是一款免费 Web 工具，可将任意公开网站 URL 转为可供 AI 使用的文本提示（常含结构化设计系统细节）及可选完整页面截图。无需登录，且不在服务端存储 URL、提示或截图。"
    },
    {
      "question": "Figma 工作流是否必须有完整页面截图？",
      "answer": "不必。文本提示单独从公开 HTML 生成。可选截图有助于 Figma 中的间距与视觉重量。若捕获失败，继续使用文本提示即可。"
    },
    {
      "question": "提示中会出现哪些设计系统细节？",
      "answer": "设计模式通常包括概览、明暗色令牌、排版、布局/间距、海拔、形状、动效、语气及基于提取站点信号的组件说明—而非编造的产品主张或证言。"
    },
    {
      "question": "在重度 JavaScript 的 SPA 上能用吗？",
      "answer": "LinkToPrompt 读取公开 HTML且不完整执行页面 JavaScript，因此 SPA 可能提取很薄。优先更静态的公开 URL，或在提示 Figma 前手动补充缺失区域。"
    }
  ]
};

export default translation;