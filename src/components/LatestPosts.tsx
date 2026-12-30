import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { getAllPosts } from "@/lib/blog";
import { PostCard } from "./blog/PostCard";
import { SectionHeading } from "./SectionHeading";
import "./home/home.css";

/** "From the blog" section (+ its divider) for the home page. Renders nothing until there is a post. */
export function LatestPosts() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;
  return (
    <>
    <section id="blog">
      <SectionHeading index="04" label="Writing" title="From the blog" />
      <div className="home-posts">
        {posts.map((p) => <PostCard key={p.slug} post={p} />)}
      </div>
      <Link href="/blog" className="home-posts-all">All posts <LuArrowRight aria-hidden /></Link>
    </section>
    <div className="divider"><hr /></div>
    </>
  );
}
