# Substack import (one-off, already run on 2026-11-29)

Kept so the import can be re-run if the conversion rules change — e.g. to add
captions, drop the old service posts, or pick up posts published on Substack
after the first import. **Re-running overwrites `src/content/writing/he/`, so
anything Liraz has edited by hand there would be lost.** Check `git status`
first.

- `archive.json` — the Substack archive API response (48 posts, metadata +
  cover image URLs). Committed because that API has already changed shape once
  (it now returns `{posts, nextCursor}` and rejects `limit=50`; page with
  `cursor`, not `offset`).
- `convert.py` — turns the export's HTML bodies into Markdown + frontmatter.
  Reads `~/Downloads/<export>/posts/*.html` and `posts.csv`. Edit `EXPORT` at
  the top if the export folder moved.
- `fetch_images.py` — downloads each image through Substack's CDN resizer
  (`w_1456,f_webp,q_auto:eco`) rather than the 2-4MB phone originals.

Order: `convert.py`, then `fetch_images.py`, then copy `out/md/*.md` into
`src/content/writing/he/` and `out/assets/*` into `public/assets/posts/`, then
re-apply the slug renames (the map is in `../substack-slug-map.json`).
