(async () => {
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  let c;
  try { c = await (await fetch("/shared/profile.json")).json(); } catch { return; }

  const binds = { ...c, openTo: "open to " + c.openTo };
  document.querySelectorAll("[data-bind]").forEach(n => { const v = binds[n.dataset.bind]; if (v) n.textContent = v; });
  const hrefs = { mailto: "mailto:" + c.email, ...c.links };
  document.querySelectorAll("[data-href]").forEach(n => { n.href = hrefs[n.dataset.href]; });
  document.querySelectorAll("[data-src]").forEach(n => { n.src = c[n.dataset.src]; });

  const metrics = document.getElementById("metrics");
  c.metrics.forEach(m => { const d = el("div", "metric"); d.append(el("b", null, m.value), el("span", null, m.label)); metrics.append(d); });

  const exp = document.getElementById("experience");
  c.experience.forEach(j => {
    const d = el("div", "job"); const h = el("div", "job-head");
    h.append(el("h3", null, j.role), el("span", "dates", j.dates));
    const ul = el("ul"); j.points.forEach(t => ul.append(el("li", null, t)));
    d.append(h, el("p", "org", j.org), ul); exp.append(d);
  });

  const proj = document.getElementById("projects");
  c.projects.forEach(p => {
    const d = el("article", "proj"); const h = el("div", "proj-head");
    h.append(el("h3", null, p.name), el("span", "badge", "[" + p.status.toLowerCase() + "]"));
    const ul = el("ul"); p.points.forEach(t => ul.append(el("li", null, t)));
    d.append(h, el("p", null, p.summary), ul, el("div", "tags", p.tags.join(" · "))); proj.append(d);
  });

  const skills = document.getElementById("skills");
  c.skills.forEach(g => skills.append(el("dt", null, g.group.toLowerCase()), el("dd", null, g.items.join(", "))));

  const edu = document.getElementById("edu");
  c.education.forEach(e => edu.append(el("li", null, `${e.degree}, ${e.school} (${e.dates})`)));
  c.recognition.forEach(r => edu.append(el("li", null, r)));

  document.getElementById("year").textContent = new Date().getFullYear();
  const copy = document.getElementById("copy");
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(c.email); copy.textContent = "copied"; setTimeout(() => copy.textContent = "copy", 2000); } catch {}
  });
})();
