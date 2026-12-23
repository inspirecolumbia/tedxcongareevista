import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTotalViews } from "../ViewCounter";
import { ActionList } from "./ActionList";
import { ConvergeHero } from "./ConvergeHero";
import { newTab, DONATE_URL, SPEAKER_APPLICATION_URL, TEAM_APPLICATION_URL } from "./links";
import { PhotoRow } from "./PhotoRow";
import { SignUpForm } from "./SignUpForm";
import { TalkRow } from "./TalkRow";
import { TICKETS_EMAIL_ID, TICKETS_ID } from "./TicketAlertsLink";
import { WhyConverge } from "./WhyConverge";
import { prefersReducedMotion, useReveal } from "./reveal";
import speaker from "../../assets/converge/speaker-wide.webp";
import stage from "../../assets/converge/stage.webp";
import team from "../../assets/converge/team.webp";
import teamPhone from "../../assets/converge/team-phone.webp";
import "./converge.css";

const CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=TEDxCongaree%20Vista%202027%3A%20Converge&dates=20270417/20270418&location=Columbia%2C%20SC";
const PLAYLIST_URL = "https://www.youtube.com/playlist?list=PL4tc6u_lEThgWNhC2UyfEtR5dPA-wCd1I";
const PHOTOS_URL = "https://www.flickr.com/photos/inspirecolumbia/albums/72177720332590194";

// TED's rules: no sponsor or partner may be named on the homepage.
const INVOLVED = [
  { title: "Apply to speak", text: "Tell us the idea you'd bring to our stage.", href: SPEAKER_APPLICATION_URL },
  { title: "Become a sponsor", text: "Help bring Converge to the stage.", href: "/sponsors" },
  { title: "Join the team", text: "Marketing, production, finance, web and more.", href: TEAM_APPLICATION_URL },
  { title: "Donate", text: "A gift to the nonprofit behind the event.", href: DONATE_URL },
];

// On its own, so counting up redraws one number and not the whole page.
function TotalViews() {
  const views = useTotalViews();
  return <strong style={views === null ? { visibility: "hidden" } : undefined}>{views ?? "300,000+"}</strong>;
}

export function ConvergePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  // One switch for everything that moves by itself: the water and the photos.
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  useReveal(pageRef);

  // The ticket link on a page without a form comes here as /#tickets. The key
  // changes on every press, so pressing it twice still scrolls.
  const { hash, key } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);

  return (
    <div className={playing ? "cv" : "cv stopped"} ref={pageRef}>
      <ConvergeHero playing={playing} onPlayingChange={setPlaying} />

      <section className="details" id={TICKETS_ID}>
        <div className="panel">
          <div className="txt">
            <h2>Tickets open early 2027</h2>
            <p>
              Join us in Columbia for a day of live talks.
            </p>
            <SignUpForm id={TICKETS_EMAIL_ID} hint="We'll email you when tickets, speakers and the schedule go live." buttonClass="btn" />
            <p className="lnk">
              <a {...newTab(CALENDAR_URL)}>Add to calendar</a>
            </p>
          </div>
          <figure>
            <img
              src={stage}
              alt="A speaker on stage beside the large red TEDxCongaree Vista sign, with the audience in shadow"
              width={1024}
              height={639}
            />
            <figcaption>Photo from our 2026 event</figcaption>
          </figure>
        </div>
      </section>

      <WhyConverge />

      <section className="speakers">
        <img
          src={speaker}
          alt="A speaker on stage, seen from the side with the audience in shadow"
          width={1920}
          height={922}
          loading="lazy"
        />
        <div className="txt">
          <h2>
            <span>2027 speakers</span> <span>announced soon</span>
          </h2>
          <div>
            <p>
              Meet the lineup here as speakers are announced. Have an idea worth sharing? Applications are open.
            </p>
            <a className="btn" {...newTab(SPEAKER_APPLICATION_URL)}>
              Apply to speak
            </a>
          </div>
          <small>Photo from our 2026 event</small>
        </div>
      </section>

      <section className="last" id="last-year">
        <div className="head">
          <h2>From last year's event</h2>
          <p>Sixteen speakers took the stage in March 2026. Their talks have kept travelling since.</p>
        </div>
        <p className="views">
          <TotalViews />{" "}
          <span>total views across our talks on YouTube</span>
        </p>
        <TalkRow />
        <p className="more">
          <a {...newTab(PLAYLIST_URL)}>Watch the full playlist</a>
          <Link to="/2026/speakers">Meet the 2026 speakers</Link>
        </p>
        <PhotoRow playing={playing} />
        <p className="more">
          <a {...newTab(PHOTOS_URL)}>See every photo</a>
          <Link to="/2026">Visit the 2026 site</Link>
        </p>
      </section>

      <section className="tedx">
        <picture>
          <source media="(max-width: 600px)" srcSet={teamPhone} />
          <img
            src={team}
            alt="A line of people in event T-shirts on the TEDxCongaree Vista stage, March 2026"
            loading="lazy"
          />
        </picture>
        <div>
          <h2>What is TEDx?</h2>
          {/* TED requires this wording and the link on every TEDx homepage. */}
          <p className="lede">
            In the spirit of ideas worth spreading, TED has created a program called TEDx. TEDx is a program of local,
            self-organized events that bring people together to share a TED-like experience.
          </p>
          <p>
            Our event is called TEDxCongaree Vista, where x&nbsp;=&nbsp;independently organized TED&nbsp;event. At our
            TEDxCongaree Vista event, TED Talks video and live speakers will combine to spark deep discussion and
            connection in a small group. The TED Conference provides general guidance for the TEDx program, but
            individual TEDx events, including ours, are self-organized.
          </p>
          <a {...newTab("https://www.ted.com/tedx")}>
            Learn more about the TEDx program
          </a>
        </div>
      </section>

      <ActionList title="Get involved" actions={INVOLVED} />

      <section className="alerts" id="alerts">
        <h2>Know when tickets open</h2>
        <SignUpForm
          id="alerts-email"
          hint="We'll email you when tickets, speakers and the schedule go live."
          buttonClass="btn inv"
        />
      </section>
    </div>
  );
}
