import { steps } from "~/data/site";
import { Rise } from "~/components/motion/Rise";
import Manifest from "./Manifest";
import Sphere from "./Sphere";

const NUM = ["I", "II", "III", "IV"];

/** How a project runs: the studio as a config file, the four steps as rings, and the steps in words. */
export default function Process() {
  return (
    <section id="process" className="process" aria-labelledby="process-title">
      <h2 id="process-title" className="sr-only">
        Process: from brief to launch
      </h2>
      <Manifest />
      <Sphere labels={steps.map((s) => s.title.toUpperCase())} />
      <ol className="steps">
        {steps.map((s, i) => (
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
            Custom builds take longer; the plan is agreed in the brief.
          </Rise>
        </li>
      </ol>
    </section>
  );
}
