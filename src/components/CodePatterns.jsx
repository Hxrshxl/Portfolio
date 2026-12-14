import { codePatterns as cp } from "../data.js";
import { useInView } from "../hooks/useInView.js";
import { Reveal } from "../hooks/useReveal.jsx";
import { Icon } from "./Icons.jsx";
import { Container, Em } from "./ui.jsx";

// A forgetting curve that jumps back up at each revision.
const W = 560, H = 200;
const reviews = [140, 300, 470];
const decay = [110, 70, 45, 30];
const low = (i) => 20 + decay[i] * 1.3; // lowest point before revision i
function curve() {
  let d = `M 10 20`;
  let x0 = 10;
  reviews.concat(W - 10).forEach((x, i) => {
    const drop = decay[i];
    d += ` C ${x0 + (x - x0) * 0.25} ${20 + drop * 1.1}, ${x0 + (x - x0) * 0.55} ${20 + drop * 1.25}, ${x} ${low(i)}`;
    if (i < reviews.length) d += ` L ${x} 20`;
    x0 = x;
  });
  return d;
}

export default function CodePatterns() {
  const [ref, seen] = useInView(0.35);
  return (
    <section id="code-patterns" className="bg-aura py-24 sm:py-32">
      <Container>
        <Reveal className="card grid gap-10 overflow-hidden p-7 sm:p-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div>
            <p className="eyebrow">On my own</p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">{cp.title}</h2>
            <p className="mt-2 text-ink-2">
              Built alone, <Em>start to finish.</Em>
            </p>
            <p className="mt-6 max-w-md leading-relaxed text-ink-2">{cp.text}</p>
            <p className="mt-8 flex items-baseline gap-3">
              <span className="text-5xl font-extrabold tracking-tight text-blue">{cp.problems.toLocaleString("en-US")}+</span>
              <span className="text-sm text-mute">coding problems</span>
            </p>
            {cp.link && (
              <a href={cp.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-blue hover:underline">
                Try it <Icon name="arrowUpRight" />
              </a>
            )}
          </div>
          <figure ref={ref}>
            <figcaption className="mb-4 text-lg font-bold">
              It reminds you <Em>right before you forget.</Em>
            </figcaption>
            <svg viewBox={`0 0 ${W} ${H + 30}`} className="w-full" role="img" aria-label="Memory fades over time; each revision brings it back up and it fades more slowly.">
              <line x1="10" y1={H} x2={W - 10} y2={H} stroke="#e3e8f5" />
              <path
                d={curve()}
                fill="none"
                stroke="#0b1736"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
                pathLength="1"
                style={{ strokeDasharray: 1, "--len": 1, strokeDashoffset: seen ? 0 : 1, animation: seen ? "draw 2.6s ease-in-out both" : "none" }}
              />
              {reviews.map((x, i) => (
                <g key={x} style={{ opacity: seen ? 1 : 0, transition: `opacity .4s ${0.6 + i * 0.6}s` }}>
                  <line x1={x} y1={20} x2={x} y2={H} stroke="#2453e6" strokeDasharray="3 4" />
                  <circle cx={x} cy={low(i)} r="5" fill="#2453e6" />
                  <text x={x} y={H + 20} textAnchor="middle" className="fill-blue font-serif text-[15px] italic">Revise!</text>
                </g>
              ))}
              <text x={W - 10} y={H + 20} textAnchor="end" className="fill-mute text-[11px]">Days →</text>
            </svg>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
