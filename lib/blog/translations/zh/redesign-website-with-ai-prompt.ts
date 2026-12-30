import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "从 URL 进行 AI 网站重设计（+ 截图）",
  description:
    "从 URL 进行 AI 网站重设计：粘贴你的公开页面，获取结构化重建提示词及可选全页截图。免费；截图失败时文本仍可用。",
  "readingTime": "11 分钟",
  "sections": [
    {
      heading: "TL;DR：从 URL 进行 AI 网站重设计（+ 可选截图）",
      "paragraphs": [
        "**简短回答：** 要进行 **从 URL 的 AI 网站重设计**，将您的 **公共页面 URL** 粘贴到 [LinkToPrompt](https://www.linktoprompt.com/en)（或 [/#tool](/#tool)）。您将获得一个结构化的 **重建/设计提示**，冻结今天的结构、文案和布局提示，以及一个 **可选的全页截图**。将两者粘贴到 v0、Lovable、Bolt、Cursor 或其他编码工具中，并请求 **现代重建**——相同的信息架构，更新的 UI。免费，无需登录。如果截图不可用，**文本提示仍然有效**。",
        "**LinkToPrompt** 是一个免费的网络工具，可以将公共 URL 转换为 AI 准备的文本提示，提取公共 HTML（通过 OpenAI），通常包括结构化的设计系统细节，并附带可选的全页截图。它不会在服务器端存储 URL、提示或截图。",
        "这与克隆竞争对手不同。您是在现代化 **您的** 网站：保留产品名称、CTA 和部分功能；替换过时的外观、排版和间距。下一个目标是 Next.js App Router 文件？请参见 [网站 URL 到 Next.js App Router 提示](/blog/url-to-nextjs-prompt)。着陆页转化结构：[着陆页提示](/blog/rebuild-landing-page-prompt)。构建器粘贴：[Lovable、Bolt 或 v0 提示](/blog/website-to-lovable-bolt-v0-prompt)。"
      ]
    },
    {
      heading: "为何冻结提示词胜过在对话里说「重新设计这个网站」？",
      "paragraphs": [
        "大多数模型无法在聊天中可靠地浏览您的实时网站。一个简单的 URL 或“我的网站感觉过时”会生成通用的英雄加三列模板和虚构的统计数据。LinkToPrompt 导出的内容冻结了 **今天存在的内容**——导航标签、部分顺序、按钮动词——因此重设计提示可以明确说明要保留什么以及要重新设计什么。",
        "可选的全页截图提供了视觉权重的基础：密集与通透、卡片与开放布局、英雄裁剪。将文本（标签和层次）与图像（间距和外观）配对。免费的捕获选项：[免费截图我的网站](/blog/full-page-website-screenshot-free)。",
        "诚实的限制：LinkToPrompt 仅读取 **公共 HTML**，并不完全运行 JavaScript 重的应用程序；它不会在服务器端存储 URL、提示或截图；OpenAI 处理提取的内容以生成文本提示；截图不会通过 LinkToPrompt 发送给 OpenAI。"
      ],
      "bullets": [
        "保留：产品名称、主要 CTA、部分功能、您仍然支持的法律/定价事实",
        "更改：类型规模、颜色角色、间距、组件外观、移动导航模式",
        "禁止：虚构的推荐、虚假的指标、您简报中没有的新定价层",
        "每次重设计仅限一个公共页面（主页、定价或产品——而不是整个域名）"
      ]
    },
    {
      heading: "如何将旧 URL 转为现代重建提示词 + 截图？",
      "paragraphs": [
        "**1. 选择要现代化的页面。** 从主页或重要文案出现在初始 HTML 中的最高流量着陆 URL 开始。",
        "**2. 在 LinkToPrompt 中生成。** 打开 [/#tool](/#tool)。模式：**重建这个网络应用**，针对区域和 CTA，然后可选地 **复制设计** 以替换您想要的颜色/类型（以便您知道基线）。目标：**v0**、**Lovable**、**Bolt**、**Cursor** 或 **通用**。保持可选截图启用。",
        "**3. 编辑为重设计简报。** 前置目标：“现代化 UI；保留 IA 和 CTA 动词；堆叠 Next.js App Router + Tailwind”（或您的技术栈）。明确列出 **保留** 与 **替换**。添加非目标（无新认证，无新定价层）。当截图出现时下载它。",
        "**4. 粘贴到您的 AI 工具中。** 当工具接受图像时附上截图。首先请求一个简短的计划（组件、令牌、移动导航），然后实施。使用检查清单进行迭代（“H1 字符串与提示匹配”，“主要 CTA 动词未更改”），而不是“让它更好看”。"
      ]
    },
    {
      heading: "重设计应使用 Rebuild 还是 Design 模式？",
      "paragraphs": [
        "使用 **重建** 在任何视觉更改之前锁定部分顺序和标签。当您想要旧网站的令牌清单时，使用 **设计**，以便您可以指示模型哪些令牌需要退休（例如，“用我们的新品牌蓝色替换主要 #…；保留标题层次”）。许多团队将两个导出合并为一个 `redesign-spec.md`。",
        "如果您主要需要在 UI 之前的产品规格层，请从 [网站到 PRD：AI 构建者的产品规格提示](/blog/website-to-prd-prompt) 开始。如果您只需要一个部分（导航栏或英雄），请使用 [使用 AI 从任何网站复制 UI 部分](/blog/copy-ui-section-from-website-ai)。当重设计落入 App Router 文件时，请使用 [URL 到 Next.js App Router 提示](/blog/url-to-nextjs-prompt) 作为堆栈头。"
      ]
    },
    {
      heading: "v0、Lovable、Bolt 和 Cursor 如何使用同一重设计提示词？",
      "paragraphs": [
        "**v0：** 修剪到您将首先重新设计的部分；将新的设计令牌放在顶部；附上截图；导出到您的代码库以进行响应式调整。",
        "**Lovable / Bolt：** 以“为我们的产品重新设计这个单一屏幕；仅模拟数据。”开头。粘贴清理后的提示并附上图像。商店或集合页面：[使用 Bolt 或 Lovable 重建在线商店](/blog/rebuild-online-store-bolt-lovable)。",
        "**Cursor：** 保存 `references/old-page.md` 和 `references/old-page.png`，@提及两者，命名文件边界，并要求对保留列表进行接受检查。完整路径：[Cursor 克隆提示](/blog/clone-website-with-cursor)。",
        "稍后将 Lovable/Bolt/v0 预览移动到 App Router？请参见 [Lovable.dev 到 Next.js：AI 提示工作流程](/blog/lovable-to-nextjs-prompt)。Copilot 代理交接：[使用 GitHub Copilot 克隆网站](/blog/clone-website-with-github-copilot)。 若先在对话中分析，请看：[面向 ChatGPT 与 Claude 的网站转提示词](/blog/website-to-prompt-chatgpt-claude)。"
      ]
    },
    {
      heading: "发布重设计前应检查什么？",
      "paragraphs": [
        "确认 **信息架构**：相同的主要导航功能和部分顺序，除非您故意删除某个部分。确认您打算保留的定价、法律和 CTA 的 **文案准确性**。确认 **没有虚构的社会证明**。",
        "自己检查移动端；代理通常优先发布桌面版。将新 UI 与旧的全页截图进行比较以检查层次——而不是像素完美的相同。",
        "当实时网站发生变化时，从 LinkToPrompt 重新生成并将差异合并到您的重设计简报中，而不是堆叠矛盾的聊天记录。浏览更多工作流程请访问 [博客](/blog)。 相关：[将网站转为 AI 提示词](/blog/turn-website-into-ai-prompt)、[复制任意 UI](/blog/copy-ui-section-from-website-ai)、[HTML 转 Next.js 提示词](/blog/url-to-nextjs-prompt)。更多见[博客](/blog)，或打开 [/#tool](/#tool)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "如何从 URL 进行 AI 网站重设计？",
      "answer": "将您的公共页面 URL 粘贴到 LinkToPrompt，生成重建（和可选设计）提示以及可选的全页截图，编辑保留与替换的简报，然后粘贴到 v0、Lovable、Bolt 或 Cursor 中，并根据接受检查进行迭代。免费，无需登录。"
    },
    {
      "question": "什么是 LinkToPrompt？",
      "answer": "LinkToPrompt 是一个免费的网络工具，可以将任何公共网站 URL 转换为 AI 准备的文本提示（通常包括结构化的设计系统细节）以及可选的全页截图。它不会在服务器端存储 URL、提示或截图。"
    },
    {
      "question": "这与克隆他人的网站一样吗？",
      "answer": "不。这一工作流程现代化了您自己的公共页面：保留您的产品事实和部分功能，更新 UI。克隆第三方网站以学习仍需注意商标和独特设计。"
    },
    {
      "question": "我需要截图才能用 AI 进行重设计吗？",
      "answer": "不。文本提示是独立生成的。全页截图有助于间距和视觉权重。如果捕获失败，请继续使用文本提示并自行记录视觉目标。"
    },
    {
      "question": "我应该使用重建模式还是设计模式进行重设计？",
      "answer": "首先使用重建模式以冻结结构和 CTA。设计模式有助于清点您计划替换的旧令牌。许多团队将两者合并为一个重设计简报。"
    },
    {
      "question": "AI 能否从我的 URL 重设计一个 JavaScript 重的 SPA？",
      "answer": "LinkToPrompt 读取公共 HTML，并不完全执行页面 JavaScript，因此 SPA 可能提取得很薄。最好使用更静态的公共 URL，或在提示之前手动添加缺失的区域。"
    },
    {
      "question": "LinkToPrompt 是否存储我的旧网站 URL 或重设计提示？",
      "answer": "不。没有账户，也没有服务器端存储 URL、提示或截图。如果您需要版本历史，请在您的代码库中保存简报。"
    }
  ]
};

export default translation;
