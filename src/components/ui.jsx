import { Reveal } from "../hooks/useReveal.jsx";
import { logoClass } from "../data.js";

export function Container({ className = "", children }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

const base =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap transition-[background-color,box-shadow,transform,color] active:scale-[0.98]";
const variants = {
  primary: "bg-ink text-white hover:bg-ink/85 shadow-[0_8px_20px_-8px_rgba(11,23,54,.5)]",
  blue: "bg-blue text-white hover:bg-blue-deep shadow-[0_8px_20px_-8px_rgba(36,83,230,.7)]",
  ghost: "bg-white/70 text-ink ring-1 ring-line hover:bg-white backdrop-blur",
};

export function Button({ variant = "primary", className = "", children, ...rest }) {
  const Tag = rest.href ? "a" : "button";
  return (
    <Tag className={`${base} ${variants[variant]} ${className}`} {...(Tag === "button" ? { type: "button" } : {})} {...rest}>
      {children}
    </Tag>
  );
}

/** Italic serif accent, as in the video ("my toolbox.") */
export function Em({ children, className = "text-blue" }) {
  return <em className={`font-serif font-normal italic tracking-normal ${className}`}>{children}</em>;
}

export function Heading({ eyebrow, children, sub, className = "" }) {
  return (
    <Reveal className={`max-w-3xl ${className}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="text-[2rem] leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl">{children}</h2>
      {sub && <p className="mt-5 max-w-2xl text-lg text-pretty text-ink-2">{sub}</p>}
    </Reveal>
  );
}

/** A tool logo, or a lettermark when there is no logo file. */
export function Logo({ item, className = "size-5" }) {
  if (item.icon) return <img src={item.icon} alt="" className={`${className} object-contain ${logoClass(item.tone)}`} loading="lazy" />;
  const letters = (item.name.match(/[A-Z]/g) || [item.name[0].toUpperCase()]).join("").slice(0, 3);
  return (
    <span aria-hidden="true" className={`${className} grid place-items-center rounded-[5px] bg-ink font-mono text-[8px] leading-none font-medium text-white`}>
      {letters}
    </span>
  );
}
