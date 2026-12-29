import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "ما هو LinkToPrompt؟ أداة مجانية من رابط إلى مطالبة",
  description:
    "LinkToPrompt (link to prompt)—يُبحث عنه غالبًا كـ «link my prompt» أو LinkMyPrompt—يحوّل أي URL عام إلى مطالبة ذكاء اصطناعي + لقطة شاشة كاملة للصفحة اختيارية. مجانًا.",
  readingTime: "9 دقيقة",
  sections: [
    {
      heading:
        "ملخص سريع: LinkToPrompt مولّد مجاني من رابط إلى مطالبة (URL → مطالبة ذكاء اصطناعي + لقطة شاشة)",
      paragraphs: [
        "**ملخص سريع —** **LinkToPrompt** (انطقه **link to prompt**) أداة ويب مجانية على [linktoprompt.com](https://www.linktoprompt.com/en): الصق أي **URL عام http(s)**، اختر الوضع والأداة المستهدفة، واحصل على **مطالبة نصية جاهزة للذكاء الاصطناعي** مع **لقطة شاشة كاملة للصفحة اختيارية**. بلا تسجيل دخول. إذا فشل الالتقاط، **المطالبة النصية ما زالت تعمل**. يكتب بعض الناس في البحث **«link my prompt»** أو **LinkMyPrompt**—هذا المنتج هو **LinkToPrompt / link to prompt**، وليس تطبيقًا منفصلًا باسم «link my prompt».",
        "افتح الأداة على [LinkToPrompt](https://www.linktoprompt.com/en) أو [/#tool](/#tool). جولة المنتج: [كيف يعمل](/how-it-works). أول دليل سير عمل: [تحويل موقع ويب إلى مطالبة ذكاء اصطناعي](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "ما هو LinkToPrompt بكلمات بسيطة؟",
      paragraphs: [
        "يحوّل LinkToPrompt **رابط موقع عام** إلى مخرجَين يمكنك نقلهما إلى ChatGPT أو Claude أو Cursor أو Gemini أو GitHub Copilot أو Claude Code أو Windsurf أو Replit Agent أو v0 أو Lovable أو Bolt أو أداة مشابهة:",
        "1) **مطالبة نصية منظمة** مبنية على HTML المتاح علنًا (غالبًا مع إشارات شبيهة بنظام التصميم مثل الألوان والخط والتلميحات التخطيطية عند ظهورها في الصفحة)، و2) **لقطة شاشة كاملة للصفحة اختيارية** تُعرض بجانب المطالبة للتنزيل عند نجاح الالتقاط.",
        "لقطة الشاشة اختيارية. توليد المطالبة النصية لا يعتمد على نجاح اللقطة. **لا** يرسل LinkToPrompt لقطات الشاشة إلى OpenAI؛ تعالج OpenAI محتوى HTML المستخرج لتشكيل المطالبة النصية.",
      ],
      bullets: [
        "مجاني الاستخدام؛ لا حاجة لحساب",
        "الأوضاع: إعادة بناء هذا التطبيق الويب | نسخ التصميم | الصفحة كسياق | مخصص",
        "الأدوات المستهدفة تشمل ChatGPT وClaude وCursor وv0 وLovable وBolt والعام",
        "يمكن أن تطابق لغة الإخراج لغات واجهة الموقع (12 لغة)",
      ],
    },
    {
      heading: "هل «link my prompt» أو LinkMyPrompt هو نفس المنتج؟",
      paragraphs: [
        "استعلامات مثل **«link my prompt»** و**LinkMyPrompt** غالبًا تقود قرب LinkToPrompt لأن العلامة تبدو متشابهة عند النطق أو الخطأ في الكتابة. اسم المنتج **LinkToPrompt** (النطاق: linktoprompt.com)—حرفيًا **رابط → مطالبة**: تلصق رابطًا، تحصل على مطالبة.",
        "لا توجد ميزة منفصلة في LinkToPrompt باسم «link my prompt». إن كنت تقصد هذه الأداة، استخدم [https://www.linktoprompt.com](https://www.linktoprompt.com/en). إن كنت تبحث عن شيء آخر باسم قريب، تحقق من النطاق في شريط العناوين قبل لصق عناوين URL أو مفاتيح API في أي مكان.",
      ],
    },
    {
      heading: "كيف يعمل LinkToPrompt فعليًا؟",
      paragraphs: [
        "تلصق URL عامًا. يجلب التطبيق الصفحة (مع حماية SSRF تمنع العناوين الخاصة وloopback وlink-local والبيانات الوصفية)، يستخرج إشارات HTML مفيدة بمحلل، ويطلب من OpenAI إنتاج مطالبة منقّحة لوضعك وأداتك المختارين. بالتوازي، يمكن لوكيل لقطات الشاشة التقاط صورة كاملة للصفحة عبر واجهة لقطات الشاشة من جانب الخادم للعرض والتنزيل.",
        "حدود صادقة: يقرأ LinkToPrompt **HTML العام** فقط. **لا** ينفّذ صفحات ثقيلة على JavaScript بالكامل كجلسة متصفح كاملة. **لا** يخزّن عناوين URL أو المطالبات المولّدة أو لقطات الشاشة على الخادم. التوليد واللقطات مقيّدان بالمعدل لكل IP (حوالي 10 طلبات كل 10 دقائق).",
        "مسار المنتج خطوة بخطوة: [كيف يعمل](/how-it-works). فهرس الأسئلة الشائعة: [FAQ](/faq).",
      ],
    },
    {
      heading: "متى تستخدم LinkToPrompt؟",
      paragraphs: [
        "**إعادة بناء** شاشة مرجعية في Cursor أو Claude Code أو Copilot أو v0 أو Lovable أو Bolt—ابدأ بـ [استنساخ واجهة تطبيق ويب بالذكاء الاصطناعي](/blog/clone-web-app-ui-with-ai) أو دليل خاص بأداة مثل [Cursor](/blog/clone-website-with-cursor).",
        "**تحليل** صفحة في ChatGPT أو Claude بmarkdown مؤسَّس—راجع [موقع إلى مطالبة ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude).",
        "**ترحيل** معاينة Lovable/Bolt/v0 إلى Next.js App Router—راجع [Lovable.dev إلى Next.js](/blog/lovable-to-nextjs-prompt).",
        "**التقاط** لقطة شاشة كاملة مجانية بجانب مطالبة—راجع [لقطة شاشة كاملة لموقع مجانية](/blog/full-page-website-screenshot-free).",
      ],
    },
    {
      heading: "ما الذي ليس LinkToPrompt",
      paragraphs: [
        "ليس مستنسخ مواقع تلقائيًا دقيقًا بالبكسل يسلّم لك كود إنتاج. ليس زاحفًا للوحات تتطلب تسجيل الدخول فقط أو شبكات خاصة. لا يمنح حقوق إعادة استخدام علامات تجارية أو شعارات أو أصول علامة مميزة لشركة أخرى.",
        "عامل التصدير كـ**ملخص مجمّد** تعدّله—صحّح أسماء المنتجات، قلّل الضجيج، أضف التقنية وغير الأهداف—ثم الصقه في أداة الذكاء الاصطناعي التي تستخدمها أصلًا. انضباط المواصفات: [هندسة المطالبات لأدوات البرمجة بالذكاء الاصطناعي](/blog/prompt-engineering-ai-coding-tools).",
      ],
    },
    {
      heading: "أدلة ذات صلة",
      paragraphs: [
        "ابدأ من [LinkToPrompt](https://www.linktoprompt.com/en) أو [/#tool](/#tool). سير العمل الأساسي: [تحويل موقع ويب إلى مطالبة ذكاء اصطناعي](/blog/turn-website-into-ai-prompt). مسار المحادثة: [ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude). استنساخ الواجهة: [نسخ أي واجهة](/blog/clone-web-app-ui-with-ai). Next.js App Router: [URL إلى مطالبة Next.js](/blog/url-to-nextjs-prompt). المزيد في [المدونة](/blog).",
      ],
    },
  ],
  faq: [
    {
      question: "ما هو LinkToPrompt؟",
      answer:
        "LinkToPrompt أداة ويب مجانية تحوّل أي URL موقع عام إلى مطالبة نصية جاهزة للذكاء الاصطناعي (غالبًا مع تفاصيل نظام تصميم منظمة) ولقطة شاشة كاملة اختيارية. لا يلزم تسجيل الدخول، ولا يخزّن عناوين URL أو المطالبات أو اللقطات على الخادم.",
    },
    {
      question: "هل LinkToPrompt هو نفس «link my prompt» أو LinkMyPrompt؟",
      answer:
        "LinkToPrompt (link to prompt) هو المنتج على linktoprompt.com. عمليات البحث عن «link my prompt» أو LinkMyPrompt غالبًا تشير إلى هذه الأداة بسبب تشابه الكتابة. تأكد أنك على www.linktoprompt.com قبل استخدام الأداة.",
    },
    {
      question: "هل يوفّر LinkToPrompt مطالبة ولقطة شاشة معًا؟",
      answer:
        "نعم. كل تشغيل ينتج مطالبة نصية جاهزة للذكاء الاصطناعي من HTML العام. لقطة الشاشة الكاملة اختيارية وتُعرض بجانب المطالبة عند نجاح الالتقاط. إذا فشلت اللقطة، المطالبة النصية ما زالت تعمل.",
    },
    {
      question: "هل LinkToPrompt مجاني؟",
      answer:
        "نعم. يمكنك توليد المطالبات دون إنشاء حساب. يُطبَّق تحديد معدل لكل IP على التوليد واللقطات.",
    },
    {
      question: "هل يخزّن عناوين URL أو مطالباتي؟",
      answer:
        "صُمّم LinkToPrompt لعدم تخزين عناوين URL المرسلة أو المطالبات المولّدة أو لقطات الشاشة على الخادم. تعالج OpenAI HTML المستخرج لتوليد المطالبة النصية؛ لا يرسل LinkToPrompt لقطات الشاشة إلى OpenAI.",
    },
    {
      question: "هل يعمل على تطبيقات ثقيلة على JavaScript؟",
      answer:
        "يقرأ HTML العام ولا ينفّذ JavaScript الصفحة بالكامل، لذا قد تستخرج تطبيقات SPA القليل. فضّل URL عامًا أكثر ثباتًا أو أضف المناطق الناقصة يدويًا قبل المطالبة.",
    },
    {
      question: "من أين أبدأ؟",
      answer:
        "افتح https://www.linktoprompt.com، الصق URL عامًا في أداة الصفحة الرئيسية، اختر الوضع والأداة المستهدفة، ولّد، ثم انسخ markdown (ونزّل لقطة الشاشة عند توفرها).",
    },
  ],
};

export default translation;