"use client";
import { useState } from "react";
import { createPortal } from "react-dom";

type Day = { date: string; count: number; level: number };
type Tip = { x: number; y: number; day: Day } | null;

const fmt = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });

export function GithubGrid({ days, lead, user, total }: { days: Day[]; lead: number; user: string; total: number }) {
  const [tip, setTip] = useState<Tip>(null);

  const show = (e: React.PointerEvent<HTMLElement>, day: Day) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTip({ x: r.left + r.width / 2, y: r.top, day });
  };

  return (
    <div className="gh-scroll" onPointerLeave={() => setTip(null)} onScroll={() => setTip(null)}>
      <div className="gh-grid" role="img" aria-label={`${total} GitHub contributions in the last year`}>
        {Array.from({ length: lead }, (_, i) => <span key={`pad${i}`} className="gh-pad" />)}
        {days.map((d) => (
          <span
            key={d.date}
            className={`gh-cell l${d.level}`}
            onPointerEnter={(e) => show(e, d)}
            onPointerDown={(e) => show(e, d)}
            onPointerUp={(e) => {
              // mouse click opens that day on GitHub; touch just shows the tooltip
              if (e.pointerType === "mouse") {
                window.open(`https://github.com/${user}?tab=overview&from=${d.date}&to=${d.date}`, "_blank", "noopener");
              }
            }}
          />
        ))}
      </div>
      {tip &&
        createPortal(
        <div
          className="gh-tip"
          role="tooltip"
          style={{ left: Math.min(Math.max(tip.x, 110), window.innerWidth - 110), top: tip.y }}
        >
          <strong>{tip.day.count === 0 ? "No contributions" : `${tip.day.count} contribution${tip.day.count === 1 ? "" : "s"}`}</strong>
          <span>{fmt(tip.day.date)}</span>
          <em>Click to view on GitHub</em>
        </div>,
        document.body,
      )}
    </div>
  );
}