import { Link } from "react-router-dom";
import { newTab, SPEAKER_APPLICATION_URL } from "./links";
import { PageFrame } from "./PageFrame";
import photo from "../../assets/converge/top-speakers.webp";
import left from "../../assets/events/marquee0396.webp";
import right from "../../assets/converge/speaker-profile.webp";

export function Speakers() {
  return (
    <PageFrame
      title="2027 speakers announced soon"
      text="Meet the lineup here as speakers are announced. Have an idea worth sharing? Applications are open."
      photo={photo}
      alt="A speaker in red glasses talking with a volunteer at the event"
      tall
      action={
        <a className="btn" {...newTab(SPEAKER_APPLICATION_URL)}>
          Apply to speak
        </a>
      }
    >
      <section className="sec split">
        <div>
          <h2>Many ideas, one stage</h2>
          <p className="lede">Our 2027 theme is Converge: people from different places and backgrounds coming together.</p>
          <p>
            <Link to="/#theme">Where the theme comes from</Link>
          </p>
        </div>
        <figure className="meet duo">
          <img src={left} alt="A speaker in a gray suit making a point" width={600} height={600} />
          <img src={right} alt="A speaker in a navy jacket smiling, hands together" width={620} height={620} />
          <figcaption>Photos from our 2026 event</figcaption>
        </figure>
      </section>
    </PageFrame>
  );
}
