---
title: "The exam bug that wasn't a bug"
description: "Students were losing their exam drafts on my platform. I went hunting for a bug that wasn't there."
date: 2026-12-30
tags: ["Postmortem", "Frontend", "Domain Journals"]
draft: false
---

This one haunted me for a while.

Students were taking exams on Domain Journals, and some of them were losing their drafts. It didn't happen to everyone, and it didn't happen every time. More than 30 students were affected, and I kept going back to my code, sure I would find the mistake.

I read the save logic again and again. I tested it on my own machine, and it worked every time. I also checked whether any student had accidentally created more than one draft, which could have caused the error. But a unique index was already in place, so that couldn't be it. I couldn't pin down what was going on, and that was the worst part.

## How I found it

The students told me. Because Domain Journals is a web app, I could reach them quickly, and I asked each of them the same few things: what network they were on, what they saw, and what they did next. A pattern came out. The people losing drafts were on weak connections.

That changed my question. The code did exactly what I had written: send the draft to the server. What I had never written was what should happen when that request fails. The answer was nothing. No retry and no warning. The page carried on as if everything was fine, so the student kept typing into a draft that had never been saved.

So it was never a bug. It was a silent failure, and those are harder to catch because nothing breaks and nothing tells you.

## Why I missed it

On my own connection, saving never failed. I had tested the case where everything works and moved on. Whether a save actually went through was a question I never thought to ask.

## What I changed

A failed draft save is now visible to the student. If it doesn't save, they see it and can act on it before they leave the page. This stops the silent failure from happening again. The fix reached everyone the moment I deployed, because it's a web app.

## What I took from it

Every request can fail, so every request needs an outcome the user can see. Saving, saved, failed. If any of those states is invisible, a failure there will be invisible too. I also test on a bad connection now, not only on mine.

I still think about those students.
