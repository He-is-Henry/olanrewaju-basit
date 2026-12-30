import { isValidElement, type ReactElement } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import { CodeBlock } from "./CodeBlock";

const components: Components = {
  pre({ children }) {
    let lang = "";
    if (isValidElement(children)) {
      const cls = (children as ReactElement<{ className?: string }>).props.className ?? "";
      lang = /language-([\w-]+)/.exec(cls)?.[1] ?? "";
    }
    return <CodeBlock lang={lang}>{children}</CodeBlock>;
  },
  a({ href, children }) {
    const external = !!href && /^https?:\/\//.test(href);
    return (
      <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  },
  img({ src, alt }) {
    if (typeof src !== "string") return null;
    return (
      <span className="md-figure">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt ?? ""} loading="lazy" />
        {alt ? <em className="md-caption">{alt}</em> : null}
      </span>
    );
  },
  table({ children }) {
    return (
      <div className="md-table">
        <table>{children}</table>
      </div>
    );
  },
};

export function Markdown({ source }: { source: string }) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug, [rehypeHighlight, { ignoreMissing: true }]]}
        components={components}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
