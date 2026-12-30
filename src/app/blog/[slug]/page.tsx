import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowLeft, LuClock, LuCalendar } from "react-icons/lu";
import { authorFullName, formatDate, getAllPosts, getHeadings, getPost, tagSlug } from "@/lib/blog";
import { site } from "@/lib/site";
import { Markdown } from "@/components/blog/Markdown";
import { ShareBar } from "@/components/blog/ShareBar";
import { Toc } from "@/components/blog/Toc";
import { PostCard } from "@/components/blog/PostCard";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `${site.url}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: post.canonicalUrl ?? url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [authorFullName],
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${site.url}/blog/${post.slug}`;
  const headings = getHeadings(post.content);
  const more = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: { "@type": "Person", name: authorFullName, url: site.url },
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    keywords: post.tags.join(", "),
  };

  return (
    <div className="blog-inner post-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Link href="/blog" className="back-link"><LuArrowLeft aria-hidden /> All posts</Link>

      <header className="post-head">
        <div className="post-tags">
          {post.tags.map((t) => (
            <Link key={t} href={`/blog/tag/${tagSlug(t)}`} className="post-tag">{t}</Link>
          ))}
        </div>
        <h1 className="post-title">{post.title}</h1>
        {post.description && <p className="post-lede">{post.description}</p>}
        <div className="post-meta">
          <span className="with-icon"><LuCalendar aria-hidden /> <time dateTime={post.date}>{formatDate(post.date)}</time></span>
          {post.updated && post.updated !== post.date && <span>Updated {formatDate(post.updated)}</span>}
          <span className="with-icon"><LuClock aria-hidden /> {post.readingMinutes} min read</span>
          {post.draft && <span className="draft-pill">Draft: only visible in dev</span>}
        </div>
        {post.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="post-cover" src={post.cover} alt="" />
        )}
      </header>

      <div className="post-layout">
        <div className="post-main">
          <Toc headings={headings} />
          <article>
            <Markdown source={post.content} />
          </article>
          <ShareBar url={url} title={post.title} slug={post.slug} />

          <aside className="author-box">
            <div className="author-name">{site.name}</div>
            <p>Full-stack developer in Lagos. I build backends, auth systems and mobile apps. Open to freelance work and collaboration.</p>
            <div className="author-links">
              <a className="btn btn-primary" href={site.hire} target="_blank" rel="noopener noreferrer">Hire me</a>
              <Link className="btn btn-outline" href="/#projects">See my work</Link>
            </div>
          </aside>

          {more.length > 0 && (
            <div className="more-posts">
              <h2>Keep reading</h2>
              <div className="post-list">{more.map((p) => <PostCard key={p.slug} post={p} />)}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
