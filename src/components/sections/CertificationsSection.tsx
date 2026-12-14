import { Reveal } from "@/components/motion/Reveal";
import { CredentialList } from "@/components/sections/CredentialList";
import { certificateGroups } from "@/content/site";

export function CertificationsSection() {
  return (
    <section id="certifications" className="certifications section-light" data-theme="light">
      <div className="site-shell">
        <Reveal>
          <div className="projects-header">
            <div>
              <p className="section-eyebrow heading-tagline">05 / 공부한 것을 증명으로.</p>
              <h2>자격증</h2>
            </div>
            <p className="cert-summary">AWS 7개 / 국가공인 3개</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          {certificateGroups.map((group) => (
            <CredentialList key={group.id} heading={group.title} items={group.items} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
