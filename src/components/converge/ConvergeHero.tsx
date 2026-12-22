import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Pause, Play, RotateCw } from "lucide-react";
import { createWater, type Water } from "./water";
import { TicketAlertsLink } from "./TicketAlertsLink";
import { prefersReducedMotion } from "./reveal";
import water from "../../assets/converge/water.webp";
import wordmark from "../../assets/converge/wordmark.webp";
import blurLeft from "../../assets/converge/blur-left.webp";
import blurRight from "../../assets/converge/blur-right.webp";

// The wordmark cut into its eight letters, for the opening only.
const LETTERS = Object.entries(
  import.meta.glob<string>("../../assets/converge/letter-*.webp", { eager: true, import: "default" }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);

const SKIP_EVENTS = ["wheel", "keydown", "pointerdown", "touchmove"] as const;
/** If the opening's files take longer than this, show the finished hero. */
const LOAD_LIMIT_MS = 1500;
/** The longest to wait, once loaded, for the browser to catch up. */
const SETTLE_LIMIT_MS = 700;
const OPENING_MS = 3300;
/** Matches the fade to black in converge.css. */
const FADE_MS = 250;

// Lasts until the page is reloaded, so coming back from another page of the site
// skips the opening and a reload plays it again.
let openingPlayed = false;

/**
 * Resolves after ten smooth frames in a row, or after SETTLE_LIMIT_MS. Loading
 * leaves the browser busy for a moment, which would show as a stutter.
 */
function settled() {
  return new Promise<void>((resolve) => {
    const start = performance.now();
    let last = start;
    let smooth = 0;
    const check = (now: number) => {
      smooth = now - last < 25 ? smooth + 1 : 0;
      last = now;
      if (smooth >= 10 || now - start > SETTLE_LIMIT_MS) resolve();
      else requestAnimationFrame(check);
    };
    requestAnimationFrame(check);
  });
}

/** Whole days from today to April 17, 2027, in the visitor's time zone. */
function daysUntilEvent() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((new Date(2027, 3, 17).getTime() - today.getTime()) / 86_400_000);
}

function countdown(days: number) {
  if (days < 0) return null;
  if (days === 0) return "TEDxCongaree Vista is today";
  return `${days} ${days === 1 ? "day" : "days"} until TEDxCongaree Vista`;
}

type ConvergeHeroProps = {
  playing: boolean;
  onPlayingChange: (playing: boolean) => void;
};

export function ConvergeHero({ playing, onPlayingChange }: ConvergeHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const waterRef = useRef<Water | null>(null);
  // "pre" while the opening's files load, then "open".
  const [phase, setPhase] = useState<"pre" | "open" | "done">(() =>
    prefersReducedMotion() || openingPlayed ? "done" : "pre",
  );
  // Goes up by one for every showing of the opening. Zero means none yet.
  const [showing, setShowing] = useState(phase === "pre" ? 1 : 0);
  const opensFirst = useRef(showing > 0).current;

  useEffect(() => {
    const sea = createWater(canvasRef.current!, water, opensFirst);
    waterRef.current = sea;
    return () => sea.destroy();
  }, [opensFirst]);

  useEffect(() => {
    if (showing === 0) return;
    const sea = waterRef.current!;
    let over = false;
    let timer = 0;
    const listeners = new AbortController();
    const finish = () => {
      over = true;
      window.clearTimeout(timer);
      listeners.abort();
      openingPlayed = true;
      sea.finish();
      setPhase("done");
    };
    for (const name of SKIP_EVENTS) {
      window.addEventListener(name, finish, { passive: true, signal: listeners.signal });
    }
    const letters = [...titleRef.current!.querySelectorAll("img")];
    // On a replay, let the finished hero fade to black first.
    const faded = new Promise((resolve) => window.setTimeout(resolve, showing > 1 || !opensFirst ? FADE_MS : 0));
    const loaded = Promise.all([faded, sea.ready, document.fonts.ready, ...letters.map((img) => img.decode().catch(() => {}))]);
    const late = new Promise<"late">((resolve) => window.setTimeout(() => resolve("late"), LOAD_LIMIT_MS));
    Promise.race([loaded, late]).then(async (result) => {
      if (over) return;
      if (result === "late") return finish();
      // The water is already drawing behind the black, so this warms it up too.
      await settled();
      if (over) return;
      setPhase("open");
      timer = window.setTimeout(finish, OPENING_MS);
    });
    return () => {
      over = true;
      window.clearTimeout(timer);
      listeners.abort();
    };
  }, [showing, opensFirst]);

  // Before the first frame of the opening, hand the water the letters' own clock
  // and the place where the ribbon closes, which is where the ripple starts.
  useLayoutEffect(() => {
    if (phase !== "open") return;
    const hero = heroRef.current!.getBoundingClientRect();
    const title = titleRef.current!.getBoundingClientRect();
    const letters = titleRef.current!.querySelector(".w0")!.getAnimations()[0];
    waterRef.current!.begin(
      (title.left + title.width * 0.405 - hero.left) / hero.width,
      1 - (title.top + title.height / 2 - hero.top) / hero.height,
      // No start time yet means the browser has not shown the first frame.
      () => (letters?.startTime == null ? 0 : Number(document.timeline.currentTime) - Number(letters.startTime)) / 1000,
    );
  }, [phase]);

  useEffect(() => waterRef.current?.setPlaying(playing), [playing]);

  const replay = () => {
    window.scrollTo({ top: 0 });
    onPlayingChange(true);
    setPhase("pre");
    setShowing((n) => n + 1);
  };

  const count = countdown(daysUntilEvent());

  return (
    <section className={`hero ${phase === "done" ? "" : phase}`} ref={heroRef}>
      <div className="still" aria-hidden="true" />
      <canvas className="sea" ref={canvasRef} aria-hidden="true" />
      <div className="lead">
        <h1 ref={titleRef}>
          <img src={wordmark} alt="Converge: TEDxCongaree Vista 2027" width={2624} height={276} />
          {phase !== "done" && (
            <span className="wm" aria-hidden="true">
              <img className="wr" src={blurRight} alt="" />
              <img className="wl" src={blurLeft} alt="" />
              {LETTERS.map((src, i) => (
                <img key={src} className={`w${i}`} src={src} alt="" />
              ))}
            </span>
          )}
        </h1>
        <p className="what">A day of live TEDx talks in Columbia, South Carolina</p>
        <p className="when">Saturday, April 17, 2027</p>
        <div className="acts">
          <TicketAlertsLink className="btn" />
        </div>
        {count && (
          <p className="count">
            <b>{count}</b>
          </p>
        )}
      </div>
      <div className="controls">
        <button
          type="button"
          onClick={() => onPlayingChange(!playing)}
          aria-label={playing ? "Pause background motion" : "Play background motion"}
        >
          {playing ? (
            <Pause size={20} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          ) : (
            <Play size={20} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          )}
        </button>
        <button type="button" className="replay" onClick={replay} aria-label="Replay opening animation">
          <RotateCw size={20} strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
