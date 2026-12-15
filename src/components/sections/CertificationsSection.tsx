import { Reveal } from "@/components/motion/Reveal";
import { CertBadge } from "@/components/sections/CertBadge";
import { certificateGroups } from "@/content/site";

const TIER_LABEL = { associate: "Associate", foundational: "Foundational", national: "" } as const;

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
            <div key={group.id} className="cert-group">
              <h3 className="credentials-heading">{group.title}</h3>
              <ul className={`cert-grid cert-grid--${group.id}`}>
                {group.items.map((item) => {
                  const tile = item.tile;
                  if (!tile) return null;
                  // AWS는 코드가 배지에 있으니 날짜만 남긴다.
                  const when = tile.code ? tile.meta.replace(`${tile.code} `, "") : tile.meta;
                  const label = TIER_LABEL[tile.tone] || item.issuer;
                  return (
                    <li key={item.id} className={`cert-card cert-card--${tile.tone}`}>
                      <CertBadge tile={tile} />
                      <div className="cert-card-body">
                        <span className="cert-card-tier">{label}</span>
                        <strong>{tile.name}</strong>
                        {tile.note ? <span className="cert-card-note">{tile.note}</span> : null}
                      </div>
                      <span className="cert-card-date">{when}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
