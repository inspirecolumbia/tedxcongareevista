import { newTab } from "./links";
import { PageFrame } from "./PageFrame";
import { RiverStrip } from "./WhyConverge";
import photo from "../../assets/converge/top-about-tedx.webp";

const out = (href: string, label: string) => <a {...newTab(href)}>{label}</a>;

// The About TEDx and About TED text is required by TED, word for word. Do not
// reword it, add to it or put headings inside it.
export function AboutTedx() {
  return (
    <PageFrame
      title="About TEDx"
      text="x = independently organized event"
      photo={photo}
      alt="Three organizers on stage in front of the large red TEDx letters"
      fade="34%"
    >
      <section className="sec split">
        <div>
          <h2>What is TEDx?</h2>
          <p className="lede">
            In the spirit of discovering and spreading ideas, TEDx is a program of local, self-organized events that
            bring people together to share a TED-like experience.
          </p>
        </div>
        <div>
          <p>
            At a TEDx event, TED Talks video and live speakers combine to spark deep discussion and connection. These
            local, self-organized events are branded TEDx, where x&nbsp;=&nbsp;independently organized TED&nbsp;event.
          </p>
          <p>
            The TED Conference provides general guidance for the TEDx program, but individual TEDx events are
            self-organized. (Subject to certain rules and regulations.)
          </p>
        </div>
      </section>
      <RiverStrip title="TED began by converging" wide>
        <p>
          In 1984, Technology, Entertainment and Design came together at one conference. In 2027, ideas converge here
          in Columbia.
        </p>
      </RiverStrip>
      <section className="sec mist split long">
        <div>
          <h2>About TED</h2>
          <p className="lede">
            TED is a nonprofit, nonpartisan organization dedicated to discovering, debating and spreading ideas that
            spark conversation, deepen understanding and drive meaningful change.
          </p>
        </div>
        <div className="flow">
          <p>
            Our organization is devoted to curiosity, reason, wonder and the pursuit of knowledge — without an agenda.
            We welcome people from every discipline and culture who seek a deeper understanding of the world and
            connection with others, and we invite everyone to engage with ideas and activate them in your community.
          </p>
          <p>
            TED began in 1984 as a conference where Technology, Entertainment and Design converged, but today it spans a
            multitude of worldwide communities and initiatives exploring everything from science and business to
            education, arts and global issues. In addition to the TED Talks curated from our annual conferences and
            published on TED.com, we produce {out("https://audiocollective.ted.com/", "original podcasts")},{" "}
            {out("https://www.ted.com/series", "short video series")},{" "}
            {out("https://ed.ted.com/", "animated educational lessons (TED-Ed)")} and TV programs that are translated
            into more than 100 languages and distributed via partnerships around the world.
          </p>
          <p>
            Each year, thousands of independently run{" "}
            {out("https://www.ted.com/about/programs-initiatives/tedx-program", "TEDx events")} bring people together to
            share ideas and bridge divides in communities on every continent. Through the{" "}
            {out("https://www.audaciousproject.org/", "Audacious Project")}, TED has helped catalyze more than $3
            billion in funding for projects that seek to make the world more beautiful, sustainable and just.
          </p>
          <p>
            In 2020, TED launched {out("https://countdown.ted.com/", "Countdown")}, an initiative to accelerate
            solutions to the climate crisis and mobilize a movement for a net-zero future, and in 2023 TED launched{" "}
            {out("https://www.ted.com/about/programs-initiatives/teddemocracy", "TED Democracy")} to spark a new kind of
            conversation focused on realistic pathways towards a more vibrant and equitable future. View a full list of{" "}
            {out("https://www.ted.com/about/programs-initiatives", "TED’s many programs and initiatives")}.
          </p>
          <p>
            Follow TED on {out("https://www.facebook.com/TED", "Facebook")},{" "}
            {out("https://instagram.com/ted", "Instagram")},{" "}
            {out("https://www.linkedin.com/company/ted-conferences", "LinkedIn")},{" "}
            {out("https://www.tiktok.com/@tedtoks?lang=en", "TikTok")}, and {out("https://twitter.com/TEDTalks", "X")}.
          </p>
        </div>
      </section>
    </PageFrame>
  );
}
