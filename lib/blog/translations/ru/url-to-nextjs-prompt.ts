import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Промпт конвертации HTML в Next.js (с любого URL)",
  "description": "Промпт конвертации HTML в Next.js с любого публичного URL: бриф App Router (layout.tsx, page.tsx, Server vs Client) плюс необязательный полностраничный скриншот. Бесплатно.",
  "readingTime": "11 мин",
  "sections": [
    {
      "heading": "TL;DR: что такое промпт конвертации HTML в Next.js по URL?",
      "paragraphs": [
        "**TL;DR —** **Промпт конвертации HTML в Next.js** превращает извлечённые HTML-сигналы публичной страницы в бриф пересборки Next.js App Router—`app/layout.tsx`, `app/page.tsx`, Server vs Client Components, Metadata API, токены Tailwind—плюс опциональный скриншот всей страницы. Вставьте URL в [LinkToPrompt](https://www.linktoprompt.com/en) (или [/#tool](/#tool)), выберите **Пересобрать это веб-приложение** и/или **Скопировать дизайн**, сгенерируйте и попросите Cursor, v0, Claude Code, Lovable, Bolt или GitHub Copilot собрать каркас App Router. Бесплатно, без входа. Если скриншот недоступен, **текстовый промпт всё равно работает**.",
        "Миграция **превью Lovable/Bolt/v0** в App Router — отдельное руководство: [Lovable.dev в Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new в Next.js](/blog/bolt-to-nextjs-prompt). Общий React + Tailwind без конвенций App Router: [URL в промпт React & Tailwind](/blog/url-to-tailwind-react-prompt). Маппинг с приоритетом shadcn: [URL в shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt)."
      ]
    },
    {
      "heading": "Как написать промпт конвертации HTML в Next.js по URL сайта?",
      "paragraphs": [
        "Большинство чатов «пересобери это в Next.js» проваливаются, если вставить только голый URL. Модель выдумывает маршруты, текст и пропускает границы App Router. Экспорт LinkToPrompt замораживает **то, что публичный HTML реально показывает**—подписи навигации, порядок заголовков, глаголы CTA и дизайн-сигналы—чтобы вы мапили каждый блок в `layout.tsx` / `page.tsx` / целевые компоненты, а не угадывали.",
        "Откройте [LinkToPrompt](https://www.linktoprompt.com/en). Вставьте **публичный http(s) URL**, где структура видна в начальном HTML (маркетинговые страницы и документация обычно лучше тяжёлых client-rendered оболочек). Для порядка секций и CTA выбирайте **Пересобрать это веб-приложение**; добавьте **Скопировать дизайн**, когда нужны роли цвета/типа/отступов как токены темы Tailwind или CSS-переменные.",
        "Сгенерируйте, просмотрите markdown, исправьте названия продуктов и скачайте опциональный скриншот всей страницы. В начале строка стека: «Next.js App Router, TypeScript, Tailwind CSS. По умолчанию Server Components; `'use client'` только для интерактива. Metadata API для title/description.» О продукте: [Как это работает](/how-it-works)."
      ],
      "bullets": [
        "Один публичный URL / один экран на первый проход App Router",
        "Rebuild для регионов; Design для токенов, которые мапите на Tailwind/`@theme`",
        "Укажите в заголовке стека `app/layout.tsx`, `app/page.tsx` и файлы компонентов",
        "Прикрепляйте скриншот всей страницы, если инструмент принимает изображения"
      ]
    },
    {
      "heading": "Что промпт конвертации HTML→Next.js должен просить у coding-агента?",
      "paragraphs": [
        "После брифа LinkToPrompt скажите агенту, какие части App Router создать. Держите запрос **в форме архитектуры**—границы файлов и правила рендеринга—без выдуманных продуктовых утверждений.",
        "Практичный заголовок: корневой `app/layout.tsx` (шрифты, глобальный CSS, общая chrome), `app/page.tsx` для экрана, Server Components по умолчанию, Client Components только для меню/форм/диалогов, и `export const metadata` (или `generateMetadata`) по title/description из брифа. Смапьте роли цвета/типа/отступов из режима Design в утилиты Tailwind или токены темы до полировки.",
        "Привычки файлов в Cursor: [Клонировать сайт с Cursor](/blog/clone-website-with-cursor). Экспорт v0 → Next.js: [Клонировать сайт с v0](/blog/clone-website-with-v0). Условия остановки спеки: [Промпт-инжиниринг для AI coding-инструментов](/blog/prompt-engineering-ai-coding-tools)."
      ],
      "bullets": [
        "`layout.tsx` = общая оболочка; `page.tsx` = композиция этого экрана",
        "Server Components по умолчанию; Client Components только для интерактива",
        "Metadata API для title/description из замороженного брифа",
        "Только mock-данные; без auth и live API на первом проходе"
      ]
    },
    {
      "heading": "Как меняется промпт: HTML/CSS vs React + Tailwind vs Next.js App Router?",
      "paragraphs": [
        "Экспорт LinkToPrompt — тот же замороженный бриф. Разница в **заголовке стека и карте файлов**. Таблица ниже — **только архитектурные факты**—без рейтингов, бенчмарков и выдуманных заявлений о производительности."
      ],
      "table": {
        "headers": [
          "Целевой стек",
          "Типичный фокус файла / вывода",
          "На чём акцентировать промпт",
          "Связанное руководство LinkToPrompt"
        ],
        "rows": [
          [
            "Статический HTML и CSS",
            "Разметка одной страницы + таблица стилей",
            "Landmarks, имена классов, без runtime фреймворка",
            "URL в промпт HTML & CSS"
          ],
          [
            "React + Tailwind (общий)",
            "Компоненты + utility-классы",
            "Дерево компонентов, props, mock-данные; без привязки к фреймворку",
            "URL в промпт React & Tailwind"
          ],
          [
            "Next.js App Router",
            "`app/layout.tsx`, `app/page.tsx`, разделение Server/Client, Metadata",
            "Сегмент маршрута, RSC по умолчанию, metadata, токены Tailwind",
            "Это руководство (промпт конвертации HTML в Next.js)"
          ],
          [
            "Превью Lovable/Bolt/v0 → Next.js",
            "Миграция URL превью билдера в App Router",
            "Публичный URL превью как источник; затем каркас App Router",
            "Lovable.dev в Next.js"
          ]
        ]
      }
    },
    {
      "heading": "Когда прикреплять опциональный скриншот всей страницы?",
      "paragraphs": [
        "Текст фиксирует **подписи, иерархию и роли токенов**. Скриншот всей страницы фиксирует **визуальный вес**—воздушно vs плотно, фиксированная vs fluid ширина, кроп hero, плотность карточек. Прикрепляйте изображение, если coding-инструмент принимает мультимодальный ввод.",
        "**Cursor / Claude Code / GitHub Copilot:** Сохраните `references/page-spec.md` и `references/page.png`, @-упомяните оба, требуйте пути App Router и утилиты Tailwind и проверки приёмки по подписям промпта.",
        "**v0 / Lovable / Bolt:** Вставьте короткую строку стека + урезанный блок Rebuild/Design; прикрепите изображение; попросите один экран. При сбое захвата продолжайте с текстовым промптом—LinkToPrompt никогда не блокирует генерацию из‑за успеха скриншота.",
        "Скриншоты делаются через серверный прокси для показа и скачивания; LinkToPrompt **не** отправляет их в OpenAI. Связанные материалы: [Скриншот в промпт для пересборки сайтов](/blog/screenshot-to-prompt-website-rebuild). Бесплатный захват: [Миниатюра сайта и скриншот главной](/blog/full-page-website-screenshot-free)."
      ]
    },
    {
      "heading": "Каковы пределы извлечения URL на основе HTML?",
      "paragraphs": [
        "LinkToPrompt читает только **публичный HTML** и не полностью выполняет страницы с тяжёлым JavaScript. SPA, платные приложения и дашборды только по логину могут извлекаться слабо—выбирайте статический маркетинговый URL или вручную добавьте недостающие регионы перед запросом файлов App Router.",
        "OpenAI обрабатывает извлечённый HTML для генерации текстового промпта. Опциональные скриншоты только для показа/скачивания и не отправляются в OpenAI через LinkToPrompt. Продукт не хранит URL, промпты или скриншоты на сервере. Генерация ограничена по частоте на IP.",
        "Нужны примитивы shadcn поверх App Router? См. [URL в shadcn/ui + Tailwind](/blog/url-to-shadcn-tailwind-prompt). Предпочитаете общее дерево React без имён маршрутов Next.js? См. [URL в React & Tailwind](/blog/url-to-tailwind-react-prompt)."
      ]
    },
    {
      "heading": "Какие связанные workflow сочетаются с этим промптом конвертации?",
      "paragraphs": [
        "Начните на [LinkToPrompt](https://www.linktoprompt.com/en) или [/#tool](/#tool). Обзор продукта: [Как это работает](/how-it-works). Превью Lovable → App Router: [Lovable в Next.js](/blog/lovable-to-nextjs-prompt) · [Bolt.new в Next.js](/blog/bolt-to-nextjs-prompt). Лендинг-билдеры: [Промпт лендинга по URL](/blog/landing-page-prompt-from-url). Cursor: [Клонировать с Cursor](/blog/clone-website-with-cursor). Ещё в [Блоге](/blog)."
      ]
    }
  ],
  "faq": [
    {
      "question": "Что такое промпт конвертации HTML в Next.js?",
      "answer": "Это структурированный бриф пересборки—обычно с публичного URL через LinkToPrompt—который просит AI coding-инструмент собрать каркас Next.js App Router (layout.tsx, page.tsx, Server vs Client Components, Metadata API, Tailwind) по извлечённому публичному HTML плюс опциональный скриншот всей страницы."
    },
    {
      "question": "Как превратить URL сайта в промпт Next.js App Router?",
      "answer": "Вставьте публичный URL в LinkToPrompt, сгенерируйте промпт Rebuild и/или Design плюс опциональный скриншот всей страницы, добавьте строку стека Next.js App Router + TypeScript + Tailwind (layout.tsx, page.tsx, Server vs Client Components, Metadata API) и вставьте в Cursor, v0, Claude Code, Lovable, Bolt или GitHub Copilot."
    },
    {
      "question": "Что такое LinkToPrompt?",
      "answer": "LinkToPrompt — бесплатный веб-инструмент, который превращает любой публичный URL сайта в готовый для AI текстовый промпт (часто со структурированными деталями design system) плюс опциональный скриншот всей страницы. Вход не нужен; URL, промпты и скриншоты на сервере не хранятся."
    },
    {
      "question": "Чем это отличается от руководств Lovable→Next.js или React + Tailwind?",
      "answer": "Это руководство начинается с любого публичного URL сайта и нацелено на конвенции Next.js App Router (промпт конвертации HTML в Next.js). Lovable→Next.js — специально для миграции URL превью Lovable/Bolt/v0. React + Tailwind остаётся без привязки к фреймворку в routing и Metadata."
    },
    {
      "question": "Нужен ли скриншот всей страницы для пересборки Next.js?",
      "answer": "Нет. Текстовый промпт генерируется только из публичного HTML. Опциональный скриншот помогает с отступами и визуальным весом. При сбое захвата продолжайте с текстовым промптом."
    },
    {
      "question": "Rebuild или Скопировать дизайн для Next.js App Router?",
      "answer": "Rebuild — для порядка секций, landmarks и CTA, которые мапите на файлы страниц и компонентов. Скопировать дизайн — для ролей цвета, типа и отступов, которые мапите на токены темы Tailwind или CSS-переменные. Многие команды объединяют оба в один reference-файл."
    },
    {
      "question": "Сработает ли на SPA с тяжёлым JavaScript?",
      "answer": "LinkToPrompt читает публичный HTML и не полностью выполняет JavaScript страницы; SPA могут извлекаться слабо. Выбирайте более статический публичный URL или вручную добавьте регионы перед промптом."
    },
    {
      "question": "Можно ли выкатить пересобранный UI с брендингом референс-сайта?",
      "answer": "Нет. Используйте workflow для структуры и иерархии в своём проекте или для обучения. Замените логотипы, торговые марки и отличительные бренд-активы, если нет разрешения."
    }
  ]
};

export default translation;
