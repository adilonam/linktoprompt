import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "URLからランディングページ用プロンプト（AIビルダー向け）",
  description:
    "v0、Lovable、Bolt、Cursor向けに、実在の参照URLからランディングページ用プロンプトを作成します。任意のフルページスクリーンショット付き。無料、ログイン不要。",
  readingTime: "10分",
  sections: [
    {
      heading: "TL;DR：URLからランディングページ用プロンプトを書くには？",
      paragraphs: [
        "**TL;DR —** **ランディングページ用プロンプト**（またはリビルド向けの **prompt for landing page**）は、曖昧な「モダンなLPを作って」ではなく、**実在の公開参照URL** から始めるのが最も効果的です。URLを [LinkToPrompt](https://www.linktoprompt.com/en) または [/#tool](/#tool) の **Rebuild** モードに貼り付け、AI向けテキストブリーフと**任意のフルページスクリーンショット**を生成し、スタック／非目標／CTAを編集してから **v0、Lovable、Bolt、Cursor** に貼り付けます。無料、ログイン不要。キャプチャに失敗しても**テキストプロンプトは使えます**.",
        "本ガイドは **URL → ビルダー引き渡し** です。コンバージョンマップ／受け入れ基準の骨組み（hero、証拠、FAQ、停止条件）をより深く知るには [AIコーディングツール向けランディングページプロンプト](/blog/rebuild-landing-page-prompt)。抽出の基本：[WebサイトをAIプロンプトに変換](/blog/turn-website-into-ai-prompt).",
      ],
    },
    {
      heading: "なぜ実在の参照URLからランディングページ用プロンプトを始めるのか？",
      paragraphs: [
        "単なる「prompt for landing page」はテンプレート寄りのレイアウトを招きます：汎用hero、機能カード3枚、捏造の testimonial。公開URLは、実際に見えるHTMLから**セクション順、見出し、CTAの動詞、証拠ブロックの形**を固定します。",
        "LinkToPromptは公開HTMLを取得し（SSRFチェック付き）、有用なページシグナルを抽出し、OpenAIでターゲットツール向けの整ったリビルドプロンプトを組み立てます。任意のスクリーンショットは余白や密度の視覚的補助です。LinkToPromptはこれをOpenAIに**送りません**。テキスト生成はキャプチャ成功を待ちません。",
        "正直な制限：JavaScript多めのページは薄く抽出されることがあります。ログイン専用や localhost のURLは対象外。URL、プロンプト、スクリーンショットはサーバーに保存されません。製品の流れ：[仕組み](/how-it-works).",
      ],
      bullets: [
        "参照URL → ラベルとセクション順を固定",
        "視覚的な重みのための任意フルページスクリーンショット",
        "ビルダーに貼る前にブランディングと非目標を編集",
        "スクリーンショット失敗時もテキストプロンプトは有効",
      ],
    },
    {
      heading: "LinkToPromptでランディングページ用プロンプトを生成するには？",
      paragraphs: [
        "1. [LinkToPrompt](https://www.linktoprompt.com/en#tool) を開く—アカウント不要。",
        "2. 初期HTMLにコピーが含まれる**公開**のマーケティング／ランディングURLを1つ貼り付ける。",
        "3. **Rebuild this web app** を選択（トークン役割が必要なら **Copy the design** を追加）。**v0**、**Lovable**、**Bolt**、**Cursor** または **generic** を指定。",
        "4. ビルダーが画像を受け付けるなら任意スクリーンショットはオンのまま。",
        "5. 生成後に編集：主CTA文言、どの証拠ブロックがプレースホルダーか、スタック（「Next.js + Tailwind」またはビルダー既定）、非目標（「単一ページ、認証なし、モックデータのみ、捏造統計なし」）。",
        "6. 整形したmarkdownをビルダーに貼り付け。利用可能なら同じターンでスクリーンショットを添付。",
      ],
    },
    {
      heading: "v0、Lovable、Bolt、Cursorは同じプロンプトをどう使うべきか？",
      paragraphs: [
        "LinkToPromptのエクスポートは共通です。変わるのは**貼り方と次に何を頼むか**です。表は手続き上の事実のみ—ランキングや捏造の成功率はありません。",
      ],
      table: {
        headers: [
          "ビルダー",
          "最初に貼るもの",
          "スクリーンショット習慣",
          "最初のフォローアップ",
        ],
        rows: [
          [
            "v0",
            "短いスタック行＋トリミングしたRebuildブロック（hero → proof → CTA）",
            "チャットが画像対応なら添付",
            "ランディング画面1枚。その後アプリへエクスポート",
          ],
          [
            "Lovable",
            "プロダクト言語＋セクションマップ。未使用のauth/dbテンプレートは無効化",
            "あれば添付。テキストのみでも可",
            "マーケティングページ1枚。モックデータのみ",
          ],
          [
            "Bolt",
            "同じRebuildブリーフ。ルート／セクションを明示",
            "あれば添付。テキストのみでも可",
            "1ページスコープ。価格帯を捏造しない",
          ],
          [
            "Cursor",
            "`references/landing-spec.md`（＋PNG）を保存し両方を@-mention",
            "余白は画像が規範。文字列はmarkdown",
            "帯を `app/page.tsx` ＋コンポーネントにマップ。計画してから実装",
          ],
        ],
      },
    },
    {
      heading: "ランディングリビルド用プロンプトに必ず含めるものは？",
      paragraphs: [
        "エクスポートのボタン文言どおり、**単一の主アクション**と副次CTAを記載。上から下へ帯を列挙：hero、ソーシャルプルーフ、機能グリッド、比較または価格ティーザー、FAQ、フッターCTA。",
        "神聖／装飾を区別：QAで参照と一致必須の文字列と、ブランド声で書き換えるもの。テキストブリーフにない捏造の testimonial、受賞、指標は禁止。",
        "プローズでレスポンシブ注記（`md`でカードを積む、sticky nav の有無）。より完全なコンバージョンチェックリストと受け入れ基準パターン：[AIコーディングツール向けランディングページプロンプト](/blog/rebuild-landing-page-prompt)。停止条件：[AIコーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools).",
      ],
      bullets: [
        "主CTAの動詞＋ターゲット（アンカーまたはルート）",
        "参照と一致するセクション順",
        "ロゴ、引用、統計のプレースホルダールール",
        "明示的非目標（認証、CMS、複数ページナビ）",
      ],
    },
    {
      heading: "任意のフルページスクリーンショットはいつ添付する？",
      paragraphs: [
        "余白、heroの切り抜き、カード密度が重要でビルダーがマルチモーダル入力を受け付けるとき画像を添付。**ラベルとセクション順**はmarkdownを正とし、**見た目**は画像を使う。",
        "キャプチャ失敗時はテキストプロンプトで続行し、視覚的未知は自分でメモ。無料キャプチャとブラウザ代替：[無料のサイトサムネイルとホームページスクリーンショット](/blog/full-page-website-screenshot-free)。組み合わせの理由：[スクリーンショットのみ vs URL-to-prompt](/blog/screenshot-to-code-vs-url-to-prompt).",
      ],
    },
    {
      heading: "次に読む関連ガイドは？",
      paragraphs: [
        "ビルダーへの貼り付け詳細：[WebサイトからLovable、Bolt、v0プロンプトへ](/blog/website-to-lovable-bolt-v0-prompt)。Cursorファイルワークフロー：[CursorでWebサイトをコピー／クローン](/blog/clone-website-with-cursor)。App Routerスキャフォールド：[HTMLからNext.js変換プロンプト](/blog/url-to-nextjs-prompt)。マルチツールUIクローン：[WebアプリUIクローンプロンプト](/blog/clone-web-app-ui-with-ai)。まずチャット分析：[Webサイトからプロンプトジェネレーター](/blog/website-to-prompt-chatgpt-claude).",
        "生成は [LinkToPrompt](https://www.linktoprompt.com/en) または [/#tool](/#tool) から。[ブログ](/blog) もどうぞ。",
      ],
    },
  ],
  faq: [
    {
      question: "ランディングページ用プロンプト（prompt for landing page）とは？",
      answer:
        "コンバージョンセクション、主・副CTA、証拠ブロック、非目標をマップするAIビルダー向け構造化ブリーフです。LinkToPromptのRebuildモードと任意フルページスクリーンショットで、公開参照URLから始めるのが最適です。",
    },
    {
      question: "URLからランディングページ用プロンプトを書くには？",
      answer:
        "公開ランディング／マーケティングURLをLinkToPromptに貼り、Rebuildプロンプト（と任意スクリーンショット）を生成し、スタック、CTA、非目標を編集してv0、Lovable、Bolt、Cursorに貼り付けます。スクリーンショット失敗時はテキストプロンプトで続行。",
    },
    {
      question: "rebuild landing page promptガイドとの違いは？",
      answer:
        "本記事はURL → v0/Lovable/Bolt/Cursor引き渡しに焦点。rebuild landing page promptガイドは、ブリーフ取得後のコンバージョンマップ、セクション棚卸し、受け入れ基準を深掘りします。",
    },
    {
      question: "LinkToPromptはLPプロンプトとスクリーンショットの両方を出す？",
      answer:
        "はい。Rebuildモードは公開HTMLからAI向けテキストプロンプトを返し、キャプチャ成功時は任意フルページスクリーンショットが横に表示されます。スクリーンショット失敗時もテキストプロンプトは使えます。",
    },
    {
      question: "ランディングページに使うLinkToPromptモードは？",
      answer:
        "セクション構造とCTAにはRebuild。色・タイポ・余白の役割が必要ならCopy the designを追加。多くのチームはビルダーに貼る前に両方を1プロンプトにまとめます。",
    },
    {
      question: "v0、Lovable、Bolt、Cursorで同じプロンプトを使える？",
      answer:
        "はい。同じLinkToPromptエクスポートから始め、貼り方を調整：v0/Lovable/Boltはトリミングブロック、Cursorはリポ内markdownの@-mention。主CTA1つと非目標は全ツールで共通に。",
    },
    {
      question: "JavaScript多めのランディングでも動く？",
      answer:
        "LinkToPromptは公開HTMLを読み、ページJavaScriptは完全実行しないためSPAは薄く抽出されることがあります。より静的な公開URLを選ぶか、プロンプト前に不足FAQ／価格行を手動で足してください。",
    },
  ],
};

export default translation;