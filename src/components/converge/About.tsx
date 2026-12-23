import { Link } from "react-router-dom";
import { newTab, TEAM_APPLICATION_URL } from "./links";
import { PageFrame } from "./PageFrame";
import { WhyConverge } from "./WhyConverge";
import photo from "../../assets/converge/top-about.webp";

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
        <h2>What we're here for</h2>
        <div>
          <p className="lede">
            Our name comes from the Congaree Vista, at the cultural and geographic heart of Columbia, South Carolina.
          </p>
          <p>
            We bring together thinkers from many fields, and make room for real conversation between speakers, the
            audience and neighbors. The ideas are local, and we want their impact to last.
          </p>
          <p>TEDxCongaree Vista is not TEDxColumbia, which is a separate event that we also host.</p>
          <p>
            <Link to="/about-ted">What TEDx means</Link>
          </p>
        </div>
      </section>
      <section className="sec mist split">
        <h2>Run by volunteers</h2>
        <div>
          <p className="lede">
            TEDxCongaree Vista is operated by Inspire Columbia, a South Carolina 501(c)(3) nonprofit where everyone is a
            volunteer.
          </p>
          <p>
            <a {...newTab(TEAM_APPLICATION_URL)}>Join the team</a>
          </p>
        </div>
      </section>
    </PageFrame>
  );
}
