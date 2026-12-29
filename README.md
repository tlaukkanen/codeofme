# codeof.me

Tommi Laukkanen’s blog is built with [Hugo](https://github.com/gohugoio/hugo/releases/tag/v0.173.2). The build uses Hugo 0.173.2 and works offline. The published site needs only a static file server.

## Write a post

From the repository root, run

```sh
hugo new content posts/my-first-build.md
hugo server --buildDrafts
```

Open [the local preview](http://localhost:1313/) and edit `content/posts/my-first-build.md`. Hugo refreshes the preview as you save. You can also create the Markdown file directly in the repository editor.

```markdown
---
title: "My first build"
date: 2026-12-29
draft: true
description: "How I built a small controller for my desk."
tags: [RaspberryPi, Gadgets]
cover: /content/images/controller.jpg
---

Here is what I built.

## Wiring

![A close-up of the connections](/content/images/wiring.jpg "Wiring the controller")
```

- Replace the date and text. Set `draft: false` when ready. Posts dated in the future appear on the first build after that date.
- Use a unique lowercase, hyphenated filename. It sets the public path, such as `/my-first-build/`. Changing the title leaves that path intact.
- Tags and cover images are optional. Put images in `static/content/images/` and omit `static` in the Markdown URL. The optional text in quotes after the image path becomes a caption.
- The newest post leads the home page automatically. Optional `shortTitle` and `lead` fields customize its headline and introduction. Set `featured: true` to label it as featured.
- Commit the Markdown and any new media together. Draft Markdown is excluded from production, but files in `static/` are always public in the build. A public repository also exposes draft source files.

## Build and publish

```sh
hugo --cleanDestinationDir --printPathWarnings --panicOnWarning
python3 scripts/check.py
```

The optional check uses the Python 3 standard library to verify local links, the sitemap, search index and feeds. GitHub Actions runs these commands on pull requests and pushes to `main`, then packages the contents of `public/` as the **codeofme** artifact.

Serve the **contents of `public/`** at the root of `https://www.codeof.me/`. For automatic publishing, connect the repository’s `main` branch to a static host, select Hugo 0.173.2, use the Hugo build command above and set the output directory to `public`. The workflow itself only builds and checks. It has no deployment credentials.

## Switch from Ghost

1. Save a private backup of Ghost, including uploads and any drafts. This migration used the public site. Review any edits made since the import before cutover.
2. Stage the generated files on the static host. Check the home page, an old post, its media, `/sitemap.xml`, and `/rss/`. Use `404.html` for missing pages.
3. Redirect the original `/rss/` path to `/rss.xml` with HTTP 301. A `_redirects` rule and a copy of the XML at `rss/index.html` are included. Hosts serving the copy directly should set its content type to `application/rss+xml`. Retain the imported `guid` fields so feed readers recognize existing posts.
4. Switch the domain to the static host and verify HTTPS. Retire the public Ghost service separately. Replacing the website files alone leaves a running Ghost instance accessible if it still has a public address.

The import keeps the original post, author and tag URLs. Ghost-specific scripts, tracking and third-party bookmark previews were removed. The Gamedore video is embedded from YouTube. The other project media, styles, fonts and search index are local.
