import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getHome, getPosts, url } from '../lib/content';

export async function GET(context: APIContext) {
  const home = (await getHome()).data;
  return rss({
    title: home.name,
    description: home.description,
    site: new URL(url('/'), context.site),
    items: (await getPosts()).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: new URL(url(`/blog/${post.id}/`), context.site).href,
    })),
  });
}
