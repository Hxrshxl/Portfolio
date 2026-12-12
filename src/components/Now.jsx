import { useState } from "react";
import { Reveal } from "../hooks/useReveal.jsx";
import { Container, Em, Heading } from "./ui.jsx";

const feelings = {
  "calm & trustworthy": [
    { name: "Modern Sans", style: { fontFamily: "Plus Jakarta Sans", fontWeight: 600 } },
    { name: "Warm Serif", style: { fontFamily: "Instrument Serif", fontSize: "1.15em" } },
    { name: "Clean Text", style: { fontFamily: "Plus Jakarta Sans", fontWeight: 400 } },
  ],
  "bold & playful": [
    { name: "Heavy Grotesk", style: { fontFamily: "Plus Jakarta Sans", fontWeight: 800 } },
    { name: "Mono Accent", style: { fontFamily: "Geist Mono", fontWeight: 500 } },
    { name: "Swash Italic", style: { fontFamily: "Instrument Serif", fontStyle: "italic", fontSize: "1.15em" } },
  ],
  "elegant & editorial": [
    { name: "Editorial Serif", style: { fontFamily: "Instrument Serif", fontSize: "1.15em" } },
    { name: "Classic Italic", style: { fontFamily: "Instrument Serif", fontStyle: "italic", fontSize: "1.15em" } },
    { name: "Fine Sans", style: { fontFamily: "Plus Jakarta Sans", fontWeight: 300, letterSpacing: ".02em" } },
  ],
};

function Plug() {
  const box = "card px-4 py-3";
  const chip = "rounded-full bg-blue-soft px-2 py-0.5 text-[11px] font-semibold text-blue";
  return (
    <div className="flex flex-col items-center gap-0 lg:flex-row lg:gap-0">
      <div className={box}>
        <p className="text-sm font-bold">AI tools</p>
        <div className="mt-2 flex gap-1.5">
          {["Claude", "ChatGPT", "Gemini"].map((t) => (
            <span key={t} className={chip}>{t}</span>
          ))}
        </div>
      </div>
      <svg className="hidden h-3 w-16 lg:block" viewBox="0 0 64 12" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" y1="6" x2="64" y2="6" stroke="#2453e6" strokeWidth="2" strokeDasharray="4 6" className="[animation:dash-flow_.8s_linear_infinite]" />
      </svg>
      <span className="block h-8 w-0.5 bg-[repeating-linear-gradient(#2453e6_0_4px,transparent_4px_10px)] lg:hidden" aria-hidden="true" />
      <div className="relative grid size-16 shrink-0 place-items-center rounded-full bg-ink text-sm font-extrabold text-white shadow-lg">
        <span className="absolute inset-0 rounded-full bg-ink/40 [animation:pulse-ring_2s_ease-out_infinite]" aria-hidden="true" />
        <span className="relative">MCP</span>
      </div>
      <span className="block h-8 w-0.5 bg-[repeating-linear-gradient(#2453e6_0_4px,transparent_4px_10px)] lg:hidden" aria-hidden="true" />
      <svg className="hidden h-3 w-16 lg:block" viewBox="0 0 64 12" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" y1="6" x2="64" y2="6" stroke="#2453e6" strokeWidth="2" strokeDasharray="4 6" className="[animation:dash-flow_.8s_linear_infinite]" />
      </svg>
      <div className="rounded-[14px] bg-blue px-4 py-3 text-white shadow-[0_12px_30px_-12px_rgba(36,83,230,.8)]">
        <p className="text-sm font-bold">Real tools</p>
        <div className="mt-2 flex gap-1.5">
          {["Font search", "Licences", "Web code"].map((t) => (
            <span key={t} className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-semibold">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function FeelingDemo() {
  const keys = Object.keys(feelings);
  const [k, setK] = useState(keys[0]);
  const slug = feelings[k][0].name.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="card p-4">
        <p className="text-xs font-semibold text-mute">Describe a feeling</p>
        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Feeling">
          {keys.map((f) => (
            <button
              key={f}
              type="button"
              role="radio"
              aria-checked={f === k}
              onClick={() => setK(f)}
              className="rounded-full px-3 py-1.5 text-sm font-medium ring-1 ring-line transition-colors hover:bg-mist aria-checked:bg-ink aria-checked:text-white aria-checked:ring-ink"
            >
              "{f}"
            </button>
          ))}
        </div>
        <ul className="mt-4 space-y-2" aria-live="polite">
          {feelings[k].map((font) => (
            <li key={font.name} className="flex items-center gap-3 rounded-lg bg-mist px-3 py-2.5">
              <span className="w-8 text-xl" style={font.style}>Aa</span>
              <span className="flex-1 text-sm font-semibold">{font.name}</span>
              <span className="rounded-full bg-go/10 px-2 py-0.5 text-[11px] font-semibold text-go">✓ Licensable</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col overflow-hidden rounded-[14px] bg-ink text-[13px] text-white shadow-lg">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-white/50">fonts.css</span>
        </div>
        <pre className="flex-1 overflow-x-auto p-4 font-mono leading-relaxed">
          <code>
            <span className="text-[#7aa2ff]">@font-face</span> {"{\n"}
            {"  "}font-family: <span className="text-[#9be9a8]">"{feelings[k][0].name}"</span>;{"\n"}
            {"  "}src: url(<span className="text-[#9be9a8]">"{slug}.woff2"</span>);{"\n"}
            {"  "}font-display: swap;{"\n"}
            {"}\n\n"}
            <span className="text-[#7aa2ff]">body</span> {"{\n"}
            {"  "}font-family: <span className="text-[#9be9a8]">"{feelings[k][0].name}"</span>, sans-serif;{"\n"}
            {"}"}
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function Now() {
  return (
    <section id="now" className="bg-aura py-24 sm:py-32">
      <Container>
        <Heading
          eyebrow="Current project"
          sub="Ask an AI for a font today and it might suggest one you're not allowed to use. With a teammate, I'm fixing that: describe a feeling, get licensable fonts plus the code for your website."
        >
          Building <Em>MCP connectors</Em> for a global font company.
        </Heading>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <Reveal>
            <h3 className="text-2xl font-extrabold tracking-tight">
              MCP is like a <Em>plug.</Em>
            </h3>
            <p className="mt-2 text-ink-2">It lets AI tools use real tools.</p>
            <div className="mt-8">
              <Plug />
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-mute">I build it with</p>
                <p className="mt-1 text-lg leading-snug font-bold">Python<br />FastAPI<br /><span className="text-blue">MCP</span></p>
              </div>
              <div>
                <p className="text-sm text-mute">What I <Em>own</Em></p>
                <ul className="mt-1.5 space-y-1 text-sm font-semibold">
                  {["Font search", "Ready-to-use web code", "The MCP server itself"].map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <span className="grid size-4 place-items-center rounded-full bg-blue text-[9px] text-white" aria-hidden="true">✓</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <FeelingDemo />
            <p className="mt-3 text-xs text-mute">An illustration of the experience, not the live product.</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
