import type { Metadata } from "next";
import { site } from "@/lib/site";
import "./blog.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { types: { "application/rss+xml": `${site.url}/feed.xml` } },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <main className="blog">{children}</main>;
}
