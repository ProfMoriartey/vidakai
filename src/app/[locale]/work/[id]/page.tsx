import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects as allVisible } from "~/data/projects";
import ProjectGallery from "~/components/ProjectGallery";
import { Lift, Rise, RiseLines } from "~/components/motion/Rise";
import { languageAlternates, localePath } from "~/i18n/config";
import { getI18n } from "~/i18n/server";

type Props = { params: Promise<{ locale: string; id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allVisible.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { locale, projects } = await getI18n(params);
  const p = projects.find((x) => x.id === id);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: localePath(locale, `/work/${p.id}`), languages: languageAlternates(`/work/${p.id}`) },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const { t, projects, href } = await getI18n(params);
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length]!;

  return (
    <article className="page case" aria-labelledby="page-title">
      <nav aria-label={t.project.back} className="case-back mono">
        <Link href={href("/work")}>{t.project.allProjects}</Link>
        <span>
          {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
      </nav>

      <header className="case-head">
        <RiseLines as="h1" id="page-title" className="display case-title" lines={[<span key="t" lang={project.titleLang}>{project.title}</span>]} />
        <div className="case-facts">
          <Rise as="p" className="mono" delay={120}>
            {project.sector}
          </Rise>
          <Rise as="p" className="small case-summary" delay={200}>
            {project.summary}
          </Rise>
        </div>
      </header>

      <div className="case-body">
        <div className="case-gallery">
          <ProjectGallery title={project.title} desktopImages={project.desktopImages} mobileImages={project.mobileImages} />
        </div>

        <div className="case-side">
          <div className="case-text">
            {project.content.map((para, i) => (
              <Rise as="p" key={para} delay={i * 100}>
                {para}
              </Rise>
            ))}
          </div>

          <div className="case-tags">
            <h2 className="mono">{t.project.builtWith}</h2>
            <ul lang="en">
              {project.tags.map((tag) => (
                <li key={tag} className="rule-draw">
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <Lift>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-ink">
              {t.project.visit}
              <span className="sr-only">{t.common.newTab}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </Lift>
        </div>
      </div>

      <Link href={href(`/work/${next.id}`)} className="case-next" data-no-scramble>
        <span className="mono">{t.project.next}</span>
        <span className="display" lang={next.titleLang}>{next.title}</span>
      </Link>
    </article>
  );
}
