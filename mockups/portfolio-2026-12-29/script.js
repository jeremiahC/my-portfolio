// Portfolio mock-up behaviour: plain JS, no framework.
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduced) document.documentElement.classList.add("motion");

// ---------- Estimate chat (placeholder dialog) ----------
const estimate = document.querySelector(".estimate");
document.querySelectorAll("[data-estimate]").forEach((b) => b.addEventListener("click", () => estimate.showModal()));
estimate.querySelector("[data-close]").addEventListener("click", () => estimate.close());
estimate.addEventListener("click", (e) => e.target === estimate && estimate.close());

// ---------- Placeholder links ----------
const toast = document.querySelector(".toast");
let toastTimer;
document.querySelectorAll("[data-placeholder]").forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    toast.textContent = `Placeholder: the ${a.dataset.placeholder} goes here.`;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2400);
  }),
);

// ---------- Sections fade and rise once ----------
if (!reduced && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -10% 0px" },
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

// ---------- Roadmap: path draws on scroll, marker travels, milestones pop in ----------
const roadmap = document.querySelector("[data-roadmap]");
if (roadmap) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = roadmap.querySelector(".roadmap__svg");
  const track = roadmap.querySelector(".roadmap__track");
  const path = roadmap.querySelector(".roadmap__path");
  const marker = roadmap.querySelector(".roadmap__marker");
  const flagsGroup = roadmap.querySelector(".roadmap__flags");
  const steps = [...roadmap.querySelectorAll(".milestone")];
  const finish = roadmap.querySelector(".roadmap__finish");
  let length = 0;
  let flags = [];

  // Build the path through the start, one point beside each milestone, and the finish.
  function layout() {
    const box = roadmap.getBoundingClientRect();
    const narrow = innerWidth <= 760;
    const cx = narrow ? 20 : box.width / 2;
    const amp = narrow ? 0 : 40;
    const start = roadmap.querySelector(".roadmap__start");
    // Top of an element inside the roadmap. offsetTop ignores the reveal transforms,
    // so walk the offsetParent chain (a transformed milestone can be one) up to .roadmap.
    const top = (el) => {
      let y = 0;
      for (let n = el; n && n !== roadmap; n = n.offsetParent) y += n.offsetTop;
      return y;
    };
    const label = finish.querySelector(".roadmap__finish-label");
    const finishTop = top(label) - 16;
    const points = [{ x: cx, y: top(start) + start.offsetHeight / 2 + (narrow ? 0 : 24) }];
    steps.forEach((li, i) => {
      const title = li.querySelector("h3");
      points.push({ x: cx + (i % 2 ? amp : -amp), y: top(title) + title.offsetHeight / 2 });
    });
    points.push({ x: cx, y: finishTop });

    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1];
      const b = points[i];
      const mid = (b.y - a.y) / 2;
      d += ` C ${a.x} ${a.y + mid}, ${b.x} ${b.y - mid}, ${b.x} ${b.y}`;
    }
    track.setAttribute("d", d);
    path.setAttribute("d", d);
    length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;

    flagsGroup.replaceChildren();
    flags = points.slice(1, -1).map((p, i) => {
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", "flag");
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", p.x);
      c.setAttribute("cy", p.y);
      c.setAttribute("r", 15);
      const t = document.createElementNS(NS, "text");
      t.setAttribute("x", p.x);
      t.setAttribute("y", p.y);
      t.textContent = i + 1;
      g.append(c, t);
      flagsGroup.append(g);
      return { g, y: p.y };
    });
    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    update();
  }

  function update() {
    const box = roadmap.getBoundingClientRect();
    const progress = reduced ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.6 - box.top) / box.height));
    const at = length * progress;
    path.style.strokeDashoffset = `${length - at}`;
    const pt = path.getPointAtLength(at);
    marker.setAttribute("cx", pt.x);
    marker.setAttribute("cy", pt.y);
    flags.forEach((f, i) => {
      const on = reduced || pt.y >= f.y - 1;
      f.g.classList.toggle("is-on", on);
      steps[i].classList.toggle("is-on", on);
    });
    finish.classList.toggle("is-on", reduced || progress >= 0.99);
  }

  let frame = 0;
  const onScroll = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => requestAnimationFrame(layout));
  document.fonts?.ready.then(layout);
  layout();
}
