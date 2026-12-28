import { getCollection, type CollectionEntry } from 'astro:content'

export type BlogPost = CollectionEntry<'blog'>

export type TagSummary = {
  tag: string
  count: number
}

// 本番ビルドでは draft: true の記事を外す。開発サーバー（pnpm dev）では確認用に表示する。
export const getBlogPosts = async (): Promise<BlogPost[]> => {
  const posts = await getCollection('blog', ({ data }) => (import.meta.env.PROD ? !data.draft : true))
  return posts.sort((a, b) => {
    const diff = b.data.date.valueOf() - a.data.date.valueOf()
    if (diff !== 0) return diff
    return a.id.localeCompare(b.id)
  })
}

export const getAllTags = (posts: BlogPost[]): TagSummary[] => {
  const counts = new Map<string, number>()
  for (const post of posts) {
    for (const tag of new Set(post.data.tags)) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'ja'))
}

export const getPostsByTag = (posts: BlogPost[], tag: string): BlogPost[] =>
  posts.filter((post) => post.data.tags.includes(tag))

// YAML の日付（YYYY-MM-DD）は UTC 0 時として解釈されるため、UTC 基準で整形してタイムゾーン差による日付ズレを防ぐ。
export const formatDate = (date: Date): string => {
  const year = date.getUTCFullYear()
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  const day = String(date.getUTCDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const getPostUrl = (id: string): string => `/blog/${id}/`

export const getTagUrl = (tag: string): string => `/tags/${encodeURIComponent(tag)}/`
