"""Find LinkedIn profile URLs for founders (and DevRel/community leads) of emerging hackathon sponsors.
Uses YC pages where available, then web search (DuckDuckGo HTML, Bing fallback). Runs in GitHub Actions."""
import csv, html, json, re, time, urllib.parse, urllib.request, pathlib
HERE = pathlib.Path(__file__).parent
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36",
      "Accept-Language": "en-US,en;q=0.9"}
LI = re.compile(r'https?://(?:[a-z]{2,3}\.)?linkedin\.com/in/[A-Za-z0-9_%\-]+/?')

def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")

def search(q):
    hits = []
    for eng in ("ddg", "bing"):
        try:
            if eng == "ddg":
                page = get("https://html.duckduckgo.com/html/?q=" + urllib.parse.quote(q))
                for m in re.finditer(r'class="result__a"[^>]*href="([^"]+)"[^>]*>(.*?)</a>', page, re.S):
                    href = html.unescape(m.group(1))
                    if "uddg=" in href:
                        href = urllib.parse.unquote(href.split("uddg=")[1].split("&")[0])
                    title = re.sub("<.*?>", "", html.unescape(m.group(2)))
                    if LI.match(href): hits.append((LI.match(href).group(0), title))
            else:
                page = get("https://www.bing.com/search?q=" + urllib.parse.quote(q))
                for m in re.finditer(r'<h2><a href="([^"]+)"[^>]*>(.*?)</a></h2>', page, re.S):
                    href = html.unescape(m.group(1)); title = re.sub("<.*?>", "", html.unescape(m.group(2)))
                    if LI.match(href): hits.append((LI.match(href).group(0), title))
        except Exception as e:
            print("  search error", eng, e)
        if hits: break
        time.sleep(2)
    return hits

def yc_founders(slug):
    try:
        page = get(f"https://www.ycombinator.com/companies/{slug}")
        m = re.search(r'data-page="([^"]+)"', page)
        data = json.loads(html.unescape(m.group(1)))
        return [(f.get("full_name", ""), f.get("title", ""), f.get("linkedin_url") or "") for f in data["props"]["company"].get("founders", [])]
    except Exception as e:
        print("  yc error", e); return []

rows = []
for c in json.load(open(HERE / "emerging-sponsors.json")):
    name = c["company"]; print(name)
    found = {}
    if c.get("yc"):
        for n, t, l in yc_founders(c["yc"]):
            if l: found[n] = (t, l, "YC page")
    for n in c["founders"]:
        if any(n.split()[-1].lower() in k.lower() for k in found): continue
        hits = search(f'"{n}" {name} linkedin')
        last = n.split()[-1].lower()
        good = [h for h in hits if last in h[1].lower() or last in h[0].lower()]
        if good: found[n] = ("Founder", good[0][0], "search: " + good[0][1][:80])
        else: found[n] = ("Founder", "", "not found")
        time.sleep(3)
    # DevRel / community lead and (if founders unknown) founder search
    extra_q = [f'{name} founder CEO linkedin'] if not c["founders"] else []
    extra_q.append(f'{name} developer relations OR "community" OR devrel linkedin')
    for q in extra_q:
        for url, title in search(q)[:3]:
            if name.split()[0].lower() in title.lower() and url not in [v[1] for v in found.values()]:
                found[title[:60]] = ("(from search: check role)", url, "search: " + title[:80])
        time.sleep(3)
    for n, (t, l, src) in found.items():
        rows.append({"company": name, "name": n, "role": t, "linkedin": l, "source": src})

with open(HERE / "emerging-sponsors-linkedin.csv", "w", newline="", encoding="utf-8") as fh:
    w = csv.DictWriter(fh, fieldnames=["company", "name", "role", "linkedin", "source"]); w.writeheader(); w.writerows(rows)
print("rows", len(rows))
