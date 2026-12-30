import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowLeft } from "react-icons/lu";
import { getAllPosts, getAllTags, tagSlug } from "@/lib/blog";
import { PostCard } from "@/components/blog/PostCard";

type Props = { params: Promise<{ tag: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags().map((t) => ({ tag: t.slug }));
}

const find = (slug: string) => getAllTags().find((t) => t.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const t = find(tag);
  if (!t) return {};
  return {
    title: `Posts tagged "${t.tag}"`,
    alternates: { canonical: `/blog/tag/${t.slug}` },
  };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const t = find(tag);
  if (!t) notFound();
  const posts = getAllPosts().filter((p) => p.tags.some((x) => tagSlug(x) === t.slug));
  return (
    <div className="blog-inner">
      <Link href="/blog" className="back-link"><LuArrowLeft aria-hidden /> All posts</Link>
      <header className="blog-head">
        <div className="section-label">Tag</div>
        <h1 className="blog-title">{t.tag}</h1>
        <p className="blog-lede">{posts.length} {posts.length === 1 ? "post" : "posts"}</p>
      </header>
      <div className="post-list">
        {posts.map((p) => <PostCard key={p.slug} post={p} />)}
      </div>
    </div>
  );
}
