import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTotalViews } from "../ViewCounter";
import { ConvergeHero } from "./ConvergeHero";
import { PhotoRow } from "./PhotoRow";
import { SignUpForm } from "./SignUpForm";
import { TalkRow } from "./TalkRow";
import { ScribbleArrow } from "./ScribbleArrow";
import { TICKETS_EMAIL_ID, TICKETS_ID } from "./TicketAlertsLink";
import { prefersReducedMotion, useReveal } from "./reveal";
import stage from "../../assets/converge/stage.webp";
import team from "../../assets/converge/team.webp";
import teamPhone from "../../assets/converge/team-phone.webp";
import "./converge.css";

const SPEAKER_APPLICATION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf_SdqT8h5yr8yoOKKQHBEkiATuG-Sysx0LheKy7xSFA7Q5WQ/viewform";
const SPONSOR_EMAIL = "sponsorships@tedxcongareevista.com";
const TEAM_APPLICATION_URL = "https://www.inspirecolumbia.org/positions/associate-2026";
const CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=TEDxCongaree%20Vista%202027%3A%20Converge&dates=20270417/20270418&location=Columbia%2C%20SC";
const PLAYLIST_URL = "https://www.youtube.com/playlist?list=PL4tc6u_lEThgWNhC2UyfEtR5dPA-wCd1I";
const PHOTOS_URL = "https://www.flickr.com/photos/inspirecolumbia/albums/72177720332590194";

const INVOLVED = [
  { title: "Apply to speak", text: "Tell us the idea you'd bring to our stage.", href: SPEAKER_APPLICATION_URL },
  { title: "Become a sponsor", text: SPONSOR_EMAIL, href: `mailto:${SPONSOR_EMAIL}` },
  { title: "Join the team", text: "Marketing, production, finance, web and more.", href: TEAM_APPLICATION_URL },
];

const newTab = (href: string) =>
  href.startsWith("mailto:") ? { href } : { href, target: "_blank", rel: "noreferrer" };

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

  return (
    <div className={playing ? "cv" : "cv stopped"} ref={pageRef}>
      <ConvergeHero playing={playing} onPlayingChange={setPlaying} />

      <section className="details" id={TICKETS_ID}>
        <div className="panel">
          <div className="txt">
            <h2>Tickets open early 2027</h2>
            <p>
              Last year a mayor, a family doctor and an engineer who builds with dirt shared our stage. Converge asks
              what happens when worlds like theirs meet.
            </p>
            <SignUpForm id={TICKETS_EMAIL_ID} hint="We'll email you the day they go on sale." buttonClass="btn" />
            <p className="lnk">
              <a {...newTab(CALENDAR_URL)}>Add to calendar</a>
            </p>
          </div>
          <figure>
            <img
              src={stage}
              alt="Speaker Jordan Thomas on stage beside the large red TEDxCongaree Vista sign, with the audience in shadow"
              width={1024}
              height={639}
            />
            <figcaption>On stage: Jordan Thomas, “The Sport Remedy,” March 2026</figcaption>
          </figure>
        </div>
      </section>

      <section className="speakers" id="speakers-2027">
        <div
          className="meet"
          role="img"
          aria-label="Silver water from the left and red water from the right, running into each other on a slant"
        >
          <span>
            <i />
          </span>
          <span>
            <i />
          </span>
        </div>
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
          <Link to="/speakers">Meet the 2026 speakers</Link>
        </p>
        <PhotoRow playing={playing} />
        <p className="more">
          <a {...newTab(PHOTOS_URL)}>See every photo</a>
          <Link to="/2026">Visit the 2026 site</Link>
        </p>
      </section>

      <section className="tedx" id="about-tedx">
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
          <p className="lede">
            TEDx is a program of local, self-organized events that share a TED-like experience. Ours is TEDxCongaree
            Vista, where x&nbsp;=&nbsp;independently organized TED&nbsp;event.
          </p>
          <p>
            TED Talks video and live speakers combine to spark deep discussion and connection. TED gives general
            guidance, and each event organizes itself.
          </p>
          <a {...newTab("https://www.ted.com/about/programs-initiatives/tedx-program")}>
            Learn more about the TEDx program
          </a>
        </div>
      </section>

      <section className="involved" id="get-involved">
        <h2>Get involved</h2>
        <ul>
          {INVOLVED.map(({ title, text, href }) => (
            <li key={title}>
              <a {...newTab(href)}>
                <b>{title}</b>
                <span>{text}</span>
                <ScribbleArrow />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="alerts" id="alerts">
        <h2>Know when tickets open</h2>
        <SignUpForm
          id="alerts-email"
          hint="We'll write when tickets, speakers and the schedule go live."
          buttonClass="btn inv"
        />
      </section>
    </div>
  );
}
