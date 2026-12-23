import { Link } from "react-router-dom";
import { newTab, TEAM_APPLICATION_URL } from "./links";
import { PageFrame } from "./PageFrame";
import photo from "../../assets/converge/top-about.webp";
import volunteer from "../../assets/events/marquee1249.webp";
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
      <section className="sec mist split">
        <div>
          <h2>Run by volunteers</h2>
          <p className="lede">
            TEDxCongaree Vista is operated by Inspire Columbia, a South Carolina 501(c)(3) nonprofit where everyone is a
            volunteer.
          </p>
          <p>
            <a {...newTab(TEAM_APPLICATION_URL)}>Join the team</a>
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
    </PageFrame>
  );
}
