import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { teamMembers } from "../../data/team";
import { newTab, TEAM_APPLICATION_URL } from "./links";
import { prefersReducedMotion } from "./reveal";
import { ScribbleArrow } from "./ScribbleArrow";

const EASE = "cubic-bezier(.3, .3, .2, 1)";

/**
 * The team, one bio open at a time. A bio spans the whole grid under its person's row.
 * The style sheet alone decides what is open or closed. The animations only play on top
 * and end by themselves, so stopping one early can never leave a bio half open.
 */
export function TeamGrid() {
  const [open, setOpen] = useState(-1);
  const list = useRef<HTMLUListElement>(null);
  const frame = useRef(0);

  const toggle = (i: number) => {
    const next = open === i ? -1 : i;
    const buttons = [...list.current!.querySelectorAll("button")];
    const bios = [...list.current!.querySelectorAll<HTMLElement>(".bio")];
    // offsetTop leaves out the scroll reveal, which moves people without changing the layout.
    const row = buttons.map((b) => b.offsetTop);
    let top = row[i];

    // Where everything is right now, which may be halfway through an earlier click.
    const was = bios.map((bio) => {
      const { marginBottom, backgroundColor } = getComputedStyle(bio);
      return {
        shown: bio.offsetHeight > 0,
        height: bio.offsetHeight,
        marginBottom,
        filled: backgroundColor !== "rgba(0, 0, 0, 0)",
        text: [...bio.firstElementChild!.children].map((el) => Number(getComputedStyle(el).opacity)),
      };
    });

    flushSync(() => setOpen(next));

    if (!prefersReducedMotion()) {
      bios.forEach((bio) => bio.getAnimations({ subtree: true }).forEach((a) => a.cancel()));
      const full = (n: number) => (bios[n].firstElementChild as HTMLElement).offsetHeight;
      const duration = next < 0 ? 350 : 500;

      bios.forEach((bio, n) => {
        if (n !== next && !was[n].shown) return;
        const sameRow = next >= 0 && row[n] === row[next];
        // Two bios in one row share one place, so they start and end at the same height.
        const from = was.filter((w, m) => w.shown && row[m] === row[n]).sort((a, b) => b.height - a.height)[0];
        bio.animate(
          {
            visibility: ["visible", "visible"],
            height: [`${from?.height ?? 0}px`, `${sameRow ? full(next) : 0}px`],
            marginBottom: [from?.marginBottom ?? "0px", sameRow ? getComputedStyle(bios[next]).marginBottom : "0px"],
            // Only one of them paints the panel, or it would cover the other's words.
            ...(n !== next && (sameRow || !was[n].filled) && { backgroundColor: ["#0000", "#0000"] }),
          },
          { duration: sameRow ? duration : 350, easing: EASE },
        );
        // Opening: the name, then the bio. Closing: the bio, then the name.
        [...bio.firstElementChild!.children].forEach((el, part) =>
          el.animate(
            { opacity: [was[n].shown ? was[n].text[part] : 0, n === next ? 1 : 0] },
            n === next
              ? { duration: 300, delay: 80 + part * 120, easing: "ease-out", fill: "backwards" }
              : { duration: sameRow ? 140 : 180, delay: sameRow ? 0 : 70 * (1 - part), fill: "backwards" },
          ),
        );
      });
    }

    // A bio closing further up would pull this person away from the pointer, so scroll along with it.
    const until = performance.now() + 600;
    const follow = () => {
      if (!buttons[i].isConnected) return;
      const moved = buttons[i].offsetTop - top;
      top += moved;
      if (moved) window.scrollBy({ top: moved, behavior: "instant" });
      if (performance.now() < until) frame.current = requestAnimationFrame(follow);
    };
    cancelAnimationFrame(frame.current);
    follow();
  };

  return (
    <ul className="people" ref={list}>
      {teamMembers.map(({ name, role, bio, photoUrl, smallPhotoUrl }, i) => {
        const last = name.lastIndexOf(" ") + 1;
        return (
          <li key={name} style={{ "--i": i } as CSSProperties}>
            <button type="button" aria-expanded={open === i} aria-controls={`bio-${i}`} onClick={() => toggle(i)}>
              <img src={smallPhotoUrl ?? photoUrl} alt="" width={600} height={600} loading="lazy" />
              <b>
                {name.slice(0, last)}
                {/* Keeps the arrow on the same line as the last name. */}
                <span>
                  {name.slice(last)}
                  <svg viewBox="0 0 16 20" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M8 2V17" />
                    <path d="M2 11Q6 13 8 17Q10 13 14 11" />
                  </svg>
                </span>
              </b>
              <span>{role}</span>
            </button>
            <div className={open === i ? "bio open" : "bio"} id={`bio-${i}`} aria-hidden={open !== i}>
              <div>
                <div>
                  <h3>{name}</h3>
                  <p>{role}</p>
                </div>
                <div>
                  {bio.split("\n").map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </div>
            </div>
          </li>
        );
      })}
      {/* The twelfth place, so that every row is full at two, three, four and six across. */}
      <li style={{ "--i": teamMembers.length } as CSSProperties}>
        <a className="join" {...newTab(TEAM_APPLICATION_URL)}>
          <b>Join the team</b>
          <span>Year-round roles in marketing, production, finance, web and more.</span>
          <ScribbleArrow />
        </a>
      </li>
    </ul>
  );
}
