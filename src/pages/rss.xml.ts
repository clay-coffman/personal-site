import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const posts = await getCollection("blog", ({ data }) => !data.draft && !data.unlisted);
  return rss({
    title: "Clay Coffman",
    description: "Writing on healthcare, AI, and the business of medicine.",
    site: context.site ?? "https://about-clay.com",
    items: posts
      .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
      .map((post) => ({
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.pubDate,
        link: `/writing/${post.id}`,
      })),
  });
}
