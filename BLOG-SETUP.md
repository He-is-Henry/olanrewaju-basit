# Blog update: setup

Extract the zip into your project root (the folder with package.json). Say yes to overwriting.

## 1. Install packages
```
npm i gray-matter react-markdown remark-gfm rehype-highlight rehype-slug github-slugger qrcode react-icons
npm i -D @types/qrcode
```

## 2. Run the patch script (once, safe to repeat)
```
node scripts/apply-blog-edits.mjs
```
It adds `<Footer />` to `src/app/layout.tsx` (so it shows on every page), removes the old footer from `src/app/page.tsx`, and copies `src/icon.png` to `src/app/icon.png` (Next only picks the favicon up from `src/app/`).
It also adds the "From the blog" section to `page.tsx` and renumbers Contact to 06 (Blog is 04, Achievements 05).
Your layout.tsx and page.tsx are NOT overwritten.

## 3. Run it
`npm run dev`, open /blog. The sample post is a draft, so it only shows in dev.

## Writing a post
Create `content/posts/my-slug.md`:
```
---
title: "Post title"
description: "One or two sentences. Used on cards, Google and share images."
date: 2026-12-26
tags: ["Backend", "Auth"]
draft: false
# optional: updated: 2027-01-02, cover: /blog/my-slug/cover.png,
# canonicalUrl: https://medium.com/... (only if it went on Medium first)
---
Markdown here.
```
Put images in `public/blog/my-slug/` and use `![caption](/blog/my-slug/pic.png)`.
Push to GitHub and Vercel publishes it. `draft: true` hides it in production.

## Medium
Publish on your site first. Then on Medium use Import a story with the post URL: it sets the canonical link back to your site.

## Share features (per post)
Native share on phones, copy link, X, LinkedIn, WhatsApp, Telegram, a QR code you can download, and share images (square, story, wide) with a QR on them. Link previews use the same image automatically.

## Things to check
- `src/app/layout.tsx` metadata was a stub in what you pasted. Make sure your real one has `metadataBase`, title and description.
- Put `Olanrewaju_Basit_CV.pdf` in `public/` (the Download CV button points to it).
- "Oluwanifemi" is only in post metadata (`authorFullName` in `src/lib/blog.ts`). The visible footer uses `site.name`.
- Portrait photos removed from Hero and About. You can delete them from `public/`.
- New stack tools: add the name to `src/data/stack.ts` and an icon to `src/data/stack-icons.ts`.
- `src/data/projects.ts`, `src/data/stack.ts` and `src/components/Projects.tsx` are in this zip and replace yours.
- The GitHub activity graph under About reads a free public service (github-contributions-api.jogruber.de) and refreshes every 12 hours. If it is ever down, the graph hides itself. I could only test it with fake data, not the live service.
- The Hero terminal text lives in `src/components/home/Terminal.tsx` (edit the `lines` list). The numbers in the Hero count up on load.
