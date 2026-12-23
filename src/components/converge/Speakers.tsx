import { Link } from "react-router-dom";
import { newTab, SPEAKER_APPLICATION_URL } from "./links";
import { PageFrame } from "./PageFrame";
import { RiverStrip } from "./WhyConverge";
import photo from "../../assets/converge/top-speakers.webp";

export function Speakers() {
  return (
    <PageFrame
      title="2027 speakers announced soon"
      text="Meet the lineup here as speakers are announced. Have an idea worth sharing? Applications are open."
      photo={photo}
      alt="A speaker in red glasses talking with a volunteer at the event"
      fade="42%"
      action={
        <a className="btn" {...newTab(SPEAKER_APPLICATION_URL)}>
          Apply to speak
        </a>
      }
    >
      <RiverStrip title="Many ideas, one stage">
        <p>Our 2027 theme is Converge: people from different places and backgrounds coming together.</p>
        <p>
          <Link to="/about">Where the theme comes from</Link>
        </p>
      </RiverStrip>
    </PageFrame>
  );
}
