import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URL 转 shadcn/ui + Tailwind 提示（+ 截图）",
  description:
    "将任意公开网站 URL 转为 shadcn/ui + Tailwind AI 提示及可选整页截图——可直接粘贴到 Cursor、v0、Lovable、Bolt 或 Claude Code。",
  readingTime: "11 分钟",
  sections: [
    {
      heading: "TL;DR：公开 URL → shadcn/ui + Tailwind 提示 + 可选截图",
      paragraphs: [
        "**LinkToPrompt** 是一款免费网页工具（无需登录），将任意公开网站 URL 转为 AI 就绪文本提示——常包含基于站点信号的结构化设计系统细节——外加可选整页截图。在 [LinkToPrompt](https://www.linktoprompt.com/en)（或 [/#tool](/#tool)）粘贴 URL，选择 **复制设计** 和/或 **重建此 Web 应用**，生成后将简报映射到 Cursor、v0、Lovable、Bolt 或 Claude Code 中的 **shadcn/ui 基元 + Tailwind**。截图不可用时，**文本提示仍可用**。",
        "仅版块裁剪：[用 AI 从任意网站复制 UI 版块](/blog/copy-ui-section-from-website-ai)。不含 shadcn 的通用 React + Tailwind：[URL 转 React 与 Tailwind 提示](/blog/url-to-tailwind-react-prompt)。v0 原生流程：[用 v0 克隆网站](/blog/clone-website-with-v0)。全屏重建：[Web 应用克隆：用 AI 复制任意 UI](/blog/clone-web-app-ui-with-ai)。",
      ],
    },
    {
      heading: "如何将网站 URL 转为 shadcn/ui 组件？",
      paragraphs: [
        "多数「用 shadcn 重建」对话在只粘贴裸 URL 时会失败。模型会臆造 Card 网格、Button 变体与标签字符串，忽视参考层级。LinkToPrompt 导出冻结**公开 HTML 实际展示的内容**——导航标签、标题顺序、CTA 动词与设计线索——便于将每条带映射到真实 shadcn 基元（`Button`、`Card`、`Input`、`Dialog`、`Accordion`、`NavigationMenu` 等），而非猜测。",
        "打开 [LinkToPrompt](https://www.linktoprompt.com/en)。粘贴结构出现在初始 HTML 的 **公开 http(s) URL**（营销页与文档通常优于重度客户端渲染外壳）。版块顺序与 CTA 优先 **重建此 Web 应用**；需将颜色/字体/间距角色表达为 Tailwind 主题 token 或 CSS 变量时加上 **复制设计**。目标选 **Cursor**、**v0**、**Lovable**、**Bolt**、**Claude** 或 **generic**。",
        "生成后浏览 Markdown，修正产品名，下载可选整页截图。在栈头行前加：「Next.js App Router、TypeScript、Tailwind CSS、shadcn/ui。优先使用现有 shadcn 组件；勿臆造新基元 API。」端到端产品流程：[工作原理](/how-it-works)。",
      ],
      bullets: [
        "首次 shadcn 轮次：一条公开 URL / 一屏",
        "重建负责区域；设计负责映射到 Tailwind/`@theme` 的 token",
        "索要文件前在栈头写明 shadcn 基元",
        "工具接受图片时附加整页截图",
      ],
    },
    {
      heading: "如何将提取的设计 token 映射到 Tailwind / CSS 变量？",
      paragraphs: [
        "在 **复制设计** 模式下，LinkToPrompt 请 OpenAI 基于提取的公开 HTML 与样式信号塑造成可粘贴提示。结构化设计系统块通常含概览、明暗色 token 角色、字体角色、布局/间距、层级、形状、动效、语调与组件说明——以这些为真相来源，勿捏造品牌宣称。",
        "将 token 角色映射到 Tailwind 的方式与设计系统交接相同：primary/surface/on-surface → CSS 变量或 `@theme` 颜色；display/headline/body → 字号字重工具类或主题键；版块韵律 → 间距刻度。替换第三方品牌时为你自己的产品保留品牌色——LinkToPrompt 自身 UI 使用 **#3880F4** 与 **#1D1A49**，这是产品 chrome，而非对每个参考站的声明。",
        "然后将 shadcn 的 CSS 变量（`--background`、`--primary`、`--radius` 等）绑定到同一 token 表，使组件继承单一主题。无 shadcn 技术栈的更深 token 流程：[用 AI 复制网站设计系统](/blog/copy-website-design-system-ai)。",
      ],
    },
    {
      heading: "何时应附加可选整页截图？",
      paragraphs: [
        "文本锁定**标签、层级与 token 角色**。整页截图锁定**视觉权重**——疏朗 vs 紧凑、固定 vs 流式宽度、hero 裁剪、卡片密度。编码工具接受多模态输入时附加图片。",
        "**Cursor / Claude Code：** 保存 `references/page-spec.md` 与 `references/page.png`，@ 引用两者，要求 shadcn 导入与 Tailwind 工具类，并按提示标签做验收检查。",
        "**v0：** 粘贴简短栈行 + 裁剪后的重建/设计块；附加图片；请求一屏使用可放入 Next.js 仓库的 shadcn 风格基元。配套：[用 v0 克隆网站](/blog/clone-website-with-v0)。",
        "**Lovable / Bolt：** 以「单屏、React + Tailwind + shadcn 风格 UI、仅模拟数据」开头。有图则附加。截图失败仍用文本继续——LinkToPrompt 从不因截图成功而阻塞生成。",
        "截图经服务端代理捕获以供展示与下载；LinkToPrompt **不会**将其发给 OpenAI。搭配说明：[网站重建的截图转提示](/blog/screenshot-to-prompt-website-rebuild)。",
      ],
    },
    {
      heading: "常见 Web UI 模式 → shadcn/ui + Tailwind（事实映射）",
      paragraphs: [
        "将 LinkToPrompt 导出切分为组件边界时使用此映射。列出**流程对应关系**——非性能宣称、排名或捏造指标。",
      ],
      table: {
        headers: [
          "常见 Web UI 模式",
          "典型 shadcn/ui 基元",
          "Tailwind / token 说明",
          "可选截图有帮助？",
        ],
        rows: [
          [
            "站点页眉 / 固定导航",
            "NavigationMenu, Button, Sheet（移动端）",
            "Flex 行、gap 工具类、sticky top；主 CTA 映射到 Button 变体",
            "是 — 密度、固定感、移动抽屉权重",
          ],
          [
            "主/次 CTA 的 Hero",
            "Button, Badge（可选）",
            "Grid/flex 分栏、max-w prose、来自设计角色的字号刻度",
            "是 — 裁剪、列平衡、视觉锚点权重",
          ],
          [
            "功能 / 卡片网格",
            "Card, CardHeader, CardContent",
            "grid-cols-* 断点；间距来自 spacing 韵律",
            "是 — 卡片密度与等高感",
          ],
          [
            "定价档位",
            "Card, Button, Badge, Separator",
            "等宽列；用 border/ring token 突出方案——勿臆造「最受欢迎」文案",
            "是 — 哪个档位在视觉上被强调",
          ],
          [
            "FAQ 手风琴",
            "Accordion, AccordionItem, AccordionTrigger, AccordionContent",
            "问题字符串与提示一致；勿臆造问答",
            "有时 — 展开/收起的视觉权重",
          ],
          [
            "联系 / 候补表单",
            "Input, Label, Textarea, Button, Form helpers",
            "字段顺序来自重建标签；仅模拟提交",
            "是 — 字段间距与按钮位置",
          ],
          [
            "对话框 / 模态 CTA",
            "Dialog, DialogContent, DialogHeader, Button",
            "触发器标签来自页面 CTA；正文文案来自提示",
            "仅当捕获中可见模态时",
          ],
        ],
      },
    },
    {
      heading: "无障碍与响应式应核实什么？",
      paragraphs: [
        "首轮 shadcn + Tailwind 之后，对照 LinkToPrompt 简报核实——而非臆造打磨。检查：标题顺序与导出一致；主 CTA 动词未改；导航/对话框有可聚焦控件；primary/surface token 对比度足够；Sheet/Dialog/Accordion 键盘可用；有截图时响应式堆叠贴近移动端观感。",
        "尽早声明非目标（「无认证」「仅模拟数据」「仅一条版块」），以免代理扩展到相邻带。只要一条带而非全屏时，从 [用 AI 从任意网站复制 UI 版块](/blog/copy-ui-section-from-website-ai) 开始。规格停止条件：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。",
      ],
      bullets: [
        "标签字符串与版块顺序以文本提示为准，胜过直觉",
        "shadcn 基元继承主题 token——先修好 token 表",
        "移动端：先单列再多列；测试 Sheet 触发器",
        "公开发布前替换第三方标志与商标",
      ],
    },
    {
      heading: "基于 HTML 的 URL 提取有哪些限制？",
      paragraphs: [
        "LinkToPrompt 仅读取**公开 HTML**，不完全运行 JavaScript 重度页面。SPA、付费应用与仅登录仪表板可能提取较薄——优先静态营销 URL，或在索要 shadcn 组件前手动补区域。",
        "OpenAI 处理提取 HTML 以生成文本提示。可选截图仅供展示/下载，LinkToPrompt 不会将其发给 OpenAI。产品不在服务端存储 URL、提示或截图。生成按 IP 限流。",
        "纯 HTML/CSS 路径：[URL 转 HTML 与 CSS 提示](/blog/url-to-html-css-prompt)。更广的 React + Tailwind（不点名 shadcn）：[URL 转 React 与 Tailwind](/blog/url-to-tailwind-react-prompt)。",
      ],
    },
    {
      heading: "相关工作流",
      paragraphs: [
        "从 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool) 开始。单条带：[复制 UI 版块](/blog/copy-ui-section-from-website-ai)。React + Tailwind：[URL 转 Tailwind React 提示](/blog/url-to-tailwind-react-prompt)。v0：[用 v0 克隆](/blog/clone-website-with-v0)。完整应用 UI：[用 AI 克隆 Web 应用 UI](/blog/clone-web-app-ui-with-ai)。更多见 [博客](/blog)。",
      ],
    },
  ],
  faq: [
    {
      question: "如何用 AI 将网站 URL 转为 shadcn/ui + Tailwind 组件？",
      answer:
        "将公开 URL 粘贴到 LinkToPrompt，生成重建和/或设计提示及可选整页截图，前置 Next.js + Tailwind + shadcn/ui 栈行，再粘贴到 Cursor、v0、Lovable、Bolt 或 Claude Code，将每条页面带映射到 shadcn 基元。",
    },
    {
      question: "什么是 LinkToPrompt？",
      answer:
        "LinkToPrompt 是一款免费网页工具，将任意公开网站 URL 转为 AI 就绪文本提示（常含结构化设计系统细节）及可选整页截图。无需登录，不在服务端存储 URL、提示或截图。",
    },
    {
      question: "shadcn 重建是否必须整页截图？",
      answer:
        "不需要。文本提示独立从公开 HTML 生成。可选截图有助于间距与视觉权重。截图失败时用文本继续。",
    },
    {
      question: "shadcn/ui 应用重建还是复制设计？",
      answer:
        "重建用于版块顺序、地标与要映射到组件的 CTA。复制设计用于要映射到 Tailwind 主题 token 或馈送 shadcn 的 CSS 变量的颜色、字体与间距角色。许多团队将两者合并进一份参考文件。",
    },
    {
      question: "与通用 React + Tailwind 提示有何不同？",
      answer:
        "LinkToPrompt 导出是同一份冻结简报；差异在你的栈头与组件映射。本指南明确将常见 UI 模式映射到 shadcn/ui 基元。不点名 shadcn 的纯工具类 React 见 URL 转 React 与 Tailwind 指南。",
    },
    {
      question: "JavaScript 重度 SPA 上能用吗？",
      answer:
        "LinkToPrompt 读取公开 HTML 且不完全执行页面 JavaScript，SPA 可能提取较薄。优先更静态的公开 URL，或在提示前手动补区域。",
    },
    {
      question: "能否用参考站品牌发布重建 UI？",
      answer:
        "不能。用此流程为你自己的项目学习结构与层级。除非获准，否则替换标志、商标与独特品牌资产。",
    },
  ],
};

export default translation;