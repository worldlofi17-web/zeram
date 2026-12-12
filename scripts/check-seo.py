"""Check indexing signals served by ZERAM's public website."""

import argparse
from html.parser import HTMLParser
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from xml.etree import ElementTree

PATHS = (
    "/", "/products/auditpulse", "/products/invoicepulse", "/products/returnpilot", "/about", "/contact", "/privacy",
    "/resources/call-center-qa-scorecard",
    "/blog",
    "/blog/call-center-qa-sampling",
    "/blog/freight-invoice-rate-audit",
    "/blog/shopify-whatsapp-return-request-workflow",
)
GUIDE_LINKS = (
    ("/products/auditpulse", "/blog/call-center-qa-sampling", "qa-sampling-worksheet"),
    ("/products/invoicepulse", "/blog/freight-invoice-rate-audit", "freight-invoice-audit-checklist"),
    ("/products/returnpilot", "/blog/shopify-whatsapp-return-request-workflow", "whatsapp-return-message-templates"),
)
SITEMAP_NAMESPACE = "{http://www.sitemaps.org/schemas/sitemap/0.9}"


class PageMetadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonicals = []
        self.links = []
        self.robots = []
        self.description = ""
        self.title = ""
        self.in_title = False
        self.ids = set()
        self.h1_count = 0

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        if tag == "h1":
            self.h1_count += 1
        if tag == "title":
            self.in_title = True
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag == "link" and "canonical" in attrs.get("rel", "").lower().split():
            self.canonicals.append(attrs.get("href"))
        if tag == "meta":
            name = attrs.get("name", "").lower()
            if name in ("robots", "googlebot"):
                self.robots.append(attrs.get("content", ""))
            if name == "description":
                self.description = attrs.get("content", "")

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data


def fetch(url, request_host=None):
    headers = {"User-Agent": "ZERAM-SEO-Monitor/1.0"}
    if request_host:
        headers["Host"] = request_host
    with urlopen(Request(url, headers=headers), timeout=20) as response:
        return response.geturl(), response.headers, response.read().decode()


def check(origin, endpoint, preview):
    errors = []
    host = urlsplit(origin).netloc if endpoint != origin else None
    pages = {}
    for path in PATHS:
        url = endpoint + path
        final_url, headers, html = fetch(url, host)
        page = PageMetadata()
        page.feed(html)
        pages[path] = page
        if any(urlsplit(link).hostname in {"auditzeram.online", "www.auditzeram.online"} for link in page.links):
            errors.append(f"{path}: AuditPulse link still uses the retired app hostname")
        directives = set(
            " ".join(page.robots + headers.get_all("X-Robots-Tag", [])).lower()
            .replace(",", " ").split()
        )
        allowed_canonicals = [[origin + path]]
        if path == "/":
            allowed_canonicals.append([origin])
        if final_url != url or page.canonicals not in allowed_canonicals:
            errors.append(f"{path}: unexpected redirect or canonical {page.canonicals}")
        if not page.title.strip() or not page.description.strip():
            errors.append(f"{path}: missing title or description")
        blocked = bool(directives & {"noindex", "none"})
        if blocked != preview:
            errors.append(f"{path}: unexpected robots directives {sorted(directives)}")

    for product, guide, anchor in GUIDE_LINKS:
        if guide not in pages[product].links or f"{guide}#{anchor}" not in pages[product].links:
            errors.append(f"{product}: missing guide or worksheet link")
        if product not in pages[guide].links or anchor not in pages[guide].ids:
            errors.append(f"{guide}: missing product link or worksheet anchor")
        for path in (product, guide):
            if pages[path].h1_count != 1:
                errors.append(f"{path}: expected one H1, found {pages[path].h1_count}")

    _, _, robots = fetch(endpoint + "/robots.txt", host)
    rules = {" ".join(line.lower().split()) for line in robots.splitlines()}
    if preview:
        if "disallow: /" not in rules:
            errors.append("robots.txt: preview crawling is open")
    else:
        if "disallow: /" in rules or f"sitemap: {origin}/sitemap.xml" not in rules:
            errors.append("robots.txt: crawling blocked or sitemap declaration missing")

    _, _, sitemap = fetch(endpoint + "/sitemap.xml", host)
    root = ElementTree.fromstring(sitemap)
    locations = [node.text for node in root.findall(f".//{SITEMAP_NAMESPACE}loc")]
    if sorted(locations) != sorted(origin + path for path in PATHS):
        errors.append(f"sitemap.xml: unexpected URLs {locations}")
    return errors


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--origin", default="https://www.zeram.online")
    parser.add_argument("--endpoint", help="Local server used for CI")
    parser.add_argument("--preview", action="store_true")
    args = parser.parse_args()
    origin = args.origin.rstrip("/")
    failures = check(origin, (args.endpoint or origin).rstrip("/"), args.preview)
    if failures:
        raise SystemExit("\n".join(failures))
    print("SEO checks passed for all public pages, robots.txt and sitemap.xml.")
