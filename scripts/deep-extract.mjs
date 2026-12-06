import { chromium } from "playwright";
import { writeFileSync, mkdirSync } from "node:fs";

const PAGES = [
  "/",
  "/pricing",
  "/resources",
  "/resources/introducing-cofounder-2",
  "/research",
  "/research/sandbox-providers",
  "/how-to/start",
  "/how-to/build",
  "/alternatives/cofounder-vs-lovable",
  "/students",
  "/incorporation",
];
const BASE = "https://cofounder.co";

mkdirSync("screenshots", { recursive: true });
mkdirSync(".extract-design-system/pages", { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const merged = { vars: {}, colors: {}, bg: {}, border: {}, fonts: {}, radius: {}, shadow: {}, type: {}, transitions: {}, fontFaces: new Set(), maxWidths: {} };
const bump = (o, k, n = 1) => k && (o[k] = (o[k] || 0) + n);

for (const path of PAGES) {
  const page = await ctx.newPage();
  try {
    await page.goto(BASE + path, { waitUntil: "networkidle", timeout: 60000 });
  } catch {
    await page.waitForTimeout(3000);
  }
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
  const slug = path === "/" ? "home" : path.slice(1).replace(/\//g, "__");
  await page.screenshot({ path: `screenshots/${slug}.png`, fullPage: true });
  await page.screenshot({ path: `screenshots/${slug}-fold.png` });

  const data = await page.evaluate(() => {
    const out = { vars: {}, colors: {}, bg: {}, border: {}, fonts: {}, radius: {}, shadow: {}, type: {}, transitions: {}, fontFaces: [], maxWidths: {} };
    const bump = (o, k) => k && (o[k] = (o[k] || 0) + 1);
    for (const sheet of document.styleSheets) {
      let rules;
      try { rules = sheet.cssRules; } catch { continue; }
      const walk = (rs) => {
        for (const r of rs) {
          if (r.cssRules) walk(r.cssRules);
          if (r.constructor.name === "CSSFontFaceRule") out.fontFaces.push(`${r.style.fontFamily} ${r.style.fontWeight} ${r.style.fontStyle}`);
          if (!r.style || !r.selectorText) continue;
          for (const p of r.style) if (p.startsWith("--")) out.vars[`${r.selectorText.slice(0, 60)} :: ${p}`] = r.style.getPropertyValue(p).trim();
        }
      };
      walk(rules);
    }
    const visible = (el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
    for (const el of document.querySelectorAll("body *")) {
      if (!visible(el)) continue;
      const cs = getComputedStyle(el);
      const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (hasText) {
        bump(out.colors, cs.color);
        bump(out.fonts, cs.fontFamily);
        const tag = el.tagName.toLowerCase();
        bump(out.type, `${tag}|${cs.fontSize}|${cs.fontWeight}|${cs.lineHeight}|${cs.letterSpacing}|${cs.fontFamily.split(",")[0]}|${cs.textTransform}`);
      }
      if (cs.backgroundColor !== "rgba(0, 0, 0, 0)") bump(out.bg, cs.backgroundColor);
      if (cs.borderTopWidth !== "0px" && cs.borderTopStyle !== "none") bump(out.border, `${cs.borderTopWidth} ${cs.borderTopColor}`);
      if (cs.borderRadius !== "0px") bump(out.radius, cs.borderRadius);
      if (cs.boxShadow !== "none") bump(out.shadow, cs.boxShadow);
      if (cs.transitionDuration !== "0s") bump(out.transitions, `${cs.transitionProperty} ${cs.transitionDuration} ${cs.transitionTimingFunction}`);
      if (cs.maxWidth !== "none") bump(out.maxWidths, cs.maxWidth);
    }
    const r = getComputedStyle(document.documentElement);
    out.rootBg = getComputedStyle(document.body).backgroundColor;
    out.title = document.title;
    return out;
  });
  writeFileSync(`.extract-design-system/pages/${slug}.json`, JSON.stringify(data, null, 2));
  for (const k of ["colors", "bg", "border", "fonts", "radius", "shadow", "type", "transitions", "maxWidths"])
    for (const [v, n] of Object.entries(data[k])) bump(merged[k], v, n);
  Object.assign(merged.vars, data.vars);
  data.fontFaces.forEach((f) => merged.fontFaces.add(f));
  console.log("done", path, data.rootBg);
  await page.close();
}

// Mobile fold of the homepage
const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
const mp = await m.newPage();
await mp.goto(BASE, { waitUntil: "networkidle", timeout: 60000 }).catch(() => {});
await mp.screenshot({ path: "screenshots/home-mobile.png", fullPage: true });

const sort = (o) => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1]));
const result = { ...Object.fromEntries(Object.entries(merged).map(([k, v]) => [k, k === "vars" ? v : k === "fontFaces" ? [...v] : sort(v)])) };
writeFileSync(".extract-design-system/deep.json", JSON.stringify(result, null, 2));
await browser.close();
