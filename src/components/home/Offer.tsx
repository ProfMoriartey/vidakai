import { templates } from "~/data/site";
import { Rise } from "~/components/motion/Rise";
import type { I18n } from "~/i18n/i18n";
import Statement from "./Statement";
import Phones from "./Phones";
import TemplateReel from "./TemplateReel";

/** Studio designs per kind of business, what every site includes, and how long it takes. */
export default function Offer({ i18n: { t } }: { i18n: I18n }) {
  return (
    <section id="designs" className="offer" data-tone="ground" aria-labelledby="offer-title">
      <h2 id="offer-title" className="sr-only">
        {t.offer.heading}
      </h2>
      <Statement className="offer-statement" label={t.offer.statementLabel} lines={t.offer.statement} />

      <Phones />

      <TemplateReel />

      <div className="offer-lists">
        <div>
          <Rise as="h3" className="mono offer-h">
            {t.offer.designsHeading}
          </Rise>
          <ul className="offer-list">
            {templates.map((d, i) => (
              <li key={d.id} className="rule-draw">
                <a className="offer-row offer-link" href={d.url} target="_blank" rel="noopener noreferrer">
                  <span className="mono offer-num" dir="ltr">D-{String(i + 1).padStart(2, "0")}</span>
                  <span className="offer-name">{t.templates[d.id]?.title}</span>
                  <span className="offer-desc">{t.templates[d.id]?.summary}</span>
                  <span className="mono offer-go">
                    {t.offer.liveDemo} <span aria-hidden="true">↗</span>
                    <span className="sr-only">{t.common.newTab}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Rise as="h3" className="mono offer-h">
            {t.offer.includedHeading}
          </Rise>
          <ul className="offer-list">
            {t.offer.included.map((item) => (
              <li key={item} className="rule-draw offer-row offer-row-inc">
                <span className="offer-name">{item}</span>
              </li>
            ))}
          </ul>
          <dl className="offer-times">
            {t.offer.timelines.map((tl) => (
              <div key={tl.label}>
                <dt className="mono">{tl.label}</dt>
                <dd className="display offer-time">{tl.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
