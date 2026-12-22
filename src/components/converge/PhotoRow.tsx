import { useEffect, useRef } from "react";
import { eventPhotos } from "../../data/eventPhotos";
import { COPIES, REAL_COPY, keepCentred, lapOf } from "./endlessRow";
import { prefersReducedMotion } from "./reveal";

/** Drift speed, in pixels per millisecond. */
const DRIFT = 0.037;
const MAX_THROW = 3;

// Every fifth photo is large, with four small ones beside it. Leave one photo
// out when the last group would otherwise end in a half-empty column.
const spare = eventPhotos.length % 5;
const photos = spare === 2 || spare === 4 ? eventPhotos.slice(0, -1) : eventPhotos;

/**
 * Photos that drift by themselves. A mouse can grab and throw the row. Touch,
 * wheel and keys use the browser's own scrolling while the drift waits.
 */
export function PhotoRow({ playing }: { playing: boolean }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const playingRef = useRef(playing);
  playingRef.current = playing;

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const release = keepCentred(row);
    const events = new AbortController();
    const { signal } = events;
    const still = prefersReducedMotion();

    let position = row.scrollLeft;
    let speed = 0;
    let dragging = false;
    let pointerX = 0;
    let movedAt = 0;
    let waitUntil = 0;
    let visible = false;
    let last = 0;
    let request = 0;

    const wrap = (value: number) => {
      const lap = lapOf(row);
      return lap + ((((value - lap) % lap) + lap) % lap);
    };

    for (const name of ["touchstart", "touchmove", "wheel", "keydown"] as const) {
      row.addEventListener(name, () => (waitUntil = performance.now() + 1200), { passive: true, signal });
    }
    row.addEventListener(
      "scroll",
      () => {
        const now = performance.now();
        if (now < waitUntil) waitUntil = Math.max(waitUntil, now + 400);
      },
      { passive: true, signal },
    );

    row.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        dragging = true;
        waitUntil = 0;
        speed = 0;
        position = wrap(row.scrollLeft);
        pointerX = e.clientX;
        movedAt = e.timeStamp;
        row.setPointerCapture(e.pointerId);
        row.classList.add("grab");
      },
      { signal },
    );
    row.addEventListener(
      "pointermove",
      (e) => {
        if (!dragging) return;
        const distance = pointerX - e.clientX;
        speed = speed * 0.6 + (distance / Math.max(1, e.timeStamp - movedAt)) * 0.4;
        pointerX = e.clientX;
        movedAt = e.timeStamp;
        position = wrap(position + distance);
        row.scrollLeft = position;
      },
      { signal },
    );
    const drop = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      row.classList.remove("grab");
      // Held still before letting go: there is nothing to throw.
      if (still || e.timeStamp - movedAt > 90) speed = 0;
      speed = Math.max(-MAX_THROW, Math.min(MAX_THROW, speed));
    };
    for (const name of ["pointerup", "pointercancel", "lostpointercapture"] as const) {
      row.addEventListener(name, drop, { signal });
    }

    const frame = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      if (!visible) return;
      if (now < waitUntil) {
        position = row.scrollLeft;
        speed = 0;
      } else if (!dragging) {
        // A throw eases back into the drift instead of stopping dead.
        const target = !still && playingRef.current && !row.matches(":focus-visible") ? DRIFT : 0;
        speed = target + (speed - target) * Math.exp(-dt / 420);
        if (Math.abs(speed) > 0.002) {
          position = wrap(position + speed * dt);
          row.scrollLeft = position;
        }
      }
      request = requestAnimationFrame(frame);
    };
    const inView = new IntersectionObserver((entries) => {
      const was = visible;
      visible = entries[entries.length - 1].isIntersecting;
      if (visible && !was) {
        last = performance.now();
        position = wrap(row.scrollLeft);
        cancelAnimationFrame(request);
        request = requestAnimationFrame(frame);
      }
    });
    inView.observe(row);

    return () => {
      cancelAnimationFrame(request);
      inView.disconnect();
      events.abort();
      release();
    };
  }, []);

  if (photos.length === 0) return null;

  return (
    <>
      <div className="bar">
        <h3>In the room</h3>
      </div>
      <div className="mq photo-row" ref={rowRef} tabIndex={0} role="region" aria-label="Photos from last year's event">
        {COPIES.map((copy) => (
          <div className="set photos" key={copy} aria-hidden={copy !== REAL_COPY}>
            {photos.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={copy === REAL_COPY ? photo.alt : ""}
                loading="lazy"
                draggable={false}
              />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
