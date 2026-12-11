# Pratham's website

A personal site built with [Astro](https://astro.build) and hosted on GitHub Pages. Pushing to `main` publishes it.

## Editing the site

Everything you'd want to change is in `content/`. You can edit these files right on GitHub.

| To change | Edit |
|---|---|
| Home page intro and links | `content/home.md` |
| About me | `content/about.md` |
| Blog posts | add a file to `content/blog/` |
| Projects | `content/projects.yaml` |
| Experience | `content/experience.yaml` |
| Movies | `content/movies.yaml` |
| Books | `content/books.yaml` |
| Wishlist | `content/wishlist.yaml` |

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

Add `draft: true` to keep a post off the live site while you work on it.

## Previewing on your computer

Needs Node 22.12 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:4321.
