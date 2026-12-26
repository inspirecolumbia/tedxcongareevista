import { useEffect, useRef } from "react";
import { allSpeakers } from "../../data/sessions";
import { TalkTile, useTalkPlayer } from "../VideoMarquee";
import { COPIES, REAL_COPY, keepCentred, lapOf } from "./endlessRow";
import { prefersReducedMotion } from "./reveal";

/** The talks hold still. The arrows move them by as many whole tiles as fit. */
export function TalkRow() {
  const rowRef = useRef<HTMLDivElement>(null);
  const { openTalk, player } = useTalkPlayer();

  useEffect(() => keepCentred(rowRef.current!), []);

  const move = (direction: 1 | -1) => {
    const row = rowRef.current!;
    const lap = lapOf(row);
    const tile = lap / allSpeakers.length;
    const gutter = parseFloat(getComputedStyle(row).paddingLeft);
    const fits = Math.max(1, Math.floor((row.clientWidth - 2 * gutter + 20) / tile));
    if (direction < 0 && row.scrollLeft < lap) row.scrollLeft += lap;
    if (direction > 0 && row.scrollLeft >= 2 * lap) row.scrollLeft -= lap;
    row.scrollBy({ left: direction * tile * fits, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="bar">
        <h3>Watch the talks</h3>
        <p>
          <button type="button" onClick={() => move(-1)} aria-label="Previous talks">
            ←
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next talks">
            →
          </button>
        </p>
      </div>
      <div className="talks" role="region" aria-label="Last year's talks">
        <div className="mq-viewport" ref={rowRef}>
          {COPIES.map((copy) => (
            <div className="mq-track" key={copy} aria-hidden={copy !== REAL_COPY}>
              {allSpeakers.map((speaker, i) => (
                <TalkTile
                  key={speaker.name}
                  speaker={speaker}
                  onOpen={() => openTalk(i)}
                  tabIndex={copy === REAL_COPY ? undefined : -1}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      {player}
    </>
  );
}
