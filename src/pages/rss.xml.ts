import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getPosts, postUrl } from "../lib/posts.ts";
import { site } from "../site.config.ts";

export const GET: APIRoute = async (context) => {
  const posts = await getPosts();
  return rss({
    title: site.title,
    description: site.description,
    site: context.site ?? site.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: post.data.publishedAt,
      link: postUrl(post),
      categories: post.data.tags,
    })),
    trailingSlash: false,
    customData: `<language>${site.locale}</language>`,
  });
};
