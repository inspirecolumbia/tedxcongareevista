import { Link } from "react-router-dom";
import { newTab, TEAM_EMAIL, VOLUNTEER_FORM_URL } from "./links";
import { PageFrame } from "./PageFrame";
import { TeamGrid } from "./TeamGrid";
import photo from "../../assets/converge/top-about.webp";
import volunteer from "../../assets/events/marquee1249.webp";
import backstage from "../../assets/events/marquee1549.webp";
import left from "../../assets/events/marquee0246.webp";
import right from "../../assets/events/marquee1145.webp";

export function About() {
  return (
    <PageFrame
      title="About us"
      text="TEDxCongaree Vista is a volunteer-run event that brings our community together to share ideas worth spreading."
      photo={photo}
      alt="The organizing team applauding on stage"
      tall
    >
      <section className="sec split">
        <figure className="meet swap">
          <img src={left} alt="Two guests in suits joking over a name badge" width={600} height={600} />
          <img src={right} alt="Two guests laughing together between talks" width={600} height={600} />
          <figcaption>Photos from our 2026 event</figcaption>
        </figure>
        <div>
          <h2>What we're here for</h2>
          <p className="lede">
            We bring together thinkers from many fields, and make room for real conversation between speakers, the
            audience and neighbors.
          </p>
        </div>
        <div>
          <p>
            Our name comes from the Congaree Vista, at the cultural and geographic heart of Columbia, South Carolina.
            The ideas are local, and we want their impact to last.
          </p>
          <p>
            Our 2027 theme is Converge. <Link to="/#theme">See where it comes from</Link>
          </p>
        </div>
      </section>
      <section className="sec team">
        <h2>Our organizing team</h2>
        <TeamGrid />
      </section>
      <section className="sec mist split flip">
        <div>
          <h2>Run by volunteers</h2>
          <p className="lede">
            TEDxCongaree Vista is operated by Inspire Columbia, a South Carolina 501(c)(3) nonprofit where everyone is a
            volunteer.
          </p>
          <p>
            Funds raised through sponsorships and ticket sales stay in the local community. They help cover printing,
            signage, audio/visual needs, food and venue expenses.
          </p>
        </div>
        <figure>
          <img
            src={volunteer}
            alt="A smiling volunteer in an event T-shirt, with a guest holding up a microphone"
            width={600}
            height={450}
            loading="lazy"
          />
          <figcaption>Photo from our 2026 event</figcaption>
        </figure>
      </section>
      <section className="top day">
        <img src={backstage} alt="A crew member with a headset, lit by the screens backstage" width={600} height={600} loading="lazy" />
        <div>
          <h2>Join us as a Volunteer or Emcee</h2>
          <p>
            We are looking for additional volunteers and emcees to join our team for the day of the event! If you are
            interested in either of these, please fill out this form.
          </p>
          <a className="btn" {...newTab(VOLUNTEER_FORM_URL)}>
            Volunteer / Emcee Form
          </a>
          <p className="ask">
            Questions? <a href={`mailto:${TEAM_EMAIL}`}>{TEAM_EMAIL}</a>
          </p>
        </div>
        <small>Photo from our 2026 event</small>
      </section>
    </PageFrame>
  );
}
