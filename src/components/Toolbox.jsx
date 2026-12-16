import { skills, toolbox } from "../data.js";
import { Reveal } from "../hooks/useReveal.jsx";
import { Container, Em, Heading, Logo } from "./ui.jsx";

export default function Toolbox() {
  const row = [...skills, ...skills];
  return (
    <section id="toolbox" className="bg-white py-24 sm:py-32">
      <Container>
        <Heading eyebrow="Toolbox" sub="Tools change. What stays is the habit of finding the bottleneck and removing it.">
          Along the way, <Em>my toolbox.</Em>
        </Heading>
        <Reveal as="ul" className="mt-14 flex flex-wrap gap-2.5">
          {toolbox.flatMap((g) =>
            g.items.map((t) => (
              <li key={t.name} className="card flex items-center gap-3 rounded-xl py-2.5 pr-4 pl-3 transition-transform hover:-translate-y-0.5">
                <Logo item={t} className="size-6" />
                <span>
                  <span className="block text-[9px] leading-none font-bold tracking-[.14em] text-blue uppercase">{g.group}</span>
                  <span className="mt-1 block text-[15px] leading-none font-bold">{t.name}</span>
                </span>
              </li>
            ))
          )}
        </Reveal>
      </Container>
      <div aria-hidden="true" className="mt-20 overflow-hidden border-y border-line bg-mist py-5 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="flex w-max gap-12 [animation:marquee_50s_linear_infinite]">
          {row.map((t, i) => (
            <li key={i} className="flex shrink-0 items-center gap-2.5 text-sm font-semibold text-ink-2">
              <Logo item={t} className="size-5" />
              {t.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
