import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "./site";
import { formatDate, type Post } from "./blog";
import { qrDataUrl } from "./qr";

export type CardSize = "og" | "square" | "story";

export const cardDims: Record<CardSize, { w: number; h: number }> = {
  og: { w: 1200, h: 630 },
  square: { w: 1080, h: 1080 },
  story: { w: 1080, h: 1920 },
};

export const parseCardSize = (v: string | null): CardSize =>
  v === "square" || v === "story" ? v : "og";

const BG = "#0a0a0f";
const ACCENT = "#4fffb0";
const ACCENT2 = "#3d8bff";
const MUTED = "#8a8a9e";

async function loadFonts() {
  const [syne, mono] = await Promise.all([
    fs.readFile(path.join(process.cwd(), "src/lib/fonts/syne-700.woff")),
    fs.readFile(path.join(process.cwd(), "src/lib/fonts/dm-mono-400.woff")),
  ]);
  return [
    { name: "Syne", data: syne.buffer.slice(syne.byteOffset, syne.byteOffset + syne.byteLength) as ArrayBuffer, weight: 700 as const, style: "normal" as const },
    { name: "DM Mono", data: mono.buffer.slice(mono.byteOffset, mono.byteOffset + mono.byteLength) as ArrayBuffer, weight: 400 as const, style: "normal" as const },
  ];
}

const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

export async function renderShareCard(post: Post, size: CardSize) {
  const { w, h } = cardDims[size];
  const pad = size === "story" ? 96 : size === "square" ? 80 : 64;
  const url = `${site.url}/blog/${post.slug}`;
  const host = site.url.replace(/^https?:\/\//, "");

  const title = clip(post.title, 110);
  const base = size === "story" ? 100 : size === "square" ? 76 : 64;
  const scale = title.length > 80 ? 0.68 : title.length > 52 ? 0.8 : 1;
  const titleSize = Math.round(base * scale);
  const descSize = size === "og" ? 26 : 32;
  const qrSize = size === "story" ? 260 : size === "square" ? 200 : 150;
  const qr = await qrDataUrl(url, qrSize * 2);
  const fonts = await loadFonts();
  const tags = post.tags.slice(0, 3);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: pad,
          background: BG,
          backgroundImage:
            "radial-gradient(circle at 90% 0%, rgba(79,255,176,0.20), rgba(10,10,15,0) 55%), radial-gradient(circle at 0% 100%, rgba(61,139,255,0.16), rgba(10,10,15,0) 50%)",
          color: "#e8e8f0",
          fontFamily: "DM Mono",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 8,
            display: "flex",
            backgroundImage: `linear-gradient(90deg, ${ACCENT}, ${ACCENT2})`,
          }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontFamily: "Syne", fontWeight: 700, fontSize: size === "og" ? 36 : 44, color: ACCENT }}>
            Basit.
          </div>
          <div style={{ display: "flex", fontSize: size === "og" ? 22 : 26, color: MUTED }}>{host}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center", paddingTop: 40, paddingBottom: 40 }}>
          {tags.length > 0 && (
            <div style={{ display: "flex", marginBottom: 28 }}>
              {tags.map((t) => (
                <div
                  key={t}
                  style={{
                    display: "flex",
                    fontSize: size === "og" ? 20 : 24,
                    color: ACCENT,
                    border: "2px solid rgba(79,255,176,0.35)",
                    borderRadius: 999,
                    padding: "6px 18px",
                    marginRight: 12,
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          )}
          <div
            style={{
              display: "flex",
              fontFamily: "Syne",
              fontWeight: 700,
              fontSize: titleSize,
              lineHeight: 1.08,
              letterSpacing: -2,
              color: "#ffffff",
            }}
          >
            {title}
          </div>
          {post.description && size !== "og" && (
            <div style={{ display: "flex", marginTop: 32, fontSize: descSize, lineHeight: 1.5, color: MUTED }}>
              {clip(post.description, 150)}
            </div>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: size === "og" ? 22 : 28 }}>
            <div style={{ display: "flex", color: "#ffffff" }}>{site.name}</div>
            <div style={{ display: "flex", color: MUTED, marginTop: 8 }}>
              {formatDate(post.date)} · {post.readingMinutes} min read
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ display: "flex", background: "#ffffff", padding: 12, borderRadius: 16 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qr} width={qrSize} height={qrSize} alt="" />
            </div>
            <div style={{ display: "flex", marginTop: 12, fontSize: 18, color: MUTED, letterSpacing: 3 }}>SCAN TO READ</div>
          </div>
        </div>
      </div>
    ),
    { width: w, height: h, fonts },
  );
}
