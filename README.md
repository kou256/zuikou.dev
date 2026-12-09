# zuikou.dev
- ポートフォリオサイト用のプロジェクト
- Vitepressを使用して作成している
- ホスティングにはFirebase Hostingを使用している

## ディレクトリ構成
- `docs/`: ページとして公開するMarkdownファイルやページ構成を管理しているディレクトリ
    - `index.md`: アクセス時に最初に表示されるページ
    - `about-me.md`: これまでの使用言語などを記載しているページ
    - `projects.md`: これまでに作成したプロジェクトなどについて説明しているページ
    - `.vitepress/config.ts`: ページ構成などを設定するファイル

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
    
