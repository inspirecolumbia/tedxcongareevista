import { useState, type FormEvent } from "react";
import { flushSync } from "react-dom";

// The same Kit form the newsletter uses. vercel.json allows this host in connect-src.
const KIT_FORM_URL = "https://app.kit.com/forms/9933829/subscriptions";
const NEWSLETTER_URL = "https://news.tedxcongareevista.com";

type SignUpFormProps = { id: string; hint: string; buttonClass: string };
type Status = "idle" | "invalid" | "sending" | "done" | "failed";

export function SignUpForm({ id, hint, buttonClass }: SignUpFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  // Kit sometimes asks for a human check, or keeps its own page as the way in.
  const [finishUrl, setFinishUrl] = useState(NEWSLETTER_URL);

  const done = status === "done";

  // The confirmation takes over the field's id, so this finds whichever of the two is now showing.
  const swapTo = (next: Status) => {
    flushSync(() => setStatus(next));
    // Leaves the focus alone if the visitor has already moved on to something else.
    if (document.activeElement === document.body) document.getElementById(id)?.focus();
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const input = form.elements.namedItem("email_address") as HTMLInputElement;
    if (!input.checkValidity()) {
      setStatus("invalid");
      input.focus();
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch(KIT_FORM_URL, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = await response.json();
      if (response.ok && result.status === "success") {
        swapTo("done");
        return;
      }
      const isKitPage = typeof result.url === "string" && /^https:\/\/([a-z]+\.)?(kit|convertkit)\.com\//.test(result.url);
      setFinishUrl(isKitPage ? result.url : NEWSLETTER_URL);
      setStatus("failed");
    } catch (error) {
      console.error(error);
      setFinishUrl(NEWSLETTER_URL);
      setStatus("failed");
    }
  };

  return (
    <form className="sign" noValidate onSubmit={submit}>
      {!done && (
        <>
          <label htmlFor={id}>Email address</label>
          <div>
            <input
              id={id}
              name="email_address"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              aria-describedby={`${id}-hint`}
              aria-invalid={status === "invalid"}
            />
            <button className={buttonClass} aria-disabled={status === "sending"}>
              {status === "sending" ? "Signing you up" : "Get ticket alerts"}
            </button>
          </div>
        </>
      )}
      <p
        id={done ? id : `${id}-hint`}
        role="status"
        tabIndex={done ? -1 : undefined}
        className={done ? "done" : status === "invalid" || status === "failed" ? "bad" : undefined}
      >
        {done && (
          <>
            <strong>Check your inbox</strong> Thanks. Open our email to confirm your ticket alerts.
          </>
        )}
        {status === "invalid" && "Enter an email address like you@example.com."}
        {status === "failed" && (
          <span>
            We couldn't finish that here.{" "}
            <a href={finishUrl} target="_blank" rel="noreferrer">
              Finish signing up
            </a>
          </span>
        )}
        {(status === "idle" || status === "sending") && hint}
      </p>
      {done && (
        <button type="button" className="btn again" onClick={() => swapTo("idle")}>
          Use another email
        </button>
      )}
    </form>
  );
}
