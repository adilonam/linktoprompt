import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  "title": "Bolt.newでウェブサイトをクローン（+スクリーンショット）",
  "description": "Bolt.newでサイトをクローン：公開URLをLinkToPromptに貼り、Bolt向けMarkdownプロンプト＋任意のフルページスクリーンショットを得て、bolt.newで再構築。",
  "readingTime": "11分",
  "sections": [
    {
      "heading": "短い答え：URL → Bolt.new プロンプト（+ スクリーンショット）",
      "paragraphs": [
        "**Bolt.new でウェブサイトをクローン**するには、公開 URL を [LinkToPrompt](https://www.linktoprompt.com/)（または [ホームのツール](/#tool)）に貼り、モード **この Web アプリを再構築** または **デザインをコピー** を選び、ターゲットツールを **Bolt** に設定して、AI 向け Markdown プロンプトをコピーします。そのブリーフを Bolt.new に貼り、任意で LinkToPrompt のフルページスクリーンショットを同じチャットターンで添付するとレイアウトの忠実度が上がります。ヘッダー/ナビ、ヒーロー、機能、料金またはストアグリッド、フッターとセクション単位で反復し、曖昧な「もっと近づけて」ではなくチェックリスト形式の返信で磨きます。",
        "「Bolt でこのサイトをクローンして」だけでは、モデルがラベルと階層を推測します。凍結した **website to prompt** / **bolt.new website clone prompt** ブリーフは、公開 HTML が実際に示す内容を固定します。LinkToPrompt はスクリーンショットを **OpenAI に送りません**；撮影に失敗しても **テキストプロンプトは使えます**。",
        "本ガイドは **Bolt.new 専用**です。ビルダー比較（Bolt、Lovable、v0）は [任意のサイトを Lovable、Bolt、v0 プロンプトに](/blog/website-to-lovable-bolt-v0-prompt)。ショップ系シェルは [Bolt または Lovable でオンラインストアを再構築](/blog/rebuild-online-store-bolt-lovable)。関連：[Lovable でサイトをクローン](/blog/clone-website-with-lovable)、[v0 でサイトをクローン](/blog/clone-website-with-v0)。抽出の基礎：[ウェブサイトを AI プロンプトに](/blog/turn-website-into-ai-prompt)。[ブログ](/blog)もご覧ください。 Bolt向け姉妹記事: [Bolt.new から Next.js](/blog/bolt-to-nextjs-prompt)。"
      ]
    },
    {
      "heading": "専用 Bolt.new ワークフローが曖昧な「この URL をクローン」に勝つ理由",
      "paragraphs": [
        "Bolt.new はプロダクト型ブリーフからフルアプリやランディングのシェルを組み立てるのが得意です。チャット中にライブ競合サイトを確実にクロールはしません。LinkToPrompt のエクスポート—構造、CTA 文言、任意のフルページ画像—を渡すと、「こんな感じで」が根拠のある再構築ブリーフになります。",
        "LinkToPrompt は **公開 HTML** を取得し、OpenAI でテキストプロンプトを組み立て、スクリーンショット API でフルページ画像を表示できます。JavaScript 多用の SPA は完全には実行しません；URL、プロンプト、スクリーンショットはサーバーに保存しません。見出しと CTA が初期 HTML に出るマーケ、ドキュメント、ランディング、公開ショップ URL を選んでください。",
        "著作権と商標を守りましょう：自分のプロダクトや学習のためにレイアウトと情報設計を再構築します。許可がなければロゴ、特徴的なブランド資産、文言そのままのマーケ主張は置き換えてください。"
      ],
      "bullets": [
        "公開 URL 1 つ / 画面 1 つを最初の Bolt パスに",
        "ターゲットツール **Bolt** でビルダー向けの枠組みに合わせる",
        "取得できれば同じチャットターンで任意のフルページスクリーンショットを添付",
        "公開デプロイ前に自社ブランディングへ"
      ]
    },
    {
      "heading": "手順：URL 貼付 → Bolt プロンプト → 再構築",
      "paragraphs": [
        "**1. LinkToPrompt に公開 URL を貼る。** [/#tool](/#tool) を開く。重要なコピーが初期 HTML にあるページを使う—ログイン専用ダッシュボードは避ける。",
        "**2. モードとターゲットツール `Bolt` を選ぶ。** セクション順・領域・CTA には **この Web アプリを再構築**。色・タイポ役割・余白が主なら **デザインをコピー**。ターゲットツール **Bolt**。必要なら出力言語を選ぶ。",
        "**3. Markdown（とスクリーンショット）をコピー。** 製品名を編集し、ノイズの多いフッター/法務行を削り、スタック注記（「React + Tailwind」「モックデータのみ」「auth なし」）を足す。表示されたらフルページスクリーンショットをダウンロード。撮影失敗時はテキストのみで続行。",
        "**4. Bolt.new に貼る。** 整形した Markdown を Bolt ビルダーチャットの最初のメッセージに。任意で LinkToPrompt スクリーンショットを **同じ** ターンで添付。コード前に Bolt に作るセクション一覧を出させ、確認する。",
        "**5. セクション単位で反復。** ヘッダー/ナビ、ヒーロー、機能、料金または商品/ストアグリッド、フッターの順に再構築。ずれだけ返信—「主 CTA ラベルはプロンプトと一致」「機能グリッドは 4 枚ではなく 3 カード」—ブリーフ全体の書き直しは避ける。",
        "**6. フォローアップで恒常的な制約を維持。** スレッドが逸れたらスタック既定、非目標、「testimonial や指標を捏造しない」を再掲。同じ製品の第 2 画面は競合 URL を「覚えて」と頼まず、その URL で新しい LinkToPrompt ブリーフを生成する。"
      ],
      "bullets": [
        "編集済み markdown は再利用できない一度きりのチャット貼り付けに勝る",
        "スクリーンショットは任意；本体はテキスト",
        "最初の全画面パスがずれたら 1 バンドずつ反復",
        "プロンプト内の文字列に紐づく受け入れチェック"
      ]
    },
    {
      "heading": "Bolt.new 向け実践プロンプトチェックリスト",
      "paragraphs": [
        "1 行ゴールから始め、LinkToPrompt の Rebuild（任意で Design）ブロックを続ける。例：「この単一マーケ画面をモックデータのデモとして再構築。React + Tailwind。auth なし。testimonial、指標、受賞を捏造しない。」",
        "貼り付けを Bolt がよく従う **プロダクトブリーフ** 形に：画面名、ユーザージョブ、フィールド、主要アクション。スタックと非目標を前に、整形した LinkToPrompt 本文を続ける。デザインコピーも実行したらデザイントークンを上に。",
        "Bolt が汎用カードグリッドに寄ったら、ずれたセクションだけ貼り、受け入れ基準を引用—「ナビは rebuild 節に列挙の 5 項目」「H1 はプロンプト文字列と一致」。構造優先；余白と色はスクリーンショットと照合して二番目。",
        "ショップ/コレクション頁は [Bolt または Lovable でオンラインストアを再構築](/blog/rebuild-online-store-bolt-lovable) のストアフロントチェックリストを。停止条件と非目標は [AI コーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。ビルダー比較は [Lovable、Bolt、v0 プロンプト](/blog/website-to-lovable-bolt-v0-prompt)。"
      ],
      "bullets": [
        "LinkToPrompt エクスポートの上にゴール + スタック + 非目標",
        "プロンプトの正確な CTA 文字列—捏造マーケコピーなし",
        "余白/ウェイトはスクリーンショット；ラベルと順序は markdown",
        "チェックリスト返信は「もっとプレミアムに」に勝る"
      ]
    },
    {
      "heading": "正直な限界",
      "paragraphs": [
        "LinkToPrompt は **公開 HTML のみ** 読みます。auth 保護、ペイウォール、localhost URL は対象外。JavaScript 多用 SPA はページ JS を完全実行しないため薄く抽出されることがある—静的マーケ、docs、公開ショップ URL を選ぶか、Bolt に貼る前に不足領域を手で足す。",
        "任意スクリーンショットは余白と視覚的重みを固定；プロンプト生成に必須ではなく、LinkToPrompt はスクリーンショットを OpenAI に送りません。公開前に第三者ロゴと特徴的ブランディングは必ず置換。",
        "フルアプリ/ショップシェルでビルダー比較？[Lovable、Bolt、v0 プロンプト](/blog/website-to-lovable-bolt-v0-prompt)。Base44 がよければ [Base44 でクローン](/blog/clone-website-with-base44)。Lovable や v0 派？[Lovable でクローン](/blog/clone-website-with-lovable)、[v0 でクローン](/blog/clone-website-with-v0)。[ホームのツール](/#tool) または [ブログ](/blog) から再開。"
      ]
    }
  ],
  "faq": [
    {
      "question": "URL で Bolt.new を使ってサイトをクローンするには？",
      "answer": "公開 URL を LinkToPrompt に貼り、再構築またはデザインをコピーを選び、ターゲットツールを Bolt に設定し、Markdown プロンプト（と任意のフルページスクリーンショット）をコピーして Bolt.new に貼り、チェックリスト返信でセクション単位に反復します。"
    },
    {
      "question": "bolt.new website clone prompt とは？",
      "answer": "公開 HTML からの構造・ラベル・レイアウト手がかりを含む AI 向け Markdown ブリーフで、任意でフルページスクリーンショットを組み合わせます。ライブサイトをチャット中に閲覧させるのではなく、この凍結ブリーフを Bolt.new に貼ります。"
    },
    {
      "question": "Bolt では再構築とデザインコピー、どちらを使う？",
      "answer": "セクション順・領域・CTA には再構築。色・タイポ・余白にはデザインをコピー。多くの流れでは両方を実行し、Bolt.new に貼る前にセクションを統合します。"
    },
    {
      "question": "Bolt.new でフルページスクリーンショットを添付すべき？",
      "answer": "いいえ。テキストプロンプトは公開 HTML だけから生成されます。同じ Bolt チャットターンでスクリーンショットを添付すると、撮影成功時にレイアウト忠実度の助けになります。画像が無ければテキストプロンプトで続けてください。"
    },
    {
      "question": "Bolt.new / Lovable AI shop builder prompt に使える？",
      "answer": "単一の公開ショップ・コレクション・商品ページなら可。ターゲットツール Bolt、再構築モード、モック商品のみ、ライブ決済なし。ショップ向けチェックリストは本記事リンクのオンラインストアガイドを参照。"
    },
    {
      "question": "JavaScript 多用 SPA や auth 保護ページで動く？",
      "answer": "LinkToPrompt は公開 HTML を読み、ページ JavaScript を完全実行しないため SPA は薄く抽出されることがあります。auth 保護ページは対象外。公開マーケ、docs、ショップ URL を選ぶか、不足領域を手で追加してください。"
    },
    {
      "question": "Bolt / Lovable / v0 比較ガイドと同じ？",
      "answer": "いいえ。あちらはアプリ・ショップ構築での Bolt、Lovable、v0 比較です。本記事は Bolt.new 専用ワークフロー：LinkToPrompt → Bolt プロンプト（+ スクリーンショット）→ セクション反復です。"
    }
  ]
};

export default translation;
