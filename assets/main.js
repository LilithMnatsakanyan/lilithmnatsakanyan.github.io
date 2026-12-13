const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Theme toggle (light by default, remembered between visits)
(function () {
  const root = document.documentElement;
  if (localStorage.getItem("theme") === "dark") root.dataset.theme = "dark";
  document.querySelectorAll(".theme").forEach((b) => {
    const sync = () => (b.textContent = root.dataset.theme === "dark" ? "☀" : "☾");
    sync();
    b.addEventListener("click", () => {
      if (root.dataset.theme === "dark") delete root.dataset.theme; else root.dataset.theme = "dark";
      localStorage.setItem("theme", root.dataset.theme || "light");
      sync();
    });
  });
})();

// Background blobs and the soft glow that follows the cursor
(function () {
  const b = document.createElement("div");
  b.className = "blobs"; b.innerHTML = "<i></i><i></i><i></i>";
  document.body.prepend(b);
  if (reduced || matchMedia("(pointer: coarse)").matches) return;
  const g = document.createElement("div");
  g.className = "glow"; document.body.append(g);
  addEventListener("mousemove", (e) => { g.style.left = e.clientX + "px"; g.style.top = e.clientY + "px"; });
})();

// Fade sections in as they scroll into view
function reveal(root = document) {
  const els = root.querySelectorAll(".reveal:not(.in)");
  if (reduced || !("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  els.forEach((e, i) => { e.style.transitionDelay = (i % 3) * 80 + "ms"; io.observe(e); });
}
addEventListener("DOMContentLoaded", () => reveal());

// Project card markup
function cardHTML(p) {
  const badge = p.demo === "live" ? '<span class="badge live">● Live demo</span>'
    : p.demo === "soon" ? '<span class="badge soon">Demo coming</span>' : "";
  const more = `<a href="${p.page || "project.html?p=" + p.id}">Read more →</a>`;
  return `<article class="card reveal" data-tags="${p.tags.join("|")}">
    <div class="top"><div><h3>${p.title}</h3>
      <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div></div>${badge}</div>
    <p>${p.summary}</p>
    <div class="top"><div class="big" style="font-size:20px">${p.year}</div>
      <div class="links">${more}<a href="${p.repo}">Code</a></div></div>
  </article>`;
}

// Hero: a soft neural network whose nodes drift and reach for the cursor
(function () {
  const c = document.getElementById("net");
  if (!c || reduced) return;
  const ctx = c.getContext("2d");
  const dpr = devicePixelRatio || 1;
  let w = 0, h = 0, nodes = [], mouse = { x: -9999, y: -9999 };
  const node = (i) => ({
    x: Math.random() * w, y: Math.random() * h, r: (1.6 + Math.random() * 2.6) * dpr, hue: i % 3,
    vx: (Math.random() - 0.5) * 0.35 * dpr, vy: (Math.random() - 0.5) * 0.35 * dpr,
  });
  // Keep the bitmap the same size as the element. When the hero grows or shrinks
  // (the typed line wraps, a phone's address bar hides) the dots are stretched to
  // the new box, not scattered again, and only the missing or extra ones change.
  function size() {
    const r = c.getBoundingClientRect();
    const nw = Math.round(r.width * dpr), nh = Math.round(r.height * dpr);
    if (!nw || !nh || (nw === w && nh === h)) return;
    if (w && h) for (const p of nodes) { p.x *= nw / w; p.y *= nh / h; }
    w = c.width = nw; h = c.height = nh;
    const n = Math.min(80, Math.max(14, Math.round((r.width * r.height) / 15000)));
    while (nodes.length < n) nodes.push(node(nodes.length));
    nodes.length = n;
  }
  // Only a real mouse pulls the dots. A finger tap on a phone would otherwise leave
  // an invisible "cursor" behind, and the dots would slowly bunch up around it.
  const away = () => (mouse = { x: -9999, y: -9999 });
  c.parentElement.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return away();
    const r = c.getBoundingClientRect();
    mouse = { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr };
  });
  c.parentElement.addEventListener("pointerleave", away);
  c.parentElement.addEventListener("touchstart", away, { passive: true });
  function frame() {
    const css = getComputedStyle(document.documentElement);
    const cols = ["--rose", "--lav", "--peach"].map((v) => css.getPropertyValue(v).trim());
    ctx.clearRect(0, 0, w, h);
    const link = 150 * dpr, reach = 200 * dpr;
    for (const p of nodes) {
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < reach) { p.x += (mouse.x - p.x) * 0.004; p.y += (mouse.y - p.y) * 0.004; }
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) { p.x = 0; p.vx = Math.abs(p.vx); } else if (p.x > w) { p.x = w; p.vx = -Math.abs(p.vx); }
      if (p.y < 0) { p.y = 0; p.vy = Math.abs(p.vy); } else if (p.y > h) { p.y = h; p.vy = -Math.abs(p.vy); }
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < link) {
          ctx.globalAlpha = (1 - d / link) * 0.3; ctx.strokeStyle = cols[a.hue]; ctx.lineWidth = dpr;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < reach) {
        ctx.globalAlpha = (1 - dm / reach) * 0.7; ctx.strokeStyle = cols[1];
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      const near = dm < reach ? 1 + (1 - dm / reach) * 0.9 : 1;
      ctx.globalAlpha = 0.85; ctx.fillStyle = cols[a.hue];
      ctx.shadowColor = cols[a.hue]; ctx.shadowBlur = 12 * dpr;
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r * near, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  if ("ResizeObserver" in window) new ResizeObserver(size).observe(c);
  else addEventListener("resize", size);
  size(); frame();
})();

