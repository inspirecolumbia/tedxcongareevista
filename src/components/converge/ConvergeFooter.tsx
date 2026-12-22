import { Link } from "react-router-dom";
import wordmark from "../../assets/converge/wordmark.webp";

const PAGES = [
  ["About us", "/about"],
  ["News", "/news"],
  ["Sponsors", "/sponsors"],
  ["Contact", "/support"],
];

const SOCIALS = [
  ["Instagram", "https://www.instagram.com/tedxcongareevista/"],
  ["Facebook", "https://www.facebook.com/TEDxCongareeVista"],
  ["LinkedIn", "https://www.linkedin.com/company/tedxcongareevista/"],
  ["YouTube", "https://www.youtube.com/@tedxcongareevista"],
];

export function ConvergeFooter() {
  return (
    <div className="cv">
      <footer>
        <img src={wordmark} alt="Converge" />
        <div>
          <p>
            This independent TEDx event is operated under license from <a href="https://www.ted.com/">TED</a>.
            <br />© 2027 TEDxCongaree Vista Organizing Team
          </p>
          <p className="soc">
            {PAGES.map(([label, to]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </p>
          <p className="soc">
            {SOCIALS.map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noreferrer">
                {label}
              </a>
            ))}
            <a href="mailto:info@tedxcongareevista.org">Email</a>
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
