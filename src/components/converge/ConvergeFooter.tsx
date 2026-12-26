import { Link } from "react-router-dom";
import { socials } from "../FooterPage";
import logo from "../../assets/longlogo-white.webp";
import wordmark from "../../assets/converge/wordmark.webp";

const PAGES = [
  ["Speakers", "/speakers"],
  ["Sponsors", "/sponsors"],
  ["About us", "/about"],
  ["About TEDx", "/about-ted"],
  ["Contact", "/support"],
];

export function ConvergeFooter() {
  return (
    <div className="cv">
      <footer>
        <img src={wordmark} alt="Converge" />
        <div>
          <Link to="/" className="mark" onClick={() => window.scrollTo({ top: 0 })}>
            <img src={logo} alt="TEDxCongaree Vista" width={2000} height={438} loading="lazy" />
          </Link>
          <p>
            This independent TEDx event is operated under license from <a href="https://www.ted.com/">TED</a>.
            <br />© 2027 TEDxCongaree Vista Organizing Team
          </p>
          <p className="icons">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={href}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={label}
              >
                <Icon size={24} aria-hidden="true" />
              </a>
            ))}
          </p>
          <p className="pages">
            {PAGES.map(([label, to]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </p>
          <p className="cred">
            Water photograph by{" "}
            <a href="https://unsplash.com/photos/wfh8dDlNFOk" target="_blank" rel="noreferrer">
              Mike Iukhtenko
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
