# Pulls each image through Substack's CDN resizer so we store a web-sized WebP
# rather than the 3-4MB phone original. cover.webp is the in-card cover;
# thumb.webp is the smaller variant the homepage / archive cards use.
import json, os, urllib.parse, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'out', 'assets')
man = json.load(open(os.path.join(HERE, 'out', 'images.json')))

def cdn(url, w):
    return (f'https://substackcdn.com/image/fetch/w_{w},c_limit,f_webp,q_auto:eco/'
            + urllib.parse.quote(url, safe=''))

jobs = []
for slug, v in man.items():
    d = os.path.join(OUT, slug)
    os.makedirs(d, exist_ok=True)
    if v['cover']:
        jobs.append((cdn(v['cover'], 1456), os.path.join(d, 'cover.webp')))
        jobs.append((cdn(v['cover'], 700), os.path.join(d, 'thumb.webp')))
    for im in v['images']:
        jobs.append((cdn(im['url'], 1456), os.path.join(d, im['file'])))

def get(job):
    url, path = job
    if os.path.exists(path) and os.path.getsize(path) > 1000:
        return 0
    r = subprocess.run(['curl', '-sfL', '--max-time', '90', '--retry', '2',
                        '-o', path, url], capture_output=True)
    if r.returncode != 0 or not os.path.exists(path) or os.path.getsize(path) < 1000:
        print('FAIL', path, file=sys.stderr)
        return -1
    return 1

with ThreadPoolExecutor(max_workers=8) as ex:
    res = list(ex.map(get, jobs))
print(f'jobs: {len(jobs)}  fetched: {res.count(1)}  skipped: {res.count(0)}  failed: {res.count(-1)}')
