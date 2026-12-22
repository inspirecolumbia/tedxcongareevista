import { Component, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { LETTERS } from "./letters";
import "./converge.css";

type LostProps = { title: string; text: string; children: ReactNode };

/** The two halves of the wordmark drift toward each other and never meet. */
function Lost({ title, text, children }: LostProps) {
  return (
    <div className="cv">
      <section className="hero lost">
        <div className="still" aria-hidden="true" />
        <div className="lead">
          <div className="apart" aria-hidden="true">
            {[LETTERS.slice(0, 3), LETTERS.slice(3)].map((half, i) => (
              <span key={i}>
                {half.map((src) => (
                  <img key={src} src={src} alt="" />
                ))}
              </span>
            ))}
          </div>
          <h1>{title}</h1>
          <p className="what">{text}</p>
          <div className="acts">{children}</div>
        </div>
      </section>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <Lost title="We can't find that page" text="The link may be out of date, or the address may have a typo.">
      <Link to="/" className="btn">
        Go to the homepage
      </Link>
      <p className="others">
        <Link to="/speakers">Speakers</Link>
        <Link to="/news">News</Link>
        <Link to="/2026">2026 event</Link>
        <Link to="/support">Contact</Link>
      </p>
    </Lost>
  );
}

/** Shows a way out instead of a blank page when something in the app breaks. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <Lost title="Something went wrong" text="Reloading the page usually fixes it.">
        <button type="button" className="btn" onClick={() => window.location.reload()}>
          Reload the page
        </button>
        <p className="others">
          {/* A plain link, because the app has to start over */}
          <a href="/">Go to the homepage</a>
        </p>
      </Lost>
    );
  }
}
