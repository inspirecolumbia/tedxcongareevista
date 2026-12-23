import type { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";

export const TICKETS_ID = "tickets";
export const TICKETS_EMAIL_ID = "tickets-email";

/** Goes to the ticket sign-up and puts the cursor in its email field. */
export function TicketAlertsLink({ className }: { className: string }) {
  const navigate = useNavigate();
  const goToForm = (e: MouseEvent) => {
    e.preventDefault();
    const form = document.getElementById(TICKETS_ID);
    // The not found page has no sign-up of its own.
    if (!form) return navigate(`/#${TICKETS_ID}`);
    form.scrollIntoView();
    document.getElementById(TICKETS_EMAIL_ID)?.focus({ preventScroll: true });
  };
  return (
    <a className={className} href={`#${TICKETS_ID}`} onClick={goToForm}>
      Get ticket alerts
    </a>
  );
}
