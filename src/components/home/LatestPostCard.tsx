import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import { formatDate, getAllPosts } from "@/lib/blog";

/** Small card for the Hero. Renders nothing until there is a post. */
export function LatestPostCard() {
  const post = getAllPosts()[0];
  if (!post) return null;
  return (
    <Link href={`/blog/${post.slug}`} className="latest-card">
      <span className="latest-label">Latest post</span>
      <span className="latest-title">{post.title}</span>
      <span className="latest-meta">
        {formatDate(post.date)} · {post.readingMinutes} min read
        <LuArrowUpRight aria-hidden />
      </span>
    </Link>
  );
}
