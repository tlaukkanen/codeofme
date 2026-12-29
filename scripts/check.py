"""Check the generated site offline, including local links and both feeds."""

import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

root = Path("public")
feed = ElementTree.parse(root / "rss.xml")
base = feed.findtext("channel/link")
errors = set()


def check_url(source, url):
    target = urlsplit(urljoin(base, url))
    if target.netloc != urlsplit(base).netloc:
        return
    path = root / unquote(target.path).lstrip("/")
    if path.is_dir():
        path /= "index.html"
    if not path.is_file():
        errors.add(f"{source} links to missing {url}")


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.url = urljoin(base, path.relative_to(root).as_posix())

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in ("href", "src", "poster") and value:
                check_url(self.path, urljoin(self.url, value))


for path in root.rglob("*.html"):
    if path != root / "rss/index.html":
        Page(path).feed(path.read_text(encoding="utf-8"))

for loc in ElementTree.parse(root / "sitemap.xml").iterfind(".//{*}loc"):
    check_url("sitemap", loc.text)

items = feed.findall("channel/item")
posts = json.loads((root / "index.json").read_text(encoding="utf-8"))
if [urljoin(base, p["url"]) for p in posts] != [i.findtext("link") for i in items]:
    errors.add("Search and RSS post lists differ")
if len({item.findtext("guid") for item in items}) != len(items):
    errors.add("Duplicate RSS identifiers")
if (root / "rss/index.html").read_bytes() != (root / "rss.xml").read_bytes():
    errors.add("Legacy RSS content differs from rss.xml")
if errors:
    raise SystemExit("\n".join(sorted(errors)))
print(f"Verified internal links, sitemap, search and RSS for {len(posts)} posts.")
