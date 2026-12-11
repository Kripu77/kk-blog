import { getCollection, type CollectionEntry } from "astro:content";
import readingTime from "reading-time";
import { site } from "../site.config.ts";
import { isWithinDays } from "./dates.ts";

export type Post = CollectionEntry<"posts">;

const isPublishable = (post: Post) => import.meta.env.DEV || !post.data.draft;

const byNewestFirst = (a: Post, b: Post) =>
  b.data.publishedAt.getTime() - a.data.publishedAt.getTime();

export async function getPosts() {
  const posts = await getCollection("posts", isPublishable);
  return posts.sort(byNewestFirst);
}

export const minutesRead = (post: Post) =>
  Math.max(1, Math.round(readingTime(post.body ?? "").minutes));

export function getNextPost(posts: Post[], current: Post) {
  const index = posts.findIndex((post) => post.id === current.id);
  const older = posts[index + 1];
  const newestOther = posts.find((post) => post.id !== current.id);
  return older ?? newestOther;
}

export const postUrl = (post: Post) => `/posts/${post.id}`;

export const lastModified = (post: Post) =>
  post.data.updatedAt ?? post.data.publishedAt;

export const isRecentlyUpdated = (post: Post) =>
  post.data.updatedAt !== undefined &&
  isWithinDays(post.data.updatedAt, site.recentlyUpdatedDays);
