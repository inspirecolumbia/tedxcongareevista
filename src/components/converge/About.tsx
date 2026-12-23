import { Link } from "react-router-dom";
import { newTab, TEAM_APPLICATION_URL } from "./links";
import { PageFrame } from "./PageFrame";
import { WhyConverge } from "./WhyConverge";
import photo from "../../assets/converge/top-about.webp";
import volunteers from "../../assets/events/marquee1055.webp";

export function About() {
  return (
    <PageFrame
      title="About us"
      text="TEDxCongaree Vista is a volunteer-run event that brings our community together to share ideas worth spreading."
      photo={photo}
      alt="The organizing team applauding on stage"
    >
      <WhyConverge />
      <section className="sec split">
        <div>
          <h2>What we're here for</h2>
          <p className="lede">
            We bring together thinkers from many fields, and make room for real conversation between speakers, the
            audience and neighbors.
          </p>
        </div>
        <div>
          <p>The ideas are local, and we want their impact to last.</p>
          <p>
            Our name comes from the Congaree Vista, at the cultural and geographic heart of Columbia, South Carolina.
          </p>
          <p>
            <Link to="/about-ted">What TEDx means</Link>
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
            src={volunteers}
            alt="Two volunteers in event T-shirts and staff badges, smiling"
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
