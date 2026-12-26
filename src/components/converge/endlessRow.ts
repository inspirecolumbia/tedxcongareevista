/**
 * An endless row is a horizontal scroller holding COPIES identical groups.
 * Moving it by exactly one group's width (a lap) shows the same picture, so
 * the row can always be brought back to the middle without anyone noticing.
 * Four copies are enough for a 4K screen.
 */
export const COPIES = [0, 1, 2, 3];
/** The copy that screen readers and the keyboard use. The rest are hidden. */
export const REAL_COPY = 1;

export function lapOf(row: HTMLElement) {
  const [first, second] = row.children as unknown as HTMLElement[];
  return second.offsetLeft - first.offsetLeft;
}

/** Returns the row to its middle laps once a scroll settles or nears an end. */
export function keepCentred(row: HTMLElement) {
  let idle = 0;
  const centre = () => {
    const lap = lapOf(row);
    if (row.scrollLeft < lap) row.scrollLeft += lap;
    else if (row.scrollLeft >= 2 * lap) row.scrollLeft -= lap;
  };
  const onScroll = () => {
    window.clearTimeout(idle);
    idle = window.setTimeout(centre, 160);
    if (row.scrollLeft < 2 || row.scrollLeft > row.scrollWidth - row.clientWidth - 2) centre();
  };
  row.scrollLeft = lapOf(row);
  row.addEventListener("scroll", onScroll, { passive: true });
  return () => {
    window.clearTimeout(idle);
    row.removeEventListener("scroll", onScroll);
  };
}
