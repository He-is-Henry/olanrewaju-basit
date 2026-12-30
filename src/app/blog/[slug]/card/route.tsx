import { getPost } from "@/lib/blog";
import { parseCardSize, renderShareCard } from "@/lib/share-card";

// /blog/<slug>/card?size=og|square|story   (add &download=1 to force a download)
export async function GET(req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  const post = getPost(slug);
  if (!post) return new Response("Not found", { status: 404 });

  const sp = new URL(req.url).searchParams;
  const size = parseCardSize(sp.get("size"));
  const img = await renderShareCard(post, size);

  const headers = new Headers(img.headers);
  headers.set("Cache-Control", "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800");
  if (sp.get("download")) headers.set("Content-Disposition", `attachment; filename="${slug}-${size}.png"`);
  return new Response(img.body, { headers });
}
