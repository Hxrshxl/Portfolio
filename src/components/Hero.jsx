import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "../data.js";
import { Reveal } from "../hooks/useReveal.jsx";
import { Icon } from "./Icons.jsx";
import { Button, Container, Em } from "./ui.jsx";

/**
 * Intro video. It tries to start with sound at full volume. Browsers only allow
 * that after the visitor has interacted with the page, so when it is blocked the
 * video plays muted and the first click, tap or key press anywhere turns sound on.
 */
// Set VITE_SILENT_VIDEO=1 at build time to ship a preview without the soundtrack.
const SILENT = import.meta.env.VITE_SILENT_VIDEO === "1";

function IntroVideo() {
  const v = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);
  const userPaused = useRef(false);
  const visible = useRef(true);

  const playWithSound = useCallback(() => {
    const el = v.current;
    if (!el) return;
    el.muted = false;
    el.volume = 1;
    userPaused.current = false;
    el.play().then(
      () => setMuted(false),
      () => {
        el.muted = true;
        setMuted(true);
        el.play().catch(() => {});
      }
    );
  }, []);

  // Start: with sound if the browser allows it, otherwise muted.
  useEffect(() => {
    if (SILENT) {
      v.current.muted = true;
      v.current.play().catch(() => {});
    } else playWithSound();
  }, [playWithSound]);

  // First interaction anywhere on the page turns the sound on.
  useEffect(() => {
    if (!muted || SILENT) return;
    const unlock = (e) => {
      if (e.target.closest?.("[data-video-controls]")) return;
      if (visible.current && !userPaused.current) playWithSound();
      cleanup();
    };
    const evts = ["pointerdown", "keydown", "touchstart"];
    const cleanup = () => evts.forEach((t) => window.removeEventListener(t, unlock, true));
    evts.forEach((t) => window.addEventListener(t, unlock, { capture: true, passive: true }));
    return cleanup;
  }, [muted, playWithSound]);

  // Pause when scrolled away, resume when back.
  useEffect(() => {
    const el = v.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.intersectionRatio > 0.35;
        if (!visible.current) el.pause();
        else if (!userPaused.current) el.play().catch(() => {});
      },
      { threshold: [0, 0.35, 1] }
    );
    io.observe(el);
    const onCmd = () => playWithSound();
    window.addEventListener("intro:play", onCmd);
    return () => {
      io.disconnect();
      window.removeEventListener("intro:play", onCmd);
    };
  }, [playWithSound]);

  const toggle = () => {
    const el = v.current;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => {});
    } else {
      userPaused.current = true;
      el.pause();
    }
  };
  const toggleMute = () => {
    const el = v.current;
    if (el.muted) playWithSound();
    else {
      el.muted = true;
      setMuted(true);
    }
  };
  const restart = () => {
    v.current.currentTime = 0;
    playWithSound();
  };
  const seek = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    v.current.currentTime = ((e.clientX - r.left) / r.width) * v.current.duration;
  };

  const ctl = "grid size-8 sm:size-10 place-items-center rounded-full bg-white/90 text-ink shadow-sm ring-1 ring-line backdrop-blur transition hover:bg-white";

  return (
    <div className="group relative overflow-hidden rounded-[22px] bg-haze shadow-[0_40px_100px_-30px_rgba(22,56,184,.45)] ring-1 ring-line sm:rounded-[28px]">
      <video
        ref={v}
        src={SILENT ? profile.video.replace(".mp4", "-silent.mp4") : profile.video}
        playsInline
        loop
        preload="auto"
        aria-label={`Intro video: ${profile.name}, ${profile.role}`}
        className="block aspect-video w-full object-cover"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
        onError={() => setFailed(true)}
      />

      {failed && (
        <div className="absolute inset-0 grid place-items-center bg-aura p-6 text-center">
          <p className="max-w-sm text-lg font-semibold">Intro video unavailable.</p>
        </div>
      )}

      {/* Big "tap for sound" prompt while muted */}
      {muted && !failed && !SILENT && (
        <button
          type="button"
          data-video-controls
          onClick={playWithSound}
          className="absolute top-2.5 left-2.5 flex items-center gap-2 rounded-full bg-ink/90 py-1.5 pr-3 pl-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur transition hover:bg-ink sm:top-6 sm:left-6 sm:gap-2.5 sm:py-2 sm:pr-4 sm:pl-2 sm:text-sm"
        >
          <span className="relative grid size-6 place-items-center rounded-full bg-blue sm:size-8">
            <span className="absolute inset-0 rounded-full bg-blue [animation:pulse-ring_1.6s_ease-out_infinite]" aria-hidden="true" />
            <Icon name="volume" className="relative size-3.5 sm:size-4" />
          </span>
          Tap for sound
        </button>
      )}

      <div data-video-controls className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 p-2.5 sm:gap-2 sm:p-5">
        <button type="button" onClick={toggle} className={ctl} aria-label={playing ? "Pause video" : "Play video"}>
          <Icon name={playing ? "pause" : "play"} className="size-4" />
        </button>
        <button type="button" onClick={toggleMute} className={`${ctl} ${SILENT ? "hidden" : ""}`} aria-label={muted ? "Turn sound on" : "Mute"}>
          <Icon name={muted ? "mute" : "volume"} className="size-4" />
        </button>
        <button type="button" onClick={restart} className={`${ctl} hidden sm:grid`} aria-label="Restart video">
          <Icon name="restart" className="size-4" />
        </button>
        <div
          className="relative ml-1 h-1.5 flex-1 cursor-pointer rounded-full bg-white/70 ring-1 ring-line"
          onClick={seek}
          role="slider"
          aria-label="Video progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") v.current.currentTime += 5;
            if (e.key === "ArrowLeft") v.current.currentTime -= 5;
          }}
        >
          <div className="absolute inset-y-0 left-0 rounded-full bg-blue" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="bg-aura relative pt-24 pb-16 sm:pt-28 sm:pb-24">
      <Container className="max-w-7xl">
        <Reveal>
          <IntroVideo />
        </Reveal>

        <div className="mt-10 grid items-end gap-8 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_auto]">
          <Reveal delay={100}>
            <p className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-ink-2">
              <span className="inline-flex items-center gap-2">
                <span className="size-2 rounded-full bg-go" aria-hidden="true" />
                {profile.role} at {profile.company}
              </span>
              <span className="text-mute">· {profile.location} · {profile.relocation}</span>
            </p>
            <h1 className="max-w-4xl text-[2.6rem] leading-[1.02] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
              Give me a <span className="text-stop">messy idea</span>, I'll give you <Em className="text-go">something that works.</Em>
            </h1>
          </Reveal>
          <Reveal delay={200} className="flex flex-wrap gap-3">
            <Button variant="blue" href="#now">
              See what I'm building <Icon name="arrowRight" />
            </Button>
            <Button variant="ghost" href={profile.resume} target="_blank" rel="noreferrer">
              <Icon name="file" /> Resume
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
