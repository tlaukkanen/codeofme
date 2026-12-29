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

The check uses the Python 3 standard library to verify local links, the sitemap, search index and feeds. [GitHub Actions](.github/workflows/build.yml) builds, checks and uploads the **codeofme** artifact on pull requests, manual runs and pushes to `main`. Only a successful push build on `main` publishes that artifact to the server.

### One-time setup for Nginx in Docker

1. On the host, install `rsync` and create a dedicated SSH user with write access to `/srv/codeofme/public`. Keep this directory exclusive to the Hugo site. The workflow removes files there that are absent from the new build. Keep Ghost data, TLS keys and Nginx configuration elsewhere.
2. Generate a dedicated key pair on a trusted machine with `ssh-keygen -t ed25519 -N '' -f ~/.ssh/codeofme-deploy`. Add the public key to the deploy user's `~/.ssh/authorized_keys` with the following prefix on the same line. Check the path with `command -v rrsync`. This restricts the key to uploads under `/srv/codeofme` and maps the workflow's `public/` destination to `/srv/codeofme/public/`.

   ```text
   restrict,command="/usr/bin/rrsync -wo /srv/codeofme" ssh-ed25519 AAAA… codeofme-deploy
   ```

3. In the repository's [production environment](https://github.com/tlaukkanen/codeofme/settings/environments), allow deployments from `main` and configure these values. The host must accept SSH on port 22 from GitHub-hosted runners.

   | Type | Name | Value |
   | --- | --- | --- |
   | Variable | `DEPLOY_HOST` | Server hostname or IPv4 address |
   | Variable | `DEPLOY_USER` | Dedicated SSH username |
   | Secret | `DEPLOY_SSH_KEY` | Full contents of the private key file |
   | Secret | `DEPLOY_KNOWN_HOSTS` | A line containing the exact `DEPLOY_HOST` value, a space and the contents of the server's `/etc/ssh/ssh_host_ed25519_key.pub`, read from a trusted server console |

4. Push to `main` and verify the deployed files before switching traffic. Mount the directory read-only in the Nginx service, for example `/srv/codeofme/public:/var/www/codeofme:ro`. Use the following directives in the `www.codeof.me` server block in place of the Ghost proxy when ready to switch. Subsequent deployments update the mounted files without restarting Docker or Nginx.

   ```nginx
   root /var/www/codeofme;
   index index.html;
   error_page 404 /404.html;
   location = /rss/ { return 301 /rss.xml; }
   location / { try_files $uri $uri/ =404; }
   ```

## Switch from Ghost

1. Save a private backup of Ghost, including uploads and any drafts. This migration used the public site. Review any edits made since the import before cutover.
2. Stage the generated files on the static host. Check the home page, an old post, its media, `/sitemap.xml`, and `/rss/`. Use `404.html` for missing pages.
3. Redirect the original `/rss/` path to `/rss.xml` with HTTP 301. A `_redirects` rule and a copy of the XML at `rss/index.html` are included. Hosts serving the copy directly should set its content type to `application/rss+xml`. Retain the imported `guid` fields so feed readers recognize existing posts.
4. Switch the domain to the static host and verify HTTPS. Retire the public Ghost service separately. Replacing the website files alone leaves a running Ghost instance accessible if it still has a public address.

The import keeps the original post, author and tag URLs. Ghost-specific scripts, tracking and third-party bookmark previews were removed. The Gamedore video is embedded from YouTube. The other project media, styles, fonts and search index are local.
