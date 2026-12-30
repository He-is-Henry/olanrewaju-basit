import Link from "next/link";
import { LuRss } from "react-icons/lu";
import { site } from "@/lib/site";
import { GlowEffect } from "./home/GlowEffect";
import { JsonLd } from "./JsonLd";
import "./footer.css";

const quick = [
  ["About", "/#about"],
  ["Stack", "/#stack"],
  ["Projects", "/#projects"],
  ["Blog", "/blog"],
  ["Contact", "/#connect"],
] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <GlowEffect />
      <JsonLd />
      <nav className="footer-links" aria-label="Quick links">
        {quick.map(([label, href]) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
        <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={site.selar} target="_blank" rel="noopener noreferrer">Support HDW</a>
        <a href="/feed.xml" className="footer-rss"><LuRss aria-hidden /> RSS</a>
      </nav>
      <div className="footer-bottom">
        <span className="footer-copy">© 2025–{new Date().getFullYear()} {site.name}</span>
        <span className="footer-hdw">
          Built by <span>HDW</span>, Henry&apos;s Digital Workshop
        </span>
      </div>
    </footer>
  );
}
