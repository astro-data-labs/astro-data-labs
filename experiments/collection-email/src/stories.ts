import { getCollection } from 'astro:content';

export async function stories(site: URL) {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => a.id.localeCompare(b.id)).map(post => ({
    post,
    card: {
      title: post.data.title,
      summary: post.data.summary,
      href: new URL('/#' + post.id, site).href,
    },
  }));
}
