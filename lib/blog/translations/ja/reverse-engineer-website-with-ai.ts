import type { BlogPostTranslation } from "../types";

const translation: BlogPostTranslation = {
  title: "AIでウェブサイトをリバースエンジニアリング（プロンプト＋スクリーンショット）",
  description:
    "AIで公開サイトをリバースエンジニアリング：分解／再構築プロンプトと任意のフルページスクリーンショット—無料・ログイン不要—Cursor、Bolt、v0、Lovable、Claude向け。",
  readingTime: "12分",
  sections: [
    {
      heading:
        "TL;DR：公開URL → 分解ブリーフ + 再構築プロンプト + 任意のスクリーンショット",
      paragraphs: [
        "**LinkToPrompt**は、任意の公開ウェブサイトURLをAI向けテキストプロンプト（多くの場合構造化されたデザインシステム詳細付き）と任意のフルページスクリーンショットに変える無料Webツール（ログイン不要）です。**AIでウェブサイトをリバースエンジニアリング**するには、ライブページを盗むためではなく**分析**の参照として扱います：[LinkToPrompt](https://www.linktoprompt.com/en)または[/#tool](/#tool)にURLを貼り、レイアウト・コンポーネント・CTAを分解し、Cursor、Bolt、v0、Lovable、Claudeで再構築します。キャプチャが失敗しても**テキストプロンプトは有効**です。",
        "この経路は[ウェブサイト複製プロンプト：無料URLからAIプロンプト＋スクリーンショット](/blog/turn-website-into-ai-prompt)、[サイト再構築向けスクリーンショットからプロンプト](/blog/screenshot-to-prompt-website-rebuild)、[Lovable.devからNext.js](/blog/lovable-to-nextjs-prompt)、[Webアプリ複製：AIで任意のUIをコピー](/blog/clone-web-app-ui-with-ai)と組み合わせてください。",
      ],
    },
    {
      heading: "「reverse engineer website design」が意味すべきこと",
      paragraphs: [
        "有用なリバースエンジニアリングは**構造リテラシー**です：ページ上でどの帯が積み重なるか、どのUI部品が繰り返されるか、ナビとCTAが注意をどう誘導するか、タイポ／スペーシングの役割が階層をどう読みやすくするか。アセットの盗用、ロゴ複製、そっくりブランドの出荷ではありません。",
        "マーケ、料金、ドキュメントなど、初期HTMLにコピーが現れる公開画面から始めます。LinkToPromptは公開HTMLのみを読み、JavaScript重いアプリは完全には実行しません。SPAの抽出が薄い場合は静的URLを優先してください。まず平易な言葉で分解を書きます（セクション → コンポーネント → トークン → インタラクション）。モデルは「あのサイトみたいに」と汎用カードを捏造しますが、順序付きセクションの凍結ブリーフには従います。分解後のコーディング再構築：[Webアプリ複製とAI：URLから再構築プロンプト](/blog/clone-web-app-ui-with-ai)。",
      ],
      bullets: [
        "分析パスごとに公開URL1つ／画面1つ",
        "ビジュアル磨き込みの前に構造とラベル",
        "公開やクライアント納品の前に自社ブランディング",
        "編集済みブリーフは「これを複製」だけのチャットより優れる",
      ],
    },
    {
      heading: "LinkToPromptモードでステップバイステップ",
      paragraphs: [
        "[/#tool](/#tool)を開き、公開http(s)URLを貼り、作業に合うモードを選びます：",
        "**Rebuild this web app** — セクション順、コンポーネント領域、フォーム項目、CTAラベルをコーディングエージェント向けに欲しいときに最適。手書き分解の後（または代わりに）エクスポートが既に重要な帯を列挙しているときに使います。",
        "**Copy the design** — リバースエンジニアリングがトークン（色、フォント役割、スペーシングリズム、角丸、視覚的重み）中心のときに最適。Design出力を「tokens」見出し下に分析へ統合。[AIでサイトのデザインシステムをコピー](/blog/copy-website-design-system-ai)でより深いトークンワークフロー。",
        "**Page as context** — まだコードを求めず、ChatGPTやClaudeで調査分解（「IAを要約」「コンバージョン要素を列挙」「階層を批評」）に最適。",
        "**Custom** — 特定のレンズ：アクセシビリティ概要、競合分解チェックリスト、「全CTAと遷移先ラベルを列挙」など。",
        "貼り付け先に合わせてターゲットツール（ChatGPT、Claude、Cursor、v0、Lovable、Bolt、Generic）を選びます。視覚参照を添付するなら任意フルページスクリーンショットを有効のまま。生成後**編集**：製品名修正、メガメニュー雑音削除、再構築しない領域をマーク。",
      ],
      bullets: [
        "Rebuild → 構造とインタラクションマップ",
        "Design → トークンと階層の手がかり",
        "Context → コード圧力なしの文書分析",
        "Custom → 一つの焦点を絞ったリバースエンジニアリング質問",
        "スクリーンショットは任意；文字列の正はテキストプロンプト",
      ],
    },
    {
      heading: "コピペ：リバースエンジニアリング分析プロンプトテンプレート",
      paragraphs: [
        "チャットで使うか`reverse-engineer.md`として保存。LinkToPromptエクスポート（と任意スクリーンショット）から空欄を埋めます。見出しは安定させる—モデルは自由散文より確実に従います。",
        "**Reference** — 公開URLと一文の製品カテゴリ（例：B2B分析マーケページ）。",
        "**Page goal** — 訪問者がすべきこと／理解すべきこと（訪問者の言葉での主CTA）。",
        "**Information architecture (top → bottom)** — 番号付き帯：ナビラベル；ヒーロー（H1、サブコピー、主／副CTA）；各コンテンツセクション；重要なフッター列。",
        "**Component hierarchy** — 各帯の構成要素（header、heroスタック、機能カードグリッド、料金表、FAQアコーディオン、フォーム）。反復パターンと変化（アイコン＋タイトル＋本文；プラン名＋価格＋機能リスト）を記録。",
        "**Navigation & wayfinding** — 主ナビ項目、明白ならsticky挙動、フッターとヘッダーの重なり、ページ内アンカー。",
        "**Typography & spacing cues** — ディスプレイ対本文役割、相対サイズ差（H1 vs H2 vs 本文）、コンテンツ最大幅の感覚、セクションpadding密度、カード間隔。不明は「unknown — keep simple」。",
        "**CTA map** — ページからの正確なラベル文字列で全主／副アクション；ファーストビュー上 vs 下流ファネル配置を記録。",
        "**Visual reference notes** — 任意スクリーンショットから2〜3観察（整列、コントラスト、視覚的重み）。スクリーンショットなしなら短く。",
        "**Rebuild brief** — コーディングツールに次に何を構築するか（スタック、自社ブランド、モックデータ、非目標）を述べる一段落。",
        "**Constraints** — このブリーフのセクション順とCTAラベルに合わせる；価格・推薦文・評価・指標を捏造しない；第三者ロゴ・商標はプレースホルダー；3〜5の受け入れチェックボックスで終える。",
        "テンプレート記入後、AIツールに貼り付け。停止条件と受け入れ基準は[AIコーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。次がReact／Next.js＋Tailwind実装なら、この分解と[ウェブサイトURLからReact＆Tailwindコード](/blog/url-to-tailwind-react-prompt)を併用。",
      ],
      bullets: [
        "記憶だけでなく編集済みLinkToPromptマークダウンから記入",
        "コードを求める前にコンポーネント名を付ける",
        "CTA文字列はページ由来（または意図的な書き換え）",
        "不明な視覚詳細 → 短いメモ、捏造の磨き込みはしない",
      ],
    },
    {
      heading: "文書化された分解から再構築プロンプトへ",
      paragraphs: [
        "テンプレートが埋まったら、**文書分解**と**LinkToPromptエクスポート**を統合：ライブページと一致すればエクスポートのセクション順を維持し、スタックに明確なら自コンポーネント名を維持。",
        "Cursorなどのコーディングエージェントで**Information architecture**と**Component hierarchy**を反映する短い計画を求め、帯ごとに実装。画像対応ツールなら同一ターンで任意スクリーンショットを添付；ラベルの正はマークダウン、間隔と重みは画像。v0、Lovable、Boltでは短縮ブリーフ（まずヒーロー＋1帯）を貼る。ChatGPTやClaudeではコード依頼前にContextモード分析。UI再構築戦術：[Webアプリ複製とAI](/blog/clone-web-app-ui-with-ai)。Tailwind中心スタックブリーフ：[URLからReact＆Tailwindプロンプト](/blog/url-to-tailwind-react-prompt)。",
      ],
    },
    {
      heading: "著作権と商標を尊重する",
      paragraphs: [
        "**学習とプロトタイピング**のためのリバースエンジニアリングはブランド複製とは異なります。著作権・商標・トレードドレスは独自デザイン、ロゴ、マーケコピーに依然適用されます。他社のマークや紛らわしいUIを自社のように出荷しないでください。",
        "実践ルール：**構造**から学ぶ—セクションリズム、コンポーネント分解、CTA配置—その後**ブランディングを置換**（名、ロゴ、色、トーン）してから公開。演習が「似たIA」であって「このブランドの再現」でないなら、オリジナルセクション文を優先。",
        "LinkToPromptは取得サイトの権利を付与しません。公開HTMLを読み（SSRF保護あり）、JavaScript重いページは完全実行せず、URL・プロンプト・スクリーンショットをサーバーに保存しません。OpenAIが抽出コンテンツをテキストプロンプト用に処理；LinkToPromptはスクリーンショットをOpenAIに送りません。",
      ],
    },
    {
      heading: "実URLで分解を試す",
      paragraphs: [
        "[ホームのツール](/#tool)を開き、公開参照URLを貼り、**Page as context**または**Rebuild this web app**を実行し、表示されたら任意スクリーンショットをダウンロードし、いかなるモデルにもコードを求める前に分析テンプレートを埋めます。抽出の基礎：[ウェブサイトをAIプロンプトに変換](/blog/turn-website-into-ai-prompt)。デザイントークン：[AIでサイトのデザインシステムをコピー](/blog/copy-website-design-system-ai)。画像＋テキスト：[スクリーンショットからプロンプト](/blog/screenshot-to-prompt-website-rebuild)。仕様チェックリスト：[AIコーディングツール向けプロンプトエンジニアリング](/blog/prompt-engineering-ai-coding-tools)。React＋Tailwind引き渡し：[ウェブサイトURLからReact＆Tailwindコード](/blog/url-to-tailwind-react-prompt)。フルUI再構築：[Webアプリ複製／任意UIをコピー](/blog/clone-web-app-ui-with-ai)。ビルダー引き渡し：[Bolt.new](/blog/clone-website-with-bolt)、[Lovable](/blog/clone-website-with-lovable)、[v0](/blog/clone-website-with-v0)、[GitHub Copilot](/blog/clone-website-with-github-copilot)、[LovableからNext.js](/blog/lovable-to-nextjs-prompt)。ショップ画面：[BoltまたはLovableでオンラインストアを再構築](/blog/rebuild-online-store-bolt-lovable)。",
      ],
    },
  ],
  faq: [
    {
      question:
        "ブランドをコピーせずAIでサイトをリバースエンジニアリングするには？",
      answer:
        "レイアウト・コンポーネント・ナビ・CTAを文書ブリーフ（またはLinkToPromptのRebuild/Contextエクスポート）に分解し、自社の名前・ロゴ・色・コピーで再構築。参照は構造と階層のため—第三者商標やそっくりブランディングの出荷のためではない。",
    },
    {
      question: "LinkToPromptとは？",
      answer:
        "LinkToPromptは、任意の公開サイトURLをAI向けテキストプロンプト（多くの場合構造化デザインシステム詳細付き）と任意フルページスクリーンショットに変える無料Webツール。ログイン不要。URL・プロンプト・スクリーンショットはサーバーに保存されません。",
    },
    {
      question:
        "リバースエンジニアリングに最適なLinkToPromptモードは？",
      answer:
        "文書分解にはPage as context、コーディングツール向けセクション／コンポーネント構造にはRebuild this web app、主にトークンと視覚階層にはCopy the design。Customは一つの焦点分析質問向け。",
    },
    {
      question:
        "ページをリバースエンジニアリングするのにフルページスクリーンショットは必要？",
      answer:
        "いいえ。公開HTMLからのAIテキストプロンプトで開始可能。任意スクリーンショットは間隔・整列・視覚的重みに役立つ。キャプチャ失敗時もテキストプロンプトは有効—視覚不明点は自分で記録。",
    },
    {
      question:
        "Cursorやv0向けにAIでサイトをコンポーネント分解できる？",
      answer:
        "はい。LinkToPromptエクスポート（または分析テンプレート）からコンポーネント階層を埋め、そのブリーフをCursor、v0、Lovable、Bolt、ChatGPT、Claudeに貼る。まず構造、次に視覚磨き込みを求める。",
    },
    {
      question: "JavaScript重いWebアプリでも動く？",
      answer:
        "LinkToPromptは公開HTMLを読みページJavaScriptは完全実行しないため、SPAは薄く抽出されることがある。公開マーケまたはドキュメントURLを優先するか、分析テンプレートで不足領域を手動追加。",
    },
    {
      question: "競合サイトのリバースエンジニアリングは許される？",
      answer:
        "学習やプロトタイピングのため公開ページを調べるのは一般的だが、著作権・商標・サイト規約は依然適用。独自ブランド資産の再現や、許可なく紛らわしい製品UIを出荷しないこと。",
    },
  ],
};

export default translation;