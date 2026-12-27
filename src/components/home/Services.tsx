import { Rise } from "~/components/motion/Rise";
import WalkingDots from "~/components/site/WalkingDots";
import type { I18n } from "~/i18n/i18n";

/** Everything the studio takes care of, one row each. Design is the first row of the list, not the whole of it. */
export default function Services({ i18n: { t } }: { i18n: I18n }) {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="sv-intro">
        <WalkingDots />
        <Rise as="h2" id="services-title" className="mono">
          {t.services.heading}
        </Rise>
        <Rise as="p" className="small sv-lead" delay={80}>
          {t.services.lead}
        </Rise>
      </div>
      <ul className="sv-list">
        {t.services.items.map((s) => (
          <li key={s.title} className="sv-row rule-draw">
            <Rise as="h3" className="sv-name">
              {s.title}
            </Rise>
            <Rise as="p" className="sv-body" delay={80}>
              {s.body}
            </Rise>
          </li>
        ))}
      </ul>
    </section>
  );
}
