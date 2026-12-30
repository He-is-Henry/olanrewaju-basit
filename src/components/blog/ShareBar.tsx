"use client";
import { useEffect, useState } from "react";
import {
  LuCheck, LuDownload, LuImage, LuLink, LuQrCode, LuShare2,
} from "react-icons/lu";
import { FaLinkedinIn, FaTelegram, FaWhatsapp, FaXTwitter } from "react-icons/fa6";

type Size = "square" | "story" | "og";
const cards: { size: Size; label: string; dims: string }[] = [
  { size: "square", label: "Square", dims: "1080 × 1080" },
  { size: "story", label: "Story", dims: "1080 × 1920" },
  { size: "og", label: "Wide", dims: "1200 × 630" },
];

export function ShareBar({ url, title, slug }: { url: string; title: string; slug: string }) {
  const [copied, setCopied] = useState(false);
  const [panel, setPanel] = useState<null | "qr" | "cards">(null);
  const [qr, setQr] = useState("");
  const [canShare, setCanShare] = useState(false);
  const [busy, setBusy] = useState<Size | null>(null);

  useEffect(() => setCanShare(typeof navigator !== "undefined" && !!navigator.share), []);

  useEffect(() => {
    if (panel !== "qr" || qr) return;
    import("qrcode").then((m) =>
      m
        .toDataURL(url, { width: 720, margin: 2, color: { dark: "#0a0a0f", light: "#ffffff" } })
        .then(setQr),
    );
  }, [panel, qr, url]);

  const enc = encodeURIComponent;
  const links = [
    { label: "X", icon: FaXTwitter, href: `https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}` },
    { label: "LinkedIn", icon: FaLinkedinIn, href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: "WhatsApp", icon: FaWhatsapp, href: `https://wa.me/?text=${enc(`${title} ${url}`)}` },
    { label: "Telegram", icon: FaTelegram, href: `https://t.me/share/url?url=${enc(url)}&text=${enc(title)}` },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this link", url);
    }
  }

  async function nativeShare() {
    try {
      await navigator.share({ title, url });
    } catch {
      /* cancelled */
    }
  }

  async function shareImage(size: Size) {
    setBusy(size);
    try {
      const blob = await (await fetch(`/blog/${slug}/card?size=${size}`)).blob();
      const file = new File([blob], `${slug}-${size}.png`, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title, url });
      else window.open(`/blog/${slug}/card?size=${size}`, "_blank");
    } catch {
      /* cancelled */
    } finally {
      setBusy(null);
    }
  }

  const toggle = (p: "qr" | "cards") => setPanel((cur) => (cur === p ? null : p));

  return (
    <div className="share">
      <div className="share-title">Share this post</div>
      <div className="share-row">
        {canShare && (
          <button type="button" className="share-btn share-primary" onClick={nativeShare}>
            <LuShare2 aria-hidden /> Share
          </button>
        )}
        <button type="button" className="share-btn" onClick={copy}>
          {copied ? <LuCheck aria-hidden /> : <LuLink aria-hidden />} {copied ? "Link copied" : "Copy link"}
        </button>
        {links.map(({ label, icon: Icon, href }) => (
          <a key={label} className="share-btn" href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${label}`}>
            <Icon aria-hidden /> <span>{label}</span>
          </a>
        ))}
        <button type="button" className={`share-btn ${panel === "qr" ? "on" : ""}`} onClick={() => toggle("qr")} aria-expanded={panel === "qr"}>
          <LuQrCode aria-hidden /> QR code
        </button>
        <button type="button" className={`share-btn ${panel === "cards" ? "on" : ""}`} onClick={() => toggle("cards")} aria-expanded={panel === "cards"}>
          <LuImage aria-hidden /> Share images
        </button>
      </div>

      {panel === "qr" && (
        <div className="share-panel share-qr">
          <div className="qr-tile">
            {qr ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={qr} alt={`QR code linking to ${url}`} width={220} height={220} />
            ) : (
              <span className="qr-loading">Generating…</span>
            )}
          </div>
          <div className="qr-info">
            <p>Scan to open this post. Handy for slides, flyers and screenshots.</p>
            <code className="qr-url">{url}</code>
            {qr && (
              <a className="share-btn" href={qr} download={`${slug}-qr.png`}>
                <LuDownload aria-hidden /> Download PNG
              </a>
            )}
          </div>
        </div>
      )}

      {panel === "cards" && (
        <div className="share-panel share-cards">
          {cards.map(({ size, label, dims }) => (
            <div className="card-item" key={size}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={`card-thumb thumb-${size}`} src={`/blog/${slug}/card?size=${size}`} alt={`${label} share image`} loading="lazy" />
              <div className="card-label">{label} <span>{dims}</span></div>
              <div className="card-actions">
                <a className="share-btn" href={`/blog/${slug}/card?size=${size}&download=1`} download>
                  <LuDownload aria-hidden /> Download
                </a>
                {canShare && (
                  <button type="button" className="share-btn" onClick={() => shareImage(size)} disabled={busy === size}>
                    <LuShare2 aria-hidden /> {busy === size ? "…" : "Share"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
