import Link from "next/link";
import CaseGrid from "~/components/work/CaseGrid";
import { Lift, RiseLines } from "~/components/motion/Rise";
import type { I18n } from "~/i18n/i18n";

const ORDER = ["winbrella", "menupedia", "hangflow", "tuzemen", "detour"];

/** Selected work. The page turns ink while this section fills the middle of the screen. */
export default function Work({ i18n: { t, projects, href } }: { i18n: I18n }) {
  const cases = ORDER.map((id) => projects.find((p) => p.id === id)).filter((p) => !!p);
  return (
    <section id="work" className="work" data-tone="ink" aria-labelledby="work-title">
      <RiseLines as="h2" id="work-title" className="display work-title" lines={[t.work.selected]} />
      <CaseGrid cases={cases} />
      <Lift className="work-more">
        <Link href={href("/work")} className="btn-line">
          {t.work.all}
        </Link>
      </Lift>
    </section>
  );
}
