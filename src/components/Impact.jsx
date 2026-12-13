import { useEffect, useState } from "react";
import { impact } from "../data.js";
import { useInView } from "../hooks/useInView.js";
import { Container, Em, Heading } from "./ui.jsx";

function CountUp({ to, from = 0, suffix = "", run }) {
  const [n, setN] = useState(from);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(to);
    let raf;
    const t0 = performance.now();
    const dur = 1600;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - (1 - p) ** 3;
      setN(Math.round(from + (to - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to, from]);
  return (
    <>
      {n.toLocaleString("en-US")}
      {suffix}
    </>
  );
}

export default function Impact() {
  const [ref, seen] = useInView(0.25);
  return (
    <section id="impact" className="bg-white py-24 sm:py-32">
      <Container>
        <Heading eyebrow="Impact" sub="Small numbers from real systems. Each one is somebody who no longer has to wait.">
          I find what <Em>slows people down,</Em> and build the thing that fixes it.
        </Heading>
        <dl ref={ref} className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {impact.map((m) => (
            <div key={m.label} className="flex flex-col-reverse gap-2 border-t border-line py-8">
              <dt className="max-w-[18rem] text-[15px] leading-snug text-ink-2">{m.label}</dt>
              <dd className="text-5xl font-extrabold tracking-tight text-blue tabular-nums sm:text-6xl">
                <CountUp to={m.value} from={m.from} suffix={m.suffix} run={seen} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
