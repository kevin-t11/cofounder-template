const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = (html) => Object.assign(document.createElement("template"), { innerHTML: html.trim() }).content.firstChild;

const hero = $(".hero");
const cloud = (x, y, s, w) => {
  const rows = [[3, w - 3], [1, w - 1], [0, w], [0, w], [2, w - 2]];
  const sh = rows.flatMap(([a, b], r) => Array.from({ length: b - a }, (_, i) => `${(a + i) * s}px ${r * s}px 0 ${r > 2 ? "#e4f1fd" : "#fff"}`));
  hero.append(h(`<i class="px-cloud" style="left:${x}%;top:${y}px;width:${s}px;height:${s}px;box-shadow:${sh.join(",")}"></i>`));
};
[[40, 90, 12, 14], [58, 170, 10, 18], [78, 70, 14, 12], [6, 420, 10, 16], [88, 250, 8, 14], [30, 330, 8, 10]].forEach((c) => cloud(...c));
const steps = []; for (let x = 0, y = 40; x <= 100; x += 2.5) { y = Math.max(8, Math.min(70, y + (Math.sin(x * 0.7) * 10 | 0))); steps.push(`${x}% ${y}%`, `${x + 2.5}% ${y}%`); }
hero.append(h(`<div class="hill" style="height:34%;background:#5aa63f;clip-path:polygon(0 100%,${steps.join(",")},100% 100%)"></div>`));

fetch("assets/logo.svg").then((r) => r.text()).then((svg) => $$(".logo").forEach((el) => (el.innerHTML = svg)));

const swatches = [
  ["Surface", "--color-surface", "#F5F5F2"], ["Raised", "--color-surface-raised", "#FBFBF8"], ["Sunken", "--color-surface-sunken", "#F1F1EE"],
  ["Border light", "--color-border-light", "#E8E7E6"], ["Ink", "--color-ink", "#262323"], ["Button ink", "--ink-btn", "#383838"],
  ["Sky", "--color-sky", "#1A6FD1"], ["Success", "--color-success", "#34A853"], ["Amber", "--color-amber", "#F59E0B"],
  ["Orange", "--color-orange", "#FF672F"], ["Lime", "--color-lime", "#A8DB91"], ["Neutral", "--color-neutral", "#BFBFBF"],
];
swatches.forEach(([n, v, hex]) => $("#swatches").append(h(`<div class="card swatch" title="Click to copy"><div class="chip" style="background:var(${v})"></div><div class="meta"><strong>${n}</strong><code>${hex}</code><code>${v}</code></div></div>`)));
$$("#swatches .swatch").forEach((el, i) => el.addEventListener("click", () => copy(`var(${swatches[i][1]})`)));

[["90", "--ink-90"], ["80", "--ink-80"], ["70", "--ink-70"], ["50", "--ink-50"], ["40", "--ink-40"], ["12", "--ink-12"]].forEach(([n, v]) =>
  $("#ink").append(h(`<div style="background:var(${v});${+n < 40 ? "color:var(--ink-80)" : ""}">${n}%</div>`)));

[["hair", "0.3px"], ["xs", "3px"], ["sm", "4px"], ["md", "6px"], ["lg", "8px"], ["xl", "12px"]].forEach(([n, v]) =>
  $("#radii").append(h(`<div class="radius-demo" style="border-radius:${v === "0.3px" ? "0.3px" : `calc(${v} * 2.5)`}">${n} · ${v}</div>`)));

["card", "card-lg", "float", "btn-dark"].forEach((n) => $("#shadows").append(h(`<div class="shadow-demo" style="box-shadow:var(--shadow-${n})">--shadow-${n}</div>`)));

[1, 2, 3, 4, 6, 8, 10, 16, 24].forEach((n) => $("#space").append(h(`<div class="space-row"><span style="width:70px">space-${n}</span><i style="width:var(--space-${n})"></i><span>${n * 4}px</span></div>`)));

[["ease-standard", "dur-fast"], ["ease-out-quint", "dur-slow"], ["ease-out-expo", "dur-reveal"]].forEach(([e, d]) => {
  const el = h(`<div><div class="space-row" style="margin-bottom:6px"><span>--${e} · --${d}</span></div><div class="motion-demo"><i style="transition:left var(--${d}) var(--${e})"></i></div></div>`);
  $(".motion-demo", el).addEventListener("click", (ev) => ev.currentTarget.classList.toggle("go"));
  $("#motion").append(el);
});

["$40 in credits every month", "Unused credits roll over", "Top up when you need more", "Connect your preferred AI agent", "Company tools and managed services"].forEach((t) =>
  $("#checks").append(h(`<li><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="6.5"/><path d="m5.2 8.2 1.9 1.9 3.7-3.9"/></svg>${t}</li>`)));

$$("[data-spark]").forEach((el) => { for (let i = 0; i < 18; i++) el.append(h(`<i style="height:${20 + Math.round(Math.abs(Math.sin(i * 1.7 + el.offsetTop)) * 70 + i * 1.5)}%"></i>`)); });

const panels = [
  ["Positioning", "Who it’s for, the problem, and why now — written from your product context."],
  ["Brand identity", "Name, logo, palette and voice that stay aligned to one company story."],
  ["Marketing website", "A launch-ready site generated and deployed from the brand spec."],
  ["Launch content", "Posts, emails and announcements queued for go-to-market."],
];
const setStep = (i) => {
  $$("#steps button").forEach((b, j) => b.setAttribute("aria-selected", i === j));
  $("#step-panel").innerHTML = `<div class="task"><span class="dot"></span>Task Completed <b>${panels[i][0]}</b></div><p style="color:#fff;max-width:340px;font-size:14px">${panels[i][1]}</p>`;
};
$$("#steps button").forEach((b, i) => b.addEventListener("click", () => setStep(i)));
setStep(0);

$$(".tabs").forEach((t) => t.addEventListener("click", (e) => { if (e.target.role === "tab") $$("[role=tab]", t).forEach((b) => b.setAttribute("aria-selected", b === e.target)); }));
$$(".toggle").forEach((t) => t.addEventListener("click", () => t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") !== "true")));

let toastTimer;
const toast = (msg) => { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1800); };
const copy = (text) => navigator.clipboard?.writeText(text).finally(() => toast(`Copied ${text}`));
$$("[data-copy]").forEach((b) => b.addEventListener("click", () => copy(b.dataset.copy)));
$$("[data-toast]").forEach((b) => b.addEventListener("click", () => toast(b.dataset.toast)));

const nav = $("#nav");
const onScroll = () => nav.classList.toggle("is-solid", scrollY > 560);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.12 });
$$(".reveal").forEach((el) => io.observe(el));
