---
title: "Markdown showcase: everything this blog can render"
description: "A draft post to test code blocks, tables, images, task lists and more. Delete or keep it as a writing template."
date: 2026-12-25
tags: ["Meta", "Next.js"]
draft: true
---

Write posts in plain Markdown and they show up styled. This one is a **draft**, so it only appears when you run `npm run dev`.

## Code blocks

```ts
type User = { id: string; email: string };

export async function getUser(id: string): Promise<User | null> {
  const res = await fetch(`/api/users/${id}`);
  if (!res.ok) return null; // not found
  return res.json();
}
```

```bash
npm i gray-matter react-markdown
```

```json
{ "name": "hdw", "private": true, "count": 3 }
```

## Lists and tasks

- Bullet one
- Bullet two with `inline code`

1. First
2. Second

- [x] Ship the blog
- [ ] Write the first post

### A table

| Tool | Used for |
| --- | --- |
| NestJS | Backend APIs |
| Prisma | Database access |

> A blockquote for the one line you want people to remember.

## Images

![A diagram of the publish flow](/blog/markdown-showcase/diagram.svg)

Links open in a new tab when external: [Next.js docs](https://nextjs.org/docs).
