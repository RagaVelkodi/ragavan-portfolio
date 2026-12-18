// Animation layer. Loaded before script.js, which calls window.motion after it draws cards or slides.
window.motion = (() => {
  const on = !matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window;
  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (on) document.documentElement.classList.add("motion");
  const $ = (s) => document.querySelector(s);

  // Line drawings for the project cards
  const art = {
    health: '<path class="soft" d="M4 50h152"/><path class="hot" pathLength="1" d="M4 50h42l8-14 10 40 14-64 13 54 8-16h57"/>',
    textile: '<path pathLength="1" d="M46 6h68v88l-11-8-11 8-12-8-12 8-11-8-11 8z"/><path class="soft" d="M60 26h40M60 40h40M60 54h22"/><path class="hot" pathLength="1" d="M84 66l7 7 14-16"/>',
    training: '<path pathLength="1" d="M80 14l62 26-62 26-62-26z"/><path pathLength="1" d="M44 52v24c20 16 52 16 72 0V52"/><path class="hot" pathLength="1" d="M142 40v34"/>',
    charity: '<path class="hot" pathLength="1" d="M80 90C20 54 40 10 66 14c8 1 12 7 14 13 2-6 6-12 14-13 26-4 46 40-14 76z"/><path class="soft" d="M18 30v20M8 40h20M140 62v16M132 70h16"/>',
    client: '<circle cx="80" cy="50" r="40" pathLength="1"/><path class="soft" d="M40 50h80M80 10c-26 24-26 56 0 80M80 10c26 24 26 56 0 80"/><g class="turn"><circle cx="80" cy="50" r="54" class="soft"/><circle cx="134" cy="50" r="5" style="fill:#fff" class="hot"/></g>',
    windows: '<rect x="20" y="8" width="120" height="84" rx="7" pathLength="1"/><path class="soft" d="M20 28h120M32 18h1M42 18h1M52 18h1"/><path class="hot" pathLength="1" d="M38 46l12 12-12 12M60 72h28"/>'
  };

  const watcher = on && new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); watcher.unobserve(e.target); } });
  }, { threshold: .12 });
  function reveal(nodes, perRow = 1) {
    if (on) nodes.forEach((n, i) => { n.style.setProperty("--d", (i % perRow) * .09 + "s"); n.classList.add("reveal"); watcher.observe(n); });
  }

  // Highlight that follows the pointer, with an optional 3D tilt
  function follow(node, tilt = 0, base = 0, area = node) {
    if (!canHover) return;
    area.addEventListener("pointermove", (e) => {
      const r = node.getBoundingClientRect();
      const x = Math.min(1.5, Math.max(-.5, (e.clientX - r.left) / r.width)), y = Math.min(1.5, Math.max(-.5, (e.clientY - r.top) / r.height));
      node.style.setProperty("--mx", x * 100 + "%");
      node.style.setProperty("--my", y * 100 + "%");
      if (tilt && on) {
        node.style.setProperty("--ry", base + (x - .5) * tilt + "deg");
        node.style.setProperty("--rx", (.5 - y) * tilt + "deg");
      }
    });
    if (tilt) area.addEventListener("pointerleave", () => { node.style.setProperty("--ry", base + "deg"); node.style.setProperty("--rx", "0deg"); });
  }

  function cards() {
    const list = [...document.querySelectorAll("#projectShelf .project-card")];
    list.forEach((card) => {
      const id = card.querySelector("[data-detail]").dataset.detail;
      if (art[id]) card.querySelector(".poster").innerHTML = `<svg viewBox="0 0 160 100">${art[id]}</svg>`;
      follow(card, 12);
    });
    reveal(list, 3);
  }

  function hero() {
    if (!on) return;
    const h = $("#heroTitle");
    const words = h.textContent.split(" ");
    h.textContent = "";
    words.forEach((word, i) => {
      const outer = document.createElement("span"), inner = document.createElement("span");
      outer.className = "w"; inner.textContent = word; inner.style.setProperty("--i", i);
      outer.append(inner); h.append(outer, " ");
    });
    ["#heroEyebrow", "#heroDescription"].forEach((s) => { const n = $(s); n.classList.remove("swap"); void n.offsetWidth; n.classList.add("swap"); });
  }

  // Data pulses running along a grid behind the hero
  function grid() {
    const section = $(".hero"), canvas = document.createElement("canvas"), c = canvas.getContext("2d");
    canvas.className = "hero-grid"; canvas.setAttribute("aria-hidden", "true"); section.prepend(canvas);
    const size = 56; let w, h, bright, pulses = [], frame = 0, last = 0;
    const turn = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    const spawn = () => ({ x: Math.ceil(Math.random() * w / size) * size, y: Math.ceil(Math.random() * h / size) * size, dir: Math.floor(Math.random() * 4), left: size, trail: [], life: 5 + Math.random() * 7 });
    function resize() {
      const d = Math.min(devicePixelRatio || 1, 2);
      bright = getComputedStyle(document.documentElement).getPropertyValue("--bright-rgb").trim();
      w = section.clientWidth; h = section.clientHeight;
      canvas.width = w * d; canvas.height = h * d; c.setTransform(d, 0, 0, d, 0, 0);
      pulses = Array.from({ length: Math.max(8, Math.round(w / 75)) }, spawn); paint();
    }
    function paint() {
      c.clearRect(0, 0, w, h); c.lineWidth = 1; c.strokeStyle = `rgb(${bright} / .08)`; c.beginPath();
      for (let x = size; x < w; x += size) { c.moveTo(x, 0); c.lineTo(x, h); }
      for (let y = size; y < h; y += size) { c.moveTo(0, y); c.lineTo(w, y); }
      c.stroke(); c.lineWidth = 2;
      pulses.forEach((p) => {
        for (let i = 1; i < p.trail.length; i++) {
          c.strokeStyle = `rgb(${bright} / ${i / p.trail.length * .9})`;
          c.beginPath(); c.moveTo(...p.trail[i - 1]); c.lineTo(...p.trail[i]); c.stroke();
        }
        c.fillStyle = `rgb(${bright})`; c.beginPath(); c.arc(p.x, p.y, 2.4, 0, 7); c.fill();
      });
    }
    function step(now) {
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
      pulses.forEach((p, i) => {
        const move = Math.min(p.left, 130 * dt);
        p.trail.push([p.x, p.y]); if (p.trail.length > 34) p.trail.shift();
        p.x += turn[p.dir][0] * move; p.y += turn[p.dir][1] * move; p.left -= move; p.life -= dt;
        if (p.left <= .01) { p.left = size; if (Math.random() < .4) p.dir = (p.dir + (Math.random() < .5 ? 1 : 3)) % 4; }
        if (p.life < 0 || p.x < -40 || p.y < -40 || p.x > w + 40 || p.y > h + 40) pulses[i] = spawn();
      });
      paint(); frame = requestAnimationFrame(step);
    }
    resize(); addEventListener("palettechange", resize); new ResizeObserver(resize).observe(section);
    // Runs only while the hero is on screen
    if (on) new IntersectionObserver(([e]) => { cancelAnimationFrame(frame); if (e.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(step); } }).observe(section);
  }

  function count(node) {
    const end = parseInt(node.textContent, 10), tail = node.textContent.replace(/^\d+/, ""), start = performance.now();
    (function tick(now) {
      const t = Math.min(1, Math.max(0, (now - start) / 1100));
      node.textContent = Math.round(end * (1 - (1 - t) ** 3)) + tail;
      if (t < 1) requestAnimationFrame(tick);
    })(start);
  }

  document.addEventListener("DOMContentLoaded", () => {
    grid();
    follow($(".hero-art"), 14, -5, $(".hero"));

    const row = $(".strip-row"), copy = [...row.children].map((n) => n.cloneNode(true));
    copy.forEach((n) => { n.setAttribute("aria-hidden", "true"); row.append(n); });

    document.querySelectorAll(".skill, .season").forEach((n) => follow(n));
    reveal([...document.querySelectorAll(".section-head, .filters, .season, .contact-card")]);
    reveal([...document.querySelectorAll(".skill")], 3);
    reveal([...document.querySelectorAll(".stat")], 4);

    const journey = $(".journey"), line = document.createElement("div"), bar = document.createElement("div");
    line.className = "journey-line"; journey.append(line);
    bar.className = "progress"; document.body.append(bar);
    const seasons = [...document.querySelectorAll(".season")];
    if (!on) { seasons.forEach((s) => s.classList.add("lit")); bar.remove(); return; }

    let queued = false;
    const scroll = () => {
      queued = false;
      const eye = innerHeight * .65, r = line.parentElement.getBoundingClientRect();
      line.style.transform = `scaleY(${Math.min(1, Math.max(0, (eye - r.top - 34) / (r.height - 68)))})`;
      seasons.forEach((s) => s.classList.toggle("lit", s.getBoundingClientRect().top + 34 < eye));
      bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
    };
    addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(scroll); } }, { passive: true });
    addEventListener("resize", scroll); scroll();

    const numbers = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { numbers.unobserve(e.target); count(e.target); } }), { threshold: .6 });
    document.querySelectorAll(".stat strong").forEach((n) => numbers.observe(n));
  });

  return { cards, hero };
})();
