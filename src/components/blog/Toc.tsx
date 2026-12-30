import type { Heading } from "@/lib/blog";

function List({ headings }: { headings: Heading[] }) {
  return (
    <ol>
      {headings.map((h) => (
        <li key={h.id} className={h.depth === 3 ? "toc-sub" : undefined}>
          <a href={`#${h.id}`}>{h.text}</a>
        </li>
      ))}
    </ol>
  );
}

export function Toc({ headings }: { headings: Heading[] }) {
  if (headings.length < 2) return null;
  return (
    <>
      <details className="toc-mobile">
        <summary>On this page</summary>
        <List headings={headings} />
      </details>
      <aside className="toc-side" aria-label="Table of contents">
        <div className="toc-sticky">
          <div className="toc-title">On this page</div>
          <List headings={headings} />
        </div>
      </aside>
    </>
  );
}
