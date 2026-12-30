import { getAllPosts, getPost } from "@/lib/blog";
import { renderShareCard } from "@/lib/share-card";

export const alt = "Blog post by Olanrewaju Basit";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return new Response("Not found", { status: 404 });
  return renderShareCard(post, "og");
}
