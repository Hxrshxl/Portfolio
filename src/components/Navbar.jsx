import { useEffect, useState } from "react";
import { navLinks, profile } from "../data.js";
import { useActiveSection } from "../hooks/useActiveSection.js";
import { Icon } from "./Icons.jsx";

const ids = navLinks.map((l) => l.id);
const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

export function Monogram({ className = "" }) {
  return (
    <span className={`inline-flex items-baseline font-extrabold tracking-tight ${className}`}>
      {profile.monogram}
      <span className="text-blue">.</span>
    </span>
  );
}

export default function Navbar({ onOpenPalette }) {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4">
      <nav
        aria-label="Main"
        className={`pointer-events-auto flex h-14 w-full max-w-3xl items-center gap-2 rounded-full border pr-2 pl-5 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-line bg-white/80 shadow-[0_10px_30px_-12px_rgba(11,23,54,.25)] backdrop-blur-xl" : "border-white/60 bg-white/55 backdrop-blur-md"
        }`}
      >
        <a href="#top" aria-label="Home" className="mr-auto text-xl sm:mr-4">
          <Monogram />
        </a>
        <ul className="mr-auto hidden items-center gap-0.5 text-sm font-medium md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className="rounded-full px-3.5 py-2 text-ink-2 transition-colors hover:text-ink aria-[current=true]:bg-haze aria-[current=true]:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onOpenPalette}
          aria-label="Open command menu"
          className="flex h-10 items-center gap-2 rounded-full px-3 text-sm text-mute ring-1 ring-line transition-colors hover:bg-white hover:text-ink"
        >
          <Icon name="search" className="size-4" />
          <kbd className="hidden font-mono text-xs sm:inline">{isMac ? "⌘" : "Ctrl"} K</kbd>
        </button>
        <a href="#contact" className="flex h-10 items-center rounded-full bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-ink/85">
          Let's talk
        </a>
      </nav>
    </header>
  );
}
