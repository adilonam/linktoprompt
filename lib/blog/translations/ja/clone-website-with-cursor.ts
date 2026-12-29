import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "Cursor Copy：プロンプトでウェブサイトをクローンする",
  description:
    "Cursor copy / サイトクローン：公開 URL を貼って無料のリビルドプロンプトと任意のスクリーンショットを取得し、両方をリポジトリに保存して1画面を再構築。",
  readingTime: "11分",
  sections: [
    {
      heading:
        "TL;DR：Cursor でウェブサイトをクローンする方法（cursor copy）は？",
      paragraphs: [
        "**TL;DR —** **Cursor copy** / **Cursor でウェブサイトをクローン**するとは、リポジトリの `git clone` ではなく、構造化プロンプトから UI を再構築することです。公開 URL を [LinkToPrompt](https://www.linktoprompt.com/en) / [/#tool](/#tool) に貼り、**Rebuild**（または **Design**）を選び、ターゲットを **Cursor** に設定して、無料の URL→プロンプト brief と**任意のフルページスクリーンショット**を生成します。両方をリポジトリに保存し、@-mention して、明確な受け入れ基準で1画面を再構築します。URL だけを渡して Cursor に「このサイトをクローンして」と頼むと多くは失敗し、エージェントが汎用レイアウトで穴を埋めます。画像が取れなくても**テキストプロンプトは使えます**。",
        "OpenAI 経由で公開 HTML から AI 向けテキストプロンプトが得られ、任意でダウンロード可能なフルページスクリーンショットもあります。LinkToPrompt はスクリーンショットを OpenAI に**送りません**。ブランド概要：[LinkToPrompt とは？](/blog/what-is-linktoprompt)。",
        "マルチツール UI プレイブック：[Web アプリクローンプロンプト](/blog/clone-web-app-ui-with-ai)。Lovable/Bolt/v0 の貼り付け手順：[Lovable、Bolt、v0 向けプロンプト](/blog/website-to-lovable-bolt-v0-prompt)。ランディング引き継ぎ：[URL からランディングページプロンプト](/blog/landing-page-prompt-from-url)。",
      ],
    },
    {
      heading: "公開 URL から Cursor 向けに何が得られる？",
      paragraphs: [
        "LinkToPrompt は公開 HTML を取得（SSRF チェック付き）、タイトル、meta/OG、見出し、ナビリンク、ボタン、フォーム、予算内の可視テキスト、画像 alt、色、リンクされたフォントなどのシグナルを抽出し、モードとターゲットツール向けに整えたプロンプトを OpenAI に依頼します。",
        "クローンに効くモード：**Rebuild this web app** は領域・コンポーネント・CTA；**Copy the design** は色・タイポ・余白の手がかり；**Page as context** はリビルド brief ではなく調査メモ向け；**Custom** は独自の目標文を追加するとき。",
        "正直な限界：アプリは公開 HTML のみ読み、JS 多用ページをブラウザのように完全には実行しません。URL・プロンプト・スクリーンショットはサーバーに保存しません。初期ドキュメントに構造が出るマーケやドキュメント URL を推奨。製品ツアー：[仕組み](/how-it-works)。",
      ],
      bullets: [
        "テキストプロンプト：公開 HTML からラベル・階層・レイアウトの手がかり",
        "任意のフルページスクリーンショット：余白と視覚的重みの補助",
        "ターゲットを Cursor にしてファイル指向エージェントに合う枠組み",
        "アカウント不要；IP あたりレート制限",
      ],
    },
    {
      heading: "URL から Cursor クローンプロンプトまでの手順は？",
      paragraphs: [
        "**1. 1画面を選ぶ。** ランディングヒーロー、料金、設定など単一の公開ページ—製品全体ではない。[/#tool](/#tool) を開き URL を貼る。",
        "**2. 生成を設定。** モード：Rebuild（構造）または Design（トークン）。ターゲット：**Cursor**。エージェントチャットで視覚参照を付けるなら任意スクリーンショットを有効のまま。",
        "**3. markdown を編集。** 製品名を修正、フッター／法務のノイズ行を削り、スタック制約（「Next.js App Router, TypeScript, Tailwind」）と**非目標**（認証なし、モックデータのみ）を列挙。`references/page-spec.md` のような名前でリポジトリに保存。",
        "**4. スクリーンショットを保存。** 表示されたらフルページ画像をダウンロード（例：`references/page.png`）。キャプチャ失敗時はテキストプロンプトで進め、視覚の不明点は自分でメモ。",
        "**5. Cursor に brief。** Agent/Chat で markdown を @-mention（画像は Cursor 設定が受け付けるとき）。領域をファイルにマップする短い計画を求めてから実装。構造優先、仕上げは後。",
      ],
      bullets: [
        "初回 Cursor セッションは参照 URL 1つ",
        "編集済み markdown を git に、消える一時貼り付けではない",
        "非目標とスタックを spec と同じメッセージに明記",
        "プロンプト内文字列とスクリーンショットのレイアウトに紐づく受け入れチェック",
      ],
    },
    {
      heading: "クローンをレール上に保つ Cursor への brief の仕方は？",
      paragraphs: [
        "最初に**ファイル境界**を名指し：`app/page.tsx`、`components/hero.tsx`、`components/site-header.tsx`、`lib/mock-data.ts`。LinkToPrompt の rebuild セクションを fenced `reference spec` として貼るか @ 添付。markdown は**ラベルとセクション順**の規範、スクリーンショット（添付時）は**余白・揃え・視覚的重み**の規範と伝え、テキストにない testimonial・指標・価格の捏造を禁止。",
        "大きな diff の前に計画を依頼：コンポーネント一覧、データ駆動バンドの props、参照文字列に合うモック fixture。その後実装を承認。フォローは外科的（「`page-spec.md` の文字列に H1 を合わせる」）で、「ページやり直し」ではない。",
        "参照成果物をリポジトリに置き、後のセッションでも同じファイルを @-mention できるように。LinkToPrompt は生成履歴を保持しません—git が監査証跡。",
        "ランディング転換構造：[URL からランディングプロンプト](/blog/landing-page-prompt-from-url) と [ランディング再構築プロンプト](/blog/rebuild-landing-page-prompt)。spec の規律：[AI コーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。",
      ],
    },
    {
      heading: "Cursor で Rebuild と Design はいつ使い分ける？",
      paragraphs: [
        "コンポーネント領域と CTA コピーが必要なら **Rebuild**。**Design** は構造は合うが色・タイポ役割・余白がずれるとき—短いトークンブロックを同じ Cursor スレッドに貼る。多くのチームは両エクスポートを `page-spec.md` にマージしてからコードを依頼。",
        "ファイル計画より ChatGPT や Claude 向け調査メモが主なら Context モードと [ウェブサイトからプロンプト生成](/blog/website-to-prompt-chatgpt-claude)—結論を制約として Cursor に戻す。",
        "次は App Router ファイル？ [HTML から Next.js 変換プロンプト](/blog/url-to-nextjs-prompt)。",
      ],
    },
    {
      heading: "Cursor クローン完了とみなす前に何を確認する？",
      paragraphs: [
        "**情報設計**を比較：一次ナビラベル、セクション順、見出しレベルが整理済みプロンプトと同じか。次に brief で指定したデスクトップ幅でスクリーンショットと視覚階層を照合。",
        "捏造のビジネスコピーを削除—偽の統計・受賞・ testimonial。レスポンシブは自分で確認；エージェントは desktop-first になりがち。",
        "他のワークフローは [Blog](/blog)、ライブ参照ページが変わって新しいエクスポートが必要なら [LinkToPrompt](https://www.linktoprompt.com/en) へ。無料キャプチャ：[フルページサイトスクリーンショット](/blog/full-page-website-screenshot-free)。",
      ],
    },
  ],
  faq: [
    {
      question:
        "Cursor でウェブサイトをクローンする方法（git リポジトリのクローンとの違い）は？",
      answer:
        "Cursor でのサイトクローンは構造化プロンプトから公開ページを再構築することであり、git clone ではありません。LinkToPrompt で URL→プロンプト brief（と任意のスクリーンショット）を生成し、リポジトリに保存、@-mention し、明確な受け入れ基準で1画面の実装を Cursor に依頼します。",
    },
    {
      question: "「cursor copy」やサイトクローンプロンプトとは？",
      answer:
        "公開ページのラベル・セクション・レイアウトを記述した、凍結された AI 向け markdown brief（と任意のフルページスクリーンショット）で、裸の URL から推測せず Cursor が画面をコピー／再構築できます。",
    },
    {
      question:
        "LinkToPrompt の代わりに Cursor でライブ URL を開ける？",
      answer:
        "チャットに URL を貼れますが、信頼できるページ記述は依然必要です。LinkToPrompt は公開 URL を編集可能な markdown brief（と任意スクリーンショット）にし、git で版管理して一貫して @-mention できます。",
    },
    {
      question: "Cursor ワークフローでスクリーンショットは必須？",
      answer:
        "いいえ。スクリーンショットがなくても LinkToPrompt はテキストプロンプトを生成します。あれば画像を添付；なければテキストで進め、視覚ギャップは自分でメモ。",
    },
    {
      question: "Cursor でクローンするのに LinkToPrompt のどのモード？",
      answer:
        "構造と CTA は Rebuild；トークンと視覚階層は Design。多くのチームは両方実行し、Cursor にプロンプトする前に1つの参照ファイルにセクションをマージします。",
    },
    {
      question: "JS 多用の SPA でも動く？",
      answer:
        "LinkToPrompt は公開 HTML を読み、ページの JavaScript を完全実行しないため、SPA は薄く抽出されることがあります。静的マーケ／ドキュメント URL を優先するか、Cursor に brief する前に不足領域を手で追加してください。",
    },
    {
      question: "Cursor で他サイトのデザインをクローンするのは合法？",
      answer:
        "公開ページを学習・プロトタイプの spec にするのは一般的ですが、著作権・商標・トレードドレスは適用されます。特徴的なデザインやアセットの再利用許可がない限り、自社ブランディングで再構築してください。",
    },
    {
      question: "LinkToPrompt は Cursor 向けにプロンプトとスクリーンショットの両方？",
      answer:
        "はい。公開 HTML から AI 向けテキストプロンプトと、任意のダウンロード可能なフルページスクリーンショットが得られます。スクリーンショットがなくても、Cursor の @-mention ワークフローではテキストプロンプトが使えます。",
    },
  ],
};

export default translation;