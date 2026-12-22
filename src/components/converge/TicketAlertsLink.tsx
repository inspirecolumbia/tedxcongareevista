import type { MouseEvent } from "react";

export const TICKETS_ID = "tickets";
export const TICKETS_EMAIL_ID = "tickets-email";

/** Goes to the ticket sign-up and puts the cursor in its email field. */
export function TicketAlertsLink({ className }: { className: string }) {
  const goToForm = (e: MouseEvent) => {
    e.preventDefault();
    document.getElementById(TICKETS_ID)?.scrollIntoView();
    document.getElementById(TICKETS_EMAIL_ID)?.focus({ preventScroll: true });
  };
  return (
    <a className={className} href={`#${TICKETS_ID}`} onClick={goToForm}>
      Get ticket alerts
    </a>
  );
}
