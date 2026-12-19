import { included, templates, timelines } from "~/data/site";
import { Rise } from "~/components/motion/Rise";
import Statement from "./Statement";
import Phones from "./Phones";
import TemplateReel from "./TemplateReel";

/** Studio designs per kind of business, what every site includes, and how long it takes. */
export default function Offer() {
  return (
    <section id="designs" className="offer" data-tone="ground" aria-labelledby="offer-title">
      <h2 id="offer-title" className="sr-only">
        Studio designs and what’s included
      </h2>
      <Statement
        className="offer-statement"
        label="A studio design for your kind of business, or a blank sheet for a custom build."
        lines={[
          ["A studio design", { small: "for" }, "your kind of business,"],
          [{ small: "or" }, "a blank sheet", { small: "for" }, "a custom build."],
        ]}
      />

      <Phones />

      <TemplateReel />

      <div className="offer-lists">
        <div>
          <Rise as="h3" className="mono offer-h">
            Studio designs for your kind of business
          </Rise>
          <ul className="offer-list">
            {templates.map((t, i) => (
              <li key={t.id} className="rule-draw">
                <a className="offer-row offer-link" href={t.url} target="_blank" rel="noopener noreferrer">
                  <span className="mono offer-num">D-{String(i + 1).padStart(2, "0")}</span>
                  <span className="offer-name">{t.title}</span>
                  <span className="offer-desc">{t.summary}</span>
                  <span className="mono offer-go">
                    Live demo <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Rise as="h3" className="mono offer-h">
            What’s included
          </Rise>
          <ul className="offer-list">
            {included.map((t) => (
              <li key={t} className="rule-draw offer-row offer-row-inc">
                <span className="offer-name">{t}</span>
              </li>
            ))}
          </ul>
          <dl className="offer-times">
            {timelines.map((t) => (
              <div key={t.label}>
                <dt className="mono">{t.label}</dt>
                <dd className="display offer-time">{t.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
