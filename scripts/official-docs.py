"""List official documents from the last N days (default 7) that Devlens may have missed.

Run at the start of every daily run:  python3 scripts/official-docs.py [days]
Sources: Bangladesh Gazette (DPP), World Bank documents archive, WHO global news.
"ON SITE" = the document's link or number is already in src/data. "NEW" = check it.
A source that cannot be read prints FAILED: say so in the run log, never treat it as "nothing new".
"""
import datetime as dt, html, json, pathlib, re, sys, urllib.parse, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
DAYS = int(sys.argv[1]) if len(sys.argv) > 1 else 7
today = (dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=6)).date()
since = today - dt.timedelta(days=DAYS)
site = "\n".join(f.read_text() for f in (ROOT / "src/data").rglob("*.json"))
failed = []

def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (DevlensBangladesh)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8", "ignore")

def show(date, kind, title, url, keys):
    mark = "ON SITE" if any(k and k in site for k in keys) else "NEW"
    print(f"{mark:8}{date}  {kind} | {' '.join(title.split())[:220]}\n        {url}")

def section(name, fn):
    print(f"\n== {name} ({since} to {today})")
    try:
        if not fn():
            print("   nothing in this period")
    except Exception as e:
        failed.append(name)
        print(f"   FAILED: {type(e).__name__}: {e}")

# Every notice is shown: the Gazette files company notices under "Non Government Organization", so filtering could hide a real one.

def gazette():
    n = rows = 0
    for m in sorted({(since.year, since.month), (today.year, today.month)}):
        name = dt.date(m[0], m[1], 1).strftime("%B").lower()
        page = get(f"https://www.dpp.gov.bd/bgpress/index.php/document/extraordinary_gazettes_monthly/{name}/{m[0]}")
        for row in re.findall(r"(?s)<tr.*?</tr>", page):
            text = html.unescape(re.sub(r"\s+", " ", re.sub("<[^>]+>", " ", row))).strip()
            d = re.match(r"(\d{1,2}-[A-Z][a-z]{2}-\d{4})\s+(.*)", text)
            if not d:
                continue
            rows += 1
            day = dt.datetime.strptime(d[1], "%d-%b-%Y").date()
            if day < since:
                continue
            pdf = re.search(r"[\w:/.]*gazettes/(\d+_\d+\.pdf)", row)
            url = f"http://www.dpp.gov.bd/upload_file/gazettes/{pdf[1]}" if pdf else "(no PDF link found)"
            show(day, "Gazette", d[2], url, [pdf[1] if pdf else None]); n += 1
    if not rows:
        raise RuntimeError("page loaded but no gazette rows were read; layout may have changed")
    return n

WB_SKIP = re.compile(r"Procurement Plan|Stakeholder|Labor Management|Checklist|Status and Results|Agreement|Environmental|Social Commitment|Audit|Letter|Minutes|Resettlement", re.I)

def worldbank():
    n = 0
    q = urllib.parse.urlencode(dict(format="json", count_exact="Bangladesh", strdate=since, enddate=today, rows=100, srt="docdt", order="desc", fl="docdt,display_title,docty,url"))
    for k, v in json.loads(get("https://search.worldbank.org/api/v3/wds?" + q))["documents"].items():
        if k == "facets" or WB_SKIP.search(v.get("docty", "")):
            continue
        url = v.get("url", ""); num = (re.search(r"/(\d{12,})", url) or [None, None])[1]
        show(v.get("docdt", "")[:10], v.get("docty", ""), v.get("display_title", ""), url, [num]); n += 1
    return n

def who():
    n = 0
    q = urllib.parse.urlencode({"sf_culture": "en", "$orderby": "PublicationDateAndTime desc", "$top": 40, "$select": "Title,ItemDefaultUrl,PublicationDateAndTime"}, quote_via=urllib.parse.quote)
    items = json.loads(get("https://www.who.int/api/news/newsitems?" + q))["value"]
    if not items:
        raise RuntimeError("no items returned")
    for v in items:
        if v["PublicationDateAndTime"][:10] >= str(since):
            slug = v["ItemDefaultUrl"].strip("/")
            show(v["PublicationDateAndTime"][:10], "WHO", v["Title"], "https://www.who.int/news/item/" + slug, [slug]); n += 1
    return n

section("Bangladesh Gazette", gazette)
section("World Bank documents, Bangladesh", worldbank)
section("WHO global news", who)
print("\nFAILED SOURCES: " + (", ".join(failed) or "none"))
