import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// ニュース・ブログの記事スキーマ（Markdownファイルの先頭に書く項目）
const articleSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  summary: z.string().optional(),
  draft: z.boolean().default(false),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: articleSchema,
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: articleSchema,
});

// 英語版の記事（日本語版と同じファイル名で作成する）
const newsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news-en' }),
  schema: articleSchema,
});

const blogEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog-en' }),
  schema: articleSchema,
});

export const collections = { news, blog, 'news-en': newsEn, 'blog-en': blogEn };
