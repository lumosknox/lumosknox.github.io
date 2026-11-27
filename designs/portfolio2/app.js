(async () => {
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  let c;
  try { c = await (await fetch("/shared/profile.json")).json(); } catch { return; }

  const binds = { ...c, openToShort: "Open to " + c.openTo.replace(/ roles in the US$/, " roles"), location: c.location + " · " + c.relocation };
  document.querySelectorAll("[data-bind]").forEach(n => { const v = binds[n.dataset.bind]; if (v) n.textContent = v; });
  const hrefs = { mailto: "mailto:" + c.email, ...c.links };
  document.querySelectorAll("[data-href]").forEach(n => { n.href = hrefs[n.dataset.href]; });
  document.querySelectorAll("[data-src]").forEach(n => { n.src = c[n.dataset.src]; });

  const facts = document.getElementById("facts");
  c.facts.forEach(f => { const d = el("div"); d.append(el("dt", null, f.label), el("dd", null, f.value)); facts.append(d); });

  const metrics = document.getElementById("metrics");
  c.metrics.forEach(m => { const d = el("div", "metric"); d.append(el("b", null, m.value), el("span", null, m.label)); metrics.append(d); });

  const projects = document.getElementById("projects");
  c.projects.forEach(p => {
    const a = el("article", "card"); const h = el("div", "card-head");
    h.append(el("h3", null, p.name), el("span", "status", p.status));
    const ul = el("ul"); p.points.forEach(t => ul.append(el("li", null, t)));
    const tags = el("div", "tags"); p.tags.forEach(t => tags.append(el("span", "tag", t)));
    a.append(h, el("p", null, p.summary), ul, tags); projects.append(a);
  });

  const tl = document.getElementById("timeline");
  c.experience.forEach(j => {
    const li = el("li"); const h = el("div", "tl-head");
    h.append(el("h3", null, j.role), el("span", "tl-dates", j.dates));
    const ul = el("ul"); j.points.forEach(t => ul.append(el("li", null, t)));
    li.append(h, el("p", "tl-org", j.org), ul); tl.append(li);
  });

  const skills = document.getElementById("skills");
  c.skills.forEach(g => { const d = el("div", "skill-group"); const tags = el("div", "tags"); g.items.forEach(s => tags.append(el("span", "tag", s))); d.append(el("p", null, g.group), tags); skills.append(d); });

  const edu = document.getElementById("education");
  c.education.forEach(e => edu.append(el("li", null, `${e.degree} · ${e.school} · ${e.dates}`)));
  const rec = document.getElementById("recognition");
  c.recognition.forEach(r => rec.append(el("li", null, r)));

  document.getElementById("year").textContent = new Date().getFullYear();
  const copy = document.getElementById("copy");
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(c.email); copy.textContent = "Copied"; setTimeout(() => copy.textContent = "Copy", 2000); } catch {}
  });
})();
