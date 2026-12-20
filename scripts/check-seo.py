"""Check indexing signals served by ZERAM's public website."""

import argparse
import json
import struct
from collections import defaultdict
from html.parser import HTMLParser
from urllib.parse import unquote, urljoin, urlsplit
from urllib.request import Request, urlopen
from xml.etree import ElementTree

PATHS = (
    "/", "/products/auditpulse", "/products/invoicepulse", "/products/returnpilot", "/products/saytrio", "/about", "/contact", "/privacy",
    "/resources/call-center-qa-scorecard",
    "/blog",
    "/blog/call-center-qa-sampling",
    "/blog/freight-invoice-rate-audit",
    "/blog/shopify-whatsapp-return-request-workflow",
    "/blog/shopify-self-serve-vs-whatsapp-returns",
)
GUIDE_LINKS = (
    ("/products/auditpulse", "/blog/call-center-qa-sampling", "qa-sampling-worksheet"),
    ("/products/invoicepulse", "/blog/freight-invoice-rate-audit", "freight-invoice-audit-checklist"),
    ("/products/returnpilot", "/blog/shopify-whatsapp-return-request-workflow", "whatsapp-return-message-templates"),
)
RETURNS_COMPARISON = "/blog/shopify-self-serve-vs-whatsapp-returns"
QA_SCORECARD = "/resources/call-center-qa-scorecard"
INVOICEPULSE = "/products/invoicepulse"
RETURNPILOT = "/products/returnpilot"
SAYTRIO = "/products/saytrio"
RETURNS_WORKFLOW = "/blog/shopify-whatsapp-return-request-workflow"
REQUIRED_LINKS = (
    ("/", SAYTRIO),
    ("/blog", RETURNS_COMPARISON),
    ("/about", "/contact?interest=returnpilot-demo"),
    (RETURNPILOT, RETURNS_COMPARISON),
    (RETURNS_WORKFLOW, RETURNS_COMPARISON),
    (RETURNS_COMPARISON, RETURNPILOT),
    (RETURNS_COMPARISON, "/products/returnpilot#sample-return"),
    (RETURNS_COMPARISON, f"{RETURNS_WORKFLOW}#whatsapp-return-message-templates"),
    (RETURNS_COMPARISON, "/privacy"),
    (RETURNS_COMPARISON, "/contact?interest=returnpilot-demo"),
    (QA_SCORECARD, "/products/auditpulse#sample-audit"),
    (QA_SCORECARD, "/blog/call-center-qa-sampling#qa-sampling-worksheet"),
    (QA_SCORECARD, "/resources/call-center-qa-scorecard.csv"),
)
FAVICON_PATH = "/brand/zeram-favicon.png"
FAVICON_SIZE = (96, 96)
SITEMAP_NAMESPACE = "{http://www.sitemaps.org/schemas/sitemap/0.9}"


class PageMetadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonicals = []
        self.icons = []
        self.links = []
        self.robots = []
        self.description = ""
        self.title = ""
        self.in_title = False
        self.ids = set()
        self.h1_count = 0
        self.selected_options = []
        self.jsonld = []
        self.in_jsonld = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        if tag == "option" and "selected" in attrs:
            self.selected_options.append(attrs.get("value"))
        if tag == "h1":
            self.h1_count += 1
        if tag == "title":
            self.in_title = True
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self.in_jsonld = True
            self.jsonld.append("")
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag == "link" and "canonical" in attrs.get("rel", "").lower().split():
            self.canonicals.append(attrs.get("href"))
        if tag == "link" and "icon" in attrs.get("rel", "").lower().split():
            self.icons.append((attrs.get("href"), attrs.get("type"), attrs.get("sizes")))
        if tag == "meta":
            name = attrs.get("name", "").lower()
            if name in ("robots", "googlebot"):
                self.robots.append(attrs.get("content", ""))
            if name == "description":
                self.description = attrs.get("content", "")

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "script":
            self.in_jsonld = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.in_jsonld:
            self.jsonld[-1] += data


