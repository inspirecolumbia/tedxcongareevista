import silver from "../../assets/converge/water.webp";
import red from "../../assets/converge/water-red.webp";

// The two rivers as they lie on the map: the Broad from the north, the Saluda from
// the west. Past the meeting point they run side by side as the Congaree.
const BROAD = "M500 -60C410 70 590 130 512 240C468 306 510 352 590 384C710 430 750 520 900 602";
const SALUDA = "M-60 290C70 190 160 370 286 322C392 282 428 408 532 460C652 506 692 596 842 678";

/** The theme, drawn as the place it is named after. */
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
        <defs>
          <linearGradient id="river-fade">
            <stop offset=".1" stopColor="#000" />
            <stop offset=".36" stopColor="#fff" />
          </linearGradient>
          <mask id="river-broad" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="620">
            <path d={BROAD} pathLength={1} />
          </mask>
          <mask id="river-saluda" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="620">
            <path d={SALUDA} pathLength={1} stroke="url(#river-fade)" />
          </mask>
        </defs>
        <g mask="url(#river-saluda)">
          <rect width="800" height="620" fill="#7d0016" />
          <image href={red} x="-260" width="1800" height="1200" />
        </g>
        <g mask="url(#river-broad)">
          <rect width="800" height="620" fill="#454247" />
          <image href={silver} x="-420" width="1800" height="1200" />
        </g>
        <text x="622" y="204">Broad</text>
        <text x="262" y="250">Saluda</text>
        <text x="530" y="588" textAnchor="end">
          Congaree
        </text>
      </svg>
    </section>
  );
}
