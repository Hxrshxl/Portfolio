import { useEffect, useRef } from "react";
import { navLinks, profile, socials } from "../data.js";
import { Icon } from "./Icons.jsx";
import { Container } from "./ui.jsx";
import { Monogram } from "./Navbar.jsx";

/** Avatar whose eyes follow the mouse (kept from the original site). */
function Avatar() {
  const pupils = useRef([]);
  useEffect(() => {
    const move = (e) => {
      const x = -10 + (e.clientX / window.innerWidth) * 20;
      const y = -6 + (e.clientY / window.innerHeight) * 10;
      pupils.current.forEach((el) => el && (el.style.transform = `translate(${x}px, ${y}px)`));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const eye = "grid size-[50px] place-items-center rounded-full bg-[rgb(223,210,210)]";
  const pupil = "size-5 rounded-full border-[5px] border-[rgb(65,51,51)] bg-black blur-[0.6px] transition-transform duration-75";
  return (
    <div className="relative flex w-[220px] items-end justify-center" aria-hidden="true">
      <img src="assets/footer-avatar.png" alt="" className="relative z-[2] w-full" loading="lazy" />
      <div className="absolute inset-x-0 top-[9px] z-[1] flex h-[97%] items-center justify-center gap-[18px] pl-[5px]">
        <div className={`${eye} shadow-[inset_-10px_-15px_5px_rgba(0,0,0,0.35)]`}>
          <div ref={(el) => (pupils.current[0] = el)} className={pupil} />
        </div>
        <div className={`${eye} shadow-[inset_15px_15px_5px_rgba(0,0,0,0.23),inset_10px_10px_5px_rgba(41,33,33,0.64)]`}>
          <div ref={(el) => (pupils.current[1] = el)} className={pupil} />
        </div>
      </div>
    </div>
  );
}

const linkCls = "text-sm text-ink-2 transition-colors hover:text-blue";

export default function Footer() {
  return (
    <footer className="bg-aura relative isolate overflow-hidden">
      <Container className="grid gap-10 pt-20 pb-6 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="#top" aria-label="Back to top" className="text-3xl">
            <Monogram />
          </a>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-2">
            {profile.role} at {profile.company}, {profile.location}. Give me a messy idea, I'll give you something that works.
          </p>
        </div>
        <nav aria-label="Footer">
          <h3 className="text-sm font-bold">Explore</h3>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.id}><a href={`#${l.id}`} className={linkCls}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="text-sm font-bold">Elsewhere</h3>
          <ul className="mt-4 space-y-2.5">
            {socials.map((s) => (
              <li key={s.name}><a href={s.href} target="_blank" rel="noreferrer" className={linkCls}>{s.name}</a></li>
            ))}
            <li><a href={profile.resume} target="_blank" rel="noreferrer" className={linkCls}>Resume</a></li>
          </ul>
        </div>
      </Container>

      {/* Wordmark with the eye-tracking avatar peeking over it */}
      <div className="relative mt-6 flex justify-center">
        <p aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[16%] bg-gradient-to-b from-blue/20 to-blue/0 bg-clip-text text-[24vw] leading-none font-extrabold tracking-tighter whitespace-nowrap text-transparent select-none lg:text-[280px]">
          {profile.firstName.toLowerCase()}.
        </p>
        <Avatar />
      </div>

      <div className="relative z-[3] border-t border-line bg-white">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-sm text-mute sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {profile.name}. Designed &amp; built by me.</p>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
            Back to top <Icon name="arrowUp" className="size-3.5" />
          </a>
        </Container>
      </div>
    </footer>
  );
}
