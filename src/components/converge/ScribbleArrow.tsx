// Straight for the first stretch, then two loops and a wobble.
const LINE =
  "M6 38L60 38C92 38 124 8 104 6C82 4 84 62 118 62C150 62 182 10 160 8C138 6 142 56 168 58C194 60 196 34 214 34C224 34 230 38 244 38";

/**
 * Rests as a plain arrow and unravels into a long scribble when the link around
 * it is hovered. The head rides the end of the line. See converge.css.
 */
export function ScribbleArrow() {
  return (
    <svg className="scribble" viewBox="0 -6 272 88" fill="none" stroke="currentColor" aria-hidden="true">
      <g strokeLinecap="round" strokeLinejoin="round">
        <path className="line" d={LINE} pathLength={100} />
        <path className="head" d="M-12-10Q-6-4 0 0Q-6 4-12 10" style={{ offsetPath: `path("${LINE}")` }} />
      </g>
    </svg>
  );
}
