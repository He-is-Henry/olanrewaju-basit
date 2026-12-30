"use client";
import Link from "next/link";
import { useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";

const links = [
  ["About", "/#about"],
  ["Stack", "/#stack"],
  ["Projects", "/#projects"],
  ["Blog", "/blog"],
  ["Connect", "/#connect"],
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav>
      <Link href="/" className="nav-logo">Basit.</Link>
      <button
        className="nav-toggle"
        aria-expanded={open}
        aria-label="Toggle menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <LuX aria-hidden /> : <LuMenu aria-hidden />}
      </button>
      <ul className={`nav-links ${open ? "open" : ""}`}>
        {links.map(([label, href]) => (
          <li key={href}>
            <Link href={href} onClick={() => setOpen(false)}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
