import { githubUrl, projects } from "../data.js";
import { Reveal } from "../hooks/useReveal.jsx";
import { Icon } from "./Icons.jsx";
import { Button, Container, Em, Heading } from "./ui.jsx";

function Status({ label }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-go/10 px-2.5 py-1 font-mono text-[11px] font-medium text-go">
      <span className="relative flex size-1.5">
        <span className="absolute inset-0 animate-[pulse-ring_2s_ease-out_infinite] rounded-full bg-go" />
        <span className="relative size-1.5 rounded-full bg-go" />
      </span>
      {label}
    </span>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="After hours" sub="What I build when nobody has asked for it yet. Every one is open source.">
            Projects, <Em>straight from GitHub.</Em>
          </Heading>
          <Reveal>
            <Button variant="ghost" href={githubUrl} target="_blank" rel="noreferrer">
              <Icon name="github" className="size-4" /> All repositories
            </Button>
          </Reveal>
        </div>

        <ol className="mt-14 border-t border-line">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.repo} delay={Math.min(i, 4) * 60} className="border-b border-line">
              <div
                className="group relative isolate grid gap-x-8 gap-y-4 py-8 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:py-10"
              >
                <span aria-hidden="true" className="absolute inset-y-0 -inset-x-5 -z-10 rounded-2xl bg-white opacity-0 shadow-[0_10px_30px_-12px_rgba(11,23,54,.18)] ring-1 ring-line transition-opacity duration-300 group-hover:opacity-100 sm:-inset-x-6" />
                <span className="font-mono text-sm text-mute sm:pt-1.5">{String(i + 1).padStart(2, "0")}</span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl font-extrabold tracking-tight sm:text-[1.75rem]">
                      {/* The whole card opens the repo; the live-site link sits above it. */}
                      <a href={`${githubUrl}/${p.repo}`} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:content-['']">
                        {p.name}
                      </a>
                    </h3>
                    {p.status && <Status label={p.status} />}
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-blue px-3 py-1 text-xs font-semibold text-white shadow-[0_6px_16px_-6px_rgba(36,83,230,.7)] transition-colors hover:bg-blue-deep"
                      >
                        Live site <Icon name="external" className="size-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="mt-2 text-lg font-medium text-pretty text-ink-2">{p.tagline}</p>
                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-pretty text-mute">{p.detail}</p>
                  <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-ink-2">
                    {p.stack.map((t) => (
                      <li key={t} className="before:mr-1.5 before:text-blue before:content-['/']">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="hidden size-12 place-items-center self-center rounded-full ring-1 ring-line transition duration-300 group-hover:bg-ink group-hover:text-white group-hover:ring-ink sm:grid">
                  <Icon name="arrowUpRight" className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
