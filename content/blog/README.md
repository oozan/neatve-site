# Publishing a blog post

To publish a new post, add one new Markdown file in this folder (`content/blog/`). Nothing else needs to change — no code, no other files.

## Steps

1. Duplicate `welcome-to-the-neatve-blog.md` as a starting template, or just create a new file here named `your-post-title.md` (the filename becomes the URL, e.g. `your-post-title.md` → `neatve.com/blogs/your-post-title`).
2. Fill in the frontmatter block at the top (between the `---` lines):

```
---
title: "Your post title"
date: "2026-09-20"
excerpt: "One or two sentences that show up in the blog list and in link previews."
author: "Ozan"
tags: ["Product", "Announcements"]
draft: false
---
```

   - `title`, `date`, and `excerpt` are required. `date` must be `YYYY-MM-DD`.
   - `author` and `tags` are optional (tags is a list, keep it short).
   - `draft: true` keeps the post off the `/blogs` list but still viewable at its direct link — useful for previewing before it's public. Leave it off (or `false`) for a normal published post.
3. Write the post body below the closing `---` in plain Markdown: `##` for headings, blank lines between paragraphs, `-` for bullet lists, `[text](url)` for links, backticks for inline code.
4. Save, commit, and push — same as any other change to this site. The post goes live at `neatve.com/blogs/<filename-without-.md>` on the next deploy, and automatically appears at the top of `neatve.com/blogs` (posts are sorted newest date first).

## Deleting or unpublishing

Delete the `.md` file (or set `draft: true`) and push — that's it.
