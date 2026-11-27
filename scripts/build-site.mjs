// Builds every design in designs/ into dist/<name>/ and copies the main one (site.config.json "main") to dist/.
//   designs/<name>/ with a package.json -> npm ci (if needed) + npm run build, its dist/ is published
//   designs/<name>/ without one         -> static, copied as-is
// Shared files (photo, resume, profile.json) are published at /shared/.
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const dist = join(root, "dist");
const config = JSON.parse(readFileSync(join(root, "site.config.json"), "utf8"));

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

for (const name of readdirSync(join(root, "designs")).filter((d) => /^portfolio\d+$/.test(d))) {
  const dir = join(root, "designs", name);
  if (existsSync(join(dir, "package.json"))) {
    console.log(`\n== ${name}: building`);
    if (!existsSync(join(dir, "node_modules"))) execSync("npm ci --no-audit --no-fund", { cwd: dir, stdio: "inherit" });
    execSync("npm run build", { cwd: dir, stdio: "inherit" });
    cpSync(join(dir, "dist"), join(dist, name), { recursive: true });
  } else {
    console.log(`== ${name}: static`);
    cpSync(dir, join(dist, name), { recursive: true });
  }
}

cpSync(join(root, "shared"), join(dist, "shared"), { recursive: true });
cpSync(join(root, "content/profile.json"), join(dist, "shared/profile.json"));
cpSync(join(root, "site"), dist, { recursive: true });
// Old resume URL (already shared on past applications) now serves the current resume.
cpSync(join(root, "shared/Madhav_Kode_Resume.pdf"), join(dist, "Resume1_SDE_v5.pdf"));

const designs = readdirSync(dist).filter((d) => /^portfolio\d+$/.test(d)).sort((a, b) => +a.slice(9) - +b.slice(9));
if (!designs.includes(config.main)) {
  throw new Error(`site.config.json "main" is "${config.main}", but the designs are: ${designs.join(", ")}`);
}
// Main design at the root. Static designs use relative paths for their own files and /shared/ for shared ones,
// and built designs reference /<name>/assets/, so copying the folder works for both.
cpSync(join(dist, config.main), dist, { recursive: true });

// /designs/ gallery to compare designs (not indexed).
const cards = designs.map((d) => `
  <article${d === config.main ? ' class="main"' : ""}>
    <div class="row"><h2>${d}${d === config.main ? ' <span>main · shown at /</span>' : ""}</h2><a href="/${d}/" target="_blank" rel="noopener">Open ↗</a></div>
    <p>${config.designs?.[d] ?? ""}</p>
    <div class="frame"><iframe src="/${d}/" title="${d} preview" loading="lazy" tabindex="-1"></iframe></div>
  </article>`).join("");
mkdirSync(join(dist, "designs"), { recursive: true });
writeFileSync(join(dist, "designs/index.html"), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Portfolio designs</title>
<style>
:root{--bg:#f4f4f5;--card:#fff;--ink:#18181b;--muted:#71717a;--line:#e4e4e7;--accent:#7c3aed}
@media (prefers-color-scheme:dark){:root{--bg:#09090b;--card:#18181b;--ink:#fafafa;--muted:#a1a1aa;--line:#27272a;--accent:#a78bfa}}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,sans-serif}
main{max-width:1200px;margin:0 auto;padding:32px 16px}
h1{margin:0 0 4px}.sub{color:var(--muted);margin:0 0 24px}code{background:var(--card);border:1px solid var(--line);padding:1px 6px;border-radius:6px}
.grid{display:grid;gap:20px;grid-template-columns:repeat(auto-fill,minmax(340px,1fr))}
article{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px}
article.main{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}
.row{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
h2{margin:0;font-size:18px}h2 span{font-size:12px;color:var(--accent);font-weight:600;margin-left:6px}
a{color:var(--accent)}p{color:var(--muted);margin:6px 0 12px;min-height:3em}
.frame{position:relative;aspect-ratio:4/3;overflow:hidden;border-radius:10px;border:1px solid var(--line);background:var(--bg)}
iframe{position:absolute;top:0;left:0;width:1280px;height:960px;border:0;transform-origin:0 0;pointer-events:none}
</style></head><body><main>
<h1>Portfolio designs</h1>
<p class="sub">Every design is live at <code>/portfolioN/</code>. The main one is set by <code>"main"</code> in <code>site.config.json</code>.</p>
<div class="grid">${cards}</div></main>
<script>
const fit=()=>document.querySelectorAll('.frame').forEach(f=>{f.firstElementChild.style.transform='scale('+(f.clientWidth/1280)+')'});
addEventListener('resize',fit);fit();
</script></body></html>`);

writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://www.madhavkode.com/</loc></url></urlset>
`);
writeFileSync(join(dist, "404.html"), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Not found</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:16px system-ui;background:#0b0b0f;color:#eee}a{color:#a78bfa}</style></head>
<body><p>Page not found. <a href="/">Go to madhavkode.com</a></p></body></html>`);
writeFileSync(join(dist, ".nojekyll"), "");

console.log(`\nBuilt ${designs.join(", ")}; main = ${config.main}. Output: dist/`);
