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

The check uses the Python 3 standard library to verify local links, the sitemap, search index and both feed paths. [GitHub Actions](.github/workflows/build.yml) builds, checks and packages `public/` on pull requests, manual runs and pushes to `main`. Only a successful push build on `main` deploys to GitHub Pages. The deploy job uses GitHub's short-lived credentials. No server login or personal access token is needed.

## Set up GitHub Pages and GoDaddy DNS

The canonical URL is **https://www.codeof.me/**. Keep the existing `baseURL` in [hugo.toml](hugo.toml) and the site at the domain root. GitHub redirects `codeof.me` to `www.codeof.me` once both names point to Pages.

### 1. Retire the SSH deployment

- Before pushing to `main`, check the [production environment](https://github.com/tlaukkanen/codeofme/settings/environments). Remove the obsolete secrets `DEPLOY_SSH_KEY` and `DEPLOY_KNOWN_HOSTS` and variables `DEPLOY_HOST` and `DEPLOY_USER` wherever configured. Revoke the old deploy key on the server. Avoid rerunning old SSH workflows.
- GitHub Free supports Pages for public repositories. A private personal repository requires GitHub Pro. Before [making the repository public](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility), review its history, drafts and [Actions logs](https://github.com/tlaukkanen/codeofme/actions). Previous logs will become public.

### 2. Verify domain ownership before changing web traffic

1. In [personal GitHub Pages settings](https://github.com/settings/pages), select **Add a domain** and enter `codeof.me`. This also protects `www.codeof.me`.
2. In [GoDaddy Domain Portfolio](https://dcc.godaddy.com/), open **codeof.me → DNS → DNS Records → Add New Record**. Choose **TXT**. Set **Name** to `_github-pages-challenge-tlaukkanen` and **Value** to the unique code GitHub displays. GoDaddy appends `.codeof.me` to the name. Keep the default TTL and save.
3. Return to GitHub and select **Verify** once the record resolves. Leave this TXT record in place. See [GitHub verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) and [GoDaddy TXT records](https://www.godaddy.com/help/add-a-txt-record-19232).

### 3. Publish and attach the custom domain

1. Open [repository Settings → Pages](https://github.com/tlaukkanen/codeofme/settings/pages). Under **Build and deployment**, set **Source** to **GitHub Actions**. The workflow is already in this repository.
2. Push the workflow to `main` and confirm that both jobs succeed in [Actions](https://github.com/tlaukkanen/codeofme/actions/workflows/build.yml). If the push already failed because Pages was disabled, enable it and rerun that push workflow. **Run workflow** only validates and packages the site.
3. In **Settings → Pages → Custom domain**, enter `www.codeof.me` and save **before** pointing DNS to GitHub. The DNS check may fail until the next step. Custom Actions deployments do not need a `CNAME` file.
4. In [Settings → Environments](https://github.com/tlaukkanen/codeofme/settings/environments), restrict the `github-pages` environment to deployments from the `main` branch.

### 4. Switch the website records in GoDaddy

Save a copy of the current DNS records. Keep the nameservers and unrelated records, including email, verification TXT records and other subdomains, unchanged.

1. Check **DNS → Forwarding**. If forwarding is enabled for the root domain or `www`, [remove that forwarding](https://www.godaddy.com/help/remove-my-domain-forwarding-19979) to unlock any managed A records.
2. Under **DNS Records**, replace the old website A records at `@` with the four [A records](https://www.godaddy.com/help/add-an-a-record-19238) below. Remove any obsolete AAAA records for the old host.
3. Replace the old `www` A record with the [CNAME](https://www.godaddy.com/help/add-a-cname-record-19236) below. Remove any conflicting `www` A or AAAA records first. Use the default TTL and save.

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `tlaukkanen.github.io` |

Enter the CNAME target exactly as shown, without a scheme, path or repository name. Avoid wildcard DNS records. See [GitHub's custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) for the current addresses and optional IPv6 records.

### 5. Verify DNS, HTTPS and existing links

Allow time for DNS caches to expire. The following lookups should return the verification code, the four addresses above in any order, and `tlaukkanen.github.io.` respectively.

```sh
dig +short TXT _github-pages-challenge-tlaukkanen.codeof.me
dig +short A codeof.me
dig +short CNAME www.codeof.me
```

Once GitHub's DNS check passes and the certificate is ready, enable **Enforce HTTPS** in [repository Pages settings](https://github.com/tlaukkanen/codeofme/settings/pages). This option can take up to 24 hours to appear. Check that the first request ends at the same post on `https://www.codeof.me/` and that the feed and sitemap return HTTP 200.

```sh
curl -IL https://codeof.me/picomoro-pomodoro-timer/
curl -I https://www.codeof.me/rss.xml
curl -I https://www.codeof.me/sitemap.xml
```

Check images, search, an author page, a tag and the custom 404 page in a browser. Retire the old public Ghost service separately after preserving any needed data privately. Changing DNS alone leaves the old server reachable by IP.

## Ghost migration and legacy feed

The import used the public site and preserves the original post, author and tag URLs. Check for edits made since the import and keep a private backup of drafts and uploads. Ghost-specific scripts, tracking and third-party bookmark previews were removed. The Gamedore video is embedded from YouTube. The other project media, styles, fonts and search index are local.

Use `/rss.xml` for subscriptions. The build also writes identical XML to `/rss/index.html` for readers using `/rss/`. GitHub Pages ignores `_redirects` and serves the copy as HTML, which some readers may reject. A true HTTP 301 from `/rss/` to `/rss.xml` would require a separate HTTP redirect service. Keep the imported `guid` fields so readers recognize existing posts.
