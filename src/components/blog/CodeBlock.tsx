"use client";
import { useRef, useState, type ReactNode } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";

export function CodeBlock({ lang, children }: { lang: string; children: ReactNode }) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(ref.current?.innerText ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  }

  return (
    <div className="code-block">
      <div className="code-bar">
        <span className="code-lang">{lang || "text"}</span>
        <button type="button" className="code-copy" onClick={copy} aria-label="Copy code">
          {copied ? <LuCheck aria-hidden /> : <LuCopy aria-hidden />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre ref={ref}>{children}</pre>
    </div>
  );
}
