import { Link } from "react-router-dom";
import { newTab } from "./links";
import { ScribbleArrow } from "./ScribbleArrow";

export type Action = { title: string; text: string; href: string };

/** Large links on black, each with an arrow that unravels on hover. */
export function ActionList({ title, actions, leadFirst }: { title: string; actions: Action[]; leadFirst?: boolean }) {
  return (
    <section className={leadFirst ? "involved lead-first" : "involved"}>
      <h2>{title}</h2>
      <ul>
        {actions.map(({ title, text, href }) => {
          const row = (
            <>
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
