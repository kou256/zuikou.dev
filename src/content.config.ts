import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

// プロジェクト：src/content/projects/ に 1 件 1 ファイルの YAML で置く。ファイル名が id になる。
const projects = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.array(z.string()).min(1),
    tags: z.array(z.string()),
    link: z.url(),
    // 一覧での並び順（小さいほど上）
    order: z.number().int(),
  }),
})

// ブログ：src/content/blog/ に 1 記事 1 ファイルの Markdown で置く。ファイル名がスラッグ（id）になる。
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z
      .array(z.string().min(1).refine((tag) => !tag.includes('/'), 'タグに "/" は使えません'))
      .default([]),
    description: z.string(),
    draft: z.boolean().default(false),
  }),
})

export const collections = { projects, blog }
