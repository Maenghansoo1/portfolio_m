import { Reveal } from "@/components/motion/Reveal";
import { CertBadge } from "@/components/sections/CertBadge";
import { certificateGroups, type Credential } from "@/content/site";

// 한 그룹 안에서 등급(tone)이 여러 개면 등급별로 나눠 소제목을 단다. (AWS: Associate 5 / Foundational 2)
const TIER_LABEL = { associate: "Associate", foundational: "Foundational", national: "" } as const;

function splitByTier(items: readonly Credential[]) {
  const tiers: { tone: keyof typeof TIER_LABEL; items: Credential[] }[] = [];
  for (const item of items) {
    if (!item.tile) continue;
    const last = tiers[tiers.length - 1];
    if (last && last.tone === item.tile.tone) last.items.push(item);
    else tiers.push({ tone: item.tile.tone, items: [item] });
  }
  return tiers;
}

function CertCard({ item }: { item: Credential }) {
  const tile = item.tile!;
  // AWS는 시험 코드를 라벨로, 날짜는 따로. 그 밖에는 발급 기관을 라벨로.
  const when = tile.code ? tile.meta.replace(`${tile.code} `, "") : tile.meta;
  const label = tile.code ?? item.issuer;
  return (
    <li className={`cert-card cert-card--${tile.tone}`}>
      <CertBadge tile={tile} />
      <div className="cert-card-body">
        <span className="cert-card-tier">{label}</span>
        <strong>{tile.name}</strong>
        {tile.note ? <span className="cert-card-note">{tile.note}</span> : null}
      </div>
      <span className="cert-card-date">{when}</span>
    </li>
  );
}

export function CertificationsSection() {
  return (
    <section id="certifications" className="certifications section-light" data-theme="light">
      <div className="site-shell">
        <Reveal>
          <div className="projects-header">
            <div>
              <h2>자격증</h2>
            </div>
            <p className="cert-summary">AWS 7개 / 국가공인 2개, 1차 합격 1개</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          {certificateGroups.map((group) => {
            const tiers = splitByTier(group.items);
            const tiered = tiers.length > 1;
            return (
              <div key={group.id} className="cert-group">
                <h3 className="credentials-heading">{group.title}</h3>
                {tiers.map((tier) => (
                  <div key={tier.tone} className={`cert-tier cert-tier--${tier.tone}`}>
                    {tiered ? (
                      <p className="cert-tier-head">
                        <span>{TIER_LABEL[tier.tone]}</span>
                        <span className="cert-tier-count">{tier.items.length}</span>
                      </p>
                    ) : null}
                    <ul className={`cert-grid cert-grid--${group.id}`}>
                      {tier.items.map((item) => <CertCard key={item.id} item={item} />)}
                    </ul>
                  </div>
                ))}
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
