"use client";
import { useEffect, useRef, useState } from "react";

/** "1,496+" -> counts 0..1496 and keeps the "+". Falls back to plain text if it can't parse. */
export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const m = /^([^\d]*)([\d,]+)(.*)$/.exec(value);
  const target = m && !/\d\.\d/.test(value) ? parseInt(m[2].replace(/,/g, ""), 10) : NaN; // decimals like "6.8M" stay static
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null); // null = show the real value

  useEffect(() => {
    if (!m || Number.isNaN(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
          else setN(null);
        };
        setN(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!m || n === null) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref}>
      {m[1]}
      {n.toLocaleString("en-US")}
      {m[3]}
    </span>
  );
}
