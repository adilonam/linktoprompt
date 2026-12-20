import type { BlogLocaleTranslations } from "./types";

const translations: BlogLocaleTranslations = {
  "clone-web-app-ui-with-ai": {
    title: "Web 应用程序克隆：使用 AI 复制任何 UI（提示 + 屏幕截图）",
    description: "使用 AI 克隆 Web 应用程序 UI：将公共 URL 转换为重建提示以及可选的全页屏幕截图，然后粘贴到 Cursor、Copilot、v0、Lovable 或 Bolt。如果捕获失败，文本可以工作。",
    readingTime: "12 分钟",
    sections: [
      {
        heading: "简短回答：Web 应用程序克隆/从 URL 复制任何 UI",
        paragraphs: ["一个让您**copy any UI with AI**的**web app clone**首先将公共URL转换为重建摘要，然后将冻结的规范粘贴到Cursor，GitHubCopilot，v0，Lovable或Bolt。模糊的“让它看起来像这个应用程序”失败了，因为模型发明了通用卡片和布局； **URL to prompt** 加上可选的全页屏幕截图提供了结构、层次结构、标签和视觉基础。"],
      },
      {
        heading: "在提示之前准备好参考资料",
        paragraphs: ["首先选择一个**single screen**：仪表板主页、设置面板或入门步骤，而不是整个产品。 LinkToPrompt 读取公共 HTML 并且不完全执行 JS 重的 shell，因此选择关键副本和结构出现在初始文档中的 URL。"],
      },
      {
        heading: "Cursor：文件、组件和差异",
        paragraphs: ["当提示定义 **file boundaries** 时，Cursor 效果最佳。在第一条消息中询问 `components/sidebar.tsx`、`app/(dashboard)/page.tsx` 和 `lib/mock-data.ts`。将 LinkToPrompt 重建部分粘贴为标记为 `reference spec` 的围栏块。"],
      },
      {
        heading: "v0：从结构快速生成 UI",
        paragraphs: ["v0有利于**component-level**输出。将重建提示修剪为英雄、功能网格和一个交互式小部件。将设计标记放在顶部（主十六进制、字体、边框半径）。 v0 仍然会发明间距，除非您引用“8px 网格”或从设计模式复制标记行。"],
      },
      {
        heading: "Lovable 和 Bolt：全栈 shell",
        paragraphs: ["Lovable和Bolt想要**product language**：用户故事、数据模型和屏幕。将 LinkToPrompt 输出作为“屏幕：设置”提供，其中包含从 HTML 枚举的字段。将每个字段与您推断的类型和验证提示配对（电子邮件、必填、最大长度）。"],
      },
      {
        heading: "将 HTML 区域映射到组件",
        paragraphs: ["将 LinkToPrompt 重建输出读取为 **region list**：标题、主要地标、旁白、重复的卡片模式，并形成簇。在提示之前，在纸上或在 Excalidraw 中快速绘制一个方框图 - 代理会反映您的分解情况。"],
      },
      {
        heading: "查看跨工具共享的清单",
        paragraphs: ["比较 **information architecture**：相同数量的主要导航条目、相同的部分顺序、相同的标题级别。版式比例和颜色角色位居第二，但对于可信的克隆来说仍然很重要。"],
      },
      {
        heading: "相关工作流程",
        paragraphs: ["更喜欢在编码之前拆解结构？参见[。需要填充骨架吗？参见](/blog/reverse-engineer-website-with-ai)[。](/blog/web-app-clone-prompt-template)"],
      },
    ],
    faq: [
      {
        question: "“网络应用程序克隆”或“用 AI 复制任何 UI”在这里意味着什么？",
        answer: "这意味着将公共 URL 转换为重建提示以及可选的全页屏幕截图，然后将冻结的摘要粘贴到 Cursor、Copilot、v0、Lovable 或 Bolt，而不是要求模型独立浏览实时网站。",
      },
      {
        question: "我可以使用 AI 从公共网络应用程序复制任何 UI 吗？",
        answer: "您可以从公共 URL 生成结构化重建提示并将其用作规范帮助。 LinkToPrompt 仅读取公共 HTML；除非您拥有权利，否则独特的品牌、徽标和受保护的资产仍然需要您自己更换。",
      },
      {
        question: "克隆另一个网站的 UI 是否合法？",
        answer: "公共 HTML 可帮助您描述学习和原型设计的布局。版权、商标和商业外观仍然适用于独特的设计。除非获得许可，否则私下使用克隆进行练习或与原始品牌一起使用。",
      },
      {
        question: "为什么我的 JS 密集型应用程序提取效果很差？",
        answer: "LinkToPrompt 不运行完整的浏览器 JavaScript 环境。使用静态营销 URL、文档页面，或为缺失的区域添加手动副本。",
      },
      {
        question: "哪种工具可以最快地实现像素完美的副本？",
        answer: "无法保证像素完美。 v0 对于组件来说速度很快； Cursor 对于集成回购来说更强。期望对间距和响应行为进行手动修改。",
      },
      {
        question: "我应该使用重建模式还是设计模式？",
        answer: "重建组件结构和屏幕区域；令牌和视觉层次结构的设计。许多团队都运行这两种命令并将这些部分合并到一个主提示中。",
      },
      {
        question: "如何避免无限的 AI 重构？",
        answer: "首先锁定结构，然后进行视觉调整。在要求颜色或阴影调整之前定义完成标准（导航标签匹配、英雄 CTA 文本匹配）。",
      },
      {
        question: "LinkToPrompt是否同时给出提示和截图？",
        answer: "是的。每次运行都会从公共 HTML 生成人工智能就绪的文本提示。全页屏幕截图是可选的，捕获成功时会显示​​在提示旁边。如果截图失败，文字提示仍然有效。",
      },
    ],
  },
  "clone-website-with-claude-code": {
    title: "使用Claude代码克隆网站（URL提示+屏幕截图）",
    description: "使用 Claude 代码克隆网站：将公共 URL 转换为 AI 提示 + 可选的全页屏幕截图，然后在存储库中为您自己的项目重建布局。",
    readingTime: "12 分钟",
    sections: [
      {
        heading: "为什么Claude代码需要冻结页面简介",
        paragraphs: ["要求 Claude 代码从裸 URL 中“克隆此网站”通常会停滞不前：代理可能无法按照您期望的方式获取实时页面，或者它发明了布局和副本。更清晰的路径是 **URL → structured prompt (+ optional full-page screenshot) → ⟦B1⟧ Code**，因此模型在编辑存储库之前会获得冻结标签、部分顺序和视觉提示。"],
      },
      {
        heading: "版权及范围：重建布局，而非品牌资产",
        paragraphs: ["将参考视为您自己产品的 **inspiration for structure** — 部分顺序、层次结构和交互模式。请勿将其他公司的徽标、商标、专有插图或逐字营销声明视为您的徽标、商标、专有插图或逐字营销声明。"],
      },
      {
        heading: "分步操作：提示 URL + Claude 代码的屏幕截图",
        paragraphs: ["**1. Pick one public screen.** 选择营销页面、文档页面或简单的登陆 URL，其中标题和 CTA 出现在初始 HTML 中。由于 LinkToPrompt 无法完全运行页面 JavaScript，因此繁重的客户端渲染 shell 可能会稀疏提取。"],
      },
      {
        heading: "复制粘贴Claude代码的提示模板",
        paragraphs: ["在清理后的 LinkToPrompt 导出后粘贴此块（或将导出合并到“参考规范”标题下）。调整路径和堆栈以匹配您的存储库。"],
      },
      {
        heading: "Claude 代码：如何向代理介绍",
        paragraphs: ["在 Claude 代码中打开您的项目。最好将`references/page-spec.md`（和`references/page.png`，如果可用）放入存储库中，这样您就可以将代理指向稳定的路径，而不是每回合都重新粘贴。"],
      },
      {
        heading: "在重建完成之前查看清单",
        paragraphs: ["首先比较 **information architecture**：与清理后的提示相同的主导航标签、相同的部分顺序、相同的标题级别。然后根据您在简介中指定的桌面宽度上的屏幕截图检查视觉层次结构。"],
      },
    ],
    faq: [
      {
        question: "Claude 代码可以直接打开实时 URL 吗？",
        answer: "您可以将 URL 粘贴到聊天中，但客服人员仍然需要可靠的页面描述。 LinkToPrompt 将公共 URL 转换为编辑后的 ​​Markdown 摘要（和可选的屏幕截图），您可以在 git 中进行版本控制并跨会话重复使用。",
      },
      {
        question: "一定要截图成功吗？",
        answer: "不会。即使屏幕截图不可用，LinkToPrompt也会生成文本提示。当你有图像时附上它；否则继续处理文本并自己注意视觉间隙。",
      },
      {
        question: "我应该将哪种LinkToPrompt模式与Claude代码一起使用？",
        answer: "使用 Rebuild 进行结构和 CTA；令牌和视觉层次结构的设计。许多团队在提示 Claude 代码之前都运行这两个部分并将这些部分合并到一个参考文件中。",
      },
      {
        question: "这适用于 JavaScript 较多的 SPA 吗？",
        answer: "LinkToPrompt 读取公共 HTML 并且不完全执行页面 JavaScript，因此 SPA 可能会进行稀疏提取。首选静态营销或文档 URL，或者在向代理介绍之前手动添加缺失的区域。",
      },
      {
        question: "可以复制其他网站的品牌吗？",
        answer: "不需要。使用工作流程为您自己的项目或学习重建布局和结构。除非获得许可，否则请用您自己的徽标、商标和独特品牌资产替换徽标、商标和独特品牌资产。",
      },
    ],
  },
  "clone-website-with-cursor": {
    title: "使用 Cursor 克隆网站（免费 URL → 提示 + 屏幕截图）",
    description: "Cursor 的免费 URL 提示：粘贴公共网站，获取 AI 就绪的 Markdown 以及可选的全页屏幕截图，保存两个 in-repo，然后以明确的验收标准重建一个屏幕。",
    readingTime: "11 分钟",
    sections: [
      {
        heading: "简答：免费网址→Cursor提示（+全页截图）",
        paragraphs: ["对于 **clone a website with ⟦B1⟧**（UI 重建 - 不是 `git clone`），将公共 URL 粘贴到 [/](https://www.linktoprompt.com/)[，选择](/#tool)**Rebuild**（或 **Design**），将目标设置为 **⟦B2⟧**，并生成 **free URL-to-prompt** 摘要和 **optional full-page screenshot**。保存两个 in-repo，@-提及它们，并使用明确的验收标准重建一个屏幕。要求 Cursor 从裸露 URL“克隆此网站”通常会失败 - 代理会使用通用布局来填补空白。"],
      },
      {
        heading: "您从公共 URL 获得什么",
        paragraphs: ["LinkToPrompt 获取公共 HTML（带有 SSRF 检查），提取标题、元/OG 标签、标题、导航链接、按钮、表单、预算内可见文本、图像替代、颜色和链接字体等信号，然后要求 OpenAI 为您的模式和目标工具塑造精美的提示。"],
      },
      {
        heading: "一步一步：Cursor提示的URL + 屏幕截图",
        paragraphs: ["**1. Pick one screen.** 选择单个公共页面 - 登陆英雄、定价或设置 - 而不是整个产品。打开 [并粘贴 URL。](/#tool)"],
      },
      {
        heading: "如何简报 Cursor 以使克隆保持在轨道上",
        paragraphs: ["前面的名称**file boundaries**：`app/page.tsx`、`components/hero.tsx`、`components/site-header.tsx`、`lib/mock-data.ts`。粘贴或 @-attach LinkToPrompt 重建部分作为围栏 `reference spec`。告诉Cursor降价对于**labels and section order**来说是规范的；屏幕截图（如果附有）是**spacing, alignment, and visual weight**的规范，并且禁止发明文本中未出现的推荐、指标或定价。"],
      },
      {
        heading: "Cursor 线程内的重建与设计模式",
        paragraphs: ["当您需要组件区域和 CTA 副本时，运行 **Rebuild**。当第一遍看起来结构正确但颜色、类型角色或间距感觉不合适时运行**Design**，然后将一个短令牌块粘贴到同一个Cursor线程中。许多团队在请求代码之前将两个导出合并为一个`page-spec.md`。"],
      },
      {
        heading: "在克隆完成之前查看清单",
        paragraphs: ["比较 **information architecture**：与清理后的提示相同的主导航标签、相同的部分顺序、相同的标题级别。然后根据您在简介中指定的桌面宽度上的屏幕截图检查视觉层次结构。"],
      },
      {
        heading: "相关工作流程",
        paragraphs: ["更喜欢其他代理？请参阅 [、](/blog/clone-website-with-github-copilot)[、](/blog/clone-website-with-claude-code)[或](/blog/clone-website-with-windsurf-replit-agent)[。建在Lovable、Bolt、还是v0？参见](/blog/clone-website-with-gemini)[。将 Lovable/Bolt/v0 预览移动到 App Router 中？参见](/blog/website-to-lovable-bolt-⟦B3⟧-prompt)[。使您自己的网站现代化？参见](/blog/lovable-to-nextjs-prompt)[。](/blog/redesign-website-with-ai-prompt)"],
      },
    ],
    faq: [
      {
        question: "如何使用 Cursor 克隆网站（相对于克隆 git 存储库）？",
        answer: "在 Cursor 中克隆网站意味着从结构化提示中重建公共页面，而不是运行 git clone。使用 LinkToPrompt 生成一个 URL 提示摘要（和可选的屏幕截图），将其保存在您的存储库中，@提及它，并要求 Cursor 实施具有明确验收标准的一个屏幕。",
      },
      {
        question: "什么是Cursor克隆提示或网站克隆提示？",
        answer: "它是一个冻结的、人工智能就绪的 Markdown 简介（加上可选的全页屏幕截图），描述了公共页面的标签、部分和布局，因此 Cursor 可以复制/重建屏幕，而无需从裸露的 URL 猜测。",
      },
      {
        question: "可以用Cursor打开实时URL而不是使用LinkToPrompt吗？",
        answer: "您可以将 URL 粘贴到聊天中，但是 Cursor 仍然需要可靠的页面描述。 LinkToPrompt 将公共 URL 转换为编辑后的 ​​Markdown 简介（和可选的屏幕截图），您可以在 git 和 @-mention 中一致地进行版本控制。",
      },
      {
        question: "Cursor 工作流程的屏幕截图是否必须成功？",
        answer: "不会。即使屏幕截图不可用，LinkToPrompt也会生成文本提示。当你有图像时附上它；否则继续处理文本并自己注意视觉间隙。",
      },
      {
        question: "我应该使用哪种LinkToPrompt模式来克隆Cursor？",
        answer: "使用 Rebuild 进行结构和 CTA；令牌和视觉层次结构的设计。许多团队在提示 Cursor 之前都运行这两个部分并将这些部分合并到一个参考文件中。",
      },
      {
        question: "这适用于 JavaScript 较多的 SPA 吗？",
        answer: "LinkToPrompt 读取公共 HTML 并且不完全执行页面 JavaScript，因此 SPA 可能会进行稀疏提取。首选静态营销或文档 URL，或者在介绍之前手动添加缺失的区域 Cursor。",
      },
      {
        question: "在 Cursor 中克隆另一个网站的设计是否合法？",
        answer: "使用公共页面作为学习或原型规范很常见，但版权、商标和商业外观仍然适用。使用您自己的品牌进行重建，除非您有权重复使用独特的设计或资产。",
      },
      {
        question: "LinkToPrompt是否同时给出Cursor的提示和截图？",
        answer: "是的。您可以从公共 HTML 中获取 AI 就绪的文本提示以及可供下载的可选全页屏幕截图。如果屏幕截图不可用，文本提示仍然适用于Cursor中的@提及工作流程。",
      },
    ],
  },
  "clone-website-with-gemini": {
    title: "使用 Gemini / Google AI Studio 克隆网站",
    description: "使用Gemini克隆网站：将URL粘贴到LinkToPrompt，复制AI提示和可选的全页屏幕截图，然后在Gemini或AI Studio中重建。",
    readingTime: "11 分钟",
    sections: [
      {
        heading: "简短回答：提示 URL，然后Gemini",
        paragraphs: ["使用 URL 提示工作流程的**clone a website with ⟦B1⟧**（或Google AI Studio / Gemini CLI）：将公共 URL 粘贴到[（或](https://www.linktoprompt.com/)[），复制生成的 AI 就绪文本提示和可选的全页屏幕截图，然后将两者都提供给 Gemini 并要求其为您自己的产品重建一个屏幕。一条简单的“克隆此站点”消息会让模型猜测标签和布局；冰冻内裤让它保持接地气。](/#tool)"],
      },
      {
        heading: "版权和商标：重建模式，而不是品牌资产",
        paragraphs: ["使用参考站点来为您自己的产品提供**learn layout and information architecture**（部分顺序、层次结构、交互模式）。请勿将其他公司的徽标、商标、专有插图或逐字营销声明视为您的徽标、商标、专有插图或逐字营销声明。"],
      },
      {
        heading: "操作步骤：粘贴网址→提示（+截图）→Gemini",
        paragraphs: ["**1. Pick one public screen.** 选择营销页面、文档页面或简单的登陆 URL，其中标题和 CTA 出现在初始 HTML 中。由于 LinkToPrompt 无法完全运行页面 JavaScript，因此繁重的客户端渲染 shell 可能会稀疏提取。"],
      },
      {
        heading: "Gemini 应用程序、Google AI Studio 和 Gemini CLI",
        paragraphs: ["**⟦B1⟧ app** — 粘贴LinkToPrompt 重建部分，如果您的聊天支持图像，则附上全页屏幕截图。以说明开头：将降价视为标签和部分顺序的规范；使用图像作为间距和视觉重量；禁止发明非文本中的推荐、指标或定价。"],
      },
      {
        heading: "复制粘贴简介Gemini可以跟随",
        paragraphs: ["在清理后的 LinkToPrompt 导出后粘贴此块（或将导出合并到“参考规范”下）。调整堆栈和路径以匹配您的项目。"],
      },
      {
        heading: "良好迭代循环的技巧",
        paragraphs: ["将 **structure** 通道与 **visual** 通道分开。首次匹配标题、CTA 和卡片计数降价；然后根据屏幕截图调整间距和颜色。在每条消息中混合两者会导致重写工作布局。"],
      },
      {
        heading: "相关工作流程",
        paragraphs: ["更喜欢 IDE 代理而不是聊天？请参阅[或](/blog/clone-website-with-cursor)[。喜欢Claude代码还是Windsurf？参见](/blog/clone-website-with-github-copilot)[。](/blog/clone-website-with-claude-code)"],
      },
    ],
    faq: [
      {
        question: "Gemini 可以直接打开实时网址吗？",
        answer: "当浏览或获取功能可用时，您可以将 URL 粘贴到聊天中，但结果因产品和政策而异。 LinkToPrompt 将公共 URL 转换为编辑后的 ​​Markdown 简介（和可选的屏幕截图），您可以在 Gemini 应用程序、AI Studio 或 CLI 会话中一致地重复使用。",
      },
      {
        question: "一定要截图成功吗？",
        answer: "不会。即使屏幕截图不可用，LinkToPrompt也会生成文本提示。当你有图像时附上它；否则继续处理文本并自己注意视觉间隙。",
      },
      {
        question: "Gemini 应该使用哪种 LinkToPrompt 模式？",
        answer: "使用 Rebuild 进行结构和 CTA；令牌和视觉层次结构的设计；当您只需要页面文本进行分析时的上下文。许多工作流程运行“重建”和“设计”，然后在粘贴到 Gemini 之前合并各个部分。",
      },
      {
        question: "此工作流程的 Google AI Studio 与 Gemini 应用程序不同吗？",
        answer: "两者都可以接受粘贴的 LinkToPrompt 简介。 AI Studio常用于较长的结构化提示和迭代；当图像附加可用时，Gemini应用程序可以方便地进行快速多模式聊天。简短和验收清单保持不变。",
      },
      {
        question: "这与复制其他网站的品牌相同吗？",
        answer: "不需要。使用工作流程为您自己的项目或学习重建布局和结构。除非获得许可，否则请更换徽标、商标和独特的品牌资产。",
      },
      {
        question: "这适用于 JavaScript 较多的 SPA 吗？",
        answer: "LinkToPrompt 读取公共 HTML 并且不完全执行页面 JavaScript，因此 SPA 可能会进行稀疏提取。首选静态营销或文档 URL，或者在介绍之前手动添加缺失的区域 Gemini。",
      },
    ],
  },
  "clone-website-with-github-copilot": {
    title: "如何使用GitHubCopilot克隆网站（代理模式）",
    description: "在 VS Code 中克隆具有 GitHub Copilot 代理模式的网站：将 URL 粘贴到 LinkToPrompt 中，复制提示（+可选屏幕截图），然后在 Copilot 中迭代。",
    readingTime: "12 分钟",
    sections: [
      {
        heading: "简短回答：提示 URL，然后Copilot 代理模式",
        paragraphs: ["要使用 URL 到提示工作流程的**clone a website with ⟦B3⟧ ⟦B1⟧ (agent mode)**：将公共 URL 粘贴到[（或](https://www.linktoprompt.com/)[），复制生成的 AI 就绪文本提示和可选的全页屏幕截图，然后将这些工件提供给 VS Code 中](/#tool)**agent mode** 中的Copilot 并进行迭代。简单的“克隆这个网站”聊天让代理猜测标签和布局；冰冻内裤让它保持接地气。"],
      },
      {
        heading: "版权和商标：重建模式，而不是品牌资产",
        paragraphs: ["使用参考站点来为您自己的产品提供**learn layout and information architecture**（部分顺序、层次结构、交互模式）。请勿将其他公司的徽标、商标、专有插图或逐字营销声明视为您的徽标、商标、专有插图或逐字营销声明。"],
      },
      {
        heading: "操作步骤：粘贴网址→提示（+截图）→Copilot",
        paragraphs: ["**1. Pick one public screen.** 选择营销页面、文档页面或简单的登陆 URL，其中标题和 CTA 出现在初始 HTML 中。由于 LinkToPrompt 无法完全运行页面 JavaScript，因此繁重的客户端渲染 shell 可能会稀疏提取。"],
      },
      {
        heading: "GitHub Copilot 代理模式：如何运行循环",
        paragraphs: ["在 VS Code 中，打开 Copilot 聊天视图，然后从代理/模式下拉列表中选择 **Agent**（标签可以更改；如果您的 UI 不同，请检查当前的 GitHub Copilot 文档）。代理模式专为多步骤工作而构建：它可以搜索工作区、建议文件编辑并运行您批准的终端命令，直到任务完成或您重定向它。"],
      },
      {
        heading: "良好迭代循环的技巧",
        paragraphs: ["将 **structure** 通道与 **visual** 通道分开。首次匹配标题、CTA 和卡片计数降价；然后根据屏幕截图调整间距和颜色。在每条消息中混合两者会导致重写工作布局。"],
      },
      {
        heading: "相关工作流程",
        paragraphs: ["更喜欢Cursor特定的@提及习惯？参见[。喜欢Claude代码还是Windsurf？参见](/blog/clone-website-with-cursor)[和](/blog/clone-website-with-claude-code)[。更喜欢Gemini？参见](/blog/clone-website-with-windsurf-replit-agent)[。](/blog/clone-website-with-gemini)"],
      },
    ],
    faq: [
      {
        question: "Copilot 可以直接打开实时网址吗？",
        answer: "您可以将 URL 粘贴到聊天中，但客服人员仍然需要可靠的页面描述。 LinkToPrompt 将公共 URL 转换为编辑后的 ​​Markdown 简介（和可选的屏幕截图），您可以在 git 中进行版本控制并一致地附加。",
      },
      {
        question: "一定要截图成功吗？",
        answer: "不会。即使屏幕截图不可用，LinkToPrompt也会生成文本提示。当你有图像时附上它；否则继续处理文本并自己注意视觉间隙。",
      },
      {
        question: "Copilot代理模式应该使用哪种LinkToPrompt模式？",
        answer: "使用 Rebuild 进行结构和 CTA；令牌和视觉层次结构的设计。许多工作流程都会运行这两种方法，并在提示 Copilot 之前将这些部分合并到一个参考文件中。",
      },
      {
        question: "这与复制其他网站的品牌相同吗？",
        answer: "不需要。使用工作流程为您自己的项目或学习重建布局和结构。除非获得许可，否则请更换徽标、商标和独特的品牌资产。",
      },
      {
        question: "这适用于 JavaScript 较多的 SPA 吗？",
        answer: "LinkToPrompt 读取公共 HTML 并且不完全执行页面 JavaScript，因此 SPA 可能会进行稀疏提取。首选静态营销或文档 URL，或者在介绍之前手动添加缺失的区域 Copilot。",
      },
    ],
  },
  "clone-website-with-lovable": {
    title: "使用 Lovable 克隆网站（URL → Lovable 提示 + 屏幕截图）",
    description: "使用 Lovable 克隆网站：将公共 URL 粘贴到 LinkToPrompt 中，生成 Lovable 就绪的 Markdown 提示以及可选的全页屏幕截图，然后在 lovable.dev 中逐节重建。",
    readingTime: "11 分钟",
    sections: [
      {
        heading: "简答：URL→Lovable提示（+截图）",
        paragraphs: ["到**clone a website with ⟦B2⟧**（lovable.dev），将公共URL粘贴到[（或](https://www.linktoprompt.com/)[），选择模式](/#tool)**Rebuild this web app**或**Copy the design**，将目标工具设置为**⟦B3⟧**，然后复制AI-ready Markdown提示。将该摘要粘贴到 Lovable 中，并可选择在同一个聊天回合中附加 LinkToPrompt 的全页屏幕截图，以确保布局保真度。逐节迭代（导航栏、英雄、定价、仪表板），在项目支持时将产品规则保留在Lovable知识中，然后使用清单回复进行细化——而不是模糊的“使其更接近”的要求。"],
      },
      {
        heading: "为什么专用的 Lovable 工作流程胜过模糊的“克隆此 URL”",
        paragraphs: ["Lovable 擅长聊天驱动的应用程序和登陆 shell。它无法在聊天中可靠地抓取实时竞争对手。为其提供 LinkToPrompt 导出（结构、CTA 字符串和可选的整页图像），将“制作类似这样的东西”变成接地气的重建简报。"],
      },
      {
        heading: "一步一步：粘贴URL→Lovable提示→重建",
        paragraphs: ["**1. Paste a public URL in ⟦B0⟧.** 打开[。使用关键副本位于初始 HTML 中的页面，而不是仅登录的仪表板。](/#tool)"],
      },
      {
        heading: "Lovable分段提示技巧",
        paragraphs: ["以一行目标为主导，然后是LinkToPrompt重建（和可选的设计）块。示例：“使用模拟数据将这个单一营销屏幕重建为演示。React + Tailwind。无需授权。不要发明推荐、指标或奖项。”"],
      },
      {
        heading: "Lovable 知识和上下文提示",
        paragraphs: ["将Lovable知识（或任何持久的项目指令）视为**durable constraints**的位置：堆栈、模拟数据规则、品牌声音和“永远不要发明社会证明”。将 **page-specific** LinkToPrompt 导出保留在聊天（或固定文件）中，以便知识保持简短且可跨屏幕重复使用。"],
      },
      {
        heading: "诚实的限制",
        paragraphs: ["LinkToPrompt 读取**public HTML only**。身份验证页面、付费墙和本地主机 URL 超出范围。大量 JavaScript 的 SPA 可能会提取稀疏，因为页面 JS 未完全执行 - 更喜欢静态营销或文档 URL，或者在粘贴到 Lovable 之前手动添加缺失的区域。"],
      },
    ],
    faq: [
      {
        question: "如何使用 URL 克隆带有 Lovable 的网站？",
        answer: "将公共 URL 粘贴到 LinkToPrompt，选择“重建”或“复制设计”，将目标工具设置为 Lovable，复制 Markdown 提示（以及可选的全页屏幕截图），粘贴到 Lovable，然后使用清单回复逐节迭代。",
      },
      {
        question: "什么是 lovable.dev 网站克隆提示？",
        answer: "它是一个人工智能就绪的 Markdown 简介——来自公共 HTML 的结构、标签和布局提示——可以选择与全页屏幕截图配对。您将冻结的摘要粘贴到Lovable，而不是希望模特可以在聊天中浏览实时网站。",
      },
      {
        question: "我应该使用重建还是复制Lovable的设计？",
        answer: "对部分顺序、区域和 CTA 使用“重建”。使用复制颜色、类型和间距的设计。许多工作流程都会运行这两个部分，并在粘贴到 Lovable 之前合并这些部分。",
      },
      {
        question: "我需要在Lovable附上整页截图吗？",
        answer: "不会。文本提示是根据公共 HTML 自行生成的。在同一 Lovable 聊天回合中附加屏幕截图有助于捕获成功时的布局保真度。如果图像不可用，请继续执行文本提示。",
      },
      {
        question: "我应该如何将 Lovable Knowledge 与 LinkToPrompt 导出结合使用？",
        answer: "将持久的规则放入知识中（堆栈、模拟数据、无发明的推荐）。在聊天中保留特定于页面的 LinkToPrompt 标记，以便每个屏幕保持接地，而不会导致知识膨胀。",
      },
      {
        question: "这可以在 JavaScript 较多的 SPA 或身份验证页面上工作吗？",
        answer: "LinkToPrompt 读取公共 HTML 并且不完全执行页面 JavaScript，因此 SPA 可能会进行稀疏提取。身份验证页面超出范围。首选公共营销或文档 URL，或手动添加缺少的区域。",
      },
      {
        question: "这与Bolt / Lovable / v0 比较指南相同吗？",
        answer: "不。该指南比较了 Bolt、Lovable 和 v0 的应用程序和商店构建。本文是专门的Lovable工作流程：LinkToPrompt→Lovable提示（+截图）→章节迭代→可选的Next.js切换。",
      },
    ],
  },
  "clone-website-with-v0": {
    title: "使用 v0 克隆网站（URL → v0 提示 + 屏幕截图）",
    description: "使用 v0 克隆网站：将公共 URL 粘贴到 LinkToPrompt 中，生成 v0 就绪的 Markdown 提示以及可选的全页屏幕截图，然后使用 Tailwind 和 shadcn/ui 重建。",
    readingTime: "11 分钟",
    sections: [
      {
        heading: "简答：URL→v0提示（+截图）",
        paragraphs: ["对于**clone a website with ⟦B2⟧**（Vercel的UI生成器），将公共URL粘贴到[（或](https://www.linktoprompt.com/)[），选择模式](/#tool)**Rebuild this web app**或**Copy the design**，将目标工具设置为**⟦B3⟧**，然后复制AI-ready Markdown提示。将该摘要粘贴到 v0 中，并可选择在同一个提示框中附加 LinkToPrompt 的全页屏幕截图，以确保布局保真度。使用 Tailwind + shadcn/ui 逐节迭代（导航栏、英雄、定价、仪表板），然后导出或安装到 Next.js App Router 项目中。"],
      },
      {
        heading: "为什么专用的 v0 工作流程胜过模糊的“克隆此 URL”",
        paragraphs: ["v0 在组件大小的 UI 方面表现出色，默认为 Tailwind 和 shadcn/ui。它无法在聊天中可靠地抓取实时竞争对手。为其提供 LinkToPrompt 导出（结构、CTA 字符串和可选的整页图像），将“制作类似这样的东西”变成接地气的重建简报。"],
      },
      {
        heading: "一步一步：粘贴 URL → v0 提示 → 重建 → Next.js",
        paragraphs: ["**1. Paste a public URL in ⟦B0⟧.** 打开[。使用关键副本位于初始 HTML 中的页面，而不是仅登录的仪表板。](/#tool)"],
      },
      {
        heading: "Tailwind + shadcn/ui in v0 的提示优化技巧",
        paragraphs: ["以单行堆栈头开头，然后是LinkToPrompt重建（和可选的设计）块。示例：“单一营销屏幕。Next.js App Router。Tailwind CSS。更喜欢 shadcn/ui。仅模拟数据。不要发明推荐、指标或奖项。”"],
      },
      {
        heading: "诚实的限制",
        paragraphs: ["LinkToPrompt 读取**public HTML only**。身份验证页面、付费墙和本地主机 URL 超出范围。大量 JavaScript 的 SPA 可能会提取稀疏，因为页面 JS 未完全执行 - 更喜欢静态营销或文档 URL，或者在粘贴到 v0 之前手动添加缺失的区域。"],
      },
    ],
    faq: [
      {
        question: "如何使用 URL 克隆带有 v0 的网站？",
        answer: "将公共 URL 粘贴到 LinkToPrompt，选择“重建”或“复制设计”，将目标工具设置为 v0，复制 Markdown 提示（以及可选的全页屏幕截图），粘贴到 v0，使用 Tailwind 和 shadcn/ui 进行迭代，然后导出到 Next.js App Router 项目。",
      },
      {
        question: "什么是 v0.dev 网站克隆提示？",
        answer: "它是一个人工智能就绪的 Markdown 简介——来自公共 HTML 的结构、标签和布局提示——可以选择与全页屏幕截图配对。您将冻结的摘要粘贴到v0，而不是希望模特可以在聊天中浏览实时网站。",
      },
      {
        question: "我应该使用重建还是复制v0的设计？",
        answer: "对部分顺序、区域和 CTA 使用“重建”。使用复制颜色、类型和间距的设计。许多工作流程都会运行这两个部分，并在粘贴到 v0 之前合并这些部分。",
      },
      {
        question: "我需要在v0附上整页截图吗？",
        answer: "不会。文本提示是根据公共 HTML 自行生成的。将屏幕截图附加到v0的提示框内有助于捕获成功时的布局保真度。如果图像不可用，请继续执行文本提示。",
      },
      {
        question: "我可以将网站 URL 转换为 v0 shadcn/Tailwind 重建吗？",
        answer: "是的。生成以 v0 为目标的 LinkToPrompt 简介，向 v0 询问与提示的标签和层次结构相匹配的 Tailwind + shadcn/ui 组件，然后导出到您的 Next.js App Router 存储库。在发货前更换第三方品牌。",
      },
      {
        question: "这可以在 JavaScript 较多的 SPA 或身份验证页面上工作吗？",
        answer: "LinkToPrompt 读取公共 HTML 并且不完全执行页面 JavaScript，因此 SPA 可能会进行稀疏提取。身份验证页面超出范围。首选公共营销或文档 URL，或手动添加缺少的区域。",
      },
      {
        question: "这与Bolt / Lovable / v0 比较指南相同吗？",
        answer: "不。该指南比较了 Bolt、Lovable 和 v0 的应用程序和商店构建。本文是专门的v0工作流程：LinkToPrompt→v0提示（+截图）→Tailwind/shadcn迭代→Next.js导出。",
      },
    ],
  },
  "clone-website-with-windsurf-replit-agent": {
    title: "使用 Windsurf 或 Replit 代理克隆网站",
    description: "使用 Windsurf Cascade 或 Replit Agent 克隆网站：将 URL 粘贴到 LinkToPrompt 中，复制提示（+可选屏幕截图），然后在代理中迭代。",
    readingTime: "12 分钟",
    sections: [
      {
        heading: "简短回答：提示 URL，然后Windsurf 或 Replit 代理",
        paragraphs: ["使用 URL 提示工作流程的 **clone a website with ⟦B1⟧ or ⟦B3⟧ Agent**：将公共 URL 粘贴到 [（或](https://www.linktoprompt.com/)[），复制生成的 AI 就绪文本提示和可选的全页屏幕截图，然后将这些工件粘贴到 Windsurf 的 Cascade 聊天或 Replit 代理并迭代。一个简单的“克隆这个网站”的信息会让代理猜测标签和布局；冰冻的内裤让他们保持脚踏实地。](/#tool)"],
      },
      {
        heading: "版权和商标：重建模式，而不是品牌资产",
        paragraphs: ["使用参考站点来为您自己的产品提供**learn layout and information architecture**（部分顺序、层次结构、交互模式）。请勿将其他公司的徽标、商标、专有插图或逐字营销声明视为您的徽标、商标、专有插图或逐字营销声明。"],
      },
      {
        heading: "操作步骤：粘贴网址→提示（+截图）→代理",
        paragraphs: ["**1. Pick one public screen.** 选择营销页面、文档页面或简单的登陆 URL，其中标题和 CTA 出现在初始 HTML 中。由于 LinkToPrompt 无法完全运行页面 JavaScript，因此繁重的客户端渲染 shell 可能会稀疏提取。"],
      },
      {
        heading: "Windsurf 级联：如何运行循环",
        paragraphs: ["在 Windsurf 中，打开您的项目并使用 Cascade 和清理后的 Markdown（以及可选的屏幕截图）。更喜欢将摘要放在存储库中（例如 `references/page-spec.md`），这样 Cascade 就可以读取稳定的路径，而不是每次都重新粘贴很长的路径。"],
      },
      {
        heading: "Replit Agent：如何运行循环",
        paragraphs: ["在 Replit 项目中，打开代理（或工作区的代理式聊天）并将清理后的 LinkToPrompt 导出粘贴为第一个摘要。以与您想要的 Replit 应用程序结构相匹配的堆栈和非目标为主导——语言、框架和“仅模拟数据”。"],
      },
      {
        heading: "良好迭代循环的技巧",
        paragraphs: ["将 **structure** 通道与 **visual** 通道分开。首次匹配标题、CTA 和卡片计数降价；然后根据屏幕截图调整间距和颜色。在每条消息中混合两者会导致重写工作布局。"],
      },
      {
        heading: "相关工作流程",
        paragraphs: ["需要Cursor特定的@提及习惯吗？参见[。更喜欢 VS Code 中的 GitHub Copilot？参见](/blog/clone-website-with-cursor)[。更喜欢具有共享 Windsurf 路径的 Claude 代码？参见](/blog/clone-website-with-github-copilot)[。](/blog/clone-website-with-claude-code)"],
      },
    ],
    faq: [
      {
        question: "Windsurf 或 Replit 代理可以直接打开实时 URL 吗？",
        answer: "您可以将 URL 粘贴到聊天中，但客服人员仍然需要可靠的页面描述。 LinkToPrompt 将公共 URL 转换为编辑后的 ​​Markdown 简介（和可选的屏幕截图），您可以在会话中重复使用。",
      },
      {
        question: "一定要截图成功吗？",
        answer: "不会。即使屏幕截图不可用，LinkToPrompt也会生成文本提示。当你有图像时附上它；否则继续处理文本并自己注意视觉间隙。",
      },
      {
        question: "Windsurf 或Replit Agent 应该使用哪种LinkToPrompt 模式？",
        answer: "使用 Rebuild 进行结构和 CTA；令牌和视觉层次结构的设计。许多工作流程都会同时运行这两种工作流程，并在提示代理之前将这些部分合并到一个参考文件中。",
      },
      {
        question: "这与复制其他网站的品牌相同吗？",
        answer: "不需要。使用工作流程为您自己的项目或学习重建布局和结构。除非获得许可，否则请更换徽标、商标和独特的品牌资产。",
      },
      {
        question: "这适用于 JavaScript 较多的 SPA 吗？",
        answer: "LinkToPrompt 读取公共 HTML 并且不完全执行页面 JavaScript，因此 SPA 可能会进行稀疏提取。首选静态营销或文档 URL，或者在向代理介绍之前手动添加缺失的区域。",
      },
    ],
  },
  "copy-ui-section-from-website-ai": {
    title: "使用 AI 从网站复制任何 UI 部分（提示 + 屏幕截图）",
    description: "使用 AI 从网站复制任何 UI/复制 UI 部分：粘贴导航栏、英雄、定价或页脚提示的公共 URL，以及可选的全页屏幕截图 - 对于 Cursor、v0、Lovable 或 Bolt。",
    readingTime: "11 分钟",
    sections: [
      {
        heading: "简短回答：复制一个 UI 部分，而不是整个页面",
        paragraphs: ["要在不重建整个页面的情况下实现 **copy UI from a website with AI**，请将作业范围限定为 **one section** — 导航栏、英雄、定价表、页脚、功能网格或常见问题解答手风琴。将公共 URL 粘贴到 [（或](https://www.linktoprompt.com/)[）中，生成 AI 就绪的](/#tool)**text prompt** 和 **optional full-page screenshot**，然后告诉 Cursor、v0、Lovable 或 Bolt 要实现哪个频段以及要忽略什么。如果捕获失败，**text prompt still works**。"],
      },
      {
        heading: "为什么部分范围的提示击败“复制任何 UI”转储",
        paragraphs: ["一个含糊的“复制任何 UI”的询问通常会产生一整页的发明卡片。部分范围的提示命名 **region**，列出来自 LinkToPrompt 导出的 **labels and structure**，并声明 **non-goals**（无页脚、无身份验证、无第二个 CTA 区域）。"],
      },
      {
        heading: "第 1 步：生成页面简介，然后划分出一个区域",
        paragraphs: ["打开[。粘贴一个](/#tool)**public http(s) URL**。当您需要区域顺序、CTA 和类似字段的标签时，请使用**Rebuild**；当您主要需要同一频段的颜色/类型角色时，请使用**Design**。选择接下来要粘贴到的目标工具。"],
      },
      {
        heading: "导航栏/标题：提示中应放置的内容",
        paragraphs: ["列出 **logo treatment**（文本文字标记与图像占位符）、**primary nav labels in order**、**utility links**（登录、文档）和 **primary CTA** 文本。说明该栏是否粘性，以及移动设备是否使用汉堡抽屉。"],
      },
      {
        heading: "英雄：标题、副标题、CTA、视觉锚",
        paragraphs: ["从已清理的导出中重新声明 **H1, subhead, primary CTA, secondary CTA**。描述视觉锚点类型（产品照片、插图、抽象面板），而不是“右侧的漂亮图像”。"],
      },
      {
        heading: "定价表和页脚：结构化列表击败共鸣",
        paragraphs: ["**Pricing:** 枚举计划名称、价格字符串（或标记为占位符以重写）、功能行以及突出显示的计划。禁止发明折扣、“最受欢迎”徽章或虚假评论计数，除非它们出现在您编辑的提示中。"],
      },
      {
        heading: "粘贴 Cursor、v0、Lovable 和 Bolt 的图案",
        paragraphs: ["**⟦B0⟧:** 将修剪后的部分保存为`docs/reference-header.md`（或英雄/定价/页脚），@-提及它，并请求一个文件边界。使用标签清单进行迭代，而不是“让它变得更漂亮”。 Cursor特定习惯：[。](/blog/clone-website-with-cursor)"],
      },
      {
        heading: "相关工作流程",
        paragraphs: ["需要整个屏幕而不是一条带？请参阅[或填写](/blog/clone-web-app-ui-with-ai)[。在用户界面之前更喜欢产品规格？参见](/blog/web-app-clone-prompt-template)[。](/blog/website-to-prd-prompt)"],
      },
    ],
    faq: [
      {
        question: "如何从具有 AI 的网站复制 UI，而不克隆整个页面？",
        answer: "从公共 URL 生成 LinkToPrompt 导出，删除不重建的每个部分，然后使用明确的“仅实现此频段”指令将修剪后的摘要粘贴到 Cursor、v0、Lovable 或 Bolt 中。附上可选的全页屏幕截图，以便在可用时提供视觉基础。",
      },
      {
        question: "我可以单独复制导航栏、英雄、定价表或页脚吗？",
        answer: "是的。将每个项目视为自己的快速通行证，并具有自己的验收标准。在第一条消息中混合多个频段通常会重新创建整页草稿并减慢审阅速度。",
      },
      {
        question: "LinkToPrompt 是否同时给出某个部分的提示和屏幕截图？",
        answer: "LinkToPrompt 始终从您粘贴的页面的公共 HTML 返回 AI 就绪文本提示。全页屏幕截图是可选的，当捕获成功时，它会显示在提示旁边 - 然后您可以从该对中截取一个部分。如果截图失败，文字提示仍然有效。",
      },
      {
        question: "这与整个 Web 应用程序的“复制任何 UI”相同吗？",
        answer: "不需要。网络应用程序克隆指南中介绍了全应用程序或全屏克隆。本文一次针对一个组件或页面区域，以便您获得可重用的部分而不是整个布局。",
      },
      {
        question: "如果 HTML 摘录中缺少该部分怎么办？",
        answer: "JavaScript 密集的部分可能不会出现在初始 HTML 中。更喜欢更静态的公共 URL，或者在提示编码工具之前手动列出屏幕截图中的可见标签。",
      },
      {
        question: "此工作流程LinkToPrompt免费吗？",
        answer: "是的。您可以在没有帐户的情况下将公共 URL 粘贴到主页工具上。每个 IP 均适用速率限制；该产品不会在服务器端存储您的 URL、提示或屏幕截图。",
      },
    ],
  },
  "copy-website-design-system-ai": {
    title: "使用 AI 复制网站颜色和字体（+ 屏幕截图）",
    description: "将任何公共 URL 中的颜色、字体和间距提取到 AI 设计提示中，以及 Tailwind 或编码代理的可选全页屏幕截图。",
    readingTime: "12 分钟",
    sections: [
      {
        heading: "简短回答：从 URL 复制网站颜色、字体和间距",
        paragraphs: ["对于**copy a website’s design system with AI**，请在**Design**模式下将公共URL粘贴到[（或](https://www.linktoprompt.com/)[）。您将获得一个 AI 就绪提示，该提示捕获](/#tool)**roles**（主要动作颜色、静音文本、表面标高、字体比例和间距节奏）以及用于视觉基础的 **optional full-page screenshot**。仅凭屏幕截图就隐藏了照明和压缩背后的这些角色；文本提示会冻结您可以在 Tailwind 或编码代理实现它们之前编辑的候选标记。"],
      },
      {
        heading: "从提取的提示到令牌表",
        paragraphs: ["打开设计模式降价并将值排序为 **semantic names**：`color-primary`、`color-text-muted`、`surface-elevated`、`radius-card`、`font-display`、`font-body`。根据 HTML 中的使用方式（按钮与段落）将您无法识别的十六进制代码重命名为角色。"],
      },
      {
        heading: "提示Tailwind和CSS变量",
        paragraphs: ["要求代理输出 `tailwind.config` 主题扩展和带有 `:root` 变量 **sourced from the token table** 的 `globals.css`。要求实用程序引用变量，而不是分散的十六进制文字。"],
      },
      {
        heading: "版式和图像",
        paragraphs: ["如果页面通过 Google Fonts 链接标签加载字体，提取器可能会列出姓氏。 **Confirm licensing** 在生产中运送相同系列之前；如果需要，请替换提示中打开的选项。"],
      },
      {
        heading: "状态：悬停、焦点、禁用、错误",
        paragraphs: ["品牌认知存在于**interaction states**。初始 HTML 可能仅显示默认按钮和输入。使用所需状态扩展提示：悬停变暗、聚焦环颜色和偏移、禁用不透明度、错误边框和消息文本样式。"],
      },
      {
        heading: "不复制商业外观的组件",
        paragraphs: ["设计系统提示应将**patterns**与**branded skin**分开。在令牌表中请求中性组件名称（`MarketingHero`、`PricingTable`）和您自己的品牌颜色，除非您有权克隆参考品牌。"],
      },
      {
        heading: "深色表面和营销梯度",
        paragraphs: ["SaaS 登陆页面通常使用**mesh gradients and glass panels**，它们不会显示为简单的十六进制值。在提示中将它们描述为带有角度的分层线性渐变，或者在标记覆盖实体角色时附加屏幕截图以供人工实现。"],
      },
      {
        heading: "维护和漂移",
        paragraphs: ["网站经常更改 CSS。在令牌文件标头中记录 URL 和日期。当参考刷新并比较十六进制和字体更改时重新生成设计模式输出。"],
      },
    ],
    faq: [
      {
        question: "设计模式是否可以看到从 JavaScript 主题计算出的 CSS？",
        answer: "不会。它从初始 HTML 和可用样式开始工作，无需完整的浏览器执行。复杂的主题可能需要手动将 DevTools 注释添加到提示中。",
      },
      {
        question: "LinkToPrompt同时给出设计提示和截图吗？",
        answer: "是的。设计模式会根据公共 HTML 生成 AI 就绪的文本提示，并且当捕获成功时，可选的全页屏幕截图会出现在其旁边。如果截图失败，文字提示仍然有效。",
      },
      {
        question: "我可以通过 AI 将令牌粘贴到 Figma 插件中吗？",
        answer: "是的，作为文本。要求聊天模型将清理后的设计输出中的令牌格式化为 JSON 或 Figma 变量兼容表。",
      },
      {
        question: "提取的颜色与生产的颜色完全匹配吗？",
        answer: "不太可能。抗锯齿、图像重叠和丢失样式表会导致漂移。使用提取作为起点并验证您的目标背景颜色。",
      },
      {
        question: "我应该结合设计和重建模式吗？",
        answer: "对于整页复制，是的。设计处理外观；重建句柄部分结构。",
      },
      {
        question: "LinkToPrompt 是否保存我的设计提示？",
        answer: "它的设计目的不是在服务器端存储 URL 或生成的结果。将令牌保存在您的存储库或设计工具中。",
      },
    ],
  },
  "full-page-website-screenshot-free": {
    title: "全页网站屏幕截图和缩略图捕获（免费）",
    description: "从任何公共 URL（浏览器工具）或图像的 LinkToPrompt 获取免费的全页网站屏幕截图或网站缩略图，再加上人工智能就绪的文本提示（无扩展程序或帐户）。",
    readingTime: "10 分钟",
    sections: [
      {
        heading: "简短回答：全页网站截图/网站缩略图免费捕获",
        paragraphs: ["需要 **full-page website screenshot**、免费通往 **screenshot my website** 或 **website thumbnail capture**？使用浏览器的内置工具（Chrome DevTools“捕获全尺寸屏幕截图”或 Firefox“截取屏幕截图 → 保存整页”），或将公共 URL 粘贴到 [/](https://www.linktoprompt.com/)[以获得可选的全页图像](/#tool)**plus** AI 就绪文本提示 — 无需浏览器扩展，无需注册。 LinkToPrompt 的捕获是整页参考（可用作重建聊天的大缩略图），而不是微小的 OG 图像裁剪。"],
      },
      {
        heading: "免费捕获任何网站的全页屏幕截图或缩略图",
        paragraphs: ["免费前往**capture a full-page screenshot**（或一大片**website thumbnail**）或**any public website**，你有两条诚实的路径。自行打开页面并使用 Chrome/Firefox 全页捕获，或将 URL 粘贴到 LinkToPrompt 并启用可选的屏幕截图，然后下载生成的 AI 提示旁边的图像。"],
      },
      {
        heading: "浏览器本机选项（不需要 LinkToPrompt）",
        paragraphs: ["如果您只需要已可以打开的页面的图像，请使用浏览器。这些路径在捕获步骤中离线工作，并且不通过 LinkToPrompt 发送页面。"],
      },
      {
        heading: "带有 LinkToPrompt 的 URL 的网站截图",
        paragraphs: ["当您想要 **website screenshot from a URL** 而不安装扩展时，请将公共 http(s) 链接粘贴到 [中，启用](/#tool)**Include optional screenshot** 并生成。 LinkToPrompt 通过其服务器屏幕截图代理请求全页捕获，并在生成的提示旁边显示图像，以便您可以下载它。"],
      },
      {
        heading: "操作步骤：免费网址→全页截图+提示",
        paragraphs: ["1. 在浏览器中打开[——无需帐户。](https://www.linktoprompt.com/#tool)"],
      },
      {
        heading: "为什么将屏幕截图与文本提示配对有助于 AI 工具",
        paragraphs: ["仅整页图像就迫使模型根据像素猜测按钮标签、标题层次结构和表单字段。单独的文本提示在副本和章节顺序方面很强，但在密度、空白和视觉重量方面较弱。总之，提示是**words and structure**的真实来源，屏幕截图是**look**的真实来源。"],
      },
      {
        heading: "何时使用浏览器 vs LinkToPrompt",
        paragraphs: ["当您已经打开选项卡时，尤其是对于只有您可以看到的经过身份验证的视图，或者当您需要 PNG 而无需其他任何内容时，请使用 **browser DevTools / Firefox full-page save**。"],
      },
    ],
    faq: [
      {
        question: "如何免费截取整页网站截图？",
        answer: "使用 Chrome DevTools“捕获全尺寸屏幕截图”、Firefox“截取屏幕截图 → 保存整页”，或将公共 URL 粘贴到 LinkToPrompt 中以下载可选的全页屏幕截图 - LinkToPrompt 路径不需要扩展程序或帐户。",
      },
      {
        question: "如何免费截图我的网站？",
        answer: "打开页面并使用浏览器全页捕获，或将公共 URL 粘贴到 LinkToPrompt 中以获得可选的全页图像以及 AI 就绪文本提示。仅登录页面需要在您自己的登录浏览器中进行捕获。",
      },
      {
        question: "我可以免费捕获任何公共网站的网站缩略图吗？",
        answer: "对于公共 URL 是：在可以打开的选项卡上使用浏览器全页工具，或将 URL 粘贴到 LinkToPrompt 中以获取可选的全页捕获，该捕获可作为大型聊天缩略图（而不是微小的 OG 裁剪）以及 AI 就绪文本提示。",
      },
      {
        question: "我可以使用LinkToPrompt截取网站缩略图吗？",
        answer: "LinkToPrompt 返回您粘贴的公共 URL 的可选全页屏幕截图。该图像在重建聊天中充当大的视觉缩略图；这不是一个微小的社交预览作物。将其与同一运行中的 AI 就绪文本提示配对。",
      },
      {
        question: "LinkToPrompt可以截图登录后的页面吗？",
        answer: "不可以。它仅适用于可公开访问的 URL。对于登录页面，请在登录时在您自己的浏览器中捕获屏幕截图。",
      },
      {
        question: "AI提示需要截图吗？",
        answer: "不会。LinkToPrompt 始终通过 OpenAI 从公共 HTML 生成文本提示。屏幕截图是可选的；如果失败或者您将其关闭，提示仍然有效。",
      },
      {
        question: "LinkToPrompt是否将截图发送给OpenAI？",
        answer: "不会。OpenAI 会处理提取的页面内容来编写文本提示。屏幕截图是通过单独的服务器代理捕获的，不会由 LinkToPrompt 发送到 OpenAI。",
      },
      {
        question: "我是否需要浏览器扩展才能从 URL 获取网站屏幕截图？",
        answer: "不使用LinkToPrompt：将公共 URL 粘贴到主页工具上。浏览器原生的全页捕获也不需要扩展，只需要 DevTools 或 Firefox 的内置屏幕截图工具即可。",
      },
    ],
  },
  "lovable-to-nextjs-prompt": {
    title: "Lovable.dev 到 Next.js：AI 提示工作流程",
    description: "将Lovable、Bolt或v0应用程序转换为Next.js：粘贴AI提示的实时URL以及可选的全页屏幕截图，然后在Cursor中搭建App Router。",
    readingTime: "12 分钟",
    sections: [
      {
        heading: "简短回答：通过 URL 提示Lovable（或Bolt/v0）到Next.js",
        paragraphs: ["对于**convert a ⟦B4⟧ app to ⟦B6⟧**（或Bolt和v0的相同流程），将**deployed public URL**粘贴到[（或](https://www.linktoprompt.com/)[）。您将获得一个描述可见页面的 AI 就绪](/#tool)**text prompt**，以及一个**optional full-page screenshot**。然后将该提示粘贴到 Cursor、Claude 代码或其他编码代理中，并要求其使用 Tailwind 构建 **⟦B7⟧ App Router** 项目。"],
      },
      {
        heading: "当此工作流程有帮助时",
        paragraphs: ["团队通常在 Lovable、Bolt 或 v0 中进行原型设计，然后需要 **repo they own**：App Router 路由、共享组件、CI 以及在 Vercel 或其他地方部署控制。导出按钮和“下载代码”选项因构建器和计划而异；即使您已经有一些生成的文件，冻结的**page-shaped prompt**仍然有帮助。"],
      },
      {
        heading: "一步一步：从部署的URL到Next.js脚手架",
        paragraphs: ["**1. Publish or open the preview.** 使用公共 http(s) URL，无需登录即可显示重要副本。私有工作区和本地主机超出了 LinkToPrompt 的范围。"],
      },
      {
        heading: "提示结构示例（LinkToPrompt之后）",
        paragraphs: ["生成并修剪导出后，目标是您的代理可以将其作为单个文件@提及。实用的形状："],
      },
      {
        heading: "保持组件和 Tailwind 理智",
        paragraphs: ["在倾销单个巨大`page.tsx`之前，请代理**map regions to components**。页眉、英雄、功能网格、定价、常见问题解答和页脚都应该有一个文件。共享按钮和卡片属于 `components/ui` 或类似类别。"],
      },
      {
        heading: "诚实的限度",
        paragraphs: ["LinkToPrompt 描述**visible public page**。它会 **not** 导出 Lovable/Bolt/v0 项目源、服务器操作、数据库架构或专有构建器配置。它确实 **not** 完全运行 JavaScript 重的 shell； SPA 可能会进行精简提取——更喜欢营销或文档 URL，或者手动添加缺失的区域。"],
      },
      {
        heading: "相关工作流程",
        paragraphs: ["从[开始转换。有关构建器优先的粘贴步骤，请参阅](/#tool)[。对于多工具 UI 克隆，请参阅](/blog/website-to-lovable-bolt-⟦B1⟧-prompt)[。](/blog/clone-web-app-ui-with-ai)"],
      },
    ],
    faq: [
      {
        question: "LinkToPrompt可以导出我的Lovable或Bolt源代码吗？",
        answer: "不会。它会获取公共 HTML 并生成 AI 就绪文本提示（以及可选的全页屏幕截图）。您的编码代理使用该简报来搭建Next.js——它不会接收构建者的私人项目文件。",
      },
      {
        question: "截图必须成功转换为Next.js吗？",
        answer: "不会。文本提示是自行生成的。当间距和视觉重量可用时，附上整页屏幕截图；如果捕获失败，请继续进行降价并自己注意视觉间隙。",
      },
      {
        question: "我应该使用哪种LinkToPrompt模式？",
        answer: "使用 Rebuild 来构建针对 Next.js 的部分结构、CTA 和组件区域。当您主要需要颜色、类型和间距时，请使用设计。许多转换首先运行重建，然后粘贴令牌的简短设计摘录。",
      },
      {
        question: "这会从 Lovable 重新创建身份验证、数据库或 API 路由吗？",
        answer: "否。提示描述了公共页面上可见的内容。列出非目标（无身份验证，仅模拟数据），以便代理不会发明半后端。在稍后的传递中连接真实数据。",
      },
      {
        question: "这也适用于 Bolt.new 和 v0 预览吗？",
        answer: "是的。任何公共预览 URL 都可以以相同的方式粘贴。在编辑的提示中将目标堆栈设置为 Next.js App Router，无论哪个构建器托管预览。",
      },
    ],
  },
  "prompt-engineering-ai-coding-tools": {
    title: "AI 编码工具的快速工程",
    description: "Cursor、v0、Lovable 和 Bolt 可以执行的规范实用清单 - 特别是当您的起点是 LinkToPrompt 导出时。",
    readingTime: "13 分钟",
    sections: [
      {
        heading: "规格击败了编码代理的共鸣",
        paragraphs: ["编码代理针对**plausible code**进行优化，而不是针对您的产品意图。一个模糊的提示会产生一个工作演示，但它会导致身份验证、数据建模和命名出现问题。编码工具的即时工程主要是**specification discipline**：范围、约束、验收测试和明确的非目标。"],
      },
      {
        heading: "环境和命令",
        paragraphs: ["在端口 3000 上指定 **package manager** 和 dev 命令：`pnpm dev`，而不是模糊的 `npm start`。代理猜测错误，您会浪费时间来协调锁定文件。"],
      },
      {
        heading: "一屏范围规则",
        paragraphs: ["将第一个提示限制为 **one screen or one API route** 加上共享类型。 “构建整个 SaaS”会带来幻想数据库和半实现的设置页面。"],
      },
      {
        heading: "参考内容无歧义",
        paragraphs: ["将 LinkToPrompt 输出粘贴到清晰的标题下。告诉客服人员哪些部分是 **normative**（确切的 CTA 字符串、导航顺序），哪些部分是 **informational**（您将替换的页脚法律术语）。"],
      },
      {
        heading: "开发人员可以验证验收标准",
        paragraphs: ["将条件写入**binary checks**：“单击‘开始试用’滚动到`#pricing`”、“`/api/health` 返回 200 JSON”、“侧边栏显示五个与引用匹配的标签。”避免“感觉光鲜亮丽”。"],
      },
      {
        heading: "迭代协议",
        paragraphs: ["后续应该引用**files and criteria IDs**，而不是重写整个规范。 “在`hero.tsx`中，将H1设置为参考字符串S”击败“修复英雄”。"],
      },
      {
        heading: "错误处理和日志记录期望",
        paragraphs: ["告诉代理故障应该如何出现：toast、内联横幅或仅在开发中的静默控制台。未定义的行为变成了 `alert()` 对话框或被吞没的捕获。"],
      },
      {
        heading: "安全默认拼写出来",
        paragraphs: ["如果 auth 超出范围，请说 **no session cookies, no JWT middleware**。除非被阻止，否则代理无论如何都会添加 NextAuth 模板。"],
      },
      {
        heading: "记录人类的下一个需求",
        paragraphs: ["要求一个简短的 `README` 部分：如何运行、模拟数据存在于何处、满足哪些验收标准以及哪些被推迟。"],
      },
      {
        heading: "特定于工具的提醒",
        paragraphs: ["**⟦B0⟧**：命名文件，请求计划，使用@-files作为保存的参考markdown。更喜欢增量差异。"],
      },
      {
        heading: "何时重新生成 LinkToPrompt 导出",
        paragraphs: ["当公共网站更改有意义的副本、导航或定价时重新生成。在实时页面继续移动的同时编辑存储库中过时的降价是团队发送不匹配的 CTA 的方式。"],
      },
    ],
    faq: [
      {
        question: "编码提示应该多长？",
        answer: "足够长以消除歧义，足够短以维持。参考页面属于附件或折叠部分，而不是每条消息都重复。",
      },
      {
        question: "我应该先让模型做计划吗？",
        answer: "是的，适用于多文件工作。在批准实施之前，根据验收标准审查计划。",
      },
      {
        question: "如果智能体忽略非目标怎么办？",
        answer: "在后续行动中用“不要添加 X”重申非目标。删除不需要的文件而不是在聊天中争论。",
      },
      {
        question: "我需要在每个提示中进行测试吗？",
        answer: "当行为很容易回归时包括测试：路由、API 契约、表单验证。跳过纯静态营销克隆。",
      },
      {
        question: "我可以跨项目重复使用一个 LinkToPrompt 导出吗？",
        answer: "是的，但请定期重新验证实时页面，并在参考站点更改时刷新令牌。",
      },
    ],
  },
  "rebuild-landing-page-prompt": {
    title: "AI 编码工具的登陆页面提示",
    description: "AI 工具的登陆页面提示：剖面图、CTA 和验收检查。从结构的公共 URL 开始，加上可选的全页屏幕截图。",
    readingTime: "11 分钟",
    sections: [
      {
        heading: "简短回答：登陆页面提示/登陆页面重建提示",
        paragraphs: ["**landing page prompt**（或**prompt for landing page**重建）告诉人工智能编码工具转换图（主要 CTA、部分顺序、证明块和验收检查），因此它不会发明通用的英雄加三列布局。当您需要提取时，从真实的参考 URL 开始：**Rebuild** 模式下的[（或](https://www.linktoprompt.com/)[）将公共 HTML 中的章节顺序、标题、项目符号和按钮标签提取到 AI 就绪的文本提示中，以及](/#tool)**optional full-page screenshot**；将其与您自己的“神圣与装饰”笔记配对。如果捕获失败，**text prompt still works**。"],
      },
      {
        heading: "在提示之前清点部分",
        paragraphs: ["从上到下浏览参考并标记范围：英雄、社交证明、功能网格、比较表、定价预告、常见问题解答、页脚 CTA。注意 **primary and secondary CTAs** 以及提取的 Markdown 中的确切按钮文本。"],
      },
      {
        heading: "编码工具理解的提示骨架",
        paragraphs: ["使用**stack and scope**打开：“Next.js，Tailwind，一页，无CMS，无身份验证。”接下来是**non-goals**：博客、文档搜索、国际化。"],
      },
      {
        heading: "英雄、证明和反对块",
        paragraphs: ["英雄部分带有**headline, subhead, primary CTA, and visual anchor**。在提示中，重申每个字符串并描述视觉锚点类型：产品屏幕截图、插图或抽象渐变，而不仅仅是“右侧的图像”。"],
      },
      {
        heading: "复制保真度与原始品牌",
        paragraphs: ["您可能想要**structure without plagiarizing copy**。说明该规则：“匹配部分顺序和组件类型；用我们的声音重写正文；保留占位符产品名称 Acme。”模型否则会粘贴竞争对手的句子。"],
      },
      {
        heading: "常见故障模式和修复",
        paragraphs: ["**Inflated scope**：该模型添加了注册流程和仪表板。在每次后续行动中重申单页范围，直到完成。"],
      },
      {
        heading: "性能和分析占位符",
        paragraphs: ["着陆重建通常需要 **analytics hooks** 和轻量级性能默认值。指定是在不连接供应商的情况下添加用于事件跟踪的数据属性，还是在 v1 中完全跳过分析。"],
      },
      {
        heading: "移交、审查和迭代",
        paragraphs: ["在浏览器中针对 **conversion map** 进行审查，而不是针对竞争对手的像素差异。检查焦点顺序、标题层次结构，以及是否可以在不滚动常见笔记本电脑视口的情况下访问主 CTA。"],
      },
    ],
    faq: [
      {
        question: "什么是登陆页面提示（或登陆页面重建提示）？",
        answer: "它是人工智能编码工具的结构化简介，映射转换部分、主要和次要 CTA、证明块和验收检查 - 通常从公共 URL 通过 LinkToPrompt 重建模式加上可选的全页屏幕截图开始。",
      },
      {
        question: "我应该对登陆页面使用重建模式还是设计模式？",
        answer: "重建部分结构和 CTA；颜色、字体和间距的设计。大多数重建项目都将两个输出合并到一个提示中。",
      },
      {
        question: "LinkToPrompt 是否提供登陆页面提示和屏幕截图？",
        answer: "是的。重建模式从公共 HTML 返回 AI 就绪文本提示，并且当捕获成功时，可选的全页屏幕截图会出现在其旁边。如果截图失败，文字提示仍然有效。",
      },
      {
        question: "LinkToPrompt可以提取定价表吗？",
        answer: "它提取可见的 HTML 文本。复杂的互动定价可能不完整；如果初始 HTML 稀疏，请手动粘贴表格行。",
      },
      {
        question: "如何提示 SEO 元数据？",
        answer: "在验收标准中询问标题、描述和标签。从提取的元标记（如果存在）中提取初始值。",
      },
      {
        question: "如果引用使用动画怎么办？",
        answer: "用文字描述运动（滚动时淡入、持续时间）或将动画推迟到静态布局通过后的第二次迭代。",
      },
      {
        question: "我需要组件库吗？",
        answer: "在堆栈行中声明一。未指定的提示通常默认为流行的 React 套件，这些套件可能与您的生产设置不匹配。",
      },
    ],
  },
  "rebuild-online-store-bolt-lovable": {
    title: "使用Bolt或Lovable重建在线商店（URL提示+屏幕截图）",
    description: "将任何公共商店或产品页面转换为 Bolt.new 或 Lovable AI 商店构建器提示以及可选的全页屏幕截图 - 然后使用模拟目录数据进行重建。",
    readingTime: "12 分钟",
    sections: [
      {
        heading: "简答：店铺页面网址→Bolt/Lovable提示+截图",
        paragraphs: ["要使用 **⟦B3⟧.new** 或 **⟦B1⟧** 重建 **online store** 或电子商务商店页面，请将公共产品、产品系列或店面 URL 粘贴到 [（或](https://www.linktoprompt.com/)[）。您将获得一个人工智能就绪的](/#tool)**text prompt**，可以冻结标签、部分顺序和产品卡提示，以及一个**optional full-page screenshot**。将两者粘贴到 Bolt 或 Lovable 作为您的商店建设者简介 - 不要依赖于纯粹的“克隆这家商店”聊天。"],
      },
      {
        heading: "商店重建提示必须捕捉到什么",
        paragraphs: ["当模型发明了通用的“三张产品卡+虚假推荐”布局时，人工智能构建者的店面就会失败。一个好的商店简介会命名您实际看到的**regions**：公告栏、标题/导航、英雄或类别横幅、产品网格（列和卡片字段）、过滤器/排序 UI（如果存在）、信任条、页脚链接和主要 CTA（“添加到购物车”、“商店系列”）。"],
      },
      {
        heading: "逐步：LinkToPrompt→Bolt或Lovable",
        paragraphs: ["**1. Pick a public shop URL.** 更喜欢营销店面、产品系列页面或产品页面，其中标题和价格出现在初始 HTML 中。仅限登录的购物车和繁重的 SPA 结帐通常会提取很少的内容 - 请参阅[。](/how-it-works)"],
      },
      {
        heading: "提示结构示例（Bolt.new / Lovable 商店构建器）",
        paragraphs: ["将 LinkToPrompt 导出调整为构建者可以执行的简短内容。当人们搜索 **bolt.new lovable ai shop builder prompt** 时，请使用此骨架："],
      },
      {
        heading: "店面演示的Bolt 与 Lovable",
        paragraphs: ["当提示读起来像产品简介时，**⟦B1⟧** 通常反应良好：屏幕名称、用户作业（“浏览集合并打开产品”）、字段和主要操作。前置堆栈和非目标，然后是 LinkToPrompt 主体。第一代之后，根据提示区分导航和价格字符串。"],
      },
      {
        heading: "电子商务页面的诚实限制",
        paragraphs: ["许多现代商店都使用 JavaScript 来构建产品网格。即使屏幕截图看起来完整，LinkToPrompt 也可能返回薄壳。发生这种情况时，请保留屏幕截图以进行布局，并手动将您可以看到的产品标题/价格粘贴到提示中，然后将其发送到Bolt或Lovable。"],
      },
      {
        heading: "相关工作流程",
        paragraphs: ["通用构建器粘贴路径：[。跨工具的 UI 克隆：](/blog/website-to-lovable-bolt-⟦B1⟧-prompt)[。 URL 基础知识：](/blog/clone-web-app-ui-with-ai)[。](/blog/turn-website-into-ai-prompt)"],
      },
    ],
    faq: [
      {
        question: "LinkToPrompt 可以从商店 URL 创建 Bolt.new 或 Lovable 商店构建器提示吗？",
        answer: "是的。粘贴公共商店、系列或产品 URL，选择“重建”，将目标设置为 Bolt 或 Lovable，然后复制 AI-ready markdown。可选的全页屏幕截图可以位于视觉基础提示旁边。",
      },
      {
        question: "我需要屏幕截图来重建Bolt或Lovable中的店面吗？",
        answer: "不会。文字提示是独立生成的。当捕获成功并且构建器接受图像时使用屏幕截图；如果失败，请继续执行文本提示并自己注意视觉间隙。",
      },
      {
        question: "这会重建我的整个电子商务后端吗？",
        answer: "不会。将第一遍范围限定到带有模拟目录数据的可见屏幕。实际支付、库存、税务和订单系统超出了 URL 提示 UI 简介的范围。",
      },
      {
        question: "如果提取的提示中产品网格为空怎么办？",
        answer: "许多商店使用客户端 JavaScript 呈现产品。首选产品标题出现在初始 HTML 中的 URL，或者在将其发送到 Bolt 或 Lovable 之前手动将可见产品行粘贴到提示中。",
      },
      {
        question: "可以克隆竞争对手的商店设计吗？",
        answer: "使用公共页面作为学习或原型设计参考，然后使用您自己的品牌、副本和图像进行重建。版权、商标和商业外观仍然适用。 LinkToPrompt 不会授予您获取的网站的权限。",
      },
      {
        question: "我从应用程序的哪里开始？",
        answer: "打开 linktopprompt.com 的主页工具，粘贴公共商店 URL，生成提示（和可选的屏幕截图），编辑 Markdown，然后粘贴到 Bolt 或 Lovable。",
      },
    ],
  },
  "redesign-website-with-ai-prompt": {
    title: "使用 AI 重新设计您的网站：旧 URL → 现代重建提示",
    description: "使用 AI 重新设计您的网站：将旧网站的公共 URL 粘贴到 LinkToPrompt 中，以获得 AI 就绪的重建/设计提示以及可选的全页屏幕截图，然后在 v0、Lovable、Bolt 或 Cursor 中进行现代化改造。",
    readingTime: "11 分钟",
    sections: [
      {
        heading: "简短回答：使用 AI 从您自己的 URL 重新设计您的网站",
        paragraphs: ["对于**redesign your website with AI**，将**own public URL**粘贴到[（或](https://www.linktoprompt.com/)[）。您将获得一个支持 AI 的](/#tool)**text prompt**，它可以捕捉当今的结构、文案和布局提示，以及一个 **optional full-page screenshot**。然后将两者粘贴到v0、Lovable、Bolt、Cursor或其他编码工具中，并要求**modern rebuild**——相同的信息架构、刷新的用户界面——而不是模糊的“让它看起来现代”。"],
      },
      {
        heading: "为什么聊天中冻结的提示胜过“重新设计此网站”",
        paragraphs: ["大多数模特无法在聊天过程中可靠地浏览您的实时网站。一个裸露的 URL 或“我的网站感觉过时了”会产生通用的英雄加三列模板和发明的统计数据。 LinkToPrompt 导出会冻结 **what exists today**（导航标签、部分顺序、按钮动词），因此重新设计提示可以说明要保留哪些内容以及要重新设计哪些内容。"],
      },
      {
        heading: "逐步：旧 URL → 现代重建提示 + 屏幕截图",
        paragraphs: ["**1. Pick the page to modernize.** 从主页或流量最高的登陆 URL 开始，其中重要副本出现在初始 HTML 中。"],
      },
      {
        heading: "重新设计的重建与设计模式",
        paragraphs: ["在任何视觉变化之前使用 **Rebuild** 锁定部分顺序和标签。当您想要*旧*站点的令牌库存时，请使用**Design**，以便您可以指示模型停用哪些令牌（例如，“用我们的新品牌蓝色替换主#…；保持标题层次结构”）。许多团队将两种导出合并为一个`redesign-spec.md`。"],
      },
      {
        heading: "工具特定注释：v0、Lovable、Bolt、Cursor",
        paragraphs: ["**⟦B0⟧:** 修剪您要先重新设计的带子；将新的设计标记放在顶部；附上屏幕截图；导出到您的存储库以进行响应式润色。"],
      },
      {
        heading: "在交付重新设计之前查看清单",
        paragraphs: ["确认**information architecture**：相同的主要导航工作和部分顺序，除非你故意切断一个带。确认**copy fidelity**您想要保留的定价、法律和 CTA。确认**no invented social proof**。"],
      },
    ],
    faq: [
      {
        question: "如何使用 LinkToPrompt 通过 AI 重新设计我的网站？",
        answer: "将公共页面 URL 粘贴到 LinkToPrompt，生成重建（和可选设计）提示以及可选的全页屏幕截图，编辑保留与替换摘要，然后粘贴到 v0、Lovable、Bolt 或 Cursor 并针对验收检查进行迭代。",
      },
      {
        question: "这和克隆别人的网站一样吗？",
        answer: "不会。此工作流程使您自己的公共页面现代化：保留您的产品信息和部分作业，刷新 UI。克隆第三方学习网站仍然需要注意商标和独特的设计。",
      },
      {
        question: "我需要截图来用人工智能重新设计吗？",
        answer: "不会。文本提示是自行生成的。全页屏幕截图有助于间距和视觉重量。如果捕获失败，请继续执行文本提示并自己记下视觉目标。",
      },
      {
        question: "我应该使用重建或设计模式进行重新设计吗？",
        answer: "首先重建以冻结结构和 CTA。设计有助于盘点您计划更换的旧令牌。许多团队将两者合并为一份重新设计概要。",
      },
      {
        question: "AI 可以根据我的 URL 重新设计大量 JavaScript 的 SPA 吗？",
        answer: "LinkToPrompt 读取公共 HTML 并且不完全执行页面 JavaScript，因此 SPA 可能会进行稀疏提取。首选更静态的公共 URL 或在提示前手动添加缺失的区域。",
      },
      {
        question: "LinkToPrompt 是否存储我的旧网站 URL 或重新设计提示？",
        answer: "不。没有帐户，也没有 URL、提示或屏幕截图的服务器端存储。如果您需要版本历史记录，请将摘要保存在您的存储库中。",
      },
    ],
  },
  "reverse-engineer-website-with-ai": {
    title: "使用 AI 对网站进行逆向工程（提示 + 屏幕截图）",
    description: "使用 AI 对任何公共网站进行逆向工程：将布局、组件和 CTA 解构为摘要，然后获得重建提示 + Cursor、v0 或 Claude 的可选全页屏幕截图。",
    readingTime: "12 分钟",
    sections: [
      {
        heading: "简短的回答：逆向工程结构，然后提示重建",
        paragraphs: ["对于 **reverse engineer a website with AI**，请将实时页面视为对 **analyze** 的引用，而不是要窃取的文件。将公共页面分为布局部分、组件层次结构、导航、版式/间距提示和 CTA；写下该细分；然后将其转换为 ChatGPT、Claude、Cursor、v0、Lovable、Bolt 的重建或设计提示或通用编码代理。"],
      },
      {
        heading: "“逆向工程网站设计”应该是什么意思",
        paragraphs: ["有用的逆向工程是**structural literacy**：哪些区域堆叠在页面上，哪些 UI 部分重复，导航和 CTA 如何引导注意力，以及什么类型/间距角色使层次结构可读。它不是撕毁资产、克隆徽标或发布相似的品牌。"],
      },
      {
        heading: "LinkToPrompt 模式的逐步说明",
        paragraphs: ["打开[，粘贴公共http(s) URL，然后选择与作业匹配的模式：](/#tool)"],
      },
      {
        heading: "复制粘贴：逆向工程分析提示模板",
        paragraphs: ["在聊天中使用此模板或将其另存为`reverse-engineer.md`。填充 LinkToPrompt 导出（以及可选屏幕截图）中的空白。保持标题稳定——模型比自由散文更可靠地遵循标题。"],
      },
      {
        heading: "从书面故障到重建提示",
        paragraphs: ["填充模板后，将 **written teardown** 与 **⟦B0⟧ export** 合并：在导出的部分顺序与实时页面匹配时保持其顺序，并在组件名称对堆栈更清晰时保留组件名称。"],
      },
      {
        heading: "尊重版权和商标",
        paragraphs: ["**learning and prototyping** 的逆向工程不同于复制品牌。版权、商标和商业外观仍然适用于独特的设计、徽标和营销文案。不要将其他公司的标志或令人困惑的相似用户界面当作您的。"],
      },
      {
        heading: "尝试在真实的 URL 上进行拆解",
        paragraphs: ["打开 [，粘贴公共参考 URL，运行](/#tool)**Page as context** 或 **Rebuild this web app**，在出现可选屏幕截图时下载该屏幕截图，并在向任何模型询问代码之前填写分析模板。提取基础知识：[。设计代币：](/blog/turn-website-into-ai-prompt)[。图片+文字：](/blog/copy-website-design-system-ai)[。规格清单：](/blog/screenshot-to-prompt-website-rebuild)[。 React + Tailwind 切换：](/blog/prompt-engineering-ai-coding-tools)[。代理切换：](/blog/url-to-tailwind-react-prompt)[、](/blog/clone-website-with-github-copilot)[。商店屏幕：](/blog/lovable-to-nextjs-prompt)[。](/blog/rebuild-online-store-bolt-lovable)"],
      },
    ],
    faq: [
      {
        question: "如何使用人工智能对网站进行逆向工程而不复制品牌？",
        answer: "将布局、组件、导航和 CTA 解构为书面摘要，然后使用您自己的名称、徽标、颜色和副本进行重建。使用结构和层次结构的参考，而不是用于发布第三方商标或相似的品牌。",
      },
      {
        question: "哪种LinkToPrompt模式最适合逆向工程？",
        answer: "使用页面作为书面拆解的上下文，当您需要编码工具的部分和组件结构时重新构建此 Web 应用程序，当您主要需要令牌和视觉层次结构时复制设计。自定义适用于一个重点分析问题。",
      },
      {
        question: "我是否需要整页屏幕截图来对页面进行逆向工程？",
        answer: "不需要。来自公共 HTML 的 AI 文本提示足以启动。可选的屏幕截图有助于间距、对齐和视觉重量。如果捕获失败，文本提示仍然有效 - 请您自己注意视觉未知。",
      },
      {
        question: "我可以用AI将网站解构为Cursor或v0的组件吗？",
        answer: "是的。从 LinkToPrompt 导出（或分析模板）填充组件层次结构，然后将该概要粘贴到 Cursor、v0、Lovable、Bolt、ChatGPT 或 Claude。首先要求结构，其次要求视觉润色。",
      },
      {
        question: "这适用于 JavaScript 较多的 Web 应用程序吗？",
        answer: "LinkToPrompt 读取公共 HTML 并且不完全运行页面 JavaScript，因此 SPA 可能会进行稀疏提取。首选公共营销或文档 URL，或者在分析模板中手动添加缺失的区域。",
      },
      {
        question: "是否允许对竞争对手的网站进行逆向工程？",
        answer: "研究公共页面以进行学习或原型设计很常见，但版权、商标和网站条款仍然适用。未经许可，请勿复制独特的品牌资产或发布令人困惑的相似产品 UI。",
      },
    ],
  },
  "screenshot-to-prompt-website-rebuild": {
    title: "屏幕截图提示：将整页捕获与 AI 文本配对",
    description: "屏幕截图提示：将全页网站捕获与ChatGPT、Claude、Cursor、v0、Lovable或Bolt中LinkToPrompt的AI文本导出配对——如果图像失败，提示仍然有效。",
    readingTime: "10 分钟",
    sections: [
      {
        heading: "文字提示和截图回答不同的问题",
        paragraphs: ["当您使用 AI 重建网站时，**text prompt** 会告诉模型页面内容及其结构。 **full-page screenshot** 显示了这些部分实际上如何组合在一起：间距、对齐、对比度和 HTML 摘要经常扁平化的视觉权重。"],
      },
      {
        heading: "LinkToPrompt 从 URL 生成什么",
        paragraphs: ["您粘贴一个**public http(s) URL**。 LinkToPrompt 获取页面 HTML（具有 SSRF 保护），提取有用信号，并使用 OpenAI 生成针对您的模式（重建、设计、上下文或自定义）和目标工具进行调整的精美提示。"],
      },
      {
        heading: "为什么两人单独击败其中一方",
        paragraphs: ["仅凭屏幕截图就可以迫使模型实现**OCR and guess**：按钮标签、标题层次结构和表单字段变成像素。模型经常发明间隔系统或错过重复的卡片图案。单独的文本提示在字符串和节顺序方面很强，但在密度、空白和“这个带感觉比那个更重”方面较弱。"],
      },
      {
        heading: "分步操作：提示 URL + 屏幕截图",
        paragraphs: ["打开[，粘贴公共参考URL，选择](/#tool)**Rebuild**（如果您主要需要令牌，则选择“设计”），选择您的目标工具，并启用可选的屏幕截图。产生。"],
      },
      {
        heading: "如何将两者附加到每个 AI 构建器中",
        paragraphs: ["**⟦B1⟧ and ⟦B3⟧:** 粘贴提示，然后将下载的屏幕截图上传或粘贴到同一条消息中。具有视觉功能的聊天使用图像进行布局，而文本则保持标签准确。当选择 ChatGPT 或 Claude 作为目标时，LinkToPrompt 会显示此提示。"],
      },
      {
        heading: "屏幕截图什么时候最有帮助，什么时候没有帮助",
        paragraphs: ["当页面**visually dense**时，屏幕截图会有所帮助：重叠的图层、不寻常的网格、紧凑的字体比例或提取仅部分捕获的品牌颜色。当公共 HTML 很薄但呈现的营销页面仍然绘制您可以在捕获中看到的清晰布局时，它们也会有所帮助。"],
      },
    ],
    faq: [
      {
        question: "LinkToPrompt 中的“截图提示”是什么意思？",
        answer: "这意味着使用全页屏幕截图以及从公共 URL 生成的文本提示。 LinkToPrompt 通过 OpenAI 从获取的 HTML 创建文本提示，并可以在其旁边显示可选的屏幕截图，供您下载并附加到 AI 构建器中。",
      },
      {
        question: "文字提示需要截图吗？",
        answer: "不会。文字提示是独立生成的。如果屏幕截图后端不可用或者您关闭该选项，您仍然会收到 AI 就绪提示。",
      },
      {
        question: "LinkToPrompt是否将截图发送给OpenAI？",
        answer: "不会。OpenAI 会处理提取的页面内容以生成文本提示。屏幕截图是通过单独的服务器代理捕获的，不会由 LinkToPrompt 发送到 OpenAI。",
      },
      {
        question: "我可以仅通过屏幕截图重建网站吗？",
        answer: "您可以尝试，但模型经常会误读标签并发明结构。将屏幕截图与 URL 提示文本导出配对可以提供更清晰的字符串、部分顺序和约束。",
      },
      {
        question: "我应该使用哪种模式进行网站屏幕截图以编码提示工作流程？",
        answer: "当您需要布局区域和编码工具的交互式提示时，请使用“重建”。当标记和视觉层次结构最重要时使用设计。许多人生成重建，然后在附加屏幕截图之前附加一个简短的设计摘录。",
      },
    ],
  },
  "turn-website-into-ai-prompt": {
    title: "网站提示：将任何网站变成 AI 提示 + 屏幕截图",
    description: "用于提示的网站/将网站转变为 AI 提示：粘贴结构化 Markdown 的公共 URL 以及可选的全页屏幕截图 - 适用于 ChatGPT、Claude、Cursor、v0 等。如果捕获失败，文本仍然有效。",
    readingTime: "11 分钟",
    sections: [
      {
        heading: "简短回答：将网站变成 AI 提示（URL → 提示）",
        paragraphs: ["这是**how to turn a website into an AI prompt**：将公共 URL 粘贴到[（或](https://www.linktoprompt.com/)[）。](/#tool)**website to prompt** / **URL to prompt** 步骤会生成结构化的、人工智能就绪的降价（标题、部分、CTA 和布局提示），因此您可以重建或分析页面，而无需转储原始 HTML。选择模式和目标工具，然后复制提示。您还会在文本旁边看到一个**optional full-page screenshot**；如果捕获失败，则**text prompt still works**。"],
      },
      {
        heading: "LinkToPrompt 读什么（以及不读什么）",
        paragraphs: ["LinkToPrompt 通过 HTTP 获取 **publicly available HTML**。它解析文档结构（标题、段落、链接、带有替代文本的图像和常见元标记），并总结设计信号，例如出现在 CSS 或内联样式中的主色和字体系列。"],
      },
      {
        heading: "一步一步：从 URL 到可用的克隆提示",
        paragraphs: ["从 **goal** 开始，而不是 URL。重建整个产品需要重建模式和像Cursor这样的面向编码的目标。向ChatGPT解释销售简介的页面需要上下文模式。复制外观需要设计模式。该工具会根据该意图定制输出中的章节标题和说明。"],
      },
      {
        heading: "选择模式和目标工具",
        paragraphs: ["**Rebuild** 强调布局区域、组件边界和交互元素，以便代理可以重新创建工作界面。 **Design** 强调设计系统工作的标记——颜色、字体比例、间距——和视觉层次结构；参见[。](/blog/copy-website-design-system-ai)**Context** 将页面扁平化为适合分析、总结或ChatGPT 和Claude 中的产品问题的可读叙述——在[中有更详细的介绍。](/blog/website-to-prompt-chatgpt-claude)**Custom** 让您可以使用自己的指令线进行驾驶。"],
      },
      {
        heading: "点击发送之前进行质量检查",
        paragraphs: ["验证**critical strings**：产品名称、定价、法律免责声明和 CTA 措辞。提取可能会丢失图像或画布元素内的文本；手动替换它们。"],
      },
      {
        heading: "何时重新生成与手动编辑",
        paragraphs: ["当您更改模式或目标工具时重新生成 - 重写提示顶部的框架段落。当结构正确但有一些事实错误时进行手工编辑；这更快并保持模型已经看到的稳定的截面边界。"],
      },
      {
        heading: "更多指南",
        paragraphs: ["提取后需要可重复使用的骨架吗？参见[。想要产品规格简介？参见](/blog/web-app-clone-prompt-template)[。更喜欢在编码之前拆解结构？参见](/blog/website-to-prd-prompt)[。将 Lovable/Bolt/v0 预览转换为 Next.js？参见](/blog/reverse-engineer-website-with-ai)[。使您自己的网站现代化？参见](/blog/lovable-to-nextjs-prompt)[。重建商店页面？参见](/blog/redesign-website-with-ai-prompt)[。只有一个 UI 频段？参见](/blog/rebuild-online-store-bolt-lovable)[。](/blog/copy-ui-section-from-website-ai)"],
      },
    ],
    faq: [
      {
        question: "如何将网站变成人工智能提示？",
        answer: "将公共 URL 粘贴到LinkToPrompt，选择模式和目标工具，然后复制结构化 Markdown。该网站提示/URL 提示步骤会生成标题、CTA、布局提示和复制信号，以及文本旁边可选的全页屏幕截图。",
      },
      {
        question: "什么是网站到提示或 URL 到提示工作流程？",
        answer: "您粘贴公共页面 URL，LinkToPrompt 获取 HTML 并生成 AI 就绪的 Markdown（以及可选的全页屏幕截图）。然后，您将冻结的摘要粘贴到 ChatGPT、Claude、Cursor 或其他工具中，而不是希望模型可以浏览实时链接。",
      },
      {
        question: "LinkToPrompt有克隆提示和截图吗？",
        answer: "是的。每次运行都会从公共 HTML 生成人工智能就绪的文本提示。全页屏幕截图是可选的，捕获成功时会显示​​在提示旁边。如果屏幕截图失败，文本克隆提示仍然有效。",
      },
      {
        question: "LinkToPrompt 可以访问登录后的页面吗？",
        answer: "不。它仅检索公共 HTML。如果内容仅在登录后出现，请手动导出您需要的内容或使用公共暂存 URL。",
      },
      {
        question: "它在页面上运行 JavaScript 吗？",
        answer: "不。它解析初始 HTML 响应。客户端呈现的网站可能需要您提供不同的公共 URL 或额外注释。",
      },
      {
        question: "我的网址保存在你们的服务器上吗？",
        answer: "LinkToPrompt 的设计目的是不存储提交的 URL 或生成的提示文本以供以后检索。像对待任何敏感草稿一样对待输出并将其存储在您喜欢的位置。",
      },
      {
        question: "我应该先使用哪种模式？",
        answer: "使用 Context 探索未知页面，使用 Design 进行视觉提取，并在需要类似代码的结构时使用 Rebuild。您可以切换模式并比较输出。",
      },
      {
        question: "我可以将提示用于商业用途吗？",
        answer: "该提示描述了第三方网站的公共内容。尊重您引用的网站的商标、版权和使用条款； LinkToPrompt 不授予复制该网站的权利。",
      },
    ],
  },
  "url-to-tailwind-react-prompt": {
    title: "React 的网站 URL 和 Tailwind 代码（AI 提示 + 截图）",
    description: "将任何公共网站 URL 转换为 React / Next.js + Tailwind CSS，并带有 AI 就绪提示和可选的全页屏幕截图，然后粘贴到 Cursor、v0、Lovable、Bolt、ChatGPT 或 Claude。",
    readingTime: "11 分钟",
    sections: [
      {
        heading: "简短回答：URL→React + Tailwind提示（+屏幕截图）",
        paragraphs: ["要使用 AI 转换 **public website URL into React / ⟦B7⟧ + ⟦B8⟧ CSS**，请将 URL 粘贴到 [（或](https://www.linktoprompt.com/)[）。您将获得一个 AI 就绪的](/#tool)**text prompt**，它可以冻结来自公共 HTML 的结构、标签和布局提示，以及一个 **optional full-page screenshot**。将两者粘贴到 Cursor、v0、Lovable、Bolt、ChatGPT 或 Claude 中，并要求进行 **React + ⟦B9⟧** 重建（组件、实用程序类和模拟数据），而不是模糊的“在 Tailwind 中进行此操作”。"],
      },
      {
        heading: "为什么“将此 URL 转换为 Tailwind”在没有冻结摘要的情况下会失败",
        paragraphs: ["大多数编码工具无法在聊天过程中可靠地抓取实时页面。一个裸露的 URL 或“将此站点转换为 React + Tailwind”会生成通用卡片网格、发明的统计数据和忽略引用层次结构的类名称。 LinkToPrompt 导出会冻结 **what the public HTML actually shows**（导航标签、部分顺序、按钮动词），因此您的堆栈行（“Next.js App Router、TypeScript、Tailwind CSS”）有一些具体的内容可以映射到。"],
      },
      {
        heading: "一步一步：公共 URL → React + Tailwind 提示 + 截图",
        paragraphs: ["**1. Pick one public screen.** 首选营销、文档或登陆 URL，其中标题和 CTA 出现在初始 HTML 中。客户端渲染的重型 shell 可能会提取得很薄。"],
      },
      {
        heading: "React + Tailwind 的重建与设计模式",
        paragraphs: ["**Rebuild** 锁定节顺序、嵌套区域和 CTA 字符串 - 当您将每个带区映射到 React 组件时，这是理想的选择。 **Design** 库存颜色、字体角色、半径和间距节奏 - 当您在编码 UI 之前定义 Tailwind 主题标记或 `@theme` 变量时，这是理想的选择。"],
      },
      {
        heading: "将每个工具中的文本提示与屏幕截图配对",
        paragraphs: ["**⟦B0⟧:** 保存 `references/page-spec.md` 和 `references/page.png`，@-提及两者，需要 Tailwind 实用程序类（或令牌类）和命名组件。根据提示标签进行验收检查。"],
      },
      {
        heading: "交付重建之前的注意事项",
        paragraphs: ["提取是**public HTML only**——SPA 和经过身份验证的应用程序可能会产生薄摘要；手动添加缺失区域。在任何公共部署之前始终**replace third-party copy and branding**。 **screenshot is optional**；永远不会在捕获失败时阻塞。"],
      },
    ],
    faq: [
      {
        question: "如何使用 AI 将网站 URL 转换为 React 和 Tailwind？",
        answer: "将公共 URL 粘贴到 LinkToPrompt，生成重建和/或设计提示以及可选的全页屏幕截图，在前面添加 Next.js + Tailwind 堆栈和文件边界，然后粘贴到 Cursor、v0、Lovable、Bolt、ChatGPT 或Claude 并根据标签清单进行迭代。",
      },
      {
        question: "我应该对 Tailwind 代码使用重建还是复制设计？",
        answer: "使用“重建”来调整部分顺序、组件和 CTA。使用复制设计的颜色、类型角色和间距，您将映射到 Tailwind 主题标记。许多团队将两者合并到一个参考文件中。",
      },
      {
        question: "我需要全页截图来生成 React + Tailwind 代码吗？",
        answer: "不会。文本提示是根据公共 HTML 自行生成的。可选的屏幕截图有助于间距和视觉重量。如果捕获失败，请按照文本提示继续。",
      },
      {
        question: "这适用于 JavaScript 较多的 SPA 吗？",
        answer: "LinkToPrompt 读取公共 HTML 并且不完全执行页面 JavaScript，因此 SPA 可能会进行稀疏提取。首选更静态的公共 URL 或在提示前手动添加缺失的区域。",
      },
      {
        question: "我可以发送带有参考站点品牌的重建 UI 吗？",
        answer: "不需要。将工作流程用于您自己的项目或学习的结构和层次结构。除非获得许可，否则请更换徽标、商标和独特的品牌资产。",
      },
    ],
  },
  "web-app-clone-prompt-template": {
    title: "Web 应用程序克隆提示：复制粘贴模板以克隆任何网站",
    description: "可重用的 Web 应用程序克隆提示模板 — 目标、布局、组件、令牌、堆栈、约束 — 以及如何使用 LinkToPrompt 从 URL 填充它。",
    readingTime: "12 分钟",
    sections: [
      {
        heading: "“克隆提示”实际上是什么",
        paragraphs: ["**clone prompt** 是一个结构化简报，告诉人工智能编码工具要重建什么：目标、页面或部分、布局、组件、设计令牌、交互、技术堆栈和硬约束。如果没有这个框架，“克隆这个网络应用程序”通常会产生一个通用的仪表板——错误的标签、发明的指标和紫卡默认值。"],
      },
      {
        heading: "复制粘贴：Web 应用程序克隆提示模板",
        paragraphs: ["按顺序使用这些 **exact headings** 创建一个 `clone-prompt.md`（或粘贴到聊天中）。将每个标题下的指南替换为参考页面中的具体信息。模型比自由散文更可靠地遵循稳定的标题。"],
      },
      {
        heading: "使用 LinkToPrompt 填充真实页面的模板",
        paragraphs: ["打开[。将](/#tool)**public http(s) URL** 粘贴到重要副本出现在初始 HTML 中的位置 - 营销页面和文档通常比繁重的仅限客户端的 shell 更好地提取。"],
      },
      {
        heading: "调整每个工具的填充模板",
        paragraphs: ["**⟦B0⟧:** 前置文件边界（`app/page.tsx`、`components/…`、`lib/mock-data.ts`）。要求制定一个简短的计划，然后实施。 @-提及`clone-prompt.md`并在聊天接受图像时附上屏幕截图。更喜欢引用模板标题的手术后续行动。详细信息：[。](/blog/clone-website-with-cursor)"],
      },
      {
        heading: "版权和商标：重建您自己的设计",
        paragraphs: ["克隆提示是一个 **learning and prototyping** 帮助。版权、商标和商业外观仍然适用于独特的设计、徽标、副本和品牌资产。请勿将其他公司的标志、逐字逐句的营销或令人困惑的相似产品 UI 当作您的产品来使用。"],
      },
      {
        heading: "在构建器中点击“生成”之前的快速清单",
        paragraphs: ["确认模板的 **Goal** 名称一屏。确认**Pages / sections**按顺序匹配已清理的LinkToPrompt导出。确认**Constraints**禁止发明社会证明。确认技术堆栈与您将打开的存储库匹配。"],
      },
    ],
    faq: [
      {
        question: "什么是 Web 应用程序克隆提示？",
        answer: "它是一个结构化的概要——目标、部分、布局、组件、设计令牌、交互、堆栈和约束——人工智能编码工具可以遵循它来重建屏幕。可重复使用的模板使这些标题在项目之间保持一致。",
      },
      {
        question: "如何填写实时网站的克隆提示？",
        answer: "将公共 URL 粘贴到 LinkToPrompt，使用重建（以及可选的设计）模式，编辑导出，然后将部分和标记映射到模板中。添加您自己的目标、堆栈和非目标。下载可选的全页屏幕截图以供视觉参考。",
      },
      {
        question: "一定要截图成功吗？",
        answer: "不会。即使屏幕截图不可用，LinkToPrompt也会生成文本提示。继续编辑文本并自己注意视觉间隙。",
      },
      {
        question: "我可以在 Cursor、v0、Lovable 和 Bolt 中使用相同的克隆提示吗？",
        answer: "是的。保留与事实来源相同的填充模板。调整序言：Cursor的文件路径、v0的修剪带、Lovable和Bolt的产品/屏幕语言。",
      },
      {
        question: "克隆另一个 Web 应用程序的 UI 是否合法？",
        answer: "公共页面可以为学习和私人原型提供信息，但版权、商标和商业外观仍然适用。使用您自己的品牌进行重建，除非获得许可，否则请勿冒充其他公司的身份。",
      },
    ],
  },
  "website-to-lovable-bolt-v0-prompt": {
    title: "网站到Lovable、Bolt.new 或v0 提示（+ 屏幕截图）",
    description: "将任何公共网站 URL 转换为 Lovable、Bolt.new 或 v0 提示以及可选的全页屏幕截图 - 适用于应用程序 shell、登陆和商店页面的 AI 就绪标记。",
    readingTime: "11 分钟",
    sections: [
      {
        heading: "简答：网站网址 → Lovable / Bolt.new / v0 提示+截图",
        paragraphs: ["**website to ⟦B2⟧**、**⟦B3⟧.new** 或 **⟦B1⟧** 提示以相同方式启动：将公共 URL 粘贴到 [（或](https://www.linktoprompt.com/)[），选择](/#tool)**Rebuild**（或 **Design**），设置目标工具，然后复制 AI-ready markdown 和 **optional full-page screenshot**。将其用于登陆、应用程序外壳、仪表板或商店页面，而不仅仅是店面。一行“克隆这个 SaaS 登陆页面”的询问让构建者猜测标签和部分顺序；冻结的**website-to-prompt**摘要锁定了公共 HTML 实际显示的内容。"],
      },
      {
        heading: "第 1 步：生成提示（和可选的屏幕截图）",
        paragraphs: ["打开[。将](/#tool)**public http(s) URL** 粘贴到初始 HTML 中出现的重要副本和布局中 — 营销页面和文档通常比大量客户端渲染的 shell 效果更好。"],
      },
      {
        heading: "步骤2：将内容粘贴到Lovable",
        paragraphs: ["在Lovable的聊天中，将**edited ⟦B0⟧ export**粘贴为第一条消息。以一行目标为主导：“用模拟数据将这个单一屏幕重建为演示；无需身份验证。”然后粘贴完整的 Markdown 块。"],
      },
      {
        heading: "步骤3：将内容粘贴到Bolt",
        paragraphs: ["当提示读起来像 **product brief** 一样时，Bolt 效果很好：屏幕名称、用户目标、字段和主要操作。保留 LinkToPrompt 重建主体，然后添加两行短行：您想要的堆栈和明确的非目标（无付款、无实时 API、仅模拟行）。"],
      },
      {
        heading: "第4步：将内容粘贴到v0",
        paragraphs: ["v0 往往会在 **component-sized** 提示上发光。将 LinkToPrompt 导出修剪到您首先关心的区域（英雄、功能网格、定价条），而不是将长的多页转储转储到一条消息中。"],
      },
      {
        heading: "构建者遵循的示例提示结构",
        paragraphs: ["在粘贴到 Lovable、Bolt 或 v0 之前，请将 LinkToPrompt 导出调整为构建器可以执行的简短摘要。一个可靠的骨架看起来像这样："],
      },
      {
        heading: "在不丢失参考的情况下进行迭代的技巧",
        paragraphs: ["将清理后的 Markdown 保存在文件中 (`reference.md`)，以便每个后续内容都引用相同的事实来源。当构建器发生偏差时，仅粘贴不匹配的部分，而不是再次粘贴整个文档，并引用接受标准：“主 CTA 标签与提示匹配”、“侧边栏在重建部分中列出了五个项目”。"],
      },
      {
        heading: "相关工作流程",
        paragraphs: ["专用构建器路径：[、](/blog/clone-website-with-lovable)[。建立店面或产品网格？参见](/blog/clone-website-with-⟦B3⟧)[。而是建立一个本地代理？请参阅](/blog/rebuild-online-store-bolt-lovable)[、](/blog/clone-website-with-cursor)[、](/blog/clone-website-with-github-copilot)[、](/blog/clone-website-with-claude-code)[或](/blog/clone-website-with-windsurf-replit-agent)[。将Lovable/Bolt/v0应用程序导出到Next.js应用程序路由器？参见](/blog/clone-website-with-gemini)[。](/blog/lovable-to-nextjs-prompt)"],
      },
    ],
    faq: [
      {
        question: "LinkToPrompt 可以从网站生成 Bolt.new 或 Lovable AI 构建器提示吗？",
        answer: "是的。粘贴公共 URL，将目标工具设置为 Lovable、Bolt 或 v0，然后复制 AI-ready markdown（加上可选的全页屏幕截图）。相同的清理文本粘贴到三个构建器中的任何一个中。",
      },
      {
        question: "这是Bolt.new / Lovable AI 商店构建器提示吗？",
        answer: "可以的。在公共商店、产品系列或产品 URL 上使用重建模式，然后将模拟产品粘贴到 Bolt 或 Lovable 中，并且不进行实时结帐。有关以商店为中心的清单，请参阅本文中链接的在线商店指南。",
      },
      {
        question: "我需要 Lovable、Bolt 或 v0 的屏幕截图吗？",
        answer: "不会。文本提示是自行生成的。全页屏幕截图是可选的视觉基础。如果屏幕截图不可用，请继续执行文本提示并自行记下任何视觉上的未知情况。",
      },
      {
        question: "如何将 Lovable.dev 应用程序转换为 Next.js 转换提示？",
        answer: "从公共 Lovable 预览 URL 生成重建提示，然后按照 Lovable.dev 到 Next.js 指南进行操作：将该简报粘贴到 Cursor 或其他代理中，并请求 App Router 脚手架。",
      },
      {
        question: "我应该对这些工具使用重建或设计模式吗？",
        answer: "当您需要部分结构、CTA 和组件区域时，请使用“重建”。当您主要需要颜色、类型和间距时，请使用设计。许多工作流程首先运行“重建”，然后粘贴令牌的简短设计摘录。",
      },
      {
        question: "Lovable、Bolt 或 v0 会为我获取实时网站吗？",
        answer: "不要依赖于此。粘贴 LinkToPrompt 标记（并在可能的情况下附上屏幕截图），以便构建器拥有冻结的页面形状的摘要，而不是裸露的 URL。",
      },
      {
        question: "我可以将此工作流程用于商店或店面页面吗？",
        answer: "对于单个公开产品列表、产品系列或商店登陆页面（其中副本显示在 HTML 中）是。将第一遍范围限制在一个屏幕上，使用提示中的模拟产品和价格，并跳过实时结帐。请参阅专门的在线商店指南，了解 Bolt 和 Lovable 商店提示。",
      },
      {
        question: "这与克隆竞争对手的像素完美一样吗？",
        answer: "不会。工作流程为使用您自己的产品标识进行重建提供了规范帮助。版权、商标和商业外观仍然适用于独特的设计。除非您获得许可，否则请使用参考资料进行学习和原型设计。",
      },
      {
        question: "如果 Bolt.new 或 Lovable 发明推荐或指标怎么办？",
        answer: "回复清单：删除LinkToPrompt文本中没有的任何统计数据、奖励或引言。更喜欢“匹配提示字符串”而不是“使其更具说服力”。",
      },
    ],
  },
  "website-to-prd-prompt": {
    title: "PRD 网站：AI 构建者的产品规格提示",
    description: "网站到 PRD：将任何公共 Web 应用程序 URL 转换为产品规格提示以及可选的屏幕截图 - AI 构建者的故事、要求和接受标准。",
    readingTime: "12 分钟",
    sections: [
      {
        heading: "简短回答：从公共 URL 到 PRD 的网站",
        paragraphs: ["在要求 AI 构建者编写代码之前，**website to PRD** 工作流程会将公共 Web 应用程序或营销 URL 转换为 **product-spec prompt**（问题陈述、用户、待完成的工作、屏幕要求、数据字段和验收标准）。将 URL 粘贴到 [（或](https://www.linktoprompt.com/)[）中，生成 AI 就绪文本提示和](/#tool)**optional full-page screenshot**，然后将导出重塑为构建器可以执行的 PRD。如果捕获失败，**text prompt still works**。"],
      },
      {
        heading: "当 PRD 提示击败重建提示时",
        paragraphs: ["当实时页面是“产品用途”的参考，而不是必须逐像素匹配的设计时，请使用**product-spec prompt**。典型案例：将竞争性拆解纳入您自己的路线图，将竞争对手的营销网站变成积压的故事，或者在选择堆栈之前向人工智能构建者进行简报。"],
      },
      {
        heading: "第 1 步：生成页面简介（+ 可选屏幕截图）",
        paragraphs: ["打开[。粘贴一个](/#tool)**public http(s) URL**。当您需要区域、CTA 和类似字段的标签时，请选择 **Rebuild**；当您主要需要可读的叙述进行研究时，请选择**Context**。将目标工具设置为您接下来要介绍的构建器（Cursor、Lovable、Bolt、v0、ChatGPT、Claude 或通用）。"],
      },
      {
        heading: "第 2 步：将导出重塑为 PRD 骨架",
        paragraphs: ["将LinkToPrompt部分保留为**evidence**，然后将文档顶部重写为产品规格。一个可靠的骨架看起来像这样："],
      },
      {
        heading: "第 3 步：编写 AI 构建者可以执行的要求",
        paragraphs: ["将可见 UI 转换为 **testable requirements**，而不是振动。 “主要 CTA 开始试用”变为“主要按钮标签与参考字符串匹配；单击打开 `/signup` 存根并模拟成功”。表单变成字段列表：名称、类型、必填、验证提示。"],
      },
      {
        heading: "PRD 提示块示例（从导出中填写）",
        paragraphs: ["清理后，在前面添加一个短块，如下所示，然后将 LinkToPrompt 正文粘贴到 `## Reference page extraction` 标题下："],
      },
      {
        heading: "在交给人工智能构建者之前检查清单",
        paragraphs: ["确认每条验收线都映射到清洁提取中的某些内容或您自己的产品声音，而不是猜测的竞争对手指标。确认非目标出现两次：一次在 PRD 标头中，一次在发送给构建器的第一条聊天消息中。"],
      },
      {
        heading: "相关工作流程",
        paragraphs: ["提取概述：[。结构拆解：](/blog/turn-website-into-ai-prompt)[。 UI克隆路径：](/blog/reverse-engineer-website-with-ai)[、](/blog/clone-web-app-ui-with-ai)[、](/blog/clone-website-with-cursor)[、](/blog/clone-website-with-github-copilot)[、](/blog/clone-website-with-claude-code)[、](/blog/clone-website-with-windsurf-replit-agent)[。](/blog/clone-website-with-gemini)"],
      },
    ],
    faq: [
      {
        question: "“网站至珠三角”是什么意思？",
        answer: "这意味着将公共网站或 Web 应用程序 URL 转换为产品需求式提示（用户、范围、要求和验收标准），以便 AI 构建者可以实现您的产品，而不是仅根据裸露的 URL 或屏幕截图进行猜测。",
      },
      {
        question: "PRD 提示与重建提示有何不同？",
        answer: "重建提示强调用于克隆屏幕的布局区域、标签和视觉层次结构。 PRD 提示强调产品意图、范围和可测试需求。您经常从相同的 LinkToPrompt 导出开始并重写文档的顶部。",
      },
      {
        question: "LinkToPrompt会自动输出完成的PRD吗？",
        answer: "不会。它会根据公共 HTML 生成 AI 就绪的页面简介以及可选的全页屏幕截图。在将其交给建筑商之前，您可以将简报重新调整为 PRD 部分和验收标准。",
      },
      {
        question: "我是否需要网站到 PRD 工作流程的屏幕截图？",
        answer: "不需要。文字提示足以起草需求。当您需要空间和层次结构的视觉基础时，请附上可选的屏幕截图。如果捕获失败，请按照文本提示继续。",
      },
      {
        question: "PRD 应该使用哪种 LinkToPrompt 模式？",
        answer: "当 CTA、表单和部分结构对需求很重要时，请使用重建。当您主要需要可读的页面叙述进行研究时，请使用上下文。许多团队运行一次重建，然后编辑导出到 PRD 标题。",
      },
      {
        question: "我可以将其用于经过身份验证的产品仪表板吗？",
        answer: "LinkToPrompt 仅获取公共 HTML。对于仅登录的应用程序，请使用公共营销或文档 URL，或自行将缺失的区域粘贴到 PRD 中。",
      },
      {
        question: "人工智能会在 PRD 中发明指标或评价吗？",
        answer: "除非你禁止，否则可能会发生。声明统计数据、奖项和引言必须来自经过清理的参考资料或您自己批准的副本，并删除审核期间发明的任何内容。",
      },
    ],
  },
  "website-to-prompt-chatgpt-claude": {
    title: "网站到ChatGPT/Claude提示+截图",
    description: "粘贴 ChatGPT/Claude 就绪上下文提示的公共 URL 以及可选的全页屏幕截图。免费，无需帐户——即使捕获失败，文本也能正常工作。",
    readingTime: "10 分钟",
    sections: [
      {
        heading: "简短回答：网站提示ChatGPT和Claude",
        paragraphs: ["ChatGPT 和 Claude 的 **Website to prompt** 意味着将公共网页转换为可读的 Markdown（标题、正文、列表和元数据），然后将 **URL to prompt** 块粘贴为上下文。 LinkToPrompt 在文本旁边还提供了 **optional full-page screenshot**。裸链接只是一个字符串；大多数聊天不会为您获取页面。在**Context**模式下使用[或](https://www.linktoprompt.com/)[即可免费生成该文档，无需帐户。如果屏幕截图不可用，则](/#tool)**text prompt still works**。"],
      },
      {
        heading: "HTML 提取的诚实限制",
        paragraphs: ["LinkToPrompt 读取可公开访问的 HTML。它不会让您登录到站点，不会执行完整的客户端渲染，也不会在服务器上保留您的 URL 或输出以供以后查找。这些限制可以保护隐私，但意味着您必须明智地选择 URL。"],
      },
      {
        heading: "在 ChatGPT 中构造消息",
        paragraphs: ["把**instructions first**，上下文放在第二位。开场白示例：“仅使用下面的页面上下文。回答时引用部分标题。如果缺少信息，请说明。”然后粘贴 LinkToPrompt 上下文输出。"],
      },
      {
        heading: "在 Claude 中构造消息",
        paragraphs: ["Claude 可以很好地处理大型上下文窗口，**trim boilerplate** 页脚和重复导航可以保存内容标记。保持指令块简短且命令式。"],
      },
      {
        heading: "代币预算和分块策略",
        paragraphs: ["即使在大窗口模型中，长策略页面和文档中心也可能超出舒适的上下文大小。 **Chunk by heading**：为每条消息粘贴一个 H2 子树，并在第一条消息中保存共享指令前导码。"],
      },
      {
        heading: "运行良好的用例",
        paragraphs: ["**Competitive teardowns**：提取竞争对手的定位页面，询问差异化角度，而无需发明他们的路线图。 **Support deflection**：将公共常见问题解答转换为保留链接的客户电子邮件模板。 **Policy review**：总结术语部分；在没有法律建议的情况下标记模棱两可的语言。"],
      },
      {
        heading: "安全、隐私和合规副本",
        paragraphs: ["公共 HTML 仍然可以包含电子邮件、员工姓名或注释和元数据中的内部路径。如果您的政策要求，请在发送给第三方聊天提供商之前浏览降价并进行编辑。"],
      },
      {
        heading: "从上下文聊天到行动",
        paragraphs: ["聊天分析完成后，将结论放入**build prompts**。登陆刷新可能会在上下文中开始，然后转到[的重建模式。](/blog/rebuild-landing-page-prompt)"],
      },
    ],
    faq: [
      {
        question: "如果我只粘贴链接，ChatGPT会浏览URL吗？",
        answer: "在大多数工作流程中，裸露 URL 不能替代页面内容。粘贴提取的降价或启用浏览（如果您的计划支持），然后确认实际检索到的内容。",
      },
      {
        question: "LinkToPrompt是否同时给出提示和截图？",
        answer: "是的。每次运行都会从公共 HTML 生成人工智能就绪的文本提示。全页屏幕截图是可选的，捕获成功时会显示​​在提示旁边。如果截图失败，文本提示对于ChatGPT或Claude仍然有效。",
      },
      {
        question: "上下文模式与重建模式有什么不同吗？",
        answer: "是的。上下文模式优化了聊天中的阅读和分析。重建模式强调编码代理的布局和组件。",
      },
      {
        question: "我可以在一个聊天中合并多个页面吗？",
        answer: "每个 URL 生成一个提示，标记每个块，并指示模型将源分开。仅在每页注释存在后才合并摘要。",
      },
      {
        question: "Claude会记住新项目中的页面吗？",
        answer: "否。重新粘贴上下文或将其存储在您上传每个会话的文件中。",
      },
      {
        question: "如何减少令牌使用？",
        answer: "从 Markdown 中删除导航、Cookie 横幅和评论部分。在粘贴之前总结重复的博客档案。",
      },
    ],
  },
};

export default translations;
