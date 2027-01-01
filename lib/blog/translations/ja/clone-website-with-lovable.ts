import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Lovable でサイトをクローンする（URL → Lovable 用プロンプト + スクリーンショット）",
  description:
    "Lovable でサイトをクローン：公開 URL を LinkToPrompt に貼り、Lovable 向け Markdown プロンプトとオプションのフルページスクリーンショットを生成し、lovable.dev でセクションごとに再構築します。",
  readingTime: "11分",
  sections: [
    {
      heading: "短い答え：URL → Lovable 用プロンプト（+ スクリーンショット）",
      paragraphs: [
        "**Lovable**（lovable.dev）で**サイトをクローン**するには、公開 URL を [LinkToPrompt](https://www.linktoprompt.com/)（または[ホームのツール](/#tool)）に貼り、モード **Rebuild this web app** または **Copy the design** を選び、ターゲットツールを **Lovable** に設定して、AI 向け Markdown プロンプトをコピーします。そのブリーフを Lovable に貼り、必要なら同じチャットターンで LinkToPrompt のフルページスクリーンショットを添付してレイアウトの忠実度を高めます。navbar、hero、pricing、dashboard とセクションごとに反復し、プロジェクトが対応していれば Lovable Knowledge にプロダクトルールを置き、曖昧な「もっと近づけて」ではなくチェックリスト形式の返答で磨き込みます。",
        "「Lovable でこのサイトをクローンして」だけでは、モデルがラベルと階層を推測します。凍結した **website to prompt** / **lovable.dev website clone prompt** ブリーフは、公開 HTML が実際に示す内容を固定します。スクリーンショットは LinkToPrompt から OpenAI には**送られません**。キャプチャに失敗しても**テキストプロンプトは使えます**。",
        "本ガイドは **Lovable 専用**です。ビルダー比較（Bolt、Lovable、v0）は [任意のサイトを Lovable・Bolt・v0 プロンプトに](/blog/website-to-lovable-bolt-v0-prompt)。v0 専用ルートは [v0 でサイトをクローン](/blog/clone-website-with-v0)。Lovable プレビューを App Router へ：[Lovable.dev から Next.js へ](/blog/lovable-to-nextjs-prompt)。ショップ／ストアフロント：[Bolt または Lovable でオンラインストアを再構築](/blog/rebuild-online-store-bolt-lovable)。[ブログ](/blog)も参照。",
      ],
    },
    {
      heading:
        "曖昧な「この URL をクローン」より Lovable 専用ワークフローが有効な理由",
      paragraphs: [
        "Lovable はチャット駆動のアプリ／ランディングのシェル構築に強いです。チャット中にライブの競合サイトを確実にクロールはしません。LinkToPrompt のエクスポート（構造、CTA 文言、オプションのフルページ画像）を渡すと、「こんな感じで」を根拠のある再構築ブリーフに変えられます。",
        "LinkToPrompt は**公開 HTML**を取得し、OpenAI でテキストプロンプトを組み立て、スクリーンショット API からフルページ画像を表示できます。JS 偏重の SPA を完全には実行しません。URL、プロンプト、スクリーンショットをサーバーに保存しません。見出しと CTA が初期 HTML にあるマーケ・ドキュメント・ランディング URL を選んでください。",
        "著作権と商標を尊重し、自分のプロダクトまたは学習のためにレイアウトと情報設計を再構築してください。許可がない限りロゴ、特徴的なブランド資産、マーケ文言の逐語コピーは置き換えてください。",
      ],
      bullets: [
        "公開 URL 1 つ／Lovable の初回は画面 1 つ",
        "ターゲットツール **Lovable** でビルダーに合ったフレーミング",
        "利用可能なら同じチャットターンでオプションのフルページスクリーンショット",
        "公開デプロイ前に自社ブランディング",
      ],
    },
    {
      heading:
        "手順：URL 貼り付け → Lovable プロンプト → 再構築",
      paragraphs: [
        "**1. LinkToPrompt に公開 URL を貼る。** [/#tool](/#tool) を開く。重要なコピーが初期 HTML にあるページを使う—ログイン専用ダッシュボードは避ける。",
        "**2. モードとターゲットツール `Lovable` を選ぶ。** セクション順・領域・CTA は **Rebuild this web app**。色・タイポの役割・余白が主なら **Copy the design**。ターゲットを **Lovable**。必要なら出力言語を選ぶ。",
        "**3. Markdown（とスクリーンショット）をコピー。** プロダクト名を編集し、フッター／法的行のノイズを削り、スタックメモ（「React + Tailwind」「モックデータのみ」「auth なし」）を追加。表示されたらフルページスクリーンショットをダウンロード。キャプチャ失敗時はテキストのみで続行。",
        "**4. Lovable に貼る。** 整形した Markdown を Lovable チャットの最初のメッセージに。**同じ**ターンで LinkToPrompt スクリーンショットを添付してもよい。コード前に構築セクションの一覧を出させて確認。",
        "**5. セクションごとに反復。** navbar → hero → pricing または dashboard の帯。ずれだけを返す—「プライマリ CTA ラベルはプロンプトと一致」「フィーチャーグリッドは 4 枚ではなく 3 枚」—ブリーフ全体の書き直しは避ける。",
        "**6. 利用可能なら Lovable Knowledge に恒常ルール。** スタック既定、非目標、「テスティモニアルや指標を捏造しない」などをプロジェクト Knowledge に置き、エクスポート全文の再貼り付けなしで後続ターンを揃える。",
      ],
      bullets: [
        "編集済み markdown は再利用できない一度きりのチャット貼り付けより優れる",
        "スクリーンショットは任意。テキストが中核成果物",
        "初回フルスクリーンがずれたら 1 帯ずつ反復",
        "プロンプト内の文字列に紐づく受け入れチェック",
      ],
    },
    {
      heading: "Lovable 向けセクション単位のプロンプトのコツ",
      paragraphs: [
        "1 行の目標から始め、LinkToPrompt の Rebuild（と任意で Design）ブロックを続ける。例：「このマーケ画面 1 枚をモックデータのデモとして再構築。React + Tailwind。auth なし。テスティモニアル・指標・受賞を捏造しない。」",
        "Lovable が汎用カードグリッドに寄ったら、ずれたセクションだけ貼り、受け入れ基準を引用—「nav は rebuild セクションに列挙の 5 項目」「H1 はプロンプト文字列と一致」。構造優先。余白と色はスクリーンショットと照合。",
        "ショップ／コレクションページは [Bolt または Lovable でオンラインストアを再構築](/blog/rebuild-online-store-bolt-lovable) のストアフロントチェックリスト。Lovable プレビュー後の App Router 引き継ぎは [Lovable.dev から Next.js へ](/blog/lovable-to-nextjs-prompt)。停止条件と非目標は [AI コーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "Lovable Knowledge とコンテキストのコツ",
      paragraphs: [
        "Lovable Knowledge（または永続的なプロジェクト指示）は**恒常的な制約**の置き場：スタック、モックデータルール、ブランドの声、「ソーシャルプルーフを捏造しない」。**ページ固有**の LinkToPrompt エクスポートはチャット（またはピン留めファイル）に置き、Knowledge は短く画面間で再利用可能に。",
        "同じプロダクトの 2 画面目では、その URL で新しい LinkToPrompt ブリーフを生成し、同じ Knowledge ルールを再利用。競合 URL を「覚えて」と頼まず、凍結 markdown を再貼り付け。",
        "後でプレビューを自社リポに移すとき、同じ整形ブリーフが [Lovable.dev から Next.js へ](/blog/lovable-to-nextjs-prompt) の変換プロンプトになる。ビルダー比較は [Website to Lovable, Bolt & v0 prompt](/blog/website-to-lovable-bolt-v0-prompt)。",
      ],
    },
    {
      heading: "正直な限界",
      paragraphs: [
        "LinkToPrompt は**公開 HTML のみ**を読みます。auth 保護、ペイウォール、localhost は対象外。JS 偏重 SPA はページ JS を完全実行しないため抽出が薄いことがあります—静的なマーケ／docs URL を選ぶか、Lovable に貼る前に不足領域を手動追加。",
        "オプションのスクリーンショットは余白と視覚的重みを固定するが、プロンプト生成に必須ではなく、LinkToPrompt はスクリーンショットを OpenAI に送らない。公開前に第三者ロゴと特徴的ブランディングは必ず差し替え。",
        "フル app／shop シェルでビルダー比較？[Website to Lovable, Bolt & v0 prompt](/blog/website-to-lovable-bolt-v0-prompt)。Base44 がよければ [Base44 でサイトをクローン](/blog/clone-website-with-base44)。v0 専用は [v0 でサイトをクローン](/blog/clone-website-with-v0)。[ホームのツール](/#tool)から再開、[ブログ](/blog)も。",
      ],
    },
  ],
  faq: [
    {
      question: "URL を使って Lovable でサイトをクローンするには？",
      answer:
        "公開 URL を LinkToPrompt に貼り、Rebuild または Copy the design を選び、ターゲットを Lovable に設定し、Markdown プロンプト（とオプションのフルページスクリーンショット）をコピーして Lovable に貼り、チェックリスト形式の返答でセクションごとに反復する。",
    },
    {
      question: "lovable.dev website clone prompt とは？",
      answer:
        "公開 HTML からの構造・ラベル・レイアウト手がかりをまとめた AI 向け Markdown ブリーフで、オプションでフルページスクリーンショット付き。チャット中にモデルがライブサイトを見られると期待するのではなく、この凍結ブリーフを Lovable に貼る。",
    },
    {
      question: "Lovable では Rebuild と Copy the design のどちら？",
      answer:
        "セクション順・領域・CTA は Rebuild。色・タイポ・余白は Copy the design。多くのワークフローは両方使い、Lovable に貼る前にセクションを統合する。",
    },
    {
      question: "Lovable でフルページスクリーンショットを添付する必要は？",
      answer:
        "いいえ。テキストプロンプトは公開 HTML だけから生成される。同じ Lovable チャットターンでスクリーンショットを添付すると、キャプチャ成功時にレイアウトの忠実度に役立つ。画像がなければテキストプロンプトで続行。",
    },
    {
      question:
        "LinkToPrompt エクスポートと Lovable Knowledge の使い方は？",
      answer:
        "恒常ルール（スタック、モックデータ、捏造テスティモニアル禁止）は Knowledge に。ページ固有の LinkToPrompt markdown はチャットに置き、Knowledge を肥大化させず各画面を根拠付きに保つ。",
    },
    {
      question:
        "JS 偏重 SPA や auth 保護ページで動く？",
      answer:
        "LinkToPrompt は公開 HTML を読み、ページ JavaScript を完全には実行しないため SPA は薄く抽出されうる。auth 保護ページは対象外。公開マーケ／docs URL を選ぶか、不足領域を手動追加。",
    },
    {
      question:
        "Bolt / Lovable / v0 比較ガイドと同じ？",
      answer:
        "いいえ。あちらはアプリ／ショップ構築向けに Bolt、Lovable、v0 を比較。本記事は Lovable 専用ワークフロー：LinkToPrompt → Lovable プロンプト（+ スクリーンショット）→ セクション反復 → 任意で Next.js 引き継ぎ。",
    },
  ],
};

export default translation;