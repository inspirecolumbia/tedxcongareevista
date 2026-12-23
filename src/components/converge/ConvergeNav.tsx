import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { TicketAlertsLink } from "./TicketAlertsLink";
import logoWhite from "../../assets/longlogo-white.webp";
import logoBlack from "../../assets/longlogo-black.webp";

export function ConvergeNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);

  // Solid once the page moves. Scrolling down tucks it away, scrolling up brings it back.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - last) > 6) {
        setAway(y > last && y > 200);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const state = [scrolled || open ? "on" : "", away && !open ? "off" : "", open ? "open" : ""].join(" ");

  return (
    <div className="cv">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className={`nav ${state}`}>
        <Link to="/" className="logo" onClick={() => window.scrollTo({ top: 0 })}>
          <img className="lw" src={logoWhite} alt="TEDxCongaree Vista" />
          <img className="lb" src={logoBlack} alt="TEDxCongaree Vista" />
        </Link>
        <nav id="converge-links" aria-label="Main" onClick={() => setOpen(false)}>
          {/* Sections of the homepage. Only what isn't there gets a page. */}
          <Link to="/#speakers-2027">Speakers</Link>
          <Link to="/#about-tedx">About TEDx</Link>
          <Link to="/#get-involved">Get involved</Link>
          <NavLink to="/about">About us</NavLink>
          <TicketAlertsLink className="btn inmenu" />
        </nav>
        <TicketAlertsLink className="btn small" />
        <button
          type="button"
          className="menu"
          aria-expanded={open}
          aria-controls="converge-links"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>
    </div>
  );
}
