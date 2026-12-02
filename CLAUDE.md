# Agora株式会社 コーポレートサイト（作業ルール）

## 概要

- 公開先：https://agorabiz.co.jp （GitHub Pages）
- 技術：Astro（静的サイト）、Markdownでコンテンツを管理
- 言語：日本語（既定）と英語（`/en/` 以下）の2言語
- 公開：`main` ブランチへのpushで、GitHub Actionsが自動的に公開する

## 最重要ルール

1. **コンテンツ更新は、必ず日本語版と英語版の両方を同時に作成・修正する。** 片方だけの更新は行わない。
2. **pushは、ユーザーが「公開してOK」「pushしてください」などと明示した場合のみ行う。** 指示がない限り、コミットまでにとどめる（pushすると即時公開されるため）。
3. **公開前に必ずビルドを確認する**（`npm run build` がエラーなく完了すること）。
4. **実績ページでは、企業名・クライアント名・製品名（取引先を特定できるもの）を掲載しない。** 業界の分類で表記する。
5. **機密情報（APIキー、パスワード、個人の連絡先など）をリポジトリに入れない。**

## ブログ記事・ニュースの追加

| 種類 | 日本語版 | 英語版 |
|---|---|---|
| ブログ | `src/content/blog/` | `src/content/blog-en/` |
| ニュース | `src/content/news/` | `src/content/news-en/` |

- **ファイル名は日英で同じにする**（例：`2026-12-15-shop-open.md`）。
- 先頭に次の項目を書く（Markdownのfrontmatter）。

```markdown
---
title: "記事のタイトル"
date: 2026-12-15
summary: "一覧や検索結果に表示される短い説明"
draft: false
---
```

- `draft: true` にすると、公開されない（下書き用）。
- 本文の見出しは `##` を使う。読みやすさのため、3〜6個程度の見出しを付ける。
- 日本語版と英語版は、直訳ではなく、同じ内容を自然な英語にする。

## 実績の追加・修正

- データは `src/data/achievements.ts` にある（`ja` と `en` の両方を持つ）。
- 追加・修正時は、**日英の両方**のデータを更新する。
- 一覧ページ（`/achievements/`）、詳細ページ、トップのブロックは、このデータから自動で生成される。

## ページの修正

- 日本語版：`src/pages/` 直下（例：`services.astro`、`about.astro`）
- 英語版：`src/pages/en/` 以下（同じファイル名）
- 共通の部品：`src/components/`（ヘッダー、フッター、実績ブロック など）
- 画面の表示文言（ヘッダー・フッターの共通文言）：`src/i18n/ui.ts`

## 作業の流れ（推奨）

1. 対象のファイルを修正する（日英の両方）。
2. `npm run build` でビルドが通ることを確認する。
3. 変更内容を、ユーザーに確認してもらう。
4. ユーザーが公開を指示したら、コミットして `git push origin main` を行う。
5. GitHub Actionsの「Deploy to GitHub Pages」が成功したことを確認し、ユーザーに報告する。

## コミットの書き方

- 件名は、変更内容が分かる短い英語または日本語にする。
- 本文の末尾に、次の2行を入れる。

```
Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_015Zv5pWbNxvGmpD8LJtskzr
```
