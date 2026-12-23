import type { ReactNode } from "react";
import broad from "../../assets/converge/river-broad.webp";
import saluda from "../../assets/converge/river-saluda.webp";

// The middle of each river, from its source side to where it leaves the picture.
// A stroke along it uncovers the river, so the water seems to run in.
const RIVERS = [
  { id: "saluda", src: saluda, path: "M-60 250C70 150 150 330 270 290C380 255 410 378 505 415C645 470 702 564 862 644" },
  { id: "broad", src: broad, path: "M470 -60C380 50 530 110 456 205C420 262 462 300 540 330C680 385 740 480 900 560" },
];

const water = RIVERS.map(({ id, src, path }) => (
  <g key={id}>
    <mask id={`river-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="620">
      <path d={path} pathLength={1} />
    </mask>
    {/* A little oversize, to push the soft edge of the picture out of view. */}
    <image href={src} x="-6" y="-5" width="812" height="630" mask={`url(#river-${id})`} />
  </g>
));

/** The theme, drawn as the place it is named after: the Broad from the north, the Saluda from the west. */
export function WhyConverge() {
  return (
    <section className="rivers">
      <div className="txt">
        <h2>Why Converge</h2>
        <p className="lede">In Columbia, the Broad and Saluda rivers meet and become the Congaree.</p>
        <p>
          Our 2027 theme takes after those three rivers. Converge is about people from different places and backgrounds
          coming together and moving forward as one.
        </p>
      </div>
      <svg
        viewBox="0 0 800 620"
        preserveAspectRatio="xMaxYMid slice"
        role="img"
        aria-label="Map of the Broad River in silver and the Saluda River in red, meeting to become the Congaree River"
      >
        {water}
        <text x="560" y="130">Broad</text>
        <text x="364" y="222" textAnchor="end">Saluda</text>
        <text x="566" y="552" textAnchor="end">
          Congaree
        </text>
      </svg>
    </section>
  );
}

type RiverStripProps = {
  title: string;
  /** Runs the rivers across the whole band, behind the text. */
  wide?: boolean;
  children: ReactNode;
};

/** A shorter band for pages that only touch on the theme: a line of text beside the meeting point. */
export function RiverStrip({ title, wide = false, children }: RiverStripProps) {
  return (
    <section className={wide ? "rivers strip wide" : "rivers strip"}>
      <div className="txt">
        <h2>{title}</h2>
        {children}
      </div>
      <svg viewBox={wide ? "100 215 700 280" : "0 130 800 390"} preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        {water}
      </svg>
    </section>
  );
}
