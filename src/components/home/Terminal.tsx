"use client";
import { useEffect, useState } from "react";

type Line = { kind: "cmd" | "out"; text: string };

const lines: Line[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "olanrewaju-basit, full-stack dev" },
  { kind: "cmd", text: "ls projects/" },
  { kind: "out", text: "domain-journals  dsdhj\nedu-champs  recalli\nrehablens  nexus\nclients/ (private)" },
  { kind: "cmd", text: "cat impact.txt" },
  { kind: "out", text: "1,496+ registered users\n1,161+ exams completed" },
  { kind: "cmd", text: "status" },
  { kind: "out", text: "available for opportunities" },
];

const total = lines.reduce((n, l) => n + l.text.length + 1, 0);

export function Terminal() {
  const [count, setCount] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      return;
    }
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      i++;
      setCount(i);
      if (i < total) timer = setTimeout(step, i % 7 === 0 ? 60 : 28);
    };
    timer = setTimeout(step, 700);
    return () => clearTimeout(timer);
  }, []);

  const budget = reduced ? total : count;
  let left = budget;

  return (
    <div className="terminal" aria-label="Terminal summary of my work">
      <div className="terminal-bar">
        <span /><span /><span />
        <em>basit@hdw: ~</em>
      </div>
      <div className="terminal-body">
        {lines.map((l, i) => {
          if (left <= 0) return null;
          const take = Math.min(left, l.text.length + 1);
          left -= take;
          const shown = l.text.slice(0, take);
          const typing = take <= l.text.length;
          return (
            <div key={i} className={`t-${l.kind}`}>
              {l.kind === "cmd" && <b aria-hidden>$ </b>}
              {shown}
              {typing && <i className="t-cursor" />}
            </div>
          );
        })}
        {budget >= total && (
          <div className="t-cmd"><b aria-hidden>$ </b><i className="t-cursor blink" /></div>
        )}
      </div>
    </div>
  );
}
