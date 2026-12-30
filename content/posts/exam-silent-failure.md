---
title: "The bug that never was: how a silent failure ate my students' exam drafts"
description: "Students were losing their drafts on my exam platform. I spent days hunting a bug that wasn't there."
date: 2026-12-30
tags: ["Postmortem", "Frontend", "Domain Journals"]
draft: false
---

Some students were losing their exam drafts on Domain Journals. Not everyone, and not every time, which made it hard to talk about. More than 30 of them were affected, and for a while I was sure I'd find a bug in my code.

I went through the save logic again and again. On my own machine it worked every time, so I couldn't break it. I also wondered if a student had accidentally created two drafts and confused things, but there was already a unique index on that, so it wasn't that either. I had no idea what was going on, and that bothered me more than anything.

## What the students told me

The answer came from the students. Domain Journals is a web app, so it was easy to reach them. I asked each one the same few things: what network they were on, what they saw, and what they did next. After a while a pattern showed up. Nearly everyone who lost a draft had a weak connection.

Then I looked at my code differently. It did exactly what I wrote: send the draft to the server. What I never wrote was what to do when that request doesn't get through. So nothing happened. No retry, no warning. The page acted like everything was fine, and the student kept typing into a draft that had never been saved.

That's why I couldn't find it. It wasn't a bug, just a silent failure, and nothing breaks when those happen.

## Why I missed it

My own connection never failed, so I never saw a failed save. I'd tested the case where everything works and moved on. It hadn't crossed my mind to ask whether a save had really gone through.

What still gets me is that empty, loading and error states are something I always include on a page. How the error state for saving a draft got left out, I honestly don't know. Finding it made me realise how much those states matter. They're what tells a user that something went wrong, and without them the failure stays invisible.

## The fix

A failed draft save now shows up for the student. If it doesn't save, they can see it and deal with it before they leave the page. It can't fail quietly anymore. Since it's a web app, everyone had the fix the moment I deployed.

These days I treat every request as something that can fail, and I make sure the user can see when it does. I test on a bad connection now too, not just my own.

I still think about those 30 students.
