import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "v0 でウェブサイトをクローンする（URL → v0 プロンプト + スクリーンショット）",
  description:
    "v0 でサイトをクローン：公開 URL を LinkToPrompt に貼り付け、v0 向け Markdown プロンプトとオプションのフルページスクリーンショットを生成し、Tailwind と shadcn/ui で再構築します。",
  readingTime: "11分",
  sections: [
    {
      heading: "短答：URL → v0 プロンプト（+ スクリーンショット）",
      paragraphs: [
        "**v0**（Vercel の UI ジェネレーター）で**ウェブサイトをクローン**するには、公開 URL を [LinkToPrompt](https://www.linktoprompt.com/)（または[ホームのツール](/#tool)）に貼り付け、モード **Rebuild this web app** または **Copy the design** を選び、ターゲットツールを **v0** に設定して、AI 向け Markdown プロンプトをコピーします。そのブリーフを v0 に貼り付け、必要なら LinkToPrompt のフルページスクリーンショットを同じプロンプト欄に添付してレイアウトの忠実度を高めます。navbar、hero、pricing、dashboard などセクションごとに Tailwind + shadcn/ui で反復し、Next.js App Router プロジェクトへエクスポートまたはインストールします。",
        "「v0 でこのサイトをクローンして」だけでは、モデルがラベルと階層を推測します。凍結した **website to prompt** / **v0.dev website clone prompt** ブリーフが、公開 HTML が実際に示す内容を固定します。LinkToPrompt はスクリーンショットを OpenAI に**送りません**。キャプチャが失敗しても**テキストプロンプトは使えます**。",
        "本ガイドは **v0 専用**です。Lovable 向けの別フローは [Lovable でサイトをクローン](/blog/clone-website-with-lovable)。ビルダー比較（アプリ／ショップシェル向けの Bolt、Lovable、v0）は [任意のサイトを Lovable、Bolt、v0 プロンプトに](/blog/website-to-lovable-bolt-v0-prompt)。AI ビルダー向け LP：[URL からランディングページプロンプト](/blog/landing-page-prompt-from-url)。ツール横断の React + Tailwind の枠組み：[サイト URL から React と Tailwind コード](/blog/url-to-tailwind-react-prompt)。ビルダープレビューを App Router へ：[Lovable.dev から Next.js](/blog/lovable-to-nextjs-prompt) または [HTML から Next.js 変換プロンプト](/blog/url-to-nextjs-prompt)。仕様の停止条件：[AI コーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。ほかは[ブログ](/blog)へ。",
      ],
    },
    {
      heading:
        "曖昧な「この URL をクローン」より v0 専用ワークフローが優れる理由",
      paragraphs: [
        "v0 は Tailwind と shadcn/ui のデフォルトを使ったコンポントサイズの UI が得意です。チャット中にライブ競合サイトを確実にクロールはしません。LinkToPrompt のエクスポート（構造、CTA 文言、オプションのフルページ画像）が、「こんな感じで」を根拠ある再構築ブリーフに変えます。",
        "LinkToPrompt は**公開 HTML**を取得し、OpenAI でテキストプロンプトを組み立て、スクリーンショット API でフルページ画像を表示できます。JS 多用 SPA は完全には実行しません。URL、プロンプト、スクリーンショットをサーバーに保存しません。見出しと CTA が初期 HTML にあるマーケティング、ドキュメント、ランディング URL を選んでください。",
        "著作権と商標を尊重し、自社製品や学習のためにレイアウトと情報設計を再構築してください。許可がない限りロゴ、特徴的なブランド資産、マーケ文言の逐語利用は避けてください。",
      ],
      bullets: [
        "最初の v0 パスは公開 URL 1 つ／画面 1 つ",
        "ターゲットツール **v0** でビルダー向けの枠組みを合わせる",
        "利用可能なら v0 内でオプションのフルページスクリーンショットを添付",
        "公開デプロイ前に自社ブランディングへ差し替え",
      ],
    },
    {
      heading:
        "手順：URL 貼り付け → v0 プロンプト → 再構築 → Next.js",
      paragraphs: [
        "**1. LinkToPrompt に公開 URL を貼り付け。** [/#tool](/#tool) を開く。重要なコピーが初期 HTML にあるページを使う—ログイン専用ダッシュボードは避ける。",
        "**2. モードとターゲットツール `v0` を選択。** セクション順・領域・CTA は **Rebuild this web app**。**Copy the design** は主に色、タイポの役割、余白向け。ターゲット **v0**。必要なら出力言語を選択。",
        "**3. Markdown（とスクリーンショット）をコピー。** 製品名を編集し、フッター／法務のノイズ行を削り、スタック注記（「Next.js App Router、TypeScript、Tailwind、shadcn/ui」）を追加。表示されたらフルページスクリーンショットをダウンロード。キャプチャ失敗時はテキストのみで続行。",
        "**4. v0 に貼り付け。** 整形した Markdown を v0 のプロンプト欄へ。必要なら LinkToPrompt スクリーンショットを添付。最初は画面 1 つ—製品全体ではない。",
        "**5. セクションごとに反復。** navbar、hero、pricing または dashboard 帯の順。Tailwind ユーティリティと shadcn/ui プリミティブを優先。ブリーフが角丸・密度・CTA 強調を指定する場合はフォローアップでデフォルトを上書き。",
        "**6. Next.js App Router へエクスポート／インストール。** 生成を受け入れ、コンポーネントをエクスポートまたはリポにコピーし、`app/` 下でルートを配線。v0 はレイアウト加速役。レスポンシブとアクセシビリティはローカルで確認。",
      ],
      bullets: [
        "編集済み markdown は再利用できない一度きりのチャット貼り付けより優れる",
        "スクリーンショットは任意。テキストが中核の成果物",
        "最初のフルスクリーンパスがずれたら 1 帯ずつ反復",
        "受け入れ基準はプロンプト内の文字列に紐づける",
      ],
    },
    {
      heading:
        "v0 で Tailwind + shadcn/ui 向けにプロンプトを磨くヒント",
      paragraphs: [
        "1 行のスタック見出しから始め、続けて LinkToPrompt の Rebuild（任意で Design）ブロック。例：「単一マーケティング画面。Next.js App Router。Tailwind CSS。shadcn/ui を優先。モックデータのみ。 testimonial・指標・受賞を捏造しない。」",
        "v0 が汎用カードグリッドに寄ったら、ずれたセクションだけ貼り、受け入れ基準を引用—「プライマリ CTA ラベルはプロンプトと一致」「nav は rebuild セクションに列挙された 5 項目」。構造を先に。余白と色はスクリーンショットに対して第二段階。",
        "エクスポート後の React + Tailwind のファイル境界：[サイト URL から React と Tailwind](/blog/url-to-tailwind-react-prompt)。停止条件と非目標：[AI コーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。ビルダープレビュー後の App Router 引き継ぎ：[Lovable.dev から Next.js](/blog/lovable-to-nextjs-prompt)。",
      ],
    },
    {
      heading: "正直な限界",
      paragraphs: [
        "LinkToPrompt は**公開 HTML のみ**読み取ります。認証ページ、ペイウォール、localhost は対象外。JS 多用 SPA はページ JS を完全実行しないため薄く抽出されることがあります—静的なマーケ／docs URL を使うか、v0 に貼る前に不足領域を手で追加してください。",
        "オプションのスクリーンショットは余白と視覚的重みを補助します。プロンプト生成に必須ではなく、LinkToPrompt はスクリーンショットを OpenAI に送りません。公開前に第三者ロゴと特徴的ブランディングは必ず差し替えてください。",
        "フルアプリ／ショップシェル向けにビルダー比較？[Lovable、Bolt、v0 プロンプト](/blog/website-to-lovable-bolt-v0-prompt)。IDE エージェント？[GitHub Copilot でサイトをクローン](/blog/clone-website-with-github-copilot)。[ホームのツール](/#tool)からやり直すか[ブログ](/blog)を参照。",
      ],
    },
  ],
  faq: [
    {
      question: "URL を使って v0 でサイトをクローンするには？",
      answer:
        "公開 URL を LinkToPrompt に貼り、Rebuild または Copy the design を選び、ターゲット v0、Markdown プロンプト（とオプションのフルページスクリーンショット）をコピーして v0 に貼り、Tailwind と shadcn/ui で反復し、Next.js App Router プロジェクトへエクスポートします。",
    },
    {
      question: "v0.dev website clone prompt とは？",
      answer:
        "公開 HTML からの構造・ラベル・レイアウト手がかりを含む AI 向け Markdown ブリーフで、オプションでフルページスクリーンショットを伴います。チャット中にライブサイトを閲覧できると期待するのではなく、その凍結ブリーフを v0 に貼ります。",
    },
    {
      question: "v0 では Rebuild と Copy the design のどちら？",
      answer:
        "セクション順・領域・CTA は Rebuild。色・タイポ・余白は Copy the design。多くのワークフローは両方実行し、v0 に貼る前にセクションを統合します。",
    },
    {
      question: "v0 でフルページスクリーンショットを添付する必要は？",
      answer:
        "いいえ。テキストプロンプトは公開 HTML だけから生成されます。キャプチャ成功時、v0 のプロンプト欄に添付するとレイアウト忠実度に役立ちます。画像がなければテキストプロンプトで続行してください。",
    },
    {
      question:
        "サイト URL を v0 の shadcn/Tailwind 再構築に変換できる？",
      answer:
        "はい。v0 向け LinkToPrompt ブリーフを生成し、プロンプトのラベルと階層に合う Tailwind + shadcn/ui コンポーネントを v0 に依頼し、Next.js App Router リポへエクスポート。公開前に第三者ブランディングを差し替えてください。",
    },
    {
      question:
        "JS 多用 SPA や認証ページでも動く？",
      answer:
        "LinkToPrompt は公開 HTML を読み、ページ JavaScript を完全実行しないため SPA は薄く抽出されることがあります。認証ページは対象外。公開マーケ／docs URL を使うか、不足領域を手動で追加してください。",
    },
    {
      question:
        "Bolt / Lovable / v0 比較ガイドと同じ？",
      answer:
        "いいえ。あちらはアプリ・ショップ構築向けの Bolt、Lovable、v0 の比較です。本記事は v0 専用ワークフロー：LinkToPrompt → v0 プロンプト（+ スクリーンショット）→ Tailwind/shadcn 反復 → Next.js エクスポートです。",
    },
  ],
};

export default translation;