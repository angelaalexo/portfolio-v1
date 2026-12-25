// typewriter
function type(node, words, { loop = false, speed = 95, delay = 0, done } = {}) {
  if (calm) { node.textContent = words[0]; done?.(); return; }
  let w = 0, n = 0, del = false;
  const tick = () => {
    const word = words[w]; n += del ? -1 : 1; node.textContent = word.slice(0, n);
    if (!del && n === word.length) { done?.(); if (!loop) return; del = true; return setTimeout(tick, 1600); }
    if (del && n === 0) { del = false; w = (w + 1) % words.length; return setTimeout(tick, 300); }
    setTimeout(tick, del ? 40 : speed);
  };
  setTimeout(tick, delay);
}
type($("#tOpen"), ["Open to work"], { speed: 70, delay: 200 });
type($("#tName"), ["I’m Angela"], { speed: 130, delay: 1100, done: () => type($("#tRole"), CONTENT.roles, { loop: true, speed: 65, delay: 300 }) });

// keyboard keys
for (const t of ["keydown", "keyup"]) addEventListener(t, e => $(`.key[data-k="${e.key.toLowerCase()}"]`)?.classList.toggle("down", t === "keydown"));

// postage stamps, each one its own little poster
const F = { fraktur: "Fraktur", anton: "Anton", dm: "DMSerif", italic: "Instrument", archivo: "Archivo", grotesk: "Grotesk", hand: "Grace" };
const text = (s, x, y, size, font, fill, extra = "") => `<text x="${x}" y="${y}" font-size="${size}" font-family="${F[font]}" fill="${fill}" text-anchor="middle" ${extra}>${s}</text>`;
const fit = w => `textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
const lines = (x, y, w, fill, n = 9) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * 7}" width="${w - (i * 13) % 17}" height="2.4" fill="${fill}" opacity=".55"/>`).join("");
const spikes = (cx, cy, r, fill) => `<path fill="${fill}" d="M${Array.from({ length: 56 }, (_, i) => { const a = i * Math.PI / 28, k = i % 2 ? r : r * .8; return `${(cx + k * Math.cos(a)).toFixed(1)} ${(cy + k * Math.sin(a)).toFixed(1)}`; }).join("L")}Z"/>`;
const LOOK = {
  letter: (s, [bg, fg, ac]) => text(s.word, 100, 80, 62, "fraktur", ac, `opacity=".35" ${fit(172)}`) + text(s.word, 100, 225, 48, "fraktur", ac, `opacity=".35" ${fit(172)}`) + text(s.big, 100, 176, 120, "fraktur", fg) + `<g fill="${ac}"><circle cx="178" cy="120" r="7"/><circle cx="178" cy="142" r="7"/></g>`,
  burst: (s, [bg, fg, ac]) => text(s.note, 62, 28, 13, "grotesk", "#221f26") + `<path d="M118 23H186" stroke="#221f26"/>` + spikes(100, 138, 88, ac) + text(s.big, 100, 163, 72, "archivo", fg, 'font-weight="900"') + text(s.word, 100, 240, 17, "grotesk", "#221f26"),
  stack: (s, [bg, fg, ac]) => text("the " + s.note, 100, 30, 14, "italic", fg) + `<path fill="${ac}" d="M100 62Q112 122 184 134Q112 146 100 206Q88 146 16 134Q88 122 100 62Z"/>` + s.parts.map((p, i) => text(p, 100, 90 + i * 58, 60, "dm", fg, fit(Math.min(150, p.length * 40)))).join("") + text(s.word, 100, 238, 13, "grotesk", fg),
  paper: (s, [bg, fg, ac]) => `<circle cx="126" cy="128" r="52" fill="${ac}"/>` + text(s.word, 100, 40, 30, "dm", fg, fit(Math.min(172, s.word.length * 17))) + `<path d="M14 54H186" stroke="${fg}"/>` + lines(16, 66, 50, fg, 20) + lines(76, 66, 50, fg, 7) + text(s.big, 126, 204, 100, "italic", fg),
  block: (s, [bg, fg, ac]) => `<rect x="18" y="20" width="164" height="150" rx="16" fill="${ac}"/>` + text(s.big, 100, 130, 98, "archivo", fg, 'font-weight="900"') + text("✦", 40, 52, 22, "grotesk", fg) + text("✦", 162, 156, 16, "grotesk", fg) + text(s.word + "*", 100, 222, 40, "dm", "#221f26", fit(Math.min(168, s.word.length * 22))),
  rays: (s, [bg, fg, ac]) => text(s.word, 100, 44, 34, "anton", "#221f26", fit(Math.min(170, s.word.length * 19))) + ["#e2a93b", "#c4532f", "#4c679c"].map((c, i) => `<path fill="${c}" d="M100 150L${22 + i * 52} 62H${74 + i * 52}Z"/>`).join("") + `<circle cx="100" cy="174" r="58" fill="${ac}"/><circle cx="100" cy="174" r="40" fill="${bg}"/><image href="assets/icons/${s.icon}.svg" x="72" y="146" width="56" height="56"/>`,
  pills: (s, [bg, fg, ac]) => [52, 108, 164].map((y, i) => `<rect x="${i % 2 ? 30 : 14}" y="${y}" width="${i % 2 ? 156 : 150}" height="48" rx="24" fill="${ac}" opacity="${[1, .7, .45][i]}"/>`).join("") + text("***", 100, 42, 34, "dm", fg) + text(s.word.toUpperCase(), 100, 146, 42, "dm", fg, fit(Math.min(160, s.word.length * 27))) + text("***", 100, 238, 34, "dm", fg),
  seal: (s, [bg, fg, ac]) => `<circle cx="100" cy="106" r="72" fill="none" stroke="${fg}" stroke-width="2"/><path id="ring-${s.id}" d="M42 106a58 58 0 1 1 116 0a58 58 0 1 1-116 0" fill="none"/><text font-size="13" font-family="Grotesk" fill="${fg}"><textPath href="#ring-${s.id}" textLength="360">${(s.word + " ✦ ").repeat(3)}</textPath></text><circle cx="100" cy="106" r="42" fill="${ac}"/><image href="assets/icons/${s.icon}.svg" x="72" y="78" width="56" height="56"/>` + text(s.word, 100, 224, 34, "hand", fg, fit(Math.min(170, s.word.length * 17))),
};
const C = { ink: "#221f26", cream: "#f4eee3", olive: "#c8bd62", blush: "#e6bcc4", mauve: "#bd9bb4", brick: "#963c36", cobalt: "#4c679c", teal: "#4d827d", plum: "#4a3b66", rust: "#c4532f", sand: "#dcc9b0" };
const SKILLS = {
  "Languages": [
    ["Python", "rays", ["sand", "ink", "ink"], { icon: "python" }], ["Java", "letter", ["ink", "rust", "olive"], { big: "Jv" }],
    ["JavaScript", "block", ["cream", "ink", "olive"], { big: "JS" }], ["SQL", "stack", ["rust", "cream", "olive"], { note: "language", parts: ["SQL"] }],
    ["HTML", "paper", ["blush", "ink", "rust"], { big: "&lt;&gt;" }], ["CSS", "burst", ["cream", "cream", "cobalt"], { big: "CSS", note: "Style Sheets" }]],
  "Frameworks": [
    ["Spring Boot", "seal", ["olive", "ink", "cream"], { icon: "spring" }], ["Django", "letter", ["teal", "cream", "ink"], { big: "Dj" }],
    ["React", "burst", ["cream", "ink", "mauve"], { big: "Re", note: "Interfaces" }], ["Bootstrap", "block", ["cream", "cream", "plum"], { big: "B" }]],
  "Databases": [
    ["MySQL", "paper", ["cream", "ink", "olive"], { big: "My" }], ["PostgreSQL", "seal", ["cobalt", "cream", "cream"], { icon: "postgresql" }],
    ["SQLite", "stack", ["plum", "cream", "teal"], { note: "database", parts: ["SQ", "Lite"] }]],
  "Tools": [
    ["Git", "rays", ["cream", "ink", "ink"], { icon: "git" }], ["GitHub", "paper", ["mauve", "ink", "cream"], { big: "Gh" }],
    ["VS Code", "block", ["cream", "cream", "cobalt"], { big: "VS" }], ["IntelliJ", "letter", ["plum", "blush", "mauve"], { big: "IJ" }],
    ["Docker", "stack", ["cobalt", "cream", "teal"], { note: "container", parts: ["DOC", "KER"] }], ["Postman", "seal", ["sand", "ink", "cream"], { icon: "postman" }],
    ["Blender", "rays", ["blush", "ink", "plum"], { icon: "blender" }], ["Figma", "pills", ["ink", "cream", "rust"], {}]],
};
const holes = (() => { let h = ""; for (let x = 0; x <= 200; x += 16.666) h += `<circle cx="${x}" cy="0" r="5.4"/><circle cx="${x}" cy="260" r="5.4"/>`; for (let y = 17.333; y < 260; y += 17.333) h += `<circle cx="0" cy="${y}" r="5.4"/><circle cx="200" cy="${y}" r="5.4"/>`; return h; })();
let id = 0;
for (const [group, list] of Object.entries(SKILLS)) {
  const g = el("div", "group", `<h3>${group}</h3><ul class="stamps"></ul>`); g.dataset.g = group;
  for (const [word, look, colors, extra] of list) {
    const s = { word, id: ++id, ...extra }, c = colors.map(k => C[k]);
    const li = el("li", "stamp", `<div><svg viewBox="0 0 200 260" role="img" aria-label="${word}">
      <mask id="m${id}"><rect width="200" height="260" fill="#fff"/>${holes}</mask>
      <pattern id="g${id}" width="80" height="80" patternUnits="userSpaceOnUse"><image href="assets/grain.png" width="80" height="80"/></pattern>
      <g mask="url(#m${id})"><rect width="200" height="260" fill="${c[0]}"/>${LOOK[look](s, c)}<rect width="200" height="260" fill="url(#g${id})"/></g></svg></div>`);
    li.style.setProperty("--r", `${[-3, 2, -1.5, 3, -2.5, 1][id % 6]}deg`);
    draggable(li); g.lastChild.append(li);
  }
  $("#stamps").append(g);
}
["All", ...Object.keys(SKILLS)].forEach((name, i) => {
  const btn = el("button", "filter", name); btn.type = "button"; btn.setAttribute("aria-pressed", i === 0);
  btn.onclick = () => { $$(".filter").forEach(f => f.setAttribute("aria-pressed", f === btn)); $$(".group").forEach(g => g.hidden = name !== "All" && g.dataset.g !== name); $$(".stamp").forEach(s => s.style.translate = ""); };
  $("#filters").append(btn);
});

