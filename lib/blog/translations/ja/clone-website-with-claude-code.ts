import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Claude Code でウェブサイトをクローンする方法（+ スクリーンショット）",
  "description": "Claude Code でウェブサイトをクローンする方法：公開 URL を貼り付けて AI プロンプト + オプションのフルページスクリーンショットを取得し、両方をリポジトリに保存して 1 画面を再構築します。",
  "readingTime": "12分",
  "sections": [
    {
      "heading": "TL;DR：Claude Code でウェブサイトをクローンする（URL → プロンプト + スクリーンショット）",
      "paragraphs": [
        "**TL;DR —** **Claude Code でウェブサイトをクローンする**には、**公開 http(s) URL** を [LinkToPrompt](https://www.linktoprompt.com/) / [ホームのツール](/#tool) に貼り付け、**Rebuild**（または **Design**）を選び、ターゲット **Claude** または **Generic** を設定し、AI 向けテキストプロンプトと**オプションのフルページスクリーンショット**を生成します。両方をリポジトリに保存し、ファイルパスと非目標で Claude Code にブリーフしてから、自社プロダクト用に 1 画面を再構築します。裸の URL だけで Claude Code に「このサイトをクローンして」と頼むとよく停滞します。エージェントはライブページを期待どおり取得しないか、レイアウトとコピーを創作します。画像が使えない場合でも**テキストプロンプトは動作します**。スクリーンショットは LinkToPrompt から OpenAI に**送信されません**。",
        "より明確な流れは **URL → 構造化プロンプト（+ オプションのフルページスクリーンショット）→ Claude Code** です。リポジトリを編集する前に、固定ラベル、セクション順、視覚的手がかりをモデルに渡せます。ブランド概要：[LinkToPrompt とは？](/blog/what-is-linktoprompt)。",
        "本ガイドは **Claude Code** 向けです。Cursor のファイル @ メンションは [Cursor でウェブサイトをクローンする](/blog/clone-website-with-cursor)。GitHub Copilot エージェントモードは [GitHub Copilot でウェブサイトをクローンする](/blog/clone-website-with-github-copilot)。Windsurf Cascade または Replit Agent は [Windsurf または Replit Agent でウェブサイトをクローンする](/blog/clone-website-with-windsurf-replit-agent)。React + Tailwind スタックのブリーフは [ウェブサイト URL から React と Tailwind コードへ](/blog/url-to-tailwind-react-prompt)。再利用可能な骨組みは [Web アプリクローンプロンプト：コピペテンプレート](/blog/web-app-clone-prompt-template)。"
      ]
    },
    {
      "heading": "著作権と範囲：ブランド資産ではなくレイアウトを再構築",
      "paragraphs": [
        "参照は自社プロダクト向けの**構造のインスピレーション**—セクション順、階層、インタラクションパターン—として扱います。他社のロゴ、商標、独自イラスト、マーケ文面をそのまま自社のもののように公開しないでください。",
        "実務では：ブランド名と CTA の製品文言を自社のコピーに置き換え、第三者アセットを本番に入れず、非公開・認証コンテンツのスクレイピングの代わりにモックデータを使います。LinkToPrompt は**公開 HTML** のみを読み、参照サイトの再利用権は付与しません。",
        "レイアウトシステムを学ぶなら、1 画面ずつ再構築し、変更点を記録します。この習慣は、開始用の構成だけ必要なのにエージェントが「ピクセル完璧クローン」モードに入るのも防ぎます。"
      ],
      "bullets": [
        "プロジェクト向けにレイアウトと情報設計を再構築",
        "公開前に自社ブランディング、コピー、画像に差し替え",
        "ペイウォール、ログイン限定、非公開ページはスキップ",
        "初回エージェント実行は公開 URL を 1 つ"
      ]
    },
    {
      "heading": "ステップバイステップ：Claude Code 向け URL → プロンプト + スクリーンショット",
      "paragraphs": [
        "**1. 公開画面を 1 つ選ぶ。** 見出しと CTA が初期 HTML に現れるマーケページ、ドキュメント、シンプルなランディング URL を選びます。クライアント渲染の重いシェルは、LinkToPrompt がページ JavaScript を完全実行しないため薄く抽出されることがあります。",
        "**2. LinkToPrompt で生成。** [/#tool](/#tool) を開く。モード：**Rebuild this web app**（領域と CTA）または **Copy the design**（色とタイポ）。ターゲット：**Claude** または **Generic**。Claude Code で画像を付けるならオプションのスクリーンショットを有効のままに。",
        "**3. Markdown を編集。** 製品名を修正し、フッター／法務のノイズ行を削り、スタック制約（「Next.js App Router, TypeScript, Tailwind」）と**非目標**（認証なし、モックデータのみ）を列挙。リポジトリに `references/page-spec.md` として保存。",
        "**4. 表示されたらスクリーンショットを保存。** フルページ画像をダウンロード（例：`references/page.png`）。キャプチャ失敗時はテキストプロンプトで続行し、視覚的未知は自分でメモ—プロンプト生成はスクリーンショットに依存しません。",
        "**5. Claude Code にブリーフ。** Markdown を添付または貼り付け（ツールが画像を受け付けるときは画像も）。領域をファイルにマップする短い計画を求めてから実装。構造優先、仕上げは後。"
      ],
      "bullets": [
        "Git 上の編集済み Markdown はチャット一回貼りより優れる",
        "明示的非目標で想定外バックエンドを防ぐ",
        "プロンプト内文字列に紐づく受け入れチェック",
        "スクリーンショットは任意。テキストが中核成果物"
      ]
    },
    {
      "heading": "Claude Code 用コピペプロンプトテンプレート",
      "paragraphs": [
        "LinkToPrompt エクスポートを清書した後にこのブロックを貼る（または「Reference spec」見出し下にエクスポートを統合）。パスとスタックをリポジトリに合わせる。",
        "**目標** — 参照の単一画面を自社プロダクト向けモックデータの静的デモとして再構築。参照仕様のセクション順と主要 CTA ラベルに一致。価格、推薦文、評価、指標、受賞を創作しない。",
        "**参照仕様** — ここに LinkToPrompt Rebuild（および任意の Design token）Markdown を貼る。ラベルと階層の規範として扱う。",
        "**視覚参照** — `references/page.png` が添付されていれば、余白・整列・視覚的重みにのみ使用。OCR 推測と食い違う場合は Markdown の文字列を優先。",
        "**作成・更新するファイル** — 具体パスを列挙（例：`app/page.tsx`, `components/hero.tsx`, `components/site-header.tsx`, `lib/mock-data.ts`）。視覚バンドごとに小さなコンポーネントを推奨。",
        "**スタック** — フレームワーク、言語、スタイリング、パッケージマネージャーを明記。例：Next.js App Router, TypeScript, Tailwind CSS, pnpm。",
        "**非目標** — 認証なし、ライブ API なし、決済なし、第三者ロゴや商標語を UI にコピーしない。",
        "**プロセス** — (1) コンポーネントと props を概略、(2) 構造とコピーを実装、(3) スクリーンショットがあれば余白を合わせる、(4) 停止し受け入れリストとの不一致を要約。",
        "**受け入れチェックリスト** — 主要ナブラベルが仕様と一致。ヒーロー H1 と主要 CTA が仕様と一致。セクション数と順序が一致。創作統計・推薦文なし。自社ブランディングのみ。",
        "トークンとインタラクション見出しの長い骨組みは [Web アプリクローンプロンプト：コピペテンプレート](/blog/web-app-clone-prompt-template)。エンジニアリング停止条件は [AI コーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。Tailwind 優先スタック行は [URL から React と Tailwind プロンプトへ](/blog/url-to-tailwind-react-prompt)。"
      ]
    },
    {
      "heading": "Claude Code：エージェントへのブリーフの仕方",
      "paragraphs": [
        "Claude Code でプロジェクトを開く。`references/page-spec.md`（利用可能なら `references/page.png`）をリポジトリに置き、毎ターン貼り直さず安定パスを指せるようにする。",
        "計画のみのメッセージから開始：「Read `references/page-spec.md`. Propose files and component boundaries. Do not write code yet.」計画を確認してから実装を依頼。フォローアップは外科的に—“match the H1 string in the spec,” “tighten the hero gap to match the screenshot”—「ページ全体をやり直し」ではない。",
        "Claude Code 設定が画像をサポートするなら、初回実装依頼と同じターンでフルページスクリーンショットを添付。コピーは Markdown が優先、余白と重みは画像が優先と伝える。",
        "LinkToPrompt ターゲット **Claude** はチャット向け指示のフレーミングに寄せる。エクスポートは編集可能。**Generic** は中立表現向け。いずれにせよテンプレートのスタックと非目標行はプリセットラベルより重要。",
        "ビルダープレビューを後で App Router に移す？[Lovable.dev から Next.js：AI プロンプトワークフロー](/blog/lovable-to-nextjs-prompt)。VS Code や GitHub の Copilot エージェントモード？[GitHub Copilot でウェブサイトをクローンする](/blog/clone-website-with-github-copilot)。"
      ]
    },
    {
      "heading": "再構築完了前のレビューチェックリスト",
      "paragraphs": [
        "まず**情報設計**を比較：清書プロンプトと同じ主要ナブラベル、セクション順、見出しレベル。次にブリーフで指定したデスクトップ幅でスクリーンショットと視覚階層を確認。",
        "創作ビジネスコピーを削除—偽の統計、受賞、推薦文。公開 HTML は参照文字列の許可ソース（自社プロダクトの声に置き換える場合を除く）。",
        "第三者ブランド資産を出荷していないことを確認。公開デプロイ前にロゴと商標名を差し替え。",
        "正直な製品限界：LinkToPrompt は公開 HTML のみ読み取り。JavaScript 重いページを完全実行しない。URL・プロンプト・スクリーンショットをサーバーに保存しない。OpenAI が抽出コンテンツをテキストプロンプト用に処理。スクリーンショットは LinkToPrompt から OpenAI に送信されない。テキストとスクリーンショットの相性は [ウェブサイト再構築向けスクリーンショットからプロンプトへ](/blog/screenshot-to-prompt-website-rebuild)。他のワークフローは [ブログ](/blog)。"
      ]
    }
  ],
  "faq": [
    {
      "question": "Claude Code はライブ URL を直接開けないの？",
      "answer": "チャットに URL を貼れますが、エージェントには信頼できるページ記述が依然必要です。LinkToPrompt は公開 URL を編集可能な Markdown ブリーフ（とオプションのスクリーンショット）に変え、Git で版管理しセッション間で再利用できます。"
    },
    {
      "question": "スクリーンショットは必ず成功する必要がある？",
      "answer": "いいえ。スクリーンショットが使えなくても LinkToPrompt はテキストプロンプトを生成します。あれば画像を添付。なければテキストで進め、視覚的ギャップは自分でメモしてください。"
    },
    {
      "question": "Claude Code では LinkToPrompt のどのモードを使う？",
      "answer": "構造と CTA には Rebuild。トークンと視覚階層には Design。多くのチームは両方実行し、Claude Code に渡す前に 1 つの参照ファイルに統合します。"
    },
    {
      "question": "JavaScript 重い SPA でも動く？",
      "answer": "LinkToPrompt は公開 HTML を読み、ページ JavaScript を完全実行しないため SPA は薄く抽出されることがあります。より静的なマーケまたはドキュメント URL を選ぶか、エージェントにブリーフする前に不足領域を手動追加してください。"
    },
    {
      "question": "他サイトのブランディングをコピーしてよい？",
      "answer": "いいえ。このワークフローは自社プロジェクトや学習向けにレイアウトと構造を再構築するためのものです。許可がない限りロゴ、商標、特有のブランド資産は自社のものに置き換えてください。"
    },
    {
      "question": "Claude Code でウェブサイトをクローンするには？",
      "answer": "公開 URL を LinkToPrompt に貼り、Rebuild（または Design）プロンプトとオプションのフルページスクリーンショットを生成し、両方をリポジトリに保存してから、スタック、ファイルパス、非目標、受け入れチェックで Claude Code にブリーフ。自社プロダクト向けにレイアウトを再構築—第三者ブランディングは公開しない。"
    }
  ]
};

export default translation;