import type { Metadata } from "next";
import { site } from "~/data/site";
import CaseGrid from "~/components/work/CaseGrid";
import { Rise, RiseLines } from "~/components/motion/Rise";
import { languageAlternates, localePath } from "~/i18n/config";
import { fmt } from "~/i18n/format";
import { getI18n } from "~/i18n/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return {
    title: t.work.title,
    description: fmt(t.meta.workDescription, { name: site.name }),
    alternates: { canonical: localePath(locale, "/work"), languages: languageAlternates("/work") },
  };
}

export default async function WorkArchive({ params }: Props) {
  const { t, projects } = await getI18n(params);
  return (
    <section className="page work work-page" data-tone="ink" aria-labelledby="page-title">
      <div className="page-head">
        <RiseLines as="h1" id="page-title" className="display page-title" lines={[t.work.title]} />
        <Rise as="p" className="small page-lead" delay={160}>
          {t.work.lead}
        </Rise>
        <Rise as="p" className="mono page-count" delay={240}>
          {fmt(t.work.count, { n: String(projects.length).padStart(2, "0") })}
        </Rise>
      </div>
      <CaseGrid cases={projects} layout="even" headingLevel="h2" />
    </section>
  );
}
