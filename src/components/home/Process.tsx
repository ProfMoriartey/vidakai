import { Rise } from "~/components/motion/Rise";
import type { I18n } from "~/i18n/i18n";
import Manifest from "./Manifest";
import Sphere from "./Sphere";

const NUM = ["I", "II", "III", "IV"];

/** How a project runs: the studio as a config file, the four steps as rings, and the steps in words. */
export default function Process({ i18n: { locale, t } }: { i18n: I18n }) {
  return (
    <section id="process" className="process" aria-labelledby="process-title">
      <h2 id="process-title" className="sr-only">
        {t.process.heading}
      </h2>
      <Manifest />
      <Sphere labels={t.steps.map((s) => s.title.toLocaleUpperCase(locale))} />
      <ol className="steps">
        {t.steps.map((s, i) => (
          <li key={s.title} className="step">
            <Rise as="p" className="mono step-num" delay={i * 60}>
              {NUM[i]}. {s.title} · {s.duration}
            </Rise>
            <Rise as="p" className="step-body" delay={80 + i * 60}>
              {s.body}
            </Rise>
          </li>
        ))}
        <li className="step step-note">
          <Rise as="p" className="step-body" delay={320}>
            {t.process.note}
          </Rise>
        </li>
      </ol>
    </section>
  );
}
