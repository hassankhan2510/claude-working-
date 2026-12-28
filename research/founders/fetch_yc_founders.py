"""Fetch founder names, titles and LinkedIn URLs from YC company pages.
Input: research/founders/yc-slugs.json  Output: research/founders/yc-founders.csv
Runs in GitHub Actions (the Claude session cannot reach ycombinator.com)."""
import csv, html, json, re, time, urllib.request, pathlib
HERE = pathlib.Path(__file__).parent
rows = json.load(open(HERE / "yc-slugs.json"))
UA = {"User-Agent": "Mozilla/5.0 (research script)"}

def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")

def founders_from(page):
    out = []
    m = re.search(r'data-page="([^"]+)"', page)
    if m:
        try:
            data = json.loads(html.unescape(m.group(1)))
            comp = data.get("props", {}).get("company", {})
            for f in comp.get("founders", []):
                out.append({"name": f.get("full_name", ""), "title": f.get("title", ""),
                            "linkedin": f.get("linkedin_url") or "", "twitter": f.get("twitter_url") or ""})
        except Exception as e:
            print("json parse failed:", e)
    if not out:  # fallback: any personal LinkedIn links on the page
        for u in sorted(set(re.findall(r'https?://(?:www\.)?linkedin\.com/in/[A-Za-z0-9_%\-]+/?', page))):
            out.append({"name": "", "title": "", "linkedin": u, "twitter": ""})
    return out

result = []
for r in rows:
    url = f"https://www.ycombinator.com/companies/{r['slug']}"
    try:
        fs = founders_from(get(url))
    except Exception as e:
        print(r["company"], "ERROR", e); fs = []
    if not fs:
        result.append({"company": r["company"], "yc_page": url, "name": "", "title": "", "linkedin": "", "twitter": ""})
    for f in fs:
        result.append({"company": r["company"], "yc_page": url, **f})
    print(r["company"], len(fs))
    time.sleep(1.5)

with open(HERE / "yc-founders.csv", "w", newline="", encoding="utf-8") as fh:
    w = csv.DictWriter(fh, fieldnames=["company", "yc_page", "name", "title", "linkedin", "twitter"])
    w.writeheader(); w.writerows(result)
print("rows:", len(result))
