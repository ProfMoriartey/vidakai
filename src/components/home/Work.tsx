import Link from "next/link";
import { projects } from "~/data/projects";
import CaseGrid from "~/components/work/CaseGrid";
import { Lift, RiseLines } from "~/components/motion/Rise";

const ORDER = ["winbrella", "menupedia", "hangflow", "tuzemen", "hayat-goz"];
const cases = ORDER.map((id) => projects.find((p) => p.id === id)).filter((p) => !!p);

/** Selected work. The page turns ink while this section fills the middle of the screen. */
export default function Work() {
  return (
    <section id="work" className="work" data-tone="ink" aria-labelledby="work-title">
      <RiseLines as="h2" id="work-title" className="display work-title" lines={["Selected work"]} />
      <CaseGrid cases={cases} />
      <Lift className="work-more">
        <Link href="/work" className="btn-line">
          All projects
        </Link>
      </Lift>
    </section>
  );
}
