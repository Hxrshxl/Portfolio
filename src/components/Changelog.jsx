import { changelog } from "../data.js";
import { Reveal } from "../hooks/useReveal.jsx";
import { Container, Em, Heading } from "./ui.jsx";

const tagStyle = {
  Current: "bg-go/10 text-go ring-go/25",
  Shipped: "bg-blue-soft text-blue ring-blue/20",
  "New role": "bg-ink text-white ring-ink",
};

export default function Changelog() {
  return (
    <section id="changelog" className="bg-white py-24 sm:py-32">
      <Container>
        <Heading eyebrow="Changelog" sub="My career, written the way I'd document a product: one release at a time.">
          Every version <Em>ships something.</Em>
        </Heading>

        <ol className="mt-16">
          {changelog.map((r, i) => (
            <Reveal as="li" key={r.version} className="grid gap-3 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-10">
              <div className="flex items-baseline gap-3 sm:sticky sm:top-28 sm:flex-col sm:gap-1 sm:self-start sm:pt-1">
                <span className="font-mono text-sm font-medium text-blue">{r.version}</span>
                <span className="text-sm text-mute">{r.date}</span>
              </div>
              <div className={`relative border-l border-line pb-14 pl-7 sm:pl-10 ${i === changelog.length - 1 ? "pb-0" : ""}`}>
                <span
                  aria-hidden="true"
                  className={`absolute top-2 -left-[5px] size-[9px] rounded-full ring-4 ring-white ${r.tag === "Current" ? "bg-go" : i < 4 ? "bg-blue" : "bg-mute/50"}`}
                />
                <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${tagStyle[r.tag] ?? "bg-mist text-ink-2 ring-line"}`}>{r.tag}</span>
                <h3 className="mt-3 text-xl font-extrabold tracking-tight text-balance sm:text-2xl">{r.title}</h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">{r.body}</p>
                {r.tech.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {r.tech.map((t) => (
                      <li key={t} className="rounded-md bg-mist px-2 py-1 font-mono text-xs text-ink-2 ring-1 ring-line">{t}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
