# Repository Guidelines

## プロジェクト構成とモジュール配置
- サイトは Astro で作った静的サイトです。クライアント側の JavaScript は出していません。
- `src/pages/` はページです。ファイルの場所がそのまま URL になります（`index.astro`、`404.astro`、`blog/`、`tags/`、`rss.xml.ts`）。
- `src/layouts/Base.astro` は全ページ共通の head（OGP・RSS・sitemap を含む）、ヘッダー、ナビ、ソーシャルリンクを持ちます。
- `src/components/` はページで使う Astro コンポーネントを配置します（例: `Projects.astro`, `Skills.astro`, `BlogPostCard.astro`, `RecentPosts.astro`）。
- `src/data/` はスキルの一覧データです。
- `src/lib/blog.ts` はブログ記事の取得・並び替え・タグ集計・日付整形・URL 生成をまとめた共通ロジックです。本番ビルドでは `draft: true` の記事を外します。
- `src/content/projects/` はプロジェクトです。1 件 1 ファイルの YAML で、ファイル名が id になります。項目（title / description / tags / link / order）は `src/content.config.ts` のスキーマで検査されます。
- `src/content/blog/` はブログ記事です。1 記事 1 ファイルの Markdown（`.md` のみ、MDX は未使用）で、ファイル名がスラッグ（id）になります。項目（title / date / tags / description / draft）は `src/content.config.ts` のスキーマで検査されます。`src/content/blog/` は `kou256/documents` から GitHub Actions の同期 PR（`sync/documents`）で管理されるため、直接編集せず `kou256/documents` 側で更新します。
- `src/icons/devicon/` はスキルのアイコン（devicon の SVG、MIT）です。色は `currentColor` にしてあります。スキルを足すときは、devicon の npm パッケージから SVG を取り、`fill` を外して置きます。
- デザインは「瑞光（mizuhikari）」デザインシステムに沿っています。`src/styles/tokens.css` はその色・余白・角丸・書体のトークンの写しです。値を直接書かず、`var(--surface-100)` のようにトークンを参照します。文字の大きさは `font: var(--font-label); letter-spacing: var(--tracking-label);` のように、瑞光の文字の型（display / title / heading / body / body-sm / label / meta / caption）を対で使います。
- `src/styles/global.css` は全体のスタイルと共通クラス（`zdk-column`、`zdk-section`、`zdk-card`、`zdk-chip`、`zdk-badge`、`zdk-prose` など）を管理します。
- `public/` はそのまま配信するファイルです（`_headers`、`robots.txt` など）。ファビコン（`favicon.svg` / `favicon.ico` / `apple-touch-icon.png`）と OGP 画像（`og-image.png`）はロゴの仮の印から作っています。正式なロゴができたら差し替えます。`public/images/posts/` は `kou256/documents` から同期 PR（`sync/documents`）で管理されるため、直接編集しません。
- `astro.config.mjs` は Astro の設定（`@astrojs/sitemap` や Shiki のライト / ダークテーマなど）です。

## ビルド・テスト・開発コマンド
- Node.js と pnpm のバージョンは `mise.toml` で固定しています。`mise install` で導入します。
- Workers Builds は `mise.toml` を読まないため、Node.js のバージョンは `.node-version` にも書いています。更新するときは両方をそろえます。
- `pnpm install` で依存関係をインストールします。pnpm の設定（`overrides` や `allowBuilds`）は `pnpm-workspace.yaml` で管理します。
- `pnpm dev` でローカルの Astro 開発サーバーを起動します。
- `pnpm check` で `.astro` と TypeScript の型チェックをします。
- `pnpm build` で `dist/` に静的サイトをビルドします。
- `pnpm preview` でビルド成果物をプレビューします。
- `pnpm preview:worker` でビルド成果物を Workers のローカル環境（`wrangler dev`）で配信します。本番に近い 404 やヘッダーの挙動を確認できます。

## コーディングスタイルと命名規則
- Astro コンポーネントと TypeScript は 2 スペースインデントを使います。
- script ブロックは既存に合わせてシングルクォートを優先します。
- コンポーネント名は `PascalCase`、ファイル名は `PascalCase.astro` を維持します。
- Lint/Format は未導入のため、周辺ファイルのスタイルに合わせます。

## テストガイドライン
- 自動テストは未設定です。
- PR 前に `pnpm check` と `pnpm build` を実行し、`pnpm preview` で見た目の崩れがないか確認します。

## コミットと PR ガイドライン
- コミットメッセージのプレフィックスは、以下の種類のみを使用してください。
形式は `プレフィックス: 絵文字 要約` とし、プレフィックスと絵文字をセットで使用してください。

| プレフィックス | 絵文字 | コード | 説明 |
| --- | --- | --- | --- |
| feat | ✨ | :sparkles: | 新機能の追加 |
| fix | 🐛 | :bug: | バグ修正 |
| docs | 📝 | :memo: | ドキュメントのみの変更 |
| style | 💄 | :lipstick: | コードの意味に影響しない変更 |
| refactor | ♻️ | :recycle: | バグ修正や新機能追加以外のコード変更 |
| perf | ⚡️ | :zap: | パフォーマンスを改善するコード変更 |
| test | ✅ | :white_check_mark: | 不足しているテストの追加や既存テストの修正 |
| chore | 🔧 | :wrench: | ビルドプロセスや補助ツールの変更 |
| merge | 🔀 | :twisted_rightwards_arrows: | ブランチのマージ |
| remove | 🔥 | :fire: | ファイルやコードの削除 |
| wip | 🚧 | :construction: | 作業中の機能 |
| deps | ⬆️ | :arrow_up: | 依存関係の更新 |
| deps | ➕ | :heavy_plus_sign: | 依存関係の追加 |
| deps | ➖ | :heavy_minus_sign: | 依存関係の削除 |
| ci | 👷 | :construction_worker: | CI/CDの追加・更新 |

- PR には簡潔な概要、関連 Issue のリンク、UI 変更の前後スクリーンショットを含めます。
- 実行したコマンド（例: `pnpm build`）を PR 説明に記載します。

## 設定・デプロイ注意点
- ナビゲーション、フッター、メタデータは `src/layouts/Base.astro`、ソーシャルリンクは `src/components/SocialLinks.astro` を更新します。
- サイトは Cloudflare Workers（Static Assets）でホスティングしています。Worker の設定は `wrangler.jsonc` で管理します。
- デプロイは Cloudflare の Workers Builds（Git 連携）で行います。`master` への push で本番デプロイ、その他のブランチでは Preview URL が発行されます。ビルド設定はリポジトリではなく Cloudflare ダッシュボードにあります。
- `wrangler.jsonc` の `compatibility_date` は Renovate では更新されないため、定期的に見直します。
