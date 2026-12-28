import rss from '@astrojs/rss'
import type { APIRoute } from 'astro'
import { getBlogPosts, getPostUrl } from '../lib/blog'

export const GET: APIRoute = async (context) => {
  if (!context.site) {
    throw new Error('astro.config.mjs に site を設定してください')
  }

  const posts = await getBlogPosts()

  return rss({
    title: 'zuikou.dev',
    description: 'kou256 のブログです。',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: getPostUrl(post.id),
      categories: post.data.tags,
    })),
    customData: '<language>ja</language>',
  })
}
