export const SPEAKER_APPLICATION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf_SdqT8h5yr8yoOKKQHBEkiATuG-Sysx0LheKy7xSFA7Q5WQ/viewform";
export const SPONSOR_EMAIL = "sponsorships@tedxcongareevista.com";
export const TEAM_EMAIL = "info@tedxcongareevista.com";
export const TEAM_APPLICATION_URL = "https://www.inspirecolumbia.org/positions/associate-2026";
/** For the day of the event only. The team application above is for the year-round roles. */
export const VOLUNTEER_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScFrVyPWl-e2bKzhG4zqqTGjCIn4XrtUKUvkGjOpkvb5qpxUg/viewform?pli=1";
export const DONATE_URL = "https://www.zeffy.com/en-US/donation-form/support-educational-events-in-columbia-sc";
export const INSTAGRAM_URL = "https://www.instagram.com/tedxcongareevista/";

export const newTab = (href: string) =>
  href.startsWith("mailto:") ? { href } : { href, target: "_blank", rel: "noreferrer" };
