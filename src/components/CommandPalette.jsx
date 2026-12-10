import { useEffect, useMemo, useRef, useState } from "react";
import { navLinks, profile, socials } from "../data.js";
import { Icon } from "./Icons.jsx";

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function buildCommands(close) {
  return [
    ...(import.meta.env.VITE_SILENT_VIDEO === "1" ? [] : [{ group: "Actions", label: "Play intro video with sound", icon: "play", run: () => { window.dispatchEvent(new Event("intro:play")); go("top"); } }]),
    { group: "Actions", label: `Copy email (${profile.email})`, icon: "copy", run: () => navigator.clipboard?.writeText(profile.email).catch(() => {}) },
    { group: "Actions", label: "Email me", icon: "mail", run: () => (location.href = `mailto:${profile.email}`) },
    { group: "Actions", label: "Open resume", icon: "file", run: () => window.open(profile.resume, "_blank", "noopener") },
    ...navLinks.map((l) => ({ group: "Go to", label: l.label, icon: "hash", run: () => go(l.id) })),
    { group: "Go to", label: "Contact", icon: "hash", run: () => go("contact") },
    ...socials.map((s) => ({ group: "Elsewhere", label: s.name, hint: s.handle, icon: s.icon, run: () => window.open(s.href, "_blank", "noopener") })),
  ].map((c) => ({ ...c, run: () => { close(); setTimeout(c.run, 10); } }));
}

export default function CommandPalette({ open, onClose }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef(null);
  const commands = useMemo(() => buildCommands(onClose), [onClose]);
  const results = commands.filter((c) => `${c.label} ${c.group} ${c.hint ?? ""}`.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (!open) return;
    setQ("");
    setSel(0);
    const t = setTimeout(() => input.current?.focus(), 20);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => setSel(0), [q]);

  if (!open) return null;

  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((i) => Math.min(i + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((i) => Math.max(i - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); results[sel]?.run(); }
    else if (e.key === "Escape") { e.preventDefault(); onClose(); }
  };

  let lastGroup = null;
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-ink/25 px-4 pt-[14vh] backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Command menu" className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_80px_-20px_rgba(11,23,54,.45)]" onKeyDown={onKey}>
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Icon name="search" className="size-4 text-mute" />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Type a command or search…"
            aria-label="Search commands"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-activedescendant={results[sel] ? `cmd-${sel}` : undefined}
            className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-mute"
          />
          <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] text-mute">esc</kbd>
        </div>
        <ul id="cmd-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-mute">No results for "{q}"</li>}
          {results.map((c, i) => {
            const header = c.group !== lastGroup ? c.group : null;
            lastGroup = c.group;
            return (
              <li key={c.label} role="presentation">
                {header && <p className="px-3 pt-3 pb-1.5 text-xs font-semibold text-mute">{header}</p>}
                <div
                  id={`cmd-${i}`}
                  role="option"
                  aria-selected={i === sel}
                  onMouseMove={() => setSel(i)}
                  onClick={c.run}
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm aria-selected:bg-haze"
                >
                  <Icon name={c.icon} className="size-4 text-ink-2" />
                  <span className="flex-1 truncate">{c.label}</span>
                  {c.hint && <span className="truncate text-xs text-mute">{c.hint}</span>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
