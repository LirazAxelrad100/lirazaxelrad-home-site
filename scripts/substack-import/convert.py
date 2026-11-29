# Converts the Substack export's HTML bodies into Markdown for the Astro content
# collection. Writes .md files plus an images.json manifest (download happens
# separately so a failed fetch never corrupts the text).
import re, os, csv, json, html, sys, unicodedata

EXPORT = os.path.expanduser('~/Downloads/bkhXOSbgQuajkBp0TnMrUA')
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'out')
MD = os.path.join(OUT, 'md'); os.makedirs(MD, exist_ok=True)

archive = {p['slug']: p for p in json.load(open(os.path.join(HERE, 'archive.json')))}
rows = [r for r in csv.DictReader(open(os.path.join(EXPORT, 'posts.csv'))) if r['is_published'] == 'true']

SUBSTACK_CTA = re.compile(
    r'^(?:Thanks for reading!|Thank you for reading|Share this post|Leave a comment|'
    r'Subscribe |Give a gift subscription|Share\b)', re.I)

def strip_chrome(h):
    # Substack's embedded subscribe widgets, image-expand buttons and layout divs
    h = re.sub(r'<div class="subscription-widget-wrap-editor".*?(?=<div class="captioned|<p|<h2|<hr|<blockquote|<ul|<ol|$)', '', h, flags=re.S)
    h = re.sub(r'<div class="subscription-widget[^"]*".*?(?=<div class="captioned|<p|<h2|<hr|<blockquote|<ul|<ol|$)', '', h, flags=re.S)
    h = re.sub(r'<button.*?</button>', '', h, flags=re.S)
    h = re.sub(r'<svg.*?</svg>', '', h, flags=re.S)
    h = re.sub(r'<div class="(?:pencraft|image-link-expand)[^"]*"[^>]*>\s*</div>', '', h, flags=re.S)
    h = re.sub(r'<form.*?</form>', '', h, flags=re.S)
    return h

def inline(s):
    s = re.sub(r'<br\s*/?>', '\x00BR\x00', s)
    s = re.sub(r'<strong>(.*?)</strong>', r'**\1**', s, flags=re.S)
    s = re.sub(r'<em>(.*?)</em>', r'*\1*', s, flags=re.S)
    s = re.sub(r'<code>(.*?)</code>', r'`\1`', s, flags=re.S)
    def link(m):
        href, text = m.group(1), re.sub(r'<[^>]+>', '', m.group(2)).strip()
        href = html.unescape(href)
        if not text:
            return ''
        # her own site: make it a relative path
        href = re.sub(r'^https?://(?:www\.)?lirazaxelrad\.com', '', href)
        return f'[{text}]({href or "/"})'
    s = re.sub(r'<a[^>]*href="([^"]+)"[^>]*>(.*?)</a>', link, s, flags=re.S)
    s = re.sub(r'</?span[^>]*>', '', s)
    s = re.sub(r'<[^>]+>', '', s)
    s = html.unescape(s)
    s = s.replace(' ', ' ')
    s = re.sub(r'[ \t]+', ' ', s)
    s = s.replace('\x00BR\x00', '<br>')
    s = re.sub(r'(?:<br>\s*)+$', '', s)
    return s.strip()

def convert(slug, h):
    h = strip_chrome(h)
    blocks, images = [], []
    pos = 0
    pat = re.compile(
        r'<div class="captioned-image-container">(?P<fig>.*?)</div>\s*(?:</div>)?'
        r'|<figure[^>]*>(?P<fig2>.*?)</figure>'
        r'|<h(?P<hl>[1-6])[^>]*>(?P<h>.*?)</h\d>'
        r'|<blockquote[^>]*>(?P<bq>.*?)</blockquote>'
        r'|<(?P<lt>ul|ol)[^>]*>(?P<list>.*?)</(?:ul|ol)>'
        r'|<hr[^>]*/?>'
        r'|<p[^>]*>(?P<p>.*?)</p>', re.S)
    for m in pat.finditer(h):
        fig = m.group('fig') or m.group('fig2')
        if fig is not None:
            src = re.search(r'<img[^>]+src="([^"]+)"', fig)
            cap = re.search(r'<figcaption[^>]*>(.*?)</figcaption>', fig, re.S)
            if not src:
                continue
            url = html.unescape(src.group(1))
            name = f'{len(images) + 1:02d}.webp'
            images.append({'url': url, 'file': name})
            caption = inline(cap.group(1)) if cap else ''
            blocks.append(f'![{caption}](/assets/posts/{slug}/{name})')
        elif m.group('h') is not None:
            lvl = max(2, int(m.group('hl')))
            t = inline(m.group('h'))
            if t:
                blocks.append('#' * min(lvl, 3) + ' ' + t)
        elif m.group('bq') is not None:
            parts = [inline(x) for x in re.findall(r'<p[^>]*>(.*?)</p>', m.group('bq'), re.S)] \
                    or [inline(m.group('bq'))]
            parts = [p for p in parts if p]
            if parts:
                blocks.append('\n> \n'.join('> ' + p for p in parts))
        elif m.group('list') is not None:
            marker = '-' if m.group('lt') == 'ul' else '1.'
            items = [inline(x) for x in re.findall(r'<li[^>]*>(.*?)</li>', m.group('list'), re.S)]
            items = [i for i in items if i]
            if items:
                blocks.append('\n'.join(f'{marker} {i}' for i in items))
        elif m.group('p') is not None:
            t = inline(m.group('p'))
            if not t or SUBSTACK_CTA.match(t):
                continue
            # A paragraph that is italic end to end is one of her overheard /
            # quoted lines. Hebrew has no real italic, so it becomes a quote
            # block, which is the treatment the design actually has for it.
            whole = re.fullmatch(r'\*([^*].*?)\*', t, re.S)
            blocks.append('> ' + whole.group(1) if whole else t)
        else:
            blocks.append('---')
    return blocks, images

def yaml_str(s):
    s = (s or '').replace('"', '\\"').strip()
    return f'"{s}"'

manifest = {}
for r in rows:
    pid = r['post_id']
    slug = pid.split('.', 1)[1]
    path = os.path.join(EXPORT, 'posts', pid + '.html')
    if not os.path.exists(path):
        print('MISSING HTML:', pid, file=sys.stderr); continue
    blocks, images = convert(slug, open(path, encoding='utf-8').read())
    a = archive.get(slug, {})
    cover = a.get('cover_image') or ''
    fm = ['---', f'title: {yaml_str(r["title"])}']
    if r['subtitle'].strip():
        fm.append(f'subtitle: {yaml_str(r["subtitle"])}')
    fm.append(f'date: {r["post_date"][:10]}')
    if cover:
        fm.append(f'cover: "/assets/posts/{slug}/cover.webp"')
    desc = (a.get('search_engine_description') or a.get('description') or '').strip()
    if desc:
        fm.append(f'description: {yaml_str(desc)}')
    fm.append(f'substackUrl: "{a.get("canonical_url", "")}"')
    fm.append('---')
    open(os.path.join(MD, slug + '.md'), 'w', encoding='utf-8').write(
        '\n'.join(fm) + '\n\n' + '\n\n'.join(blocks) + '\n')
    manifest[slug] = {'cover': cover, 'images': images,
                      'title': r['title'], 'date': r['post_date'][:10]}

json.dump(manifest, open(os.path.join(OUT, 'images.json'), 'w'), ensure_ascii=False, indent=1)
tot = sum(len(v['images']) for v in manifest.values())
print(f'posts: {len(manifest)}  body images: {tot}  covers: {sum(1 for v in manifest.values() if v["cover"])}')
