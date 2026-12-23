import { newTab } from "./links";
import { ScribbleArrow } from "./ScribbleArrow";

export type Action = { title: string; text: string; href: string };

/** Large links on black, each with an arrow that unravels on hover. */
export function ActionList({ title, actions }: { title: string; actions: Action[] }) {
  return (
    <section className="involved" id="get-involved">
      <h2>{title}</h2>
      <ul>
        {actions.map(({ title, text, href }) => (
          <li key={title}>
            <a {...newTab(href)}>
              <b>{title}</b>
              <span>{text}</span>
              <ScribbleArrow />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
