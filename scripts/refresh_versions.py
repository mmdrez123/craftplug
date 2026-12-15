"""Rebuild the catalog release index from Modrinth. Run from the site root."""
import concurrent.futures
import json
import re
import sys
import urllib.request
from pathlib import Path

loaders = {"paper","spigot","bukkit","purpur","folia","velocity","bungeecord","waterfall"}
decode = json.JSONDecoder().raw_decode
projects = decode(Path("index.html").read_text().split("const downloadProjects=")[1])[0]
additions = decode(Path("catalog.js").read_text().split("const additions = ")[1])[0]
projects.update({row["id"]: row["id"] for row in additions})
packs = {row["id"] for row in additions if row["cat"]=="packs"}

def fetch(item):
    key, slug = item
    if len(sys.argv)>1:
        versions = json.loads((Path(sys.argv[1])/(slug.lower()+".versions")).read_bytes())
    else:
        req = urllib.request.Request("https://api.modrinth.com/v2/project/"+slug+"/version",
            headers={"User-Agent":"CraftPlug/1.0 (github.com/mmdrez123/craftplug)"})
        with urllib.request.urlopen(req,timeout=30) as res:
            versions = json.load(res)
    platforms = {}
    for version in versions:
        if version["version_type"]!="release":
            continue
        suffix = ".zip" if key in packs else ".jar"
        if not any(f["filename"].lower().endswith(suffix) and not f["filename"].lower().endswith(("sources.jar","javadoc.jar")) and f["url"].startswith("https://cdn.modrinth.com/") for f in version["files"]):
            continue
        games = {g for g in version["game_versions"] if re.fullmatch(r"\d+\.\d+(?:\.\d+)?",g)}
        if games:
            for platform in set(version["loaders"]) & ({"minecraft"} if key in packs else loaders):
                platforms.setdefault(platform,set()).update(games)
    if not platforms:
        raise ValueError(f"No stable release found for {key}")
    return key,{name:sorted(games) for name,games in sorted(platforms.items())}

with concurrent.futures.ThreadPoolExecutor(4) as pool:
    index = dict(pool.map(fetch,projects.items()))
print(len(index),"indexed products")
Path("releases.js").write_text("const releaseIndex = "+json.dumps(index,separators=(',',':'))+";\n")
