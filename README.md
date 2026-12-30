# zuikou.dev
- ポートフォリオサイト用のプロジェクト
- [Astro](https://astro.build/)を使用して作成している
- ホスティングにはCloudflare Workers（Static Assets）を使用している

## ディレクトリ構成
- `src/pages/`: ページ。ファイルの場所がそのままURLになる
    - `index.astro`: トップページ（スキル、プロジェクト、最新記事）
    - `blog/`: ブログ一覧（`/blog/`）と記事ページ（`/blog/<slug>/`）
    - `tags/`: タグ一覧（`/tags/`）とタグ別記事一覧（`/tags/<tag>/`）
    - `rss.xml.ts`: RSS フィード（`/rss.xml`）
    - `404.astro`: 存在しないURLで表示するページ
- `src/layouts/Base.astro`: 全ページ共通のhead（OGP・RSS・sitemap を含む）、ヘッダー、ナビゲーション
- `src/components/`: ページで使う部品
- `src/data/`: スキル（`skills.ts`）の一覧
- `src/lib/blog.ts`: ブログ記事の取得・並び替え・タグ集計などの共通ロジック（本番ビルド時は `draft: true` を除外）
- `src/content/projects/`: プロジェクト（1 件 1 ファイルの YAML。項目は `src/content.config.ts` で定義）
- `src/content/blog/`: ブログ記事（1 記事 1 ファイルの Markdown のみ。項目は `src/content.config.ts` で定義）。`kou256/documents` から同期 PR（`sync/documents`）で更新されるため、直接編集せず `kou256/documents` 側で管理する
- `src/icons/devicon/`: スキルのアイコン（[devicon](https://devicon.dev/) の SVG、MIT ライセンス）
- `src/styles/tokens.css`: 瑞光デザインシステムのトークン（色、余白、角丸、書体）
- `src/styles/global.css`: サイト全体のスタイルと、カードやチップ、記事本文などの共通クラス
- `public/`: そのまま配信するファイル（`_headers`、ファビコン、OGP 画像、`robots.txt` など）。`public/images/posts/` 配下の記事画像は `kou256/documents` から同期 PR（`sync/documents`）で管理されるため、直接編集しない
- `astro.config.mjs`: Astroの設定ファイル（`@astrojs/sitemap`、Shiki テーマなど）
- `wrangler.jsonc`: Cloudflare Workers の設定ファイル

## 開発
- Node.jsおよびpnpmのバージョンは[mise](https://mise.jdx.dev/)で管理しており、`mise.toml`で固定している
    - Node.js 26.15.0
    - pnpm 12.28.0
- miseのインストールとシェルへの組み込みは[公式ドキュメント](https://mise.jdx.dev/getting-started.html)を参照する
- Node.jsおよびpnpmのインストール
    ```shell
    mise trust
    mise install
    ```
- パッケージのインストール
    ```shell
    pnpm install
    ```
- 開発サーバーの起動
    ```shell
    pnpm dev
    ```
- 型チェック
    ```shell
    pnpm check
    ```
- 静的ページのビルド（`dist/` に出力される）
    ```shell
    pnpm build
    ```
- Workers のローカル環境でビルド成果物を確認する
    ```shell
    pnpm build
    pnpm preview:worker
    ```

## デプロイ
- Cloudflare の Workers Builds でGitHubリポジトリと連携している
    - `master` へのpushで本番にデプロイされる
    - その他のブランチへのpushではPreview URLが発行される
- ビルドコマンドなどの設定はCloudflareのダッシュボードで管理している
- Workers Buildsは`mise.toml`を読まないため、Node.jsのバージョンを`.node-version`にも書いている
