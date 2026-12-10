# zuikou.dev
- ポートフォリオサイト用のプロジェクト
- Vitepressを使用して作成している
- ホスティングにはCloudflare Workers（Static Assets）を使用している

## ディレクトリ構成
- `docs/`: ページとして公開するMarkdownファイルやページ構成を管理しているディレクトリ
    - `index.md`: アクセス時に最初に表示されるページ
    - `about-me.md`: これまでの使用言語などを記載しているページ
    - `projects.md`: これまでに作成したプロジェクトなどについて説明しているページ
    - `.vitepress/config.ts`: ページ構成などを設定するファイル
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
    pnpm docs:dev
    ```
- 静的ページのビルド
    ```shell
    pnpm docs:build
    ```
- Workers のローカル環境でビルド成果物を確認する
    ```shell
    pnpm docs:build
    pnpm docs:preview:worker
    ```

## デプロイ
- Cloudflare の Workers Builds でGitHubリポジトリと連携している
    - `master` へのpushで本番にデプロイされる
    - その他のブランチへのpushではPreview URLが発行される
- ビルドコマンドなどの設定はCloudflareのダッシュボードで管理している
- Workers Buildsは`mise.toml`を読まないため、Node.jsのバージョンを`.node-version`にも書いている
