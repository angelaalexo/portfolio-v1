const i = Math.max(0, CONTENT.projects.findIndex(p => p.id === new URLSearchParams(location.search).get("p")));
const p = CONTENT.projects[i], next = CONTENT.projects[(i + 1) % CONTENT.projects.length];
document.title = `${p.full} | Angela Aleksovska`;
document.documentElement.style.setProperty("--c", p.color);
$("#page").innerHTML = `
<section class="p-hero">
  <div><a class="back" href="index.html#projects">Back to all projects</a><h1>${p.full}</h1><p>${p.intro}</p>
    <ul class="tools">${p.tools.map(t => `<li>${t}</li>`).join("")}</ul>
    <a class="btn" href="${p.github}" target="_blank" rel="noopener">View code on GitHub</a></div>
  <div class="chip big">${chip(p)}</div>
</section>
<section class="p-two"><div><h2>What I built</h2>${p.story.map(t => `<p>${t}</p>`).join("")}</div>
  <ul class="feats">${p.features.map(f => `<li>${f}</li>`).join("")}</ul></section>
<section class="p-flow"><h2>How it works</h2><ol>${p.flow.map(([a, b]) => `<li><strong>${a}</strong><span>${b}</span></li>`).join("")}</ol></section>
<section class="p-gal"><h2>Screens</h2><div>${p.gallery.map(([s, t]) => `<button type="button" data-src="${s}" data-t="${t}"><img src="${s}" alt="${t}" loading="lazy"><span>${t}</span></button>`).join("")}</div>
  ${p.video ? `<iframe src="${p.video}" title="${p.full} demo" loading="lazy" allowfullscreen></iframe>` : ""}</section>
<a class="p-next" style="--n:${next.color}" href="project.html?p=${next.id}"><span>Next project</span>${next.full}</a>`;
$$("[data-src]").forEach(b => b.onclick = () => show(b.dataset.src, b.dataset.t));
