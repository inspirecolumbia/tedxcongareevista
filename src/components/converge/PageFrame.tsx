import { useRef, type CSSProperties, type ReactNode } from "react";
import { SignUpForm } from "./SignUpForm";
import { TICKETS_EMAIL_ID, TICKETS_ID } from "./TicketAlertsLink";
import { useReveal } from "./reveal";
import "./converge.css";

type PageFrameProps = {
  title: string;
  text: string;
  photo: string;
  /** Empty for artwork, which also leaves out the photo caption. */
  alt: string;
  /** How far across the photo the dark edge beside the text reaches. */
  fade?: string;
  /** A taller opening with the photo across the full width and the words low over it. */
  tall?: boolean;
  /** A button under the opening text. */
  action?: ReactNode;
  children: ReactNode;
};

/** Every page but the homepage: a title beside a photo, the page itself, then the ticket sign-up. */
export function PageFrame({ title, text, photo, alt, fade = "55%", tall, action, children }: PageFrameProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useReveal(pageRef);

  return (
    <div className="cv" ref={pageRef}>
      <section className={tall ? "top tall" : "top"} style={{ "--fade": fade } as CSSProperties}>
        <img src={photo} alt={alt} />
        <div>
          <h1>{title}</h1>
          <p>{text}</p>
          {action}
        </div>
        {alt && <small>Photo from our 2026 event</small>}
      </section>
      {children}
      <section className="alerts" id={TICKETS_ID}>
        <h2>Know when tickets open</h2>
        <SignUpForm
          id={TICKETS_EMAIL_ID}
          hint="We'll email you when tickets, speakers and the schedule go live."
          buttonClass="btn inv"
        />
      </section>
    </div>
  );
}
