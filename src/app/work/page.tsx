import type { Metadata } from "next";
import { projects } from "~/data/projects";
import { site } from "~/data/site";
import CaseGrid from "~/components/work/CaseGrid";
import { Rise, RiseLines } from "~/components/motion/Rise";

export const metadata: Metadata = {
  title: "Work",
  description: `Websites and web apps designed and built by ${site.name}.`,
  alternates: { canonical: "/work" },
};

export default function WorkArchive() {
  return (
    <section className="page work work-page" data-tone="ink" aria-labelledby="page-title">
      <div className="page-head">
        <RiseLines as="h1" id="page-title" className="display page-title" lines={["Work"]} />
        <Rise as="p" className="small page-lead" delay={160}>
          Live sites for real businesses and organisations, plus demos and tools.
        </Rise>
        <Rise as="p" className="mono page-count" delay={240}>
          {String(projects.length).padStart(2, "0")} projects
        </Rise>
      </div>
      <CaseGrid cases={projects} layout="even" headingLevel="h2" />
    </section>
  );
}
