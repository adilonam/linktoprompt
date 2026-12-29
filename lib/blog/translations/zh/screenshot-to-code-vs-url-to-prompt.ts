import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "仅截图 vs URL 转提示：AI 重建对比",
  description:
    "仅截图与 URL 转提示用于 AI 站点重建：各自捕获什么、何时搭配使用，以及 LinkToPrompt 如何将公开 HTML 固化为文本简报。",
  readingTime: "10 分钟",
  sections: [
    {
      heading: "TL;DR：仅截图重建会猜标签；URL 转提示冻结文案",
      paragraphs: [
        "**TL;DR —** **仅截图**的「截图转代码」请求会让模型 OCR 像素并臆造结构。**URL 转提示**导出（来自 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool)）将公开 HTML 冻结为 AI 就绪的文本简报——标题、CTA、版块顺序——外加**可选整页截图**。免费，无需登录。若截图失败，**文本提示仍可用**。能搭配则两者一起用；勿将任一方式视为复制他人品牌资产的许可。",
        "本指南如实对比两种路径——无排名、无基准、无捏造的成功率。搭配流程见 [截图转提示](/blog/screenshot-to-prompt-website-rebuild)。提取基础见 [将网站转为 AI 提示](/blog/turn-website-into-ai-prompt)。",
      ],
    },
    {
      heading: "仅截图重建要求模型做什么？",
      paragraphs: [
        "在仅截图路径中，你附加一张图片（整页捕获、裁剪条带或手机截图），请 Cursor、v0、Lovable、Bolt、ChatGPT 或 Claude 重建 UI。视觉模型可推断布局密度、色彩权重和近似层级。",
        "当 OCR 模糊或文字很小时，它们仍会**猜测**确切的按钮标签、导航顺序、表单字段名和价格文案。模型常臆造页面上从未出现的卡片数量、徽章和推荐语。这是没有文本真相来源时，截图转代码的主要失败模式。",
      ],
      bullets: [
        "擅长视觉权重、间距感和整体构图",
        "不擅长确切文案、地标顺序和重复列表项",
        "易过度拟合产品不需要的装饰性 chrome",
        "除非你自行写明，否则没有内置技术栈约束",
      ],
    },
    {
      heading: "URL 转提示导出反而捕获什么？",
      paragraphs: [
        "LinkToPrompt 获取**公开 HTML**（含 SSRF 检查），提取有用的页面信号，并用 OpenAI 按你的模式（rebuild、design、context 或 custom）与目标工具塑造成精炼文本提示。导出证明文档实际暴露的内容——而非实时浏览器会话。",
        "同一轮次可选择在提示旁显示可下载的**整页截图**。LinkToPrompt **不会**将该图发给 OpenAI；仅提取内容用于文本提示。截图为可选；文本生成不等待截图成功与否。",
        "如实限制：JavaScript 重度应用可能提取较薄；仅登录与 localhost URL 不在范围内；URL、提示与截图不在服务端存储。产品流程：[工作原理](/how-it-works)。",
      ],
      bullets: [
        "擅长来自公开 HTML 的标签、标题层级、CTA 与版块顺序",
        "单独使用时对精细间距、对比度与视觉密度较弱",
        "可编辑的 Markdown，粘贴到代理前可删减",
        "可选截图作视觉辅助——非必需依赖",
      ],
    },
    {
      heading: "仅截图 vs URL 转提示：并列事实",
      paragraphs: [
        "将下表用作架构清单——而非记分卡。根据参考页在公开 HTML 中暴露的内容，以及 AI 工具是否在同一轮接受图片来选择。",
      ],
      table: {
        headers: [
          "问题",
          "仅截图",
          "URL 转提示（LinkToPrompt 文本）",
          "两者合用",
        ],
        rows: [
          [
            "文案的真相来源",
            "OCR / 模型猜测",
            "提取的公开 HTML 字符串",
            "字符串以文本为准；外观以图为准",
          ],
          [
            "布局感的真相来源",
            "像素",
            "Markdown 中的布局线索（常不完整）",
            "密度靠图；区域靠文本",
          ],
          [
            "截图失败时是否仍可用",
            "否——图片即输入",
            "是——文本提示仍可用",
            "回退为仅文本",
          ],
          [
            "最佳首次请求",
            "「匹配此图；仅模拟数据」",
            "「遵循此 Markdown；仅模拟数据」",
            "「字符串来自 Markdown；间距来自图片」",
          ],
          [
            "典型风险",
            "臆造标签与虚假统计",
            "缺少 JS 渲染区域",
            "同时过度范围化两种产出",
          ],
        ],
      },
    },
    {
      heading: "何时应优先 URL 转提示？",
      paragraphs: [
        "当页面的**营销文案与结构出现在初始 HTML**中——文档、落地页、简单营销站——应优先 URL 转提示。你想要冻结的导航标签、H1/H2 顺序和 CTA 动词，早于任何视觉打磨。",
        "当你的编码代理**以文本为先**时也应优先（许多 IDE 代理最适合可 @ 引用的仓库 Markdown 文件）。将清理后的导出存为 `reference/page.md`，补充技术栈与非目标，然后用标签清单迭代，而非「再像一点」。",
        "按技术栈交接：[URL 转 Next.js App Router](/blog/url-to-nextjs-prompt)、[URL 转 React 与 Tailwind](/blog/url-to-tailwind-react-prompt)、[URL 转 HTML 与 CSS](/blog/url-to-html-css-prompt)、[Lovable.dev 转 Next.js](/blog/lovable-to-nextjs-prompt)。",
      ],
    },
    {
      heading: "何时截图就够——或更适合作为主产物？",
      paragraphs: [
        "当公开 HTML 较薄但**已渲染的营销页在整页截图中仍呈现清晰布局**时，以截图牵头。提示前自行记下缺失字符串——勿臆造竞品价格或推荐语。",
        "在扎实文本简报之后，间距、卡片密度或 hero 裁剪仍不对时，截图也有帮助。那是搭配，而非仅截图：让 Markdown 继续作为字符串真相来源。免费截图选项：[免费整页网站截图](/blog/full-page-website-screenshot-free)。",
      ],
    },
    {
      heading: "如何执行诚实的混合工作流？",
      paragraphs: [
        "1. 将一条公开 http(s) URL 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/en)。选择 **重建此 Web 应用**（或 **复制设计** 取 token）。若计划附加图片，保持可选截图开启。",
        "2. 编辑 Markdown：修正产品名，删嘈杂 chrome，添加技术栈（「Next.js App Router、TypeScript、Tailwind」）与非目标（「无认证、仅模拟数据、不捏造统计」）。",
        "3. 截图出现时下载。在同一代理轮次粘贴文本并附加图片。明确说明：文本负责字符串与版块顺序；图片负责间距与视觉权重。",
        "4. 首轮接受一屏或一条 UI 带。按版块请求：[复制任意 UI 版块](/blog/copy-ui-section-from-website-ai)。规格纪律：[AI 编码工具的提示工程](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "相关指南",
      paragraphs: [
        "从 [LinkToPrompt](https://www.linktoprompt.com/en) 或 [/#tool](/#tool) 开始。搭配深入：[截图转提示](/blog/screenshot-to-prompt-website-rebuild)。提取：[将网站转为 AI 提示](/blog/turn-website-into-ai-prompt)。品牌概览：[什么是 LinkToPrompt？](/blog/what-is-linktoprompt)。更多见 [博客](/blog)。",
      ],
    },
  ],
  faq: [
    {
      question: "截图转代码是否比 URL 转提示更好？",
      answer:
        "并非在任何情况下都更好。仅截图更擅长视觉感、更不擅长确切标签。URL 转提示冻结公开 HTML 的字符串与结构。许多重建在两者搭配、且文案以文本为准时效果最好。",
    },
    {
      question: "LinkToPrompt 生成文本提示是否必须截图？",
      answer:
        "不需要。AI 就绪文本提示独立从公开 HTML 生成。整页截图为可选。截图失败时文本提示仍可用。",
    },
    {
      question: "LinkToPrompt 是否将截图发给 OpenAI？",
      answer:
        "否。OpenAI 处理提取的页面内容以生成文本提示。截图经独立服务端代理捕获以供展示与下载，LinkToPrompt 不会将其发给 OpenAI。",
    },
    {
      question: "何时应仅用截图？",
      answer:
        "当你只有图片，或公开 HTML 过薄无法提取有用结构但渲染页在视觉上仍清晰时。提示前手动列出关键标签，以免模型臆造。",
    },
    {
      question: "用 LinkToPrompt 的 URL 转提示是什么？",
      answer:
        "粘贴公开 URL；LinkToPrompt 获取公开 HTML 并产出 AI 就绪文本提示（常在有时包含设计系统式信号），外加可选整页截图。免费、无需登录，不在服务端存储 URL、提示或截图。",
    },
    {
      question: "能否用一张截图或一条提示重建整个产品？",
      answer:
        "将首轮视为一屏或一条 UI 带。完整产品需要多份参考、你自己的品牌资产与明确非目标。LinkToPrompt 不授予复制其他公司商标或独特品牌的权利。",
    },
  ],
};

export default translation;