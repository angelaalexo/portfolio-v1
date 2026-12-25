const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls = "", html = "") => Object.assign(document.createElement(tag), { className: cls, innerHTML: html });
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// pantone-style art, shared by the home page and project pages
const ART = {
  body: () => `<svg class="deco" viewBox="0 0 250 280"><circle cx="125" cy="120" r="88" fill="#e6bcc4"/><g stroke="#f4eee3" stroke-width="1" fill="none" stroke-dasharray="3 4"><path d="M18 62H232M18 128H232M18 250H232"/></g><g fill="#f4eee3" font-size="10"><text x="18" y="56">height</text><text x="194" y="122">waist</text></g></svg><img class="model" src="assets/projects/model.png" alt="">`,
  fashion: () => `<div class="win w1"><i></i><img src="assets/projects/fashion-id.jpg" alt=""></div><span class="pill">14 brands</span>`,
  youtube: () => `<div class="win w2"><i></i><img src="assets/projects/youtube-card.jpg" alt=""></div><span class="pill play">▶</span>`,
  employee: () => `<div class="win w3"><i></i><img src="assets/projects/employeeos-card.jpg" alt=""></div><span class="pill cal">leave approved ✓</span>`,
};
const chip = p => `<div class="art" style="--c:${p.color}">${ART[p.art]()}</div><div class="label"><h3>${p.title}<sup>™</sup></h3><p>${p.kind}</p></div>`;

// pointer dragging for the stamps
function draggable(node) {
  let from = null, x = 0, y = 0;
  node.addEventListener("pointerdown", e => { from = [e.clientX - x, e.clientY - y]; node.setPointerCapture(e.pointerId); node.classList.add("held"); });
  node.addEventListener("pointermove", e => { if (!from) return; x = e.clientX - from[0]; y = e.clientY - from[1]; node.style.translate = `${x}px ${y}px`; });
  ["pointerup", "pointercancel"].forEach(n => node.addEventListener(n, () => { from = null; node.classList.remove("held"); }));
}

// scroll progress bar
const bar = el("div", "progress"); document.body.append(bar);
addEventListener("scroll", () => bar.style.scale = `${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)} 1`, { passive: true });

// picture viewer
function show(src, title) {
  const v = $("#view"); $("img", v).src = src; $("img", v).alt = title; $("p", v).textContent = title; v.showModal();
}
