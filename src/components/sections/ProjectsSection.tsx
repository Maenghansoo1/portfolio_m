import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { projects } from "@/content/site";

export function ProjectsSection() {
  return (
    <section id="projects" className="projects section-light" data-theme="light">
      <div className="site-shell">
        <Reveal>
          <div className="projects-header">
            <div>
              <p className="section-eyebrow heading-tagline">04 / 이유가 있는 인프라.</p>
              <h2>프로젝트</h2>
            </div>
            <p>직접 구성하고 운영하는 프로젝트입니다.</p>
          </div>
        </Reveal>

        {projects.length > 0 ? (
          <div className="project-grid">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.12}>
                <ProjectCard sections={project.caseStudy}>
                  {project.image && (
                    <div
                      className={`project-visual-wrapper${project.screens || project.webScreen ? " is-bare" : ""}`}
                      style={!(project.screens || project.webScreen) && project.brandColor ? { background: project.brandColor } : undefined}
                    >
                      {project.webScreen ? (
                        <div className="browser" role="img" aria-label={`${project.title} 웹 화면`}>
                          <div className="browser-bar" aria-hidden="true">
                            <i /><i /><i />
                            <span>localhost</span>
                          </div>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={project.webScreen} alt="" loading="lazy" />
                        </div>
                      ) : project.screens ? (
                        <div className="phone-pair" role="img" aria-label={`${project.title} 앱 화면 2장`}>
                          {project.screens.map((src, i) => (
                            <div key={src} className={`phone phone-${i + 1}`}>
                              <span className="phone-notch" aria-hidden="true" />
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={src} alt="" loading="lazy" />
                            </div>
                          ))}
                        </div>
                      ) : (
                      <div className="project-visual-container">
                        <Image
                          src={project.image}
                          alt={project.title}
                          width={1448}
                          height={1086}
                          sizes="(max-width: 900px) calc(100vw - 32px), 640px"
                          className="project-hd-image"
                          priority={index === 0}
                        />
                      </div>
                      )}
                    </div>
                  )}
                  <div className="project-card-copy">
                    <div className="project-meta-row">
                      <span className="project-status-badge">{project.status === "In progress" ? "개발 중" : "완료"}</span>
                      <span className="project-role">{project.role} / {project.team} / {project.period}</span>
                    </div>
                    {(() => {
                      const [name, subtitle] = project.title.split(" — ");
                      return (
                        <div className="project-heading">
                          <h3>{name}</h3>
                          {subtitle ? <p className="project-subtitle">{subtitle}</p> : null}
                        </div>
                      );
                    })()}
                    <p className="project-summary">{project.summary}</p>
                    <div className="project-tags">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="project-action-btn"
                          data-cursor="interactive"
                        >
                          {link.label}
                          <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </ProjectCard>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.15}>
            <div className="projects-empty">
              <div className="empty-index">01—03</div>
              <div>
                <p className="empty-kicker">More projects coming</p>
                <h3>Nothing listed yet.</h3>
              </div>
              <p>New work will appear here once it is ready to show.</p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

