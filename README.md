# madhavkode.com

Several portfolio designs, one domain:

| URL | Source |
|---|---|
| `/portfolio1/` | React app at the repo root (`src/`) |
| `/portfolio2/`, `/portfolio3/`, ... | static designs in `designs/<name>/` |
| `/` | copy of whichever design `site.config.json` names as `"main"` |
| `/designs/` | gallery comparing every design (not indexed) |

All designs read the same content: **edit `content/profile.json` once** and every design updates.
Shared files (photo, resume) live in `shared/` and are served at `/shared/`.

## Choose the main design

Edit `site.config.json`:

```json
{ "main": "portfolio2" }
```

## Add a design

Create `designs/portfolio4/index.html` (relative paths for its own files, `/shared/...` for shared ones,
content from `/shared/profile.json`) and add a one-line description in `site.config.json`.

## Build, preview, deploy

```sh
npm ci
npm run build      # builds everything into dist/
npm run preview    # http://localhost:4173
npm run deploy     # build + publish dist/ to the gh-pages branch (live site)
```
