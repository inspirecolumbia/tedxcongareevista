import { ActionList } from "./ActionList";
import { DONATE_URL, INSTAGRAM_URL, SPONSOR_EMAIL, TEAM_APPLICATION_URL, TEAM_EMAIL } from "./links";
import { PageFrame } from "./PageFrame";
import photo from "../../assets/converge/top-support.webp";
import volunteers from "../../assets/events/marquee1055.webp";

const WAYS = [
  {
    title: "Join the team",
    text: "Marketing, production, finance, web and more.",
    href: TEAM_APPLICATION_URL,
    photo: volunteers,
  },
  { title: "Donate", text: "A gift to Inspire Columbia, the nonprofit behind the event.", href: DONATE_URL },
  { title: "Become a sponsor", text: "Help bring Converge to the stage.", href: "/sponsors" },
  { title: "Spread the word", text: "Follow us on Instagram and share the event.", href: INSTAGRAM_URL },
];

export function Support() {
  return (
    <PageFrame
      title="Help make it happen"
      text="TEDxCongaree Vista is run entirely by volunteers. There's a place for you in it."
      photo={photo}
      alt="Two team members laughing over coffee on event day"
      fade="24%"
    >
      <ActionList title="Ways to help" actions={WAYS} />
      <section className="sec split">
        <div>
          <h2>Contact us</h2>
          <p className="lede">Have a question, or thinking about sponsoring? Write to us.</p>
        </div>
        <div className="contacts">
          <p>
            Questions about the event
            <br />
            <a href={`mailto:${TEAM_EMAIL}`}>{TEAM_EMAIL}</a>
          </p>
          <p>
            Sponsorship
            <br />
            <a href={`mailto:${SPONSOR_EMAIL}`}>{SPONSOR_EMAIL}</a>
          </p>
        </div>
      </section>
    </PageFrame>
  );
}
