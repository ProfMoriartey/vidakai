import { Rise } from "~/components/motion/Rise";
import type { I18n } from "~/i18n/i18n";
import Statement from "./Statement";

/** What the studio is, in one statement and three short paragraphs. */
export default function About({ i18n: { t } }: { i18n: I18n }) {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <h2 id="about-title" className="sr-only">
        {t.about.heading}
      </h2>
      <Statement label={t.about.statementLabel} lines={t.about.statement} />
      <div className="about-cols">
        <Rise as="p" className="mono about-label">
          {t.about.heading}
        </Rise>
        {t.about.paragraphs.map((para, i) => (
          <Rise as="p" key={i} delay={80 * (i + 1)}>
            {para}
          </Rise>
        ))}
      </div>
    </section>
  );
}