// projects
for (const p of CONTENT.projects) {
  const li = el("li", "chip", `<a href="project.html?p=${p.id}" aria-label="${p.full}: view details">${chip(p)}</a>`);
  li.addEventListener("pointermove", e => { if (calm || e.pointerType !== "mouse") return; const r = li.getBoundingClientRect(); li.style.transform = `perspective(700px) rotateX(${-((e.clientY - r.top) / r.height - .5) * 10}deg) rotateY(${((e.clientX - r.left) / r.width - .5) * 12}deg) translateY(-10px)`; });
  li.addEventListener("pointerleave", () => li.style.transform = "");
  $("#row").append(li);
}

// folders
const FOLDERS = {
  models: ["3D projects", () => CONTENT.models.map(m => photo(...m))],
  posters: ["Posters", () => CONTENT.posters.length ? CONTENT.posters.map(m => photo(...m)) : [1, 2, 3, 4].map(() => el("div", "shot slot", "poster coming soon"))],
  videos: ["Video", () => CONTENT.videos.map(v => el("figure", "shot wide", `${v.file ? `<video src="${v.file}" poster="${v.poster}" controls loop muted playsinline preload="none"></video>` : `<iframe src="${v.embed}" title="${v.title}" loading="lazy" allowfullscreen></iframe>`}<figcaption>${v.title}</figcaption>`))],
};
function photo(src, title) {
  const btn = el("button", "shot", `<img src="${src}" alt="" loading="lazy"><span>${title}</span>`);
  btn.type = "button"; btn.onclick = () => show(src, title); return btn;
}
const open = $("#folder");
$$("[data-folder]").forEach(f => f.onclick = () => {
  const [title, build] = FOLDERS[f.dataset.folder];
  open.style.setProperty("--c", getComputedStyle(f).getPropertyValue("--c"));
  $(".shut", open).classList.toggle("f-dark", f.dataset.folder === "videos");
  $("h3", open).textContent = title;
  $(".inside", open).replaceChildren(...build().map((n, i) => { n.style.setProperty("--i", i); n.style.setProperty("--r", `${[-3, 2, -1, 3][i % 4]}deg`); return n; }));
  open.showModal();
});
open.addEventListener("close", () => $(".inside", open).replaceChildren());
$(".shut", open).onclick = () => open.close();

// contact
$("#copy").onclick = async e => {
  try { await navigator.clipboard.writeText(e.target.dataset.mail); e.target.textContent = "Copied"; }
  catch { e.target.textContent = e.target.dataset.mail; }
  setTimeout(() => e.target.textContent = "Copy email", 2500);
};
// highlight the current section in the menu
const links = $$(".top nav a");
const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && links.forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id))), { rootMargin: "-45% 0px -50% 0px" });
$$("main section").forEach(s => spy.observe(s));
