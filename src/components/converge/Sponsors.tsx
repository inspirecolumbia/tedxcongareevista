import { SPONSORS_2026 } from "../../data/sponsors";
import { newTab, SPONSOR_EMAIL } from "./links";
import { PageFrame } from "./PageFrame";
import logo from "../../assets/longlogo-black.webp";
import photo from "../../assets/converge/top-sponsors.webp";

// TED's rules: sponsors get their own page, linked from the menu, and are never
// named on the homepage. Their logos must stay smaller than the event's logo.
export function Sponsors() {
  return (
    <PageFrame
      title="Sponsor our 2027 event"
      text="Sponsors help bring Converge to the stage. Our 2027 sponsors will be thanked here."
      photo={photo}
      alt="The volunteer team lined up on the TEDxCongaree Vista stage"
      action={
        <a className="btn" {...newTab(`mailto:${SPONSOR_EMAIL}`)}>
          Become a sponsor
        </a>
      }
    >
      <section className="sec sponsors">
        <img src={logo} alt="TEDxCongaree Vista" width={2000} height={438} />
        <h2>Thank you to our 2026 sponsors</h2>
        {SPONSORS_2026.map(({ tier, sponsors }) => (
          <div className="tier" key={tier}>
            <h3>{tier}</h3>
            <ul>
              {sponsors.map(({ name, logo, href, zoom }) => {
                const img = <img src={logo} alt={name} loading="lazy" style={zoom ? { transform: `scale(${zoom})` } : undefined} />;
                return <li key={name}>{href ? <a {...newTab(href)}>{img}</a> : img}</li>;
              })}
            </ul>
          </div>
        ))}
      </section>
    </PageFrame>
  );
}