def fetch(url, request_host=None, binary=False, user_agent="ZERAM-SEO-Monitor/1.0"):
    headers = {"User-Agent": user_agent}
    if request_host:
        headers["Host"] = request_host
    with urlopen(Request(url, headers=headers), timeout=20) as response:
        body = response.read()
        return response.geturl(), response.headers, body if binary else body.decode()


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

    if pages["/"].icons != [(FAVICON_PATH, "image/png", "96x96")]:
        errors.append(f"/: expected one stable ZERAM favicon, got {pages['/'].icons}")
    try:
        favicon_url = endpoint + FAVICON_PATH
        final_url, headers, data = fetch(favicon_url, host, binary=True, user_agent="Googlebot-Image/1.0")
        if final_url != favicon_url or headers.get_content_type() != "image/png":
            errors.append("favicon: expected a direct image/png response")
        if (len(data) < 24 or data[:8] != b"\x89PNG\r\n\x1a\n" or data[12:16] != b"IHDR"
                or struct.unpack(">II", data[16:24]) != FAVICON_SIZE):
            errors.append("favicon: expected a square 96x96 PNG")
    except OSError as exc:
        errors.append(f"favicon: could not fetch {FAVICON_PATH}: {exc}")

    for product, guide, anchor in GUIDE_LINKS:
        if guide not in pages[product].links or f"{guide}#{anchor}" not in pages[product].links:
            errors.append(f"{product}: missing guide or worksheet link")
        if product not in pages[guide].links or anchor not in pages[guide].ids:
            errors.append(f"{guide}: missing product link or worksheet anchor")
        for path in (product, guide):
            if pages[path].h1_count != 1:
                errors.append(f"{path}: expected one H1, found {pages[path].h1_count}")

    for path, target in REQUIRED_LINKS:
        if target not in pages[path].links:
            errors.append(f"{path}: missing required link to {target}")
    for path, anchor in ((QA_SCORECARD, "qa-csv-setup"), (INVOICEPULSE, "po-vs-receipt-check"),
                         (RETURNS_COMPARISON, "returns-channel-pilot-checklist"),
                         (SAYTRIO, "hinglish-email-example")):
        if anchor not in pages[path].ids or pages[path].h1_count != 1:
            errors.append(f"{path}: expected one H1 and #{anchor}")

    for path, page in pages.items():
        for href in set(page.links):
            link = urlsplit(urljoin(origin + path, href))
            if link.netloc == urlsplit(origin).netloc and link.fragment and link.path in pages:
                if unquote(link.fragment) not in pages[link.path].ids:
                    errors.append(f"{path}: broken link fragment {href}")
    for name in ("title", "description"):
        paths_for_value = defaultdict(list)
        for path, page in pages.items():
            paths_for_value[getattr(page, name).strip().lower()].append(path)
        for same_value in paths_for_value.values():
            if len(same_value) > 1:
                errors.append(f"Duplicate {name}: {', '.join(same_value)}")

    try:
        data = [json.loads(block) for block in pages[RETURNS_COMPARISON].jsonld]
        article_url = origin + RETURNS_COMPARISON
        if not any(isinstance(block, dict) and block.get("@type") == "Article"
                   and block.get("mainEntityOfPage") == article_url for block in data):
            errors.append(f"{RETURNS_COMPARISON}: missing canonical Article structured data")
    except json.JSONDecodeError:
        errors.append(f"{RETURNS_COMPARISON}: invalid structured data")

    _, _, contact_html = fetch(endpoint + "/contact?interest=returnpilot-demo", host)
    contact = PageMetadata()
    contact.feed(contact_html)
    if contact.canonicals != [origin + "/contact"]:
        errors.append("ReturnPilot demo form: expected canonical /contact")
    if sorted(contact.selected_options) != ["demo", "returnpilot"]:
        errors.append("ReturnPilot demo form: expected Demo and ReturnPilot preselected")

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
