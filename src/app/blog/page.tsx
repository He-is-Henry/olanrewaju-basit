import type { Metadata } from "next";
import Link from "next/link";
import { LuRss } from "react-icons/lu";
import { getAllPosts, getAllTags } from "@/lib/blog";
import { PostCard } from "@/components/blog/PostCard";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on building real systems: backend architecture, auth, mobile and shipping things that stay up.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  const tags = getAllTags();
  return (
    <div className="blog-inner">
      <header className="blog-head">
        <div className="section-label"><span>04</span> Blog</div>
        <h1 className="blog-title">Notes from the workshop</h1>
        <p className="blog-lede">
          What I learn while building and shipping real systems. Backend, auth, mobile, and the bugs that taught me something.
        </p>
        <a href="/feed.xml" className="rss-link"><LuRss aria-hidden /> RSS feed</a>
      </header>

      {tags.length > 0 && (
        <nav className="tag-filter" aria-label="Filter by tag">
          {tags.map((t) => (
            <Link key={t.slug} href={`/blog/tag/${t.slug}`} className="post-tag">
              {t.tag} <span>{t.count}</span>
            </Link>
          ))}
        </nav>
      )}

      {posts.length === 0 ? (
        <p className="blog-empty">No posts yet. The first one is on its way.</p>
      ) : (
        <div className="post-list">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      )}
    </div>
  );
}
