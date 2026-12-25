// motion layer. Everything here is decoration: the site works without it.
(() => {
  if (calm) return;
  const fine = matchMedia("(pointer: fine)").matches;

  // run once when something scrolls into view
  const seen = (nodes, fn, threshold = .2) => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); } }), { threshold });
    nodes.forEach(n => io.observe(n));
  };
  const rise = (node, delay = 0, from = { opacity: 0, translate: "0 70px" }) =>
    node.animate([from, { opacity: 1, translate: "0 0" }], { duration: 800, delay, easing: "cubic-bezier(.2,1.1,.3,1)", fill: "backwards" });
  // hide until seen, then animate in
  const enter = (nodes, frames, step = 90, opts = {}) => {
    nodes.forEach(n => n.style.opacity = 0);
    seen(nodes, n => { const i = [...n.parentNode.children].indexOf(n); n.style.opacity = ""; n.animate(frames(i), { duration: 850, delay: (i % 8) * step, easing: "cubic-bezier(.2,1.2,.3,1)", fill: "backwards", ...opts }); }, .15);
  };

  // headings rise word by word
  $$(".head, .hello h3, .p-two h2, .p-flow h2, .p-gal h2").forEach(h => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(c => {
      if (c.nodeType !== 3) return walk(c);
      const bits = c.textContent.split(/(\s+)/).filter(Boolean).map(t => /^\s+$/.test(t) ? document.createTextNode(t) : el("span", "w", `<span style="--d:${i++ * 70}ms">${t}</span>`));
      c.replaceWith(...bits);
    });
    walk(h); h.classList.add("hide"); seen([h], n => n.classList.remove("hide"), .6);
  });

  // stamps are dealt from a pile, cards flip up, folders slide into the stack
  enter($$(".stamp"), i => [{ opacity: 0, transform: `translate(${-40 - i * 6}px, 90px) rotate(${i % 2 ? 24 : -24}deg) scale(.6)` }, { opacity: 1, transform: "none" }], 70);
  enter($$(".row .chip"), () => [{ opacity: 0, transform: "perspective(800px) rotateY(-75deg) translateY(60px)" }, { opacity: 1, transform: "perspective(800px)" }], 140);
  enter($$(".folder"), i => [{ opacity: 0, transform: `translateY(${120 + i * 60}px)` }, { opacity: 1, transform: "none" }], 130);
  enter($$(".hello p, .hello h4, .postcard li, .feats li, .p-flow li, .p-gal button"), () => [{ opacity: 0, transform: "translateY(40px)" }, { opacity: 1, transform: "none" }]);
  seen($$(".keys"), k => { $$(".key", k).forEach((b, i) => rise(b, i * 180, { opacity: 0, translate: "0 -140px" }));
    $$("path", k).forEach((p, i) => { const l = p.getTotalLength(); p.animate([{ strokeDasharray: l, strokeDashoffset: l }, { strokeDasharray: l, strokeDashoffset: 0 }], { duration: 900, delay: 300 + i * 220, fill: "backwards" }); }); }, .5);

  // glare that follows the pointer on the colour cards
  $$(".chip").forEach(c => { c.append(el("span", "glare"));
    c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); c.style.setProperty("--gx", `${(e.clientX - r.left) / r.width * 100}%`); c.style.setProperty("--gy", `${(e.clientY - r.top) / r.height * 100}%`); }); });

  // page transition: a sheet of the project's colour sweeps across
  const wipe = (color, name, frames, done) => {
    const w = el("div", "wipe", name); w.style.setProperty("--w", color); document.body.append(w);
    w.animate(frames, { duration: 520, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" }).onfinish = () => done(w);
  };
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="project.html"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const p = CONTENT.projects.find(x => a.href.endsWith("=" + x.id)); e.preventDefault();
    wipe(p.color, p.full, [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0)" }], () => { try { sessionStorage.setItem("wipe", p.id); } catch {} location.href = a.href; });
  });
  addEventListener("pageshow", e => { if (e.persisted) $$(".wipe").forEach(w => w.remove()); });
  try {
    const p = CONTENT.projects.find(x => x.id === sessionStorage.getItem("wipe")); sessionStorage.removeItem("wipe");
    if (p && $("#page")) wipe(p.color, p.full, [{ clipPath: "inset(0)" }, { clipPath: "inset(0 0 100% 0)" }], w => w.remove());
  } catch {}

  if (fine) {
    // a ring that sits exactly on the pointer
    const ring = el("div", "ring"); document.body.append(ring);
    addEventListener("pointermove", e => { ring.style.translate = `${e.clientX}px ${e.clientY}px`; ring.style.opacity = 1; ring.classList.toggle("big", !!e.target.closest("a, button, .stamp") || !!document.querySelector('[data-beneath-media="true"]')); });
    document.documentElement.addEventListener("pointerleave", () => ring.style.opacity = 0);
    // magnetic buttons
    $$(".btn, .filter").forEach(b => {
      b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .25}px ${(e.clientY - r.top - r.height / 2) * .4}px`; });
      b.addEventListener("pointerleave", () => b.style.translate = "");
    });
  }

  // the name breaks into letters that hop when touched
  const name = $("#tName");
  if (name) {
    const split = () => { if (name.textContent === "I’m Angela" && !name.firstElementChild) name.innerHTML = [...name.textContent].map(c => `<i>${c}</i>`).join(""); };
    new MutationObserver(split).observe(name, { childList: true, characterData: true, subtree: true });
  }

  // a dot field behind the hero that bends away from the pointer and ripples on click
  const cv = $("#dots");
  if (!cv) return;
  const g = cv.getContext("2d"), hero = cv.parentElement;
  let w, h, mx = -999, my = -999, on = true, ripple = null;
  const size = () => { const d = Math.min(devicePixelRatio, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener("resize", size);
  const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  hero.addEventListener("pointermove", e => [mx, my] = at(e));
  hero.addEventListener("pointerleave", () => mx = my = -999);
  hero.addEventListener("pointerdown", e => { const [x, y] = at(e); ripple = { x, y, t: performance.now() }; });
  new IntersectionObserver(([e]) => on = e.isIntersecting).observe(hero);
  (function draw(t = 0) {
    requestAnimationFrame(draw); if (!on) return;
    g.clearRect(0, 0, w, h);
    for (let x = 14; x < w; x += 30) for (let y = 14; y < h; y += 30) {
      let dx = 0, dy = 0, glow = (Math.sin(x / 130 + t / 1100) + Math.sin(y / 90 - t / 1400)) / 2;
      const mdx = x - mx, mdy = y - my, m = Math.hypot(mdx, mdy);
      if (m < 130 && m) { const f = (1 - m / 130) * 26; dx = mdx / m * f; dy = mdy / m * f; glow += 1.6 * (1 - m / 130); }
      if (ripple) { const rx = x - ripple.x, ry = y - ripple.y, d = Math.hypot(rx, ry), k = d - (t - ripple.t) * .55; if (Math.abs(k) < 50 && d) { const f = (1 - Math.abs(k) / 50) * 18; dx += rx / d * f; dy += ry / d * f; glow += 1; } }
      g.fillStyle = glow > .9 ? "#e08a45" : "#f4eee3"; g.globalAlpha = Math.max(.08, Math.min(.85, .16 + glow * .22));
      g.beginPath(); g.arc(x + dx, y + dy, 1.2 + Math.max(0, glow) * .9, 0, 7); g.fill();
    }
  })();
})();
