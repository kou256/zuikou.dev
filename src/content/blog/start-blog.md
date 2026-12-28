---
title: ブログをはじめました
date: 2026-12-28
tags:
  - Astro
  - Cloudflare
  - 雑記
description: zuikou.dev を VitePress から Astro と Cloudflare Workers へ移行し、ブログ機能を追加しました。
draft: false
---

`zuikou.dev` を VitePress から [Astro](https://astro.build/) と Cloudflare Workers（Static Assets）へ移行し、あわせてブログを追加しました。

## 構成について

できるだけシンプルな静的サイトとして保てるよう、次のような構成にしています。

- 記事は Astro の Content Collections を使い、Markdown（`.md`）のみで書いています
- クライアント側の JavaScript は出力しません
- 配色や余白は「瑞光（mizuhikari）」デザインシステムのトークンを使い、ライト / ダークは OS の設定に従います
- RSS フィード（[`/rss.xml`](/rss.xml)）とサイトマップ（[`/sitemap-index.xml`](/sitemap-index.xml)）を自動生成します

記事は `src/content/blog/` に次のような frontmatter を付けて置きます。下書きにしたいときは `draft: true` にすると、本番ビルドから自動で除外されます。

```yaml
---
title: 記事のタイトル
date: 2026-12-28
tags:
  - Astro
description: 記事の概要です。
draft: true
---
```

## これから書いていきたいこと

フロントエンドや IoT、最近気になっている Go、自分で運用している Pleroma インスタンスのことなどを、少しずつまとめていこうと思います。
