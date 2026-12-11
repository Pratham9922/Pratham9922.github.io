# Pratham's website

A personal site built with [Astro](https://astro.build) and hosted on GitHub Pages. Pushing to `main` publishes it.

## Editing the site

Everything you'd want to change is in `content/`. You can edit these files right on GitHub.

| To change | Edit |
|---|---|
| Home page intro and links | `content/home.md` |
| Blog posts | add a file to `content/blog/` |
| Projects | `content/projects.yaml` |
| Experience | `content/experience.yaml` |
| Checkboxes | `content/checkboxes.yaml` |
| Movies | `content/movies.yaml` |
| Books | `content/books.yaml` |

### Writing a blog post

Create `content/blog/my-post.md`. The file name becomes the address, `/blog/my-post/`.

```md
---
title: My post
description: One line that shows up in the list.
date: 2026-12-11
---

Write in Markdown. Maths works too: $E = mc^2$.
```

### Samples and drafts

Anything marked `sample: true` (lists) or `draft: true` (posts) shows up when you preview the site but is never published. Delete that line to publish it. Blog, Movies and Books stay out of the menu until they have something published.

## Previewing on your computer

Needs Node 22.12 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:4321.
