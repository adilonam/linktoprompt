import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "LinkToPromptとは？無料のリンク→プロンプトツール",
  description:
    "LinkToPrompt（リンク to プロンプト）—「link my prompt」や LinkMyPrompt と検索されることも—任意の公開 URL を AI プロンプト＋オプションのフルページスクリーンショットに変換。無料。",
  readingTime: "9分",
  sections: [
    {
      heading:
        "TL;DR: LinkToPrompt は無料のリンク→プロンプトジェネレーター（URL → AI プロンプト＋スクリーンショット）",
      paragraphs: [
        "**TL;DR —** **LinkToPrompt**（**link to prompt** と読む）は [linktoprompt.com](https://www.linktoprompt.com/en) の無料 Web ツールです：**公開 http(s) URL** を貼り付け、モードとターゲットツールを選ぶと、**AI 向けテキストプロンプト**と**オプションのフルページスクリーンショット**が得られます。ログイン不要。キャプチャが失敗しても**テキストプロンプトは使えます**。検索で **「link my prompt」**や **LinkMyPrompt** と入力する人もいますが、この製品は **LinkToPrompt / link to prompt** であり、別の「link my prompt」アプリではありません。",
        "ツールは [LinkToPrompt](https://www.linktoprompt.com/en) または [/#tool](/#tool) から。製品ツアー：[使い方](/how-it-works)。最初のワークフロー：[ウェブサイトを AI プロンプトに変換](/blog/turn-website-into-ai-prompt)。",
      ],
    },
    {
      heading: "LinkToPrompt とは、わかりやすく言うと？",
      paragraphs: [
        "LinkToPrompt は**公開ウェブサイトのリンク**を、ChatGPT、Claude、Cursor、Gemini、GitHub Copilot、Claude Code、Windsurf、Replit Agent、v0、Lovable、Bolt などに持ち込める 2 つの成果物に変えます：",
        "1) 公開 HTML から作る構造化された**テキストプロンプト**（ページにあれば色・タイポ・レイアウトの design-system 的な手がかりを含むことも多い）、2) キャプチャ成功時にプロンプト横に表示してダウンロードできる**オプションのフルページスクリーンショット**。",
        "スクリーンショットは任意です。テキストプロンプトの生成はスクリーンショットの成否に依存しません。スクリーンショットは LinkToPrompt から OpenAI に**送られません**。OpenAI は抽出した HTML を処理してテキストプロンプトを整えます。",
      ],
      bullets: [
        "無料・アカウント不要",
        "モード：このウェブアプリを再構築 | デザインをコピー | ページをコンテキストとして | カスタム",
        "ターゲットツール：ChatGPT、Claude、Cursor、v0、Lovable、Bolt、汎用など",
        "出力言語はサイト UI の 12 ロケールに合わせ可能",
      ],
    },
    {
      heading: "「link my prompt」や LinkMyPrompt は同じ製品？",
      paragraphs: [
        "**「link my prompt」**や **LinkMyPrompt** の検索は、発音や誤入力でブランドが似ているため LinkToPrompt の近くにたどり着くことが多いです。製品名は **LinkToPrompt**（ドメイン：linktoprompt.com）—文字どおり**リンク → プロンプト**：リンクを貼るとプロンプトが得られます。",
        "「link my prompt」という別機能はありません。このツールのことなら [https://www.linktoprompt.com](https://www.linktoprompt.com/en) を使ってください。似た名前の別物を探していた場合は、URL や API キーを貼る前にアドレスバーのドメインを確認してください。",
      ],
    },
    {
      heading: "LinkToPrompt の実際の仕組み",
      paragraphs: [
        "公開 URL を貼り付けます。アプリはページを取得（プライベート・ループバック・リンクローカル・メタデータアドレスをブロックする SSRF 対策付き）、パーサーで有用な HTML シグナルを抽出し、選んだモードとツール向けに OpenAI で整えたプロンプトを生成します。並行して、スクリーンショットプロキシがサーバー側 API でフルページ画像を取得し、表示・ダウンロードできます。",
        "率直な制限：LinkToPrompt は**公開 HTML**のみ読みます。フルブラウザのように JavaScript 多用ページを**完全には実行しません**。URL・生成プロンプト・スクリーンショットをサーバーに**保存しません**。生成とスクリーンショットは IP 単位でレート制限（おおよそ 10 分あたり 10 リクエスト）があります。",
        "ステップごとの流れ：[使い方](/how-it-works)。FAQ 一覧：[FAQ](/faq)。",
      ],
    },
    {
      heading: "LinkToPrompt を使うとき",
      paragraphs: [
        "Cursor、Claude Code、Copilot、v0、Lovable、Bolt で参照画面を**再構築**—[AI で Web アプリ UI をクローン](/blog/clone-web-app-ui-with-ai)や [Cursor](/blog/clone-website-with-cursor) などのガイドから。",
        "ChatGPT や Claude で根拠付き Markdown としてページを**分析**—[ウェブサイトを ChatGPT/Claude プロンプトに](/blog/website-to-prompt-chatgpt-claude)。",
        "Lovable/Bolt/v0 プレビューを Next.js App Router に**移行**—[Lovable.dev から Next.js へ](/blog/lovable-to-nextjs-prompt)。",
        "プロンプトと一緒に無料のフルページスクリーンショットを**取得**—[無料のウェブサイトフルページスクリーンショット](/blog/full-page-website-screenshot-free)。",
      ],
    },
    {
      heading: "LinkToPrompt がないもの",
      paragraphs: [
        "ピクセル単位で本番コードを届ける自動サイトクローナーではありません。ログイン専用ダッシュボードやプライベートネットワーク用のクローラーでもありません。他社の商標・ロゴ・特徴的なブランド資産を再利用する権利も付与しません。",
        "エクスポートは編集する**固定ブリーフ**として扱い—製品名の修正、ノイズ削除、スタックと非目標の追記—から、いつもの AI ツールに貼り付けます。仕様の作法：[AI コーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "関連ガイド",
      paragraphs: [
        "[LinkToPrompt](https://www.linktoprompt.com/en) または [/#tool](/#tool) から。基本ワークフロー：[ウェブサイトを AI プロンプトに変換](/blog/turn-website-into-ai-prompt)。チャット向け：[ChatGPT/Claude](/blog/website-to-prompt-chatgpt-claude)。UI クローン：[任意の UI をコピー](/blog/clone-web-app-ui-with-ai)。Next.js App Router：[URL から Next.js プロンプトへ](/blog/url-to-nextjs-prompt)。他は[ブログ](/blog)。",
      ],
    },
  ],
  faq: [
    {
      question: "LinkToPrompt とは？",
      answer:
        "LinkToPrompt は、任意の公開サイト URL を AI 向けテキストプロンプト（構造化された design-system 情報を含むことも多い）とオプションのフルページスクリーンショットに変える無料 Web ツールです。ログイン不要で、URL・プロンプト・スクリーンショットをサーバーに保存しません。",
    },
    {
      question: "LinkToPrompt は「link my prompt」や LinkMyPrompt と同じ？",
      answer:
        "LinkToPrompt（link to prompt）は linktoprompt.com の製品です。「link my prompt」や LinkMyPrompt の検索は、似た綴りで同じツールを指すことが多いです。利用前に www.linktoprompt.com にいるか確認してください。",
    },
    {
      question: "プロンプトとスクリーンショットの両方が得られる？",
      answer:
        "はい。毎回、公開 HTML から AI 向けテキストプロンプトが生成されます。フルページスクリーンショットは任意で、キャプチャ成功時にプロンプト横に表示されます。スクリーンショットが失敗してもテキストプロンプトは使えます。",
    },
    {
      question: "LinkToPrompt は無料？",
      answer:
        "はい。アカウントなしでプロンプトを生成できます。生成とスクリーンショットには IP 単位のレート制限があります。",
    },
    {
      question: "URL やプロンプトは保存される？",
      answer:
        "LinkToPrompt は送信 URL・生成プロンプト・スクリーンショットをサーバーに保存しない設計です。OpenAI が抽出 HTML を処理してテキストプロンプトを生成します。スクリーンショットは LinkToPrompt から OpenAI には送られません。",
    },
    {
      question: "JavaScript 多用のアプリでも使える？",
      answer:
        "公開 HTML を読むだけでページの JavaScript は完全には実行しないため、SPA は薄く抽出されることがあります。より静的な公開 URL を使うか、プロンプト前に不足部分を手で足してください。",
    },
    {
      question: "どこから始める？",
      answer:
        "https://www.linktoprompt.com を開き、ホームのツールに公開 URL を貼り、モードとターゲットツールを選んで生成し、Markdown をコピー（スクリーンショットは利用可能ならダウンロード）してください。",
    },
  ],
};

export default translation;