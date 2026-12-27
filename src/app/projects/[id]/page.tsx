import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { AdaptiveCursor } from "@/components/motion/AdaptiveCursor";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { projects } from "@/content/site";
import { siteUrl } from "@/lib/asset";

const detailed = projects.filter((project) => project.caseStudy);

export const dynamicParams = false;

export function generateStaticParams() {
  return detailed.map(({ id }) => ({ id }));
}

type Props = { params: Promise<{ id: string }> };

async function findProject(params: Props["params"]) {
  const { id } = await params;
  const project = detailed.find((item) => item.id === id);
  if (!project) notFound();
  const [name, subtitle] = project.title.split(" — ");
  return { project, name, subtitle };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project, name, subtitle } = await findProject(params);
  const url = `${siteUrl}/projects/${project.id}/`;
  const title = `${name} — 맹한수`;
  // openGraph는 상위 값과 합쳐지지 않고 통째로 바뀌므로 대표 이미지도 다시 적는다.
  const images = [{ url: `${siteUrl}/opengraph-image.png`, width: 1200, height: 630, alt: "맹한수 — AWS Cloud Engineer" }];
  return {
    title: name,
    description: subtitle,
    alternates: { canonical: url },
    openGraph: { type: "article", url, siteName: "맹한수", title, description: subtitle, locale: "ko_KR", images },
    twitter: { card: "summary_large_image", title, description: subtitle, images },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { project, name, subtitle } = await findProject(params);
  const next = detailed[(detailed.indexOf(project) + 1) % detailed.length];

  return (
    <>
      <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>
      <AdaptiveCursor />
      <main id="main-content" className="project-page section-light" data-theme="light">
        <div className="site-shell">
          <CaseStudy
            tabs={project.caseStudy!}
            back={
              <Link href="/#projects" className="project-page-back" data-cursor="interactive">
                <span aria-hidden="true">←</span> 프로젝트 목록
              </Link>
            }
            head={
              <header className="project-page-head">
                <div className="project-meta-row">
                  <span className="project-status-badge">{project.status === "In progress" ? "개발 중" : "완료"}</span>
                  <span className="project-role">{project.role} / {project.team} / {project.period}</span>
                </div>
                <h1>{name}</h1>
                {subtitle ? <p className="project-page-subtitle">{subtitle}</p> : null}
                <p className="project-page-summary">{project.summary}</p>
                <div className="project-links">
                  {project.links.map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="project-action-btn" data-cursor="interactive">
                      {link.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </header>
            }
          />
          {next !== project ? (
            <Link href={`/projects/${next.id}/`} className="project-page-next" data-cursor="interactive">
              <small>다음 프로젝트</small>
              <strong>{next.title.split(" — ")[0]} <span aria-hidden="true">→</span></strong>
            </Link>
          ) : null}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
