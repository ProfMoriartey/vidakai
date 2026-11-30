import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "~/data/projects";
import ProjectGallery from "~/components/ProjectGallery";
import { Lift, Rise, RiseLines } from "~/components/motion/Rise";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.id}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length]!;

  return (
    <article className="page case" aria-labelledby="page-title">
      <nav aria-label="Back" className="case-back mono">
        <Link href="/work">← All projects</Link>
        <span>
          {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
      </nav>

      <header className="case-head">
        <RiseLines as="h1" id="page-title" className="display case-title" lines={[project.title]} />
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
            <h2 className="mono">Built with</h2>
            <ul>
              {project.tags.map((t) => (
                <li key={t} className="rule-draw">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <Lift>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-ink">
              Visit the live site
              <span className="sr-only"> (opens in a new tab)</span>
              <span aria-hidden="true">↗</span>
            </a>
          </Lift>
        </div>
      </div>

      <Link href={`/work/${next.id}`} className="case-next" data-no-scramble>
        <span className="mono">Next project</span>
        <span className="display">{next.title}</span>
      </Link>
    </article>
  );
}
