import { useRef } from "react";
import { experiments } from "../data.js";
import { Icon } from "./Icons.jsx";
import { Container, Em, Heading } from "./ui.jsx";

export default function Experiments() {
  const track = useRef(null);
  const step = (dir) => {
    const el = track.current;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };
  const arrow = "grid size-11 place-items-center rounded-full bg-white ring-1 ring-line transition hover:bg-mist";
  return (
    <section id="experiments" className="bg-aura py-24 sm:py-32">
      <Container className="flex flex-wrap items-end justify-between gap-6">
        <Heading eyebrow="Earlier experiments" sub="Where it started: small apps I designed and shipped while learning.">
          Side projects, <Em>for the love of it.</Em>
        </Heading>
        <div className="flex gap-2">
          <button type="button" className={arrow} onClick={() => step(-1)} aria-label="Previous project">
            <Icon name="arrowRight" className="size-4 rotate-180" />
          </button>
          <button type="button" className={arrow} onClick={() => step(1)} aria-label="Next project">
            <Icon name="arrowRight" className="size-4" />
          </button>
        </div>
      </Container>
      <ul
        ref={track}
        tabIndex={0}
        aria-label="Side projects"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="mt-12 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] sm:scroll-px-[max(2rem,calc((100vw_-_72rem)/2_+_2rem))] sm:px-[max(2rem,calc((100vw_-_72rem)/2_+_2rem))]"
      >
        {experiments.map((p) => (
          <li key={p.title} className="w-[78vw] max-w-[380px] shrink-0 snap-start">
            <a href={p.live ?? p.github} target="_blank" rel="noreferrer" className="group block">
              <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
                <img src={p.image} alt="" loading="lazy" style={{ objectPosition: p.position }} className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]" />
              </div>
              <p className="mt-4 flex items-center justify-between font-bold">
                {p.title}
                <Icon name="arrowUpRight" className="size-4 text-mute transition-colors group-hover:text-blue" />
              </p>
            </a>
            <a href={p.github} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-sm text-mute hover:text-ink">
              <Icon name="github" className="size-3.5" /> Source
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
