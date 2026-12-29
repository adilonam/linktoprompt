import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URLから shadcn/ui + Tailwind プロンプト（+スクリーンショット）",
  description:
    "公開ウェブサイトURLを shadcn/ui + Tailwind 向けAIプロンプトとオプション全ページスクリーンショットに—Cursor、v0、Lovable、Bolt、Claude Codeに貼り付け可能。",
  readingTime: "11分",
  sections: [
    {
      heading: "TL;DR：公開URL → shadcn/ui + Tailwind プロンプト + オプションスクリーンショット",
      paragraphs: [
        "**LinkToPrompt**は公開ウェブサイトURLを、抽出サイトシグナルに基づく構造化デザインシステム詳細を含むことの多いAI向けテキストプロンプトと、オプション全ページスクリーンショットに変える無料Webツール（ログイン不要）です。[LinkToPrompt](https://www.linktoprompt.com/en)（または [/#tool](/#tool)）にURLを貼り、**デザインをコピー**および/または**このウェブアプリを再構築**を選び、生成し、ブリーフをCursor、v0、Lovable、Bolt、Claude Codeで**shadcn/uiプリミティブ + Tailwind**にマップ。スクリーンショットが無くても**テキストプロンプトは使えます**。",
        "セクションのみ：[AIで任意のウェブサイトからUIセクションをコピー](/blog/copy-ui-section-from-website-ai)。shadcnなし汎用React + Tailwind：[URLからReact & Tailwindプロンプト](/blog/url-to-tailwind-react-prompt)。v0ネイティブ：[v0でウェブサイトをクローン](/blog/clone-website-with-v0)。全画面再構築：[Webアプリクローン：AIで任意UIをコピー](/blog/clone-web-app-ui-with-ai)。",
      ],
    },
    {
      heading: "ウェブサイトURLを shadcn/ui コンポーネントに変換するには？",
      paragraphs: [
        "多くの「shadcnで再構築」チャットは、裸のURLだけ貼ると失敗します。モデルは参照階層を無視したCardグリッド、Buttonバリアント、ラベル文字列を捏造します。LinkToPromptエクスポートは**公開HTMLが実際に示すもの**—ナビラベル、見出し順、CTA動詞、デザイン手がかり—を固定し、推測ではなく実在のshadcnプリミティブ（`Button`、`Card`、`Input`、`Dialog`、`Accordion`、`NavigationMenu` など）に各帯をマップできます。",
        "[LinkToPrompt](https://www.linktoprompt.com/en)を開く。構造が初期HTMLに現れる**公開 http(s) URL**を貼る（マーケページとドキュメントはクライアント描画シェルより向き）。セクション順とCTAには**このウェブアプリを再構築**を優先。TailwindテーマトークンやCSS変数として表す色/タイポ/余白の役割が必要なら**デザインをコピー**を追加。ターゲット **Cursor**、**v0**、**Lovable**、**Bolt**、**Claude**、**generic**。",
        "生成し、Markdownを確認、製品名を修正、オプション全ページスクリーンショットをダウンロード。スタック行を先頭に：「Next.js App Router、TypeScript、Tailwind CSS、shadcn/ui。既存shadcnコンポーネントを優先；新しいプリミティブAPIを捏造しない。」エンドツーエンド：[仕組み](/how-it-works)。",
      ],
      bullets: [
        "最初のshadcnパスは公開URL1つ / 画面1つ",
        "領域は再構築；Tailwind/`@theme`にマップするトークンはデザイン",
        "ファイルを依頼する前にスタックヘッダーでshadcnプリミティブを名指し",
        "ツールが画像を受け付けるとき全ページスクリーンショットを添付",
      ],
    },
    {
      heading: "抽出デザイントークンをTailwind / CSS変数にマップするには？",
      paragraphs: [
        "**デザインをコピー**モードでは、LinkToPromptはOpenAIに抽出公開HTMLとスタイルシグナルに基づく貼り付け可能プロンプトを形成させます。構造化デザインシステムブロックには概要、明暗色トークン役割、タイポグラフィ役割、レイアウト/余白、エレベーション、形状、モーション、トーン、コンポーネント注記が含まれることが多く—捏造ブランド主張ではなく正しい情報源として使う。",
        "デザインシステム引き継ぎと同様にトークン役割をTailwindにマップ：primary/surface/on-surface → CSS変数または `@theme` 色；display/headline/body → フォントサイズ・太さユーティリティまたはテーマキー；セクションリズム → 余白スケール。第三者ブランディングを置き換えるときは自社製品のブランド色を保持—LinkToPrompt UIは **#3880F4** と **#1D1A49** で、これは製品クロームであり全参照サイトについての主張ではありません。",
        "次にshadcnのCSS変数（`--background`、`--primary`、`--radius` など）を同じトークンテーブルに結び、コンポーネントが1テーマを継承するように。shadcnスタックなしの深いトークンワークフロー：[AIでウェブサイトのデザインシステムをコピー](/blog/copy-website-design-system-ai)。",
      ],
    },
    {
      heading: "オプション全ページスクリーンショットをいつ添付するか？",
      paragraphs: [
        "テキストは**ラベル、階層、トークン役割**を固定。全ページスクリーンショットは**視覚的重み**—軽やか vs 密、固定 vs 流動幅、ヒーロークロップ、カード密度を固定。コーディングツールがマルチモーダル入力を受け付けるとき画像を添付。",
        "**Cursor / Claude Code：** `references/page-spec.md` と `references/page.png` を保存し両方@-mention、shadcnインポートとTailwindユーティリティを要求し、プロンプトラベルに対する受入チェック。",
        "**v0：** 短いスタック行 + 切り詰めた再構築/デザインブロックを貼り、画像を添付、Next.jsリポに落とせるshadcn風プリミティブの1画面を依頼。関連：[v0でウェブサイトをクローン](/blog/clone-website-with-v0)。",
        "**Lovable / Bolt：** 「単一画面、React + Tailwind + shadcn風UI、モックデータのみ」で開始。利用可能なら画像を添付。キャプチャ失敗時はテキストプロンプトで続行—LinkToPromptはスクリーンショット成功で生成をブロックしません。",
        "スクリーンショットは表示・ダウンロード用サーバープロキシで取得され、LinkToPromptからOpenAIには**送られません**。併用メモ：[ウェブサイト再構築向けスクリーンショットからプロンプト](/blog/screenshot-to-prompt-website-rebuild)。",
      ],
    },
    {
      heading: "一般的なWeb UIパターン → shadcn/ui + Tailwind（事実に基づくマップ）",
      paragraphs: [
        "LinkToPromptエクスポートをコンポーネント境界に刻むときこのマップを使う。**プロセス対応**を列挙—性能主張、ランキング、捏造メトリクスではありません。",
      ],
      table: {
        headers: [
          "一般的なWeb UIパターン",
          "典型的な shadcn/ui プリミティブ",
          "Tailwind / トークンメモ",
          "オプションスクリーンショットは役立つ？",
        ],
        rows: [
          [
            "サイトヘッダー / スティッキーナビ",
            "NavigationMenu、Button、Sheet（モバイル）",
            "Flex行、gapユーティリティ、sticky top；プライマリCTAをButtonバリアントにマップ",
            "はい — 密度、スティッキー感、モバイルドロワーの重み",
          ],
          [
            "プライマリ/セカンダリCTAのヒーロー",
            "Button、Badge（オプション）",
            "Grid/flex分割、max-w prose、デザイン役割からのタイポスケール",
            "はい — クロップ、列バランス、視覚アンカー重み",
          ],
          [
            "機能 / カードグリッド",
            "Card、CardHeader、CardContent",
            "grid-cols-* ブレークポイント；余白リズムからgap",
            "はい — カード密度と等高感",
          ],
          [
            "価格ティア",
            "Card、Button、Badge、Separator",
            "等列；border/ringトークンでプラン強調—捏造の「一番人気」コピーは不可",
            "はい — どのティアが視覚的に強調されているか",
          ],
          [
            "FAQアコーディオン",
            "Accordion、AccordionItem、AccordionTrigger、AccordionContent",
            "プロンプトから質問文字列を一致；捏造Q&Aなし",
            "ときどき — 開閉の視覚的重み",
          ],
          [
            "お問い合わせ / ウェイトリストフォーム",
            "Input、Label、Textarea、Button、Formヘルパー",
            "再構築ラベルからフィールド順；モック送信のみ",
            "はい — フィールド間隔とボタン配置",
          ],
          [
            "ダイアログ / モーダルCTA",
            "Dialog、DialogContent、DialogHeader、Button",
            "ページCTAからトリガーラベル；本文はプロンプトから",
            "キャプチャでモーダルが見えるときのみ",
          ],
        ],
      },
    },
    {
      heading: "アクセシビリティとレスポンシブで何を検証するか？",
      paragraphs: [
        "最初のshadcn + Tailwindパス後、LinkToPromptブリーフに対して検証—捏造ポリッシュではなく。確認：見出し順がエクスポートと一致；プライマリCTA動詞は不変；ナビ/ダイアログのフォーカス可能コントロール；プライマリ/サーフェストークン上の十分なコントラスト；Sheet/Dialog/Accordionのキーボードアクセス；スクリーンショットのモバイル感に合うレスポンシブ積み上げ。",
        "非目標を早く宣言（「認証なし」「モックデータのみ」「セクション1つのみ」）してエージェントが隣接帯に広がらないように。全画面ではなく1帯なら [AIで任意のウェブサイトからUIセクションをコピー](/blog/copy-ui-section-from-website-ai) から。仕様停止条件：[AIコーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。",
      ],
      bullets: [
        "ラベル文字列とセクション順はテキストプロンプトが雰囲気に勝つ",
        "shadcnプリミティブはテーマトークンを継承—先にトークンテーブルを修正",
        "モバイル：多列の前に1列；Sheetトリガーをテスト",
        "公開前に第三者ロゴと商標を置換",
      ],
    },
    {
      heading: "HTMLベースURL抽出の限界",
      paragraphs: [
        "LinkToPromptは**公開HTMLのみ**を読み、JavaScript多めのページを完全実行しません。SPA、ペイウォール、ログイン専用ダッシュボードは薄く抽出されることがあり—静的マーケURLを優先するか、shadcnコンポーネントをプロンプトする前に欠けた領域を手動で足す。",
        "OpenAIは抽出HTMLを処理してテキストプロンプトを生成。オプションスクリーンショットは表示・ダウンロードのみで、LinkToPromptからOpenAIには送られません。製品はURL、プロンプト、スクリーンショットをサーバーに保存しません。生成はIPごとにレート制限。",
        "プレーンHTML/CSS：[URLからHTML & CSSプロンプト](/blog/url-to-html-css-prompt)。shadcnを名指さない広いReact + Tailwind：[URLからReact & Tailwind](/blog/url-to-tailwind-react-prompt)。",
      ],
    },
    {
      heading: "関連ワークフロー",
      paragraphs: [
        "[LinkToPrompt](https://www.linktoprompt.com/en)または[/#tool](/#tool)から開始。1帯：[UIセクションをコピー](/blog/copy-ui-section-from-website-ai)。React + Tailwind：[URLからTailwind Reactプロンプト](/blog/url-to-tailwind-react-prompt)。v0：[v0でクローン](/blog/clone-website-with-v0)。フルアプリUI：[AIでWebアプリUIをクローン](/blog/clone-web-app-ui-with-ai)。詳細は[ブログ](/blog)。",
      ],
    },
  ],
  faq: [
    {
      question: "URLをAIで shadcn/ui + Tailwind コンポーネントにするには？",
      answer:
        "公開URLをLinkToPromptに貼り、再構築および/またはデザインプロンプトとオプション全ページスクリーンショットを生成、Next.js + Tailwind + shadcn/uiスタック行を先頭にし、Cursor、v0、Lovable、Bolt、Claude Codeに貼り、各ページ帯をshadcnプリミティブにマップ。",
    },
    {
      question: "LinkToPromptとは？",
      answer:
        "LinkToPromptは公開ウェブサイトURLをAI向けテキストプロンプト（しばしば構造化デザインシステム詳細付き）とオプション全ページスクリーンショットに変える無料Webツール。ログイン不要。URL、プロンプト、スクリーンショットはサーバーに保存しません。",
    },
    {
      question: "shadcn再構築に全ページスクリーンショットは必要か？",
      answer:
        "いいえ。テキストプロンプトは公開HTMLだけから生成されます。オプションスクリーンショットは余白と視覚的重みに役立ちます。キャプチャ失敗時はテキストプロンプトで続行。",
    },
    {
      question: "shadcn/uiには再構築かデザインをコピーか？",
      answer:
        "コンポーネントにマップするセクション順、ランドマーク、CTAには再構築。shadcnに供給するTailwindテーマトークンやCSS変数にマップする色、タイポ、余白の役割にはデザインをコピー。多くのチームは両方を1参照ファイルにマージ。",
    },
    {
      question: "汎用React + Tailwindプロンプトとの違いは？",
      answer:
        "LinkToPromptエクスポートは同じ固定ブリーフ；違いはスタックヘッダーとコンポーネントマップ。本ガイドは一般UIパターンをshadcn/uiプリミティブに明示的にマップ。shadcnを名指さないユーティリティクラスReactはURLからReact & Tailwindガイドを参照。",
    },
    {
      question: "JavaScript多めのSPAでも動くか？",
      answer:
        "LinkToPromptは公開HTMLを読みページJavaScriptを完全実行しないため、SPAは薄く抽出されることがあります。より静的な公開URLを優先するか、プロンプト前に欠けた領域を手動で足す。",
    },
    {
      question: "再構築UIを参照サイトのブランディングで公開できるか？",
      answer:
        "いいえ。自社プロジェクトや学習のための構造と階層にワークフローを使う。許可がない限りロゴ、商標、特徴的ブランド資産を置き換える。",
    },
  ],
};

export default translation;