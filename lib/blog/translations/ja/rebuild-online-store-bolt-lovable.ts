import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title:
    "Bolt または Lovable でオンラインストアを再構築（URL プロンプト + スクリーンショット）",
  description:
    "公開ショップや商品ページを Bolt.new / Lovable 向け AI ショップビルダープロンプトと、オプションのフルページスクリーンショットに変換し、モックカタログデータで再構築します。",
  readingTime: "12分",
  sections: [
    {
      heading:
        "短い答え：ショップ URL → Bolt/Lovable プロンプト + スクリーンショット",
      paragraphs: [
        "**オンラインストア**や EC ページを **Bolt.new** または **Lovable** で再構築するには、公開の商品・コレクション・ストアフロント URL を [LinkToPrompt](https://www.linktoprompt.com/)（または[ホームのツール](/#tool)）に貼り付けます。ラベル、セクション順、商品カードの手がかりを固定した AI 向け**テキストプロンプト**と、**オプションのフルページスクリーンショット**が得られます。両方を Bolt または Lovable にショップビルダー向けブリーフとして貼り付けてください。「この店をクローンして」だけのチャットに頼らないでください。",
        "LinkToPrompt は**公開 HTML**のみを読み、JavaScript 多用のストアフロントを完全には実行しません。スクリーンショットが使えない場合も**テキストプロンプトは有効**です。本ガイドは**単一のショップ画面**（ホーム、コレクション、PDP）向けであり、決済バックエンド全体ではありません。",
        "任意サイトでの Lovable/Bolt/v0 貼り付けの一般手順は [任意のサイトを Lovable・Bolt・v0 プロンプトに](/blog/website-to-lovable-bolt-v0-prompt)。ランディングのコンバージョン構造は [ランディングページ再構築用プロンプト](/blog/rebuild-landing-page-prompt)。停止条件は [AI コーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "ショップ再構築プロンプトが捉えるべき内容",
      paragraphs: [
        "汎用の「商品カード3枚＋偽の testimonial」レイアウトをモデルが想像すると、AI ビルダーでのストアフロントは失敗しがちです。良いショップブリーフは実際に見た**領域**を名指しします：アナウンスバー、ヘッダー/ナビ、ヒーローまたはカテゴリバナー、商品グリッド（列数とカード項目）、フィルター/ソート UI（あれば）、信頼ストリップ、フッターリンク、主要 CTA（「カートに追加」「コレクションを見る」）。",
        "商品カードには通常、タイトル、価格（または価格帯）、画像 alt またはプレースホルダー注記、バッジ文言（「セール」「新着」）、セカンダリアクションが必要です。PDP には、ギャラリー、説明、タイトル、価格、バリアント選択（サイズ/色）はラベルのみ、数量コントロール、主要購入ボタン、折り目下のタブ（説明、配送、レビュー）と正直な「モックレビュー文」のルールが必要です。",
        "早い段階で**非目標**を明記：実決済ゲートウェイなし、在庫同期なし、管理画面なし、モック SKU のみ。Bolt と Lovable が求めていない commerce プラットフォームの半分を組まないようにします。",
      ],
      bullets: [
        "初回は公開 URL を1つ（ホーム、PLP、PDP—カタログ全体ではない）",
        "モック商品と価格はプロンプト本文のみから",
        "明示的非目標：checkout API、税、送料計算",
        "捏造の評価、レビュー数、「ベストセラー」主張なし",
      ],
    },
    {
      heading: "ステップバイステップ：LinkToPrompt → Bolt または Lovable",
      paragraphs: [
        "**1. 公開ショップ URL を選ぶ。** 初期 HTML にタイトルと価格が出るマーケティングストアフロント、コレクション、商品ページを推奨。ログイン限定カートや重い SPA チェックアウトは薄く抽出されがち—[仕組み](/how-it-works)を参照。",
        "**2. LinkToPrompt で生成。** [/#tool](/#tool) を開き、URL を貼り、**Rebuild this web app** を選び、ターゲットを **Bolt** または **Lovable** に設定。画像を付けるならオプションスクリーンショットをオン。生成後に編集：ブランド名の修正、フッター/法務ノイズの削除、重要なモック商品行の列挙。",
        "**3. スクリーンショットをダウンロード。** 取得に成功したらフルページ画像を markdown と一緒に保存。スクリーンショットは LinkToPrompt から OpenAI には**送られません**；OpenAI はテキストプロンプト用に抽出 HTML のみ処理します。失敗時はテキストのみで続行。",
        "**4. Bolt または Lovable に貼り付け。** 1行の目標から（「このコレクションページをモックデータのデモショップとして再構築；checkout なし」）。整形済み markdown を貼る。ビルダーが画像を受け付けるなら同じターンでスクリーンショットを添付。コード前に短いセクションプランを依頼。",
        "**5. チェックリストで反復。** ナビラベル、カード項目順、CTA 動詞をプロンプトと照合。不一致だけ返答—「グリッドは4列ではなく3列」「価格文字列はプロンプトと一致」—「もっとプレミアムに」は不可。",
      ],
      bullets: [
        "生成前にターゲットを Bolt または Lovable に設定",
        "編集済み markdown が正典。チャット途中の競合ライブ URL ではない",
        "スクリーンショットは任意；テキストプロンプトは必須",
        "構造が一致するまで1画面、その後ビジュアル調整",
      ],
    },
    {
      heading:
        "プロンプト構造の例（Bolt.new / Lovable ショップビルダー）",
      paragraphs: [
        "LinkToPrompt エクスポートをビルダーが実行できるブリーフに整えます。**bolt.new lovable ai shop builder prompt** を探す人向けの骨組み：",
      ],
      bullets: [
        "目標：この単一のストアフロント/コレクション/商品画面をデモショップとして再構築",
        "スタック：React + Tailwind（またはビルダー既定）；モックデータのみ；auth なし；決済プロバイダーなし",
        "非目標：ライブ在庫、Stripe/PayPal、注文メール、マルチストア管理",
        "参照：整形済み LinkToPrompt rebuild markdown を「Page structure」下に貼付",
        "カタログ：プロンプトからタイトル・価格・短い説明付きモック商品 N 件を列挙",
        "ビジュアル：オプションのフルページスクリーンショットを添付；ラベルはテキスト優先、余白は画像",
        "受入：セクション順一致；カード項目一致；捏造 testimonial・評価・受賞なし",
      ],
    },
    {
      heading: "ストアフロントデモ向け Bolt と Lovable",
      paragraphs: [
        "**Bolt** はプロダクトブリーフ風のプロンプト（画面名、ユーザージョブ「コレクションを閲覧して商品を開く」、項目、主要アクション）によく応答します。スタックと非目標を先に、続けて LinkToPrompt 本文。初回生成後、ナビと価格文字列をプロンプトと diff。",
        "**Lovable** もチャットで同様：編集済みエクスポートを先に貼り、可能ならスクリーンショットを添付し、社会的証明の捏造を禁止。範囲を絞る—ショップホームまたは1 PDP—からカートドロワーや多段 checkout UI を依頼。",
        "プレビューを自前の Next.js App Router リポに移すなら [Lovable.dev から Next.js：AI プロンプトワークフロー](/blog/lovable-to-nextjs-prompt)。ホステッドビルダーではなく Cursor / Copilot なら [Cursor でサイトをクローン](/blog/clone-website-with-cursor) と [GitHub Copilot でサイトをクローン](/blog/clone-website-with-github-copilot)。",
      ],
    },
    {
      heading: "EC ページの正直な限界",
      paragraphs: [
        "多くの現代ショップは商品グリッドを JavaScript で hydrate します。スクリーンショットが完整に見えても LinkToPrompt は薄いシェルだけ返すことがあります。その場合はレイアウト用にスクリーンショットを残し、見える商品タイトル/価格を手動でプロンプトに貼ってから Bolt または Lovable に送ります。",
        "LinkToPrompt は URL・プロンプト・スクリーンショットをサーバーに保存しません。エクスポートは下書きとして扱い、顧客向けの前に競合ブランディングを自社のものに置き換えてください。著作権・商標・trade dress は独特な店舗デザインとアセットに適用されます。",
        "公開ページ本文に無かったコンバージョン指標、レビュースコア、希少性バッジをモデルに捏造させないでください。無料キャプチャの代替は [任意 URL から無料フルページスクリーンショット](/blog/full-page-website-screenshot-free)。",
      ],
    },
    {
      heading: "関連ワークフロー",
      paragraphs: [
        "一般的なビルダー貼り付け：[任意のサイトを Lovable・Bolt・v0 プロンプトに](/blog/website-to-lovable-bolt-v0-prompt)。UI クローン：[AI で Web アプリ UI をクローン](/blog/clone-web-app-ui-with-ai)。URL の基礎：[サイトを AI プロンプトに](/blog/turn-website-into-ai-prompt)。",
        "仕様チェックリスト：[AI コーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。再利用骨組み：[Web アプリクローンプロンプトテンプレート](/blog/web-app-clone-prompt-template)。[ブログ](/blog)を見るか、[LinkToPrompt](https://www.linktoprompt.com/) でショッププロンプトを今すぐ生成。",
      ],
    },
  ],
  faq: [
    {
      question:
        "LinkToPrompt はストア URL から Bolt.new または Lovable 向けショップビルダープロンプトを作れますか？",
      answer:
        "はい。公開のショップ・コレクション・商品 URL を貼り、Rebuild を選び、ターゲットを Bolt または Lovable に設定し、AI 向け markdown をコピーします。オプションのフルページスクリーンショットをプロンプト横に置いて視覚的に固定できます。",
    },
    {
      question:
        "Bolt または Lovable でストアフロントを再構築するのにスクリーンショットは必須ですか？",
      answer:
        "いいえ。テキストプロンプトは独立して生成されます。取得に成功しビルダーが画像を受け付けるときはスクリーンショットを使い、失敗時はテキストのみで続け、視覚的な欠けを自分でメモしてください。",
    },
    {
      question: "EC バックエンド全体が再構築されますか？",
      answer:
        "いいえ。初回はモックカタログデータ付きの可視1画面に限定してください。実決済・在庫・税・注文システムは URL-to-prompt UI ブリーフの範囲外です。",
    },
    {
      question: "抽出プロンプトで商品グリッドが空の場合は？",
      answer:
        "多くのショップはクライアント側 JavaScript で商品を描画します。初期 HTML に商品タイトルが出る URL を選ぶか、Bolt または Lovable に送る前に見える商品行を手動でプロンプトに貼ってください。",
    },
    {
      question: "競合店のデザインをクローンしてもよいですか？",
      answer:
        "公開ページを学習・プロトタイプの参考にし、自社のブランディング・コピー・画像で再構築してください。著作権・商標・trade dress は引き続き適用されます。LinkToPrompt は取得したサイトの権利を付与しません。",
    },
    {
      question: "アプリではどこから始めますか？",
      answer:
        "linktoprompt.com のホームツールを開き、公開ストア URL を貼り、プロンプト（とオプションのスクリーンショット）を生成し、markdown を編集してから Bolt または Lovable に貼り付けます。",
    },
  ],
};

export default translation;