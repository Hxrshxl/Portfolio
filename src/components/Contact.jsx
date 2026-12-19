import { useState } from "react";
import { profile, socials } from "../data.js";
import { Reveal } from "../hooks/useReveal.jsx";
import { Icon } from "./Icons.jsx";
import { Container, Em } from "./ui.jsx";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  const chip = "inline-flex h-10 items-center gap-2 rounded-full bg-white/12 px-4 text-sm font-medium ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-white/20";

  return (
    <section id="contact" className="bg-white py-24 sm:py-32">
      <Container>
        <Reveal className="relative isolate overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#1638b8_0%,#2453e6_55%,#4f7dff_100%)] px-7 py-14 text-white shadow-[0_40px_90px_-30px_rgba(22,56,184,.7)] sm:px-14 sm:py-20">
          <div aria-hidden="true" className="absolute -top-24 -right-24 -z-10 size-96 rounded-full bg-white/15 blur-3xl" />
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl">{profile.name}</h2>
          <p className="mt-3 text-white/80">
            {profile.role} · {profile.location} · {profile.relocation}
          </p>
          <p className="mt-10 max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Let's build <Em className="text-white">the next one</Em> together.
          </p>
          <div className="mt-10 flex flex-wrap gap-2.5">
            <a href={`mailto:${profile.email}`} className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-blue-deep transition-colors hover:bg-white/90">
              <Icon name="mail" className="size-4" /> Email me
            </a>
            <button type="button" onClick={copy} className={`${chip} font-mono`}>
              {profile.email}
              <Icon name={copied ? "check" : "copy"} className="size-3.5" />
              <span className="sr-only" aria-live="polite">{copied ? "Copied" : "Copy email address"}</span>
            </button>
            {socials.slice(0, 2).map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className={chip}>
                <Icon name={s.icon} className="size-3.5" /> {s.handle}
              </a>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
