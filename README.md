# madhavkode.com

Several portfolio designs on one domain. Every design is a folder in `designs/`.

```
designs/
  portfolio1/        React + Vite app (has its own package.json, built automatically)
  portfolio2/        static: index.html, style.css, app.js
  portfolio3/        static
content/profile.json ← edit this when your resume changes; every design reads it
shared/              photo, resume PDF, favicon (served at /shared/)
site/                root-only files: CNAME, robots.txt
site.config.json     "main" = the design served at /
scripts/build-site.mjs
.github/workflows/deploy.yml
```

| URL | What |
|---|---|
| `/` | the design named in `site.config.json` → `"main"` |
| `/portfolioN/` | each design |
| `/designs/` | gallery comparing all designs (not indexed) |

## Change the main design

Edit `site.config.json` (`"main": "portfolio2"`), commit, push to `main`.

## Add a design

Create `designs/portfolio4/`:
- **Static:** an `index.html` with relative paths for its own files and `/shared/...` for shared ones; fetch `/shared/profile.json` for content.
- **With a build step:** include a `package.json` whose `npm run build` writes to `dist/`, with base path `/portfolio4/`.

Add a one-line description under `"designs"` in `site.config.json`.

## Build and deploy

```sh
npm run build      # builds every design into dist/
npm run preview    # http://localhost:4173
```

Pushing to `main` deploys automatically (GitHub Actions → GitHub Pages). Work on a branch, merge to go live.
