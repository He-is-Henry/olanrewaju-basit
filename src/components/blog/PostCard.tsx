import "@/app/blog/blog.css";
import Link from "next/link";
import { LuArrowUpRight, LuClock } from "react-icons/lu";
import { formatDate, tagSlug, type Post } from "@/lib/blog";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="post-card">
      <Link href={`/blog/${post.slug}`} className="post-card-link" aria-label={post.title} />
      <div className="post-card-meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden>·</span>
        <span className="with-icon"><LuClock aria-hidden /> {post.readingMinutes} min read</span>
        {post.draft && <span className="draft-pill">Draft</span>}
      </div>
      <h2 className="post-card-title">{post.title}</h2>
      {post.description && <p className="post-card-desc">{post.description}</p>}
      <div className="post-card-foot">
        <div className="post-tags">
          {post.tags.map((t) => (
            <Link key={t} href={`/blog/tag/${tagSlug(t)}`} className="post-tag">{t}</Link>
          ))}
        </div>
        <LuArrowUpRight className="post-card-arrow" aria-hidden />
      </div>
    </article>
  );
}
