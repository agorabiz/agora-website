# Agora株式会社 コーポレートサイト

https://agorabiz.co.jp

静的サイト（Astro）で作成し、GitHub Pagesで公開しています。

## 記事の更新方法（ニュース・ブログ）

記事は `src/content/news/`（ニュース）または `src/content/blog/`（ブログ）に、Markdownファイルを1つ追加して書きます。

### ファイルの書き方

ファイル名は `2026-12-15-shop-open.md` のように、英数字とハイフンで付けます。

```markdown
---
title: "記事のタイトル"
date: 2026-12-15
summary: "一覧や検索結果に表示される短い説明（省略可）"
draft: false
---

ここから本文を書きます。

## 見出し

本文の段落です。

- 箇条書き
- 箇条書き
```

- `draft: true` にすると、公開せずに保存しておけます。
- 見出しは「## 」で始めます。

## ページの修正

| 内容 | ファイル |
|---|---|
| 事業内容 | `src/pages/services.astro` |
| 会社概要 | `src/pages/about.astro` |
| トップページ | `src/pages/index.astro` |
| お問い合わせフォームのURL | `src/pages/contact.astro`（`FORM_EMBED_URL`） |
| プライバシーポリシー | `src/pages/privacy.astro` |

## 公開の仕組み

`main` ブランチに変更が反映されると、GitHub Actionsが自動でビルドして公開します（通常1〜3分）。
公開状態は GitHub の **Actions** タブで確認できます。

## ローカルでの確認（任意）

Node.js 22以上が入っている場合、次のコマンドで手元のプレビューを確認できます。

```bash
npm install
npm run dev
```

ブラウザで http://localhost:4321 を開きます。
