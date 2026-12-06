import { Card } from "@/components/ui/card";
import { Label, Section } from "@/components/ui/section";
import { CopyButton } from "@/components/ui/toast";
import { MotionDemo } from "./motion-demo";

const swatches = [
  ["Surface", "surface", "#F5F5F2", "#121110"], ["Raised", "raised", "#FBFBF8", "#1A1918"], ["Sunken", "sunken", "#F1F1EE", "#201F1D"], ["Elevated", "elevated", "#FFFFFF", "#242321"],
  ["Ink", "ink", "#262323", "#F1EEE8"], ["Ink button", "ink-button", "#383838", "#F1EEE8"], ["Sky", "sky", "#1A6FD1", "#4D97EC"], ["Success", "success", "#34A853", "#45C06A"],
  ["Amber", "amber", "#F59E0B", "#F7B03A"], ["Orange", "orange", "#FF672F", "#FF7A47"], ["Lime", "lime", "#A8DB91", "#A8DB91"], ["Neutral", "neutral", "#BFBFBF", "#6B6966"],
];
const inkSteps = [90, 80, 70, 50, 40, 12];
const typeScale = [
  ["Display · 46/1.15", "text-display", "Run an entire company with AI"],
  ["H2 · 40/46", "text-h2", "Put your agents to work."],
  ["H3 · 24/27.6 · 460", "text-h3 font-book", "Cofounder launches a company with you"],
  ["H4 · 20/24 · −0.4", "text-h4 font-book", "Agentic departments"],
  ["Body · 15/22.5 · 460 · ink-80", "text-body text-ink-80 max-w-[560px]", "Give Cofounder the product you built. It turns that context into the positioning, brand, website, and launch materials you need."],
  ["Small · 13/18.2 · ink-50", "text-sm text-ink-50", "Agents work alongside you, requiring approval when potentially dangerous actions are taken."],
  ["Pixel · 26 · +0.3em", "font-pixel text-pixel", "10,650 $40"],
  ["Mono · 12 · IBM Plex", "font-mono text-xs text-ink-70", "1.1 Business positioning · npx cofounder init"],
];
const radii = [["hair", "rounded-hair"], ["xs", "rounded-xs"], ["sm", "rounded-sm"], ["md", "rounded-md"], ["lg", "rounded-lg"], ["xl", "rounded-xl"]];
const shadows = ["shadow-card", "shadow-card-lg", "shadow-float", "shadow-btn-dark", "shadow-btn-light", "shadow-glass", "shadow-well", "shadow-focus"];
const spaces = [1, 2, 3, 4, 6, 8, 10, 16, 24];

export function Foundations() {
  return (
    <>
      <Section id="color" eyebrow="01 — Color" title="Warm neutrals." muted="Ink, never pure black." description="Every swatch is a Tailwind v4 theme color backed by a runtime CSS variable, so light and dark swap with one class on <html>: bg-surface, text-sky, ring-line… Text uses warm ink at stepped opacity via a custom text-ink-{n} utility.">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-6">
          {swatches.map(([n, t, hex, darkHex]) => (
            <CopyButton key={t} text={`bg-${t}`} className="cursor-pointer overflow-hidden rounded-xl bg-raised text-left shadow-card transition-transform duration-150 hover:-translate-y-0.5">
              <div className="h-[88px] border-b border-line" style={{ background: `var(--color-${t})` }} />
              <div className="grid gap-0.5 px-3 py-2.5">
                <strong className="text-sm font-medium text-foreground">{n}</strong>
                <code className="font-mono text-2xs text-ink-50"><span className="dark:hidden">{hex}</span><span className="hidden dark:inline">{darkHex}</span></code>
                <code className="font-mono text-2xs text-ink-50">bg-{t}</code>
              </div>
            </CopyButton>
          ))}
        </div>
        <Label className="mt-7">Ink opacity ramp — text-ink-90 → text-ink-12</Label>
        <div className="flex h-14 overflow-hidden rounded-lg shadow-card">
          {inkSteps.map((s) => (
            <div key={s} className="flex flex-1 items-end px-2 py-1.5 font-mono text-micro" style={{ background: `color-mix(in srgb, var(--color-ink) ${s}%, transparent)`, color: s < 40 ? "var(--color-ink)" : "var(--color-surface)" }}>{s}%</div>
          ))}
        </div>
      </Section>

      <Section id="type" eyebrow="02 — Typography" title="Neoris for voice." muted="Departure Mono for numbers." description="Body text sits at weight 460 with +0.01em tracking. Pixel-mono handles prices and counters; IBM Plex Mono handles UI metadata.">
        <Card size="lg">
          {typeScale.map(([spec, cls, sample]) => (
            <div key={spec} className="grid items-baseline gap-1.5 border-b border-line py-5 last:border-0 md:grid-cols-[200px_1fr] md:gap-6">
              <div className="font-mono text-2xs text-ink-50">{spec}<br /><span className="text-ink-40">{cls}</span></div>
              <div className={`${cls} ${cls.includes("text-ink") ? "" : "text-foreground"}`}>{sample}</div>
            </div>
          ))}
        </Card>
      </Section>

      <Section id="tokens" eyebrow="03 — Tokens" title="Radius, depth, space, motion." description="The signature is the shadow stack: hairline rings, a white inner highlight and a soft drop — surfaces feel pressed out of paper.">
        <Label>Radius</Label>
        <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
          {radii.map(([n, c]) => (
            <div key={n} className={`grid aspect-square items-end bg-elevated p-2.5 font-mono text-2xs text-ink-50 shadow-card ${c === "rounded-hair" ? c : ""}`} style={c === "rounded-hair" ? undefined : { borderRadius: `calc(var(--radius-${n}) * 2.5)` }}>{c}</div>
          ))}
        </div>
        <Label className="mt-8">Elevation</Label>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {shadows.map((s) => (
            <div key={s} className={`grid h-28 items-end rounded-xl p-3 font-mono text-2xs ${s === "shadow-glass" ? "bg-sky text-white/80" : "bg-raised text-ink-50"} ${s}`}>{s}</div>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Card>
            <Label className="mb-3.5">Spacing — 4px base</Label>
            <div className="grid gap-2">
              {spaces.map((n) => (
                <div key={n} className="flex items-center gap-4 font-mono text-2xs text-ink-50">
                  <span className="w-12">p-{n}</span>
                  <i className="block h-2.5 rounded-[1px] bg-orange/80" style={{ width: n * 4 }} />
                  <span>{n * 4}px</span>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <Label className="mb-3.5">Motion — click a track</Label>
            <div className="grid gap-3">
              <MotionDemo ease="ease-standard" ms={150} />
              <MotionDemo ease="ease-out-quint" ms={300} />
              <MotionDemo ease="ease-out-expo" ms={600} />
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
