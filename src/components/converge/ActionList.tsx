import { Link } from "react-router-dom";
import { newTab } from "./links";
import { ScribbleArrow } from "./ScribbleArrow";

export type Action = { title: string; text: string; href: string; photo?: string };

/** Large links on black, the first one largest and in red, each with an arrow that unravels on hover. */
export function ActionList({ title, actions }: { title: string; actions: Action[] }) {
  return (
    <section className="involved">
      <h2>{title}</h2>
      <ul>
        {actions.map(({ title, text, href, photo }) => {
          const row = (
            <>
              {photo && <img src={photo} alt="" loading="lazy" />}
              <b>{title}</b>
              <span>{text}</span>
              <ScribbleArrow />
            </>
          );
          return <li key={title}>{href.startsWith("/") ? <Link to={href}>{row}</Link> : <a {...newTab(href)}>{row}</a>}</li>;
        })}
      </ul>
    </section>
  );
}
