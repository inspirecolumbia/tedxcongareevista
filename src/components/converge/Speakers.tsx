import { newTab, SPEAKER_APPLICATION_URL } from "./links";
import { PageFrame } from "./PageFrame";
import { WhyConverge } from "./WhyConverge";
import photo from "../../assets/converge/top-speakers.webp";

export function Speakers() {
  return (
    <PageFrame
      title="2027 speakers announced soon"
      text="Meet the lineup here as speakers are announced. Have an idea worth sharing? Applications are open."
      photo={photo}
      alt="A speaker on stage, seen from the side with the audience in shadow"
      action={
        <a className="btn" {...newTab(SPEAKER_APPLICATION_URL)}>
          Apply to speak
        </a>
      }
    >
      <WhyConverge />
    </PageFrame>
  );
}
