import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import Hero from "./components/Hero.jsx";
import Impact from "./components/Impact.jsx";
import Now from "./components/Now.jsx";
import Changelog from "./components/Changelog.jsx";
import CodePatterns from "./components/CodePatterns.jsx";
import Projects from "./components/Projects.jsx";
import Toolbox from "./components/Toolbox.jsx";
import Experiments from "./components/Experiments.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { profile } from "./data.js";

export default function App() {
  const [palette, setPalette] = useState(false);
  const close = useCallback(() => setPalette(false), []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    console.log(`%c ${profile.name} · press ⌘K / Ctrl+K `, "background:#2453e6;color:#fff;font-weight:700;padding:8px 12px;border-radius:999px");
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Navbar onOpenPalette={() => setPalette(true)} />
      <CommandPalette open={palette} onClose={close} />
      <main>
        <Hero />
        <Now />
        <Impact />
        <Changelog />
        <CodePatterns />
        <Projects />
        <Toolbox />
        <Experiments />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
