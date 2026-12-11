# zuikou.dev
- ポートフォリオサイト用のプロジェクト
- [Astro](https://astro.build/)を使用して作成している
- ホスティングにはCloudflare Workers（Static Assets）を使用している

## ディレクトリ構成
- `src/pages/`: ページ。ファイルの場所がそのままURLになる
    - `index.astro`: トップページ（スキルとプロジェクト）
    - `404.astro`: 存在しないURLで表示するページ
- `src/layouts/Base.astro`: 全ページ共通のhead、ヘッダー、ナビゲーション
- `src/components/`: ページで使う部品
- `src/data/`: スキル（`skills.ts`）の一覧
- `src/content/projects/`: プロジェクト（1 件 1 ファイルの YAML。項目は `src/content.config.ts` で定義）
- `src/icons/devicon/`: スキルのアイコン（[devicon](https://devicon.dev/) の SVG、MIT ライセンス）
- `src/styles/tokens.css`: 瑞光デザインシステムのトークン（色、余白、角丸、書体）
- `src/styles/global.css`: サイト全体のスタイルと、カードやチップなどの共通クラス
- `public/`: そのまま配信するファイル（`_headers`、ファビコンなど）
- `astro.config.mjs`: Astroの設定ファイル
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