// Typed line in the hero
(function () {
  const el = document.querySelector(".typed");
  if (!el) return;
  const words = JSON.parse(el.dataset.words);
  // Reserve the height of the longest wrap, so the hero (and the page under it)
  // does not jump up and down on narrow screens while the words are typed.
  const line = el.parentElement;
  let lastW = 0;
  function reserve() {
    if (line.clientWidth === lastW) return;
    lastW = line.clientWidth;
    const keep = el.textContent;
    line.style.minHeight = "";
    let tallest = 0;
    for (const w of words) { el.textContent = w; tallest = Math.max(tallest, line.offsetHeight); }
    el.textContent = keep;
    line.style.minHeight = tallest + "px";
  }
  reserve();
  if (document.fonts) document.fonts.ready.then(() => { lastW = 0; reserve(); });
  addEventListener("resize", reserve);
  let wi = 0, ci = 0, del = false;
  (function tick() {
    const w = words[wi];
    el.textContent = w.slice(0, ci);
    if (!del && ci === w.length) { del = true; return setTimeout(tick, 1700); }
    if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; }
    ci += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 75);
  })();
})();

// Home timeline: milestones and projects on one line, newest first, years and titles only
function renderTimeline(el) {
  const icons = { now: "✦", edu: "🎓", work: "💼", award: "🏆", mentor: "🤝" };
  // zoom level at which a row appears: 1 = big picture, 2 = + achievements, 3 = + projects
  const levelOf = (k) => (k === "project" ? 3 : k === "award" || k === "mentor" ? 2 : 1);
  const rows = [
    ...MILESTONES.map((m) => ({ ...m, big: m.kind !== "award" })),
    ...PROJECTS.map((p) => ({ year: p.year, sort: p.sort, kind: "project", title: p.long || p.title,
      href: p.page || "project.html?p=" + p.id })),
  ].sort((a, b) => b.sort - a.sort);
  const group = (r) => (r.sort >= 2026.98 ? "Now" : String(Math.floor(r.sort)));
  const yearLevel = {};
  rows.forEach((r) => { const g = group(r); yearLevel[g] = Math.min(yearLevel[g] || 9, levelOf(r.kind)); });
  let html = "", last = null;
  for (const r of rows) {
    const g = group(r);
    if (g !== last) { html += `<div class="tyear reveal" data-level="${yearLevel[g]}"><span>${g}</span></div>`; last = g; }
    const cls = ["trow", "reveal", r.big ? "big" : "", r.kind === "award" ? "award" : ""].join(" ");
    const extra = r.kind === "project" && r.year !== g ? ` <small>${r.year}</small>` : r.note ? ` <small>${r.note}</small>` : "";
    const icon = icons[r.kind] ? `<span class="k">${icons[r.kind]}</span>` : "";
    const inner = `${icon}<span>${r.title}${extra}</span>`;
    html += `<div class="${cls}" data-level="${levelOf(r.kind)}">${r.href ? `<a class="tpill" href="${r.href}">${inner}</a>` : `<span class="tpill">${inner}</span>`}</div>`;
  }
  el.innerHTML = html;

  // zoom slider: up = narrow path (study and work only), down = wide path (everything)
  const n2 = rows.filter((r) => levelOf(r.kind) === 2).length, n3 = rows.filter((r) => levelOf(r.kind) === 3).length;
  const touch = matchMedia("(pointer: coarse)").matches;
  const hint = document.createElement("p");
  hint.className = "zhint"; hint.setAttribute("aria-live", "polite");
  el.before(hint);
  const sl = document.createElement("div");
  sl.className = "tslider";
  sl.innerHTML = `<span class="cap">overview</span>
    <div class="rail">
      <div class="labs"><button data-l="1">Study &amp; work</button><button data-l="2">+ Achievements</button><button data-l="3">+ Projects</button></div>
      <div class="track" role="slider" tabindex="0" aria-label="Timeline detail" aria-orientation="vertical" aria-valuemin="1" aria-valuemax="3">
        <i class="wedge"></i><span class="fillbox"><i class="wedge"></i></span>
        <b class="stop" style="top:0%"></b><b class="stop" style="top:50%"></b><b class="stop" style="top:100%"></b>
        <i class="thumb"></i>
      </div>
    </div>
    <span class="cap">details</span>`;
  document.body.appendChild(sl);
  const track = sl.querySelector(".track");
  const names = ["", "Study & work", "+ Achievements", "+ Projects"];
  let level = 0, dragging = false;
  const setPos = (p) => track.style.setProperty("--p", p * 100 + "%");

  function layout() {
    let side = 0, prev = null;
    el.querySelectorAll("[data-level]").forEach((e) => {
      const show = +e.dataset.level <= level;
      e.classList.toggle("hid", !show);
      if (show) e.classList.add("in");
      if (e.classList.contains("trow") && show) { e.classList.remove("l", "r"); e.classList.add(side++ % 2 ? "r" : "l"); }
      // a row right after another row sits on the other side, so it can slide up beside it (zigzag)
      e.classList.toggle("pull", show && prev !== null && prev.classList.contains("trow"));
      if (show) prev = e;
    });
    el.className = "tline z" + level;
    if (!dragging) setPos((level - 1) / 2);
    track.setAttribute("aria-valuenow", level);
    track.setAttribute("aria-valuetext", names[level]);
    sl.querySelectorAll(".labs button").forEach((b) => b.classList.toggle("on", +b.dataset.l === level));
    const how = touch ? "pull the slider on the right down, or pinch" : "drag the slider on the right down, or Ctrl + scroll";
    hint.textContent = level === 1 ? `To widen the path, ${how}: ${n2} achievements and ${n3} projects are waiting.`
      : level === 2 ? `Achievements are in. Widen once more for ${n3} projects.` : "The whole path. Click a project to open it.";
  }

  const posFromY = (y) => { const r = track.getBoundingClientRect(); return Math.min(1, Math.max(0, (y - r.top) / r.height)); };
  function drag(e) { const p = posFromY(e.clientY); setPos(p); setLevel(Math.round(p * 2) + 1); }
  track.addEventListener("pointerdown", (e) => {
    dragging = true; track.setPointerCapture(e.pointerId); sl.classList.add("drag"); drag(e); e.preventDefault();
  });
  track.addEventListener("pointermove", (e) => { if (dragging) drag(e); });
  const stop = () => { if (!dragging) return; dragging = false; sl.classList.remove("drag"); setPos((level - 1) / 2); };
  track.addEventListener("pointerup", stop); track.addEventListener("pointercancel", stop);
  track.addEventListener("keydown", (e) => {
    const d = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, ArrowUp: -1, ArrowLeft: -1, PageUp: -1 }[e.key];
    if (d) { setLevel(level + d); e.preventDefault(); }
    if (e.key === "Home") { setLevel(1); e.preventDefault(); }
    if (e.key === "End") { setLevel(3); e.preventDefault(); }
  });
  sl.querySelector(".labs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setLevel(+b.dataset.l); });
  // show the slider only while the timeline is on screen
  if ("IntersectionObserver" in window)
    new IntersectionObserver(([en]) => sl.classList.toggle("show", en.isIntersecting), { rootMargin: "-35% 0px -35% 0px" }).observe(el);
  else sl.classList.add("show");

  // keep the row nearest the focus point still while rows open and close around it
  function setLevel(l, focusY) {
    l = Math.max(1, Math.min(3, l));
    if (l === level) return;
    const keep = Math.min(l, level || l);
    const y = focusY ?? innerHeight / 2;
    let anchor = null, best = Infinity;
    el.querySelectorAll(".trow").forEach((e) => {
      if (+e.dataset.level > keep) return;
      const r = e.getBoundingClientRect(); if (!r.height) return;
      const d = Math.abs(r.top + r.height / 2 - y); if (d < best) { best = d; anchor = e; }
    });
    // follow the anchor's position in the page (not on screen), so the reader can still scroll meanwhile
    const docTop = () => anchor.getBoundingClientRect().top + scrollY;
    let prev = anchor && docTop();
    level = l; layout();
    if (!anchor || best > innerHeight) return;
    const t0 = performance.now();
    (function follow() {
      const now = docTop(), dy = now - prev;
      if (Math.abs(dy) > 0.5) scrollBy({ top: dy, behavior: "instant" });
      prev = now;
      if (performance.now() - t0 < 700) requestAnimationFrame(follow);
    })();
  }

  // Ctrl + wheel (and trackpad pinch, which browsers report the same way)
  let acc = 0, lock = 0;
  el.addEventListener("wheel", (e) => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    if (performance.now() < lock) return;
    acc += e.deltaY;
    if (Math.abs(acc) > 40) { setLevel(level + (acc < 0 ? 1 : -1), e.clientY); acc = 0; lock = performance.now() + 450; }
  }, { passive: false });
  // two-finger pinch on touch screens
  let d0 = 0;
  const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  el.addEventListener("touchstart", (e) => { if (e.touches.length === 2) d0 = dist(e.touches); }, { passive: true });
  el.addEventListener("touchmove", (e) => {
    if (e.touches.length !== 2 || !d0) return;
    e.preventDefault();
    const k = dist(e.touches) / d0, cy = (e.touches[0].clientY + e.touches[1].clientY) / 2;
    if (k > 1.3) { setLevel(level + 1, cy); d0 = dist(e.touches); }
    else if (k < 0.77) { setLevel(level - 1, cy); d0 = dist(e.touches); }
  }, { passive: false });
  el.addEventListener("touchend", () => { d0 = 0; });

  setLevel(1);
  reveal(el);
}

// Design gallery: open a picture large, move with arrows or swipe, close with Esc
function lightbox() {
  const lb = document.querySelector(".lightbox"); if (!lb) return;
  const tiles = [...document.querySelectorAll(".gtile")];
  const img = lb.querySelector("img"), cap = lb.querySelector("figcaption");
  let i = 0, x0 = null;
  const show = (k) => {
    i = (k + tiles.length) % tiles.length;
    img.src = tiles[i].getAttribute("href"); img.alt = cap.textContent = tiles[i].dataset.cap;
  };
  const open = (k) => { show(k); lb.hidden = false; document.body.style.overflow = "hidden"; lb.querySelector(".lb-x").focus(); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; tiles[i].focus(); };
  tiles.forEach((t, k) => t.addEventListener("click", (e) => { e.preventDefault(); open(k); }));
  lb.querySelector(".lb-x").onclick = close;
  lb.querySelector(".lb-prev").onclick = () => show(i - 1);
  lb.querySelector(".lb-next").onclick = () => show(i + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1);
  });
  lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
  });
}
