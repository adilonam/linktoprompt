import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Промпт конвертации Lovable.dev в Next.js",
  "description": "Промпт конверсии Lovable.dev в Next.js с публичного preview URL: Markdown для ИИ + опциональный скриншот всей страницы, затем каркас App Router в Cursor.",
  "readingTime": "12 мин",
  "sections": [
    {
      "heading": "Краткий ответ: промпт конвертации Lovable.dev в Next.js по публичному URL",
      "paragraphs": [
        "**Краткий ответ:** **Промпт конвертации Lovable.dev в Next.js** (та же идея для **промпта конвертации Lovable в Next.js** или Bolt/v0) начинается с вставки **развёрнутого публичного URL превью** в [LinkToPrompt](https://www.linktoprompt.com/en) (или [/#tool](/#tool)). Вы получаете Markdown, готовый для ИИ, описывающий видимую страницу, плюс **опциональный скриншот всей страницы**. Вставьте этот бриф в Cursor, Claude Code или другой агент и попросите каркас **Next.js App Router** + Tailwind.",
        "Это не экспортёр исходников Lovable/Bolt/v0. LinkToPrompt читает **публичный HTML**, строит структурированный бриф и оставляет генерацию кода вашему агенту. Если скриншот недоступен, **текстовый промпт всё равно работает**. Параллель для Bolt: [Bolt.new в Next.js](/blog/bolt-to-nextjs-prompt).",
        "В обратную сторону—подача URL конкурента или маркетинга в Lovable/Bolt/v0—см. [Website to Lovable, Bolt, or v0 prompt](/blog/website-to-lovable-bolt-v0-prompt). Привычки к файлам в Cursor: [Cursor clone prompt](/blog/clone-website-with-cursor). Предпочитаете чат Gemini или AI Studio вместо IDE-агента? См. [Clone a website with Gemini](/blog/clone-website-with-gemini). Дисциплина спеки после экспорта: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Сначала модернизировать свой живой сайт? См. [Redesign your website with AI](/blog/redesign-website-with-ai-prompt). Переиспользуемый скелет: [Web app clone prompt: a copy-paste template](/blog/web-app-clone-prompt-template)."
      ]
    },
    {
      "heading": "Когда этот workflow помогает",
      "paragraphs": [
        "Команды часто прототипируют в Lovable, Bolt или v0, а затем хотят **свой репозиторий**: маршруты App Router, общие компоненты, CI и контроль деплоя на Vercel или elsewhere. Кнопки экспорта и «скачать код» зависят от билдера и плана; замороженный **промпт в форме страницы** помогает даже если у вас уже есть сгенерированные файлы.",
        "Используйте этот путь, если важно **совпадение с live-превью**—порядок секций, подписи, CTA и подсказки вёрстки—в новой или существующей кодовой базе Next.js. Пропустите, если нужна разовая демо только внутри билдера."
      ],
      "bullets": [
        "Есть публичный URL превью Lovable/Bolt/v0",
        "Целевой стек — Next.js App Router + Tailwind",
        "Вы отредактируете промпт до того, как агент напишет файлы",
        "Принимаете, что бэкенды, auth и скрытая JS-логика вне scope"
      ]
    },
    {
      "heading": "Пошагово: от развёрнутого URL к каркасу Next.js",
      "paragraphs": [
        "**1. Опубликуйте или откройте превью.** Используйте публичный http(s) URL, где важный текст виден без входа. Приватные workspace и localhost вне scope LinkToPrompt.",
        "**2. Сгенерируйте промпт.** Откройте [/#tool](/#tool), вставьте URL, выберите **Rebuild this web app**, целевой инструмент **Cursor** (или **generic**), оставьте опциональный скриншот включённым, если планируете изображение. Сгенерируйте и просмотрите markdown на пропуски hero, неверные nav-лейблы или шумные футеры.",
        "**3. Отредактируйте под Next.js.** Добавьте короткий блок стека: «Next.js App Router, TypeScript, Tailwind CSS. Создайте `app/page.tsx` и сфокусированные компоненты в `components/`. Только mock-данные; без auth; без live API.» Функциональные имена компонентов (`Hero`, `PricingCard`) и явные non-goals.",
        "**4. Каркас в агенте.** В Cursor или Claude Code создайте или откройте пустой репозиторий Next.js App Router. Вставьте очищенный промпт (и прикрепите скриншот, если инструмент принимает изображения). Сначала попросите план: маршруты, компоненты, mock-фикстуры—затем реализацию.",
        "**5. Итерируйте диффами.** Сравните nav-лейблы и глаголы CTA с промптом. Отвечайте расхождениями чеклиста («Сетка фич — три карточки, не четыре»), а не «сделай ближе». Сначала структура; визуальная полировка потом по скриншоту."
      ],
      "bullets": [
        "Один экран или landing за первый проход",
        "Отредактированный markdown в репозитории (например `reference/lovable-preview.md`)",
        "Скриншот опционален; текстовый промпт обязателен",
        "Критерии приёмки до полировки"
      ]
    },
    {
      "heading": "Пример структуры промпта (после LinkToPrompt)",
      "paragraphs": [
        "После генерации и обрезки экспорта стремитесь к брифу, который агент может @-упомянуть как один файл. Практичная форма:"
      ],
      "bullets": [
        "Цель: Пересобрать это публичное превью как Next.js App Router + Tailwind; только mock-данные",
        "Стек: TypeScript, каталог app/, server components по умолчанию, client только где нужно",
        "Non-goals: auth, платежи, реальные API, CMS, pixel-perfect анимация",
        "Ссылка: вставьте секции rebuild LinkToPrompt (nav, hero, полосы, CTA, footer)",
        "Токены: primary/secondary цвета и семейства шрифтов, если есть; иначе отметьте неизвестное",
        "Приёмка: порядок секций совпадает; строки H1 и основного CTA совпадают; без выдуманной статистики"
      ]
    },
    {
      "heading": "Держать компоненты и Tailwind в разумных рамках",
      "paragraphs": [
        "Попросите агента **сопоставить регионы компонентам** до одного огромного `page.tsx`. Header, hero, сетка фич, pricing, FAQ и footer заслуживают отдельный файл. Общие кнопки и карточки — в `components/ui` или аналог.",
        "Предпочитайте **utility Tailwind**, отражающий отступы из промпта и скриншота, вместо второй дизайн-системы. Для аккуратных токенов запустите Design mode на том же URL и вставьте только блок цвет/тип—см. [Copy a website’s design system with AI](/blog/copy-website-design-system-ai).",
        "Если билдер использовал generic card layouts, называйте props по строкам референса (`title`, `description`, `ctaLabel`), чтобы классы Tailwind оставались на реальном контенте, а не на placeholder-латыни."
      ]
    },
    {
      "heading": "Честные ограничения",
      "paragraphs": [
        "LinkToPrompt описывает **видимую публичную страницу**. Он **не** экспортирует исходники проекта Lovable/Bolt/v0, server actions, схемы БД или проприетарную конфигурацию билдера. Он **не** полностью выполняет тяжёлые JS-оболочки; SPA могут извлекаться тонко—предпочитайте marketing или docs URL или добавляйте регионы вручную.",
        "Опциональный скриншот всей страницы — только визуальная привязка. Скриншоты **не** отправляются в OpenAI через LinkToPrompt; OpenAI обрабатывает извлечённый HTML для текстового промпта. LinkToPrompt не хранит URL, промпты или скриншоты на сервере.",
        "Авторское право, товарные знаки и trade dress по-прежнему действуют. Пересобирайте со своей продуктовой идентичностью, если нет прав на референсный UI и копирайт."
      ]
    },
    {
      "heading": "Связанные workflow",
      "paragraphs": [
        "Начните конвертацию с [the homepage tool](/#tool). Шаги вставки для билдеров: [Lovable, Bolt & v0 prompt from any website](/blog/website-to-lovable-bolt-v0-prompt). Клон UI нескольких инструментов: [Web app clone prompt: copy any UI with AI](/blog/clone-web-app-ui-with-ai).",
        "Пути агентов: [Cursor](/blog/clone-website-with-cursor), [GitHub Copilot](/blog/clone-website-with-github-copilot), [Claude Code](/blog/clone-website-with-claude-code). Дисциплина спеки: [Prompt engineering for AI coding tools](/blog/prompt-engineering-ai-coding-tools). Разбор структуры: [How to reverse engineer a website with AI](/blog/reverse-engineer-website-with-ai). См. [Blog](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Что такое промпт конвертации Lovable.dev в Next.js?",
      "answer": "Это Markdown-бриф, готовый для ИИ, публичной страницы превью Lovable (или Bolt/v0)—созданный вставкой live URL в LinkToPrompt—плюс опциональный скриншот всей страницы. Вы вставляете бриф в Cursor или другой агент и просите каркас Next.js App Router + Tailwind. Это не скачивание приватного исходника билдера."
    },
    {
      "question": "Как получить промпт конвертации Lovable в Next.js?",
      "answer": "Опубликуйте или откройте публичный URL превью, вставьте в LinkToPrompt в режиме Rebuild, скачайте или скопируйте Markdown, добавьте строку стека Next.js App Router + TypeScript + Tailwind, вставьте в Cursor (или Claude Code) и попросите план до файлов."
    },
    {
      "question": "Может ли LinkToPrompt экспортировать мой исходный код Lovable или Bolt?",
      "answer": "Нет. Он загружает публичный HTML и генерирует текстовый промпт для ИИ (плюс опциональный скриншот всей страницы). Ваш coding-агент использует бриф для каркаса Next.js—он не получает приватные файлы проекта билдера."
    },
    {
      "question": "Нужен ли успешный скриншот для конвертации в Next.js?",
      "answer": "Нет. Текстовый промпт генерируется сам по себе. Прикрепите скриншот всей страницы, когда доступен, для отступов и визуального веса; если съёмка не удалась, продолжайте с markdown и отметьте визуальные пробелы сами."
    },
    {
      "question": "Какой режим LinkToPrompt использовать?",
      "answer": "Rebuild для структуры секций, CTA и регионов компонентов под Next.js. Design, когда нужны в основном цвета, тип и отступы. Многие конверсии сначала Rebuild, затем короткий фрагмент Design для токенов."
    },
    {
      "question": "Воссоздаст ли это auth, БД или API-маршруты из Lovable?",
      "answer": "Нет. Промпт описывает видимое на публичной странице. Перечислите non-goals (без auth, только mock-данные), чтобы агент не выдумал полубэкенд. Реальные данные подключите позже."
    },
    {
      "question": "Работает ли это для превью Bolt.new и v0?",
      "answer": "Да. Любой публичный URL превью вставляется так же. Укажите Next.js App Router как целевой стек в отредактированном промпте независимо от билдера."
    }
  ]
};

export default translation;
