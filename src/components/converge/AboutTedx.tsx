import { ActionList } from "./ActionList";
import { newTab } from "./links";
import { PageFrame } from "./PageFrame";
import photo from "../../assets/converge/top-about-tedx.webp";

const out = (href: string, label: string) => <a {...newTab(href)}>{label}</a>;

const EXPLORE = [
  { title: "TED podcasts", text: "Original shows from the TED Audio Collective.", href: "https://audiocollective.ted.com/" },
  { title: "TED-Ed", text: "Animated educational lessons.", href: "https://ed.ted.com/" },
  { title: "TED series", text: "Short original videos.", href: "https://www.ted.com/series" },
  { title: "All TED programs", text: "The full list of programs and initiatives.", href: "https://www.ted.com/about/programs-initiatives" },
];

export function AboutTedx() {
  return (
    <PageFrame
      title="About TEDx"
      text="x = independently organized TED event"
      photo={photo}
      alt="Three organizers on stage in front of the large red TEDx letters"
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
      <section className="sec mist split long">
        <div>
          <h2>What is TED?</h2>
          <p className="lede">
            TED is a nonprofit, nonpartisan organization dedicated to discovering, debating and spreading ideas that
            spark conversation, deepen understanding and drive meaningful change.
          </p>
        </div>
        <div className="flow">
          <p>
            It is devoted to curiosity, reason, wonder and the pursuit of knowledge, without an agenda. TED welcomes
            people from every discipline and culture who seek a deeper understanding of the world and connection with
            others, and invites everyone to engage with ideas and activate them in their community.
          </p>
          <p>
            TED began in 1984 as a conference where Technology, Entertainment and Design converged, but today it spans a
            multitude of worldwide communities and initiatives exploring everything from science and business to
            education, arts and global issues. In addition to the TED Talks curated from its annual conferences and
            published on TED.com, TED produces {out("https://audiocollective.ted.com/", "original podcasts")},{" "}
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
            conversation focused on realistic pathways towards a more vibrant and equitable future.
          </p>
          <p>
            Follow TED on {out("https://www.facebook.com/TED", "Facebook")},{" "}
            {out("https://instagram.com/ted", "Instagram")},{" "}
            {out("https://www.linkedin.com/company/ted-conferences", "LinkedIn")},{" "}
            {out("https://www.tiktok.com/@tedtoks?lang=en", "TikTok")} and {out("https://twitter.com/TEDTalks", "X")}.
          </p>
        </div>
      </section>
      <ActionList title="Explore TED" actions={EXPLORE} />
    </PageFrame>
  );
}
