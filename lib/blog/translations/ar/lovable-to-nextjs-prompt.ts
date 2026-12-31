import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "موجّه تحويل Lovable.dev إلى Next.js",
  "description": "موجه تحويل Lovable.dev إلى Next.js من عنوان URL عام للمعاينة: Markdown جاهز للذكاء الاصطناعي + لقطة شاشة كاملة اختيارية، ثم هيكل App Router في Cursor.",
  "readingTime": "12 دقيقة",
  "sections": [
    {
      "heading": "إجابة مختصرة: موجّه تحويل Lovable.dev إلى Next.js من رابط عام",
      "paragraphs": [
        "**إجابة مختصرة:** **موجّه تحويل Lovable.dev إلى Next.js** (ونفس الفكرة لـ **موجّه تحويل Lovable إلى Next.js** أو Bolt/v0) يبدأ بلصق **رابط المعاينة العام المنشور** في [LinkToPrompt](https://www.linktoprompt.com/en) (أو [/#tool](/#tool)). تحصل على Markdown جاهز للذكاء الاصطناعي يصف الصفحة الظاهرة، و**لقطة شاشة كاملة اختيارية**. الصق ذلك الملخص في Cursor أو Claude Code أو وكيل آخر واطلب هيكل **Next.js App Router** + Tailwind.",
        "هذا ليس مصدّرًا لمصدر Lovable/Bolt/v0. يقرأ LinkToPrompt **HTML عامًا**، يبني ملخصًا منظمًا، ويترك توليد الكود لوكيلك. إن لم تتوفر لقطة الشاشة، **موجّه النص ما زال يعمل**. الدليل الشقيق لـ Bolt: [Bolt.new إلى Next.js](/blog/bolt-to-nextjs-prompt).",
        "بالاتجاه المعاكس—إدخال رابط منافس أو تسويق في Lovable/Bolt/v0—راجع [Website to Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). لعادات الملفات في Cursor: [Cursor clone prompt](/blog/clone-website-with-cursor). تفضّل دردشة Gemini أو AI Studio بدل وكيل IDE؟ راجع [Clone a website with Gemini](/blog/clone-website-with-gemini). انضباط المواصفات بعد التصدير: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). تحديث موقعك الحي أولًا؟ راجع [Redesign your website with AI](/blog/redesign-website-with-ai-prompt). هيكل قابل لإعادة الاستخدام: [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "متى يساعد هذا المسار",
      "paragraphs": [
        "غالبًا ما تُنشئ الفرق نماذجًا أولية في Lovable أو Bolt أو v0، ثم تريد **مستودعًا تملكه**: مسارات App Router ومكونات مشتركة وCI وتحكمًا في النشر على Vercel أو غيره. أزرار التصدير و«تنزيل الكود» تختلف حسب الباني والخطة؛ **موجّه مجمّد بشكل صفحة** ما زال مفيدًا حتى مع وجود ملفات مولّدة.",
        "استخدم هذا المسار عندما يهمك **مطابقة المعاينة الحية**—ترتيب الأقسام والتسميات وCTA وإشارات التخطيط—داخل قاعدة Next.js جديدة أو قائمة. تجاهله إن احتجت فقط عرضًا تجريبيًا مرة واحدة داخل الباني."
      ],
      "bullets": [
        "لديك رابط معاينة عام لـ Lovable/Bolt/v0",
        "تريد Next.js App Router + Tailwind كمكدس مستهدف",
        "ستحرّر الموجّه قبل أن يطلب من الوكيل كتابة الملفات",
        "تقبل أن الخلفيات والمصادقة ومنطق JS المخفي خارج النطاق"
      ]
    },
    {
      "heading": "خطوة بخطوة: من الرابط المنشور إلى هيكل Next.js",
      "paragraphs": [
        "**1. انشر أو افتح المعاينة.** استخدم رابط http(s) عامًا يظهر فيه النص المهم دون تسجيل دخول. مساحات العمل الخاصة وlocalhost خارج نطاق LinkToPrompt.",
        "**2. ولّد الموجّه.** افتح [/#tool](/#tool)، الصق الرابط، اختر **Rebuild this web app**، اضبط الأداة المستهدفة على **Cursor** (أو **generic**)، وأبقِ لقطة الشاشة الاختيارية مفعّلة إن كنت ستُرفق صورة. ولّد ثم راجع markdown لنص hero ناقص أو تسميات تنقل خاطئة أو تذييل صاخب.",
        "**3. حرّر لـ Next.js.** أضف في المقدمة كتلة مكدس قصيرة: «Next.js App Router، TypeScript، Tailwind CSS. أنشئ `app/page.tsx` ومكونات مركّزة تحت `components/`. بيانات وهمية فقط؛ بلا مصادقة؛ بلا APIs حية.» أسماء مكونات وظيفية (`Hero`، `PricingCard`) واذكر غير الأهداف صراحة.",
        "**4. أنشئ الهيكل في الوكيل.** في Cursor أو Claude Code أنشئ أو افتح مستودع Next.js App Router فارغًا. الصق الموجّه المنظّف (وأرفق لقطة الشاشة إن قبلت الأداة الصور). اطلب خطة أولًا: مسارات ومكونات وfixtures وهمية—ثم التنفيذ.",
        "**5. كرّر بالفروق.** قارن تسميات التنقل وأفعال CTA بالموجّه. رد بفروق قائمة تحقق («شبكة الميزات ثلاث بطاقات وليست أربع») بدل «قرّبها أكثر». البنية أولًا؛ التلميع البصري لاحقًا مقابل لقطة الشاشة."
      ],
      "bullets": [
        "شاشة واحدة أو صفحة هبوط لكل مرور أول",
        "markdown محرّر في المستودع (مثلًا `reference/lovable-preview.md`)",
        "لقطة الشاشة اختيارية؛ موجّه النص مطلوب",
        "معايير قبول قبل جولات التلميع"
      ]
    },
    {
      "heading": "مثال لبنية الموجّه (بعد LinkToPrompt)",
      "paragraphs": [
        "بعد التوليد وقصّ التصدير، اهدف لملخص يمكن للوكيل الإشارة إليه @ كملف واحد. شكل عملي:"
      ],
      "bullets": [
        "الهدف: إعادة بناء هذه المعاينة العامة كـ Next.js App Router + Tailwind؛ بيانات وهمية فقط",
        "المكدس: TypeScript، مجلد app/، server components افتراضيًا، client فقط حيث يلزم",
        "غير الأهداف: مصادقة، مدفوعات، APIs حقيقية، CMS، حركة بكسل مثالية",
        "مرجع: الصق أقسام rebuild من LinkToPrompt (nav، hero، شرائط، CTA، footer)",
        "رموز: ألوان أساسية/ثانوية وعائلات خطوط إن وُجدت؛ وإلا دوّن المجهول",
        "القبول: ترتيب الأقسام يطابق؛ نصوص H1 وCTA الأساسي تطابق؛ بلا إحصاءات مختلقة"
      ]
    },
    {
      "heading": "إبقاء المكونات وTailwind معقولين",
      "paragraphs": [
        "اطلب من الوكيل **ربط المناطق بالمكونات** قبل تفريغ `page.tsx` ضخم واحد. Header وhero وشبكة الميزات والتسعير وFAQ والتذييل يستحق كل منها ملفًا. الأزرار والبطاقات المشتركة في `components/ui` أو ما شابه.",
        "فضّل **Tailwind utility** يعكس إشارات المسافات من الموجّه ولقطة الشاشة على اختراع نظام تصميم ثانٍ. لاستخراج رموز أدق، شغّل وضع Design على نفس الرابط والصق كتلة اللون/النوع فقط—راجع [Copy a website’s design system with AI](/blog/copy-website-design-system-ai).",
        "عندما استخدم الباني تخطيطات بطاقات عامة، سمِّ props من نصوص المرجع (`title`، `description`، `ctaLabel`) لتبقى صفوف Tailwind على محتوى حقيقي لا لاتين placeholder تنساه لاحقًا."
      ]
    },
    {
      "heading": "حدود صريحة",
      "paragraphs": [
        "يصف LinkToPrompt **الصفحة العامة الظاهرة**. **لا** يصدّر مصدر مشروع Lovable/Bolt/v0 أو server actions أو مخططات قواعد أو إعدادات الباني الخاصة. **لا** يشغّل بالكامل أغلفة JS ثقيلة؛ قد تُستخرج SPA بشكل رقيق—فضّل رابط marketing أو docs أو أضف المناطق الناقصة يدويًا.",
        "لقطة الصفحة الكاملة الاختيارية للتثبيت البصري فقط. **لا** تُرسل لقطات إلى OpenAI عبر LinkToPrompt؛ تعالج OpenAI HTML المستخرج لموجّه النص. لا يخزّن LinkToPrompt روابط أو موجّهات أو لقطات على الخادم.",
        "حقوق النشر والعلامات والمظهر التجاري ما زالت سارية. أعد البناء بهوية منتجك ما لم تملك حقوق واجهة المرجع ونصه."
      ]
    },
    {
      "heading": "مسارات ذات صلة",
      "paragraphs": [
        "ابدأ التحويل من [أداة الصفحة الرئيسية](/#tool). خطوات اللصق للباني: [Lovable, Bolt & v0 prompt from any website](/blog/website-to-lovable-bolt-v0-prompt). استنساخ واجهة متعدد الأدوات: [Web app clone prompt: copy any UI with AI](/blog/clone-web-app-ui-with-ai).",
        "مسارات الوكلاء: [Cursor](/blog/clone-website-with-cursor)، [GitHub Copilot](/blog/clone-website-with-github-copilot)، [Claude Code](/blog/clone-website-with-claude-code). انضباط المواصفات: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). تفكيك البنية: [How to reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai). تصفّح [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "ما هو موجّه تحويل Lovable.dev إلى Next.js؟",
      "answer": "ملخص Markdown جاهز للذكاء الاصطناعي لصفحة معاينة عامة لـ Lovable (أو Bolt/v0)—يُولَّد بلصق الرابط الحي في LinkToPrompt—ولقطة صفحة كاملة اختيارية. تلصق الملخص في Cursor أو وكيل آخر وتطلب هيكل Next.js App Router + Tailwind. ليس تنزيلًا للمصدر الخاص بالباني."
    },
    {
      "question": "كيف أحصل على موجّه تحويل Lovable إلى Next.js؟",
      "answer": "انشر أو افتح رابط المعاينة العام، الصقه في LinkToPrompt بوضع Rebuild، نزّل أو انسخ Markdown، أضف سطر مكدس Next.js App Router + TypeScript + Tailwind، ثم الصق في Cursor (أو Claude Code) واطلب خطة قبل الملفات."
    },
    {
      "question": "هل يمكن لـ LinkToPrompt تصدير مصدر Lovable أو Bolt؟",
      "answer": "لا. يجلب HTML عامًا ويولّد موجّه نص جاهز للذكاء الاصطناعي (ولقطة صفحة كاملة اختيارية). يستخدم وكيل البرمجة ذلك الملخص لهيكل Next.js—ولا يتلقى ملفات المشروع الخاصة بالباني."
    },
    {
      "question": "هل يجب نجاح لقطة الشاشة للتحويل إلى Next.js؟",
      "answer": "لا. يُولَّد موجّه النص وحده. أرفق لقطة الصفحة الكاملة عند توفرها للمسافات والوزن البصري؛ إن فشل الالتقاط، تابع مع markdown وسجّل الفجوات البصرية بنفسك."
    },
    {
      "question": "أي وضع LinkToPrompt أستخدم؟",
      "answer": "Rebuild لبنية الأقسام وCTA ومناطق المكونات نحو Next.js. Design عندما تحتاج أساسًا ألوانًا ونوعًا ومسافات. كثير من التحويلات تبدأ بـ Rebuild ثم تلصق مقتطف Design قصيرًا للرموز."
    },
    {
      "question": "هل يعيد إنشاء المصادقة أو قواعد البيانات أو مسارات API من Lovable؟",
      "answer": "لا. يصف الموجّه ما هو ظاهر على الصفحة العامة. اذكر غير الأهداف (بلا مصادقة، بيانات وهمية فقط) حتى لا يخترع الوكيل نصف خلفية. اربط البيانات الحقيقية لاحقًا."
    },
    {
      "question": "هل يعمل مع معاينات Bolt.new وv0 أيضًا؟",
      "answer": "نعم. أي رابط معاينة عام يُلصق بنفس الطريقة. اضبط Next.js App Router كمكدس مستهدف في الموجّه المحرّر بغض النظر عن الباني الذي يستضيف المعاينة."
    }
  ]
};

export default translation;
