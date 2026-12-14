import { Reveal } from "@/components/motion/Reveal";
import { techGroups } from "@/content/site";
import { asset } from "@/lib/asset";

export function SkillsSection() {
  return (
    <section id="skills" className="skills section-light" data-theme="light">
      <div className="site-shell">
        <Reveal>
          <div className="dark-heading-row">
            <div>
              <p className="section-eyebrow heading-tagline">03 / 코드에서 클라우드까지.</p>
              <h2>기술</h2>
            </div>
            <p>프로젝트에서 직접 다뤄 본 기술입니다.<br />개발부터 컨테이너 배포, AWS 운영까지 이어서 다룹니다.</p>
          </div>
        </Reveal>
        <div className="tech-rows">
          {techGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 0.08}>
              <div className="tech-row">
                <h3>
                  <span className="tech-row-index">{String(index + 1).padStart(2, "0")}</span>
                  {group.title}
                </h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.name}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={asset(`/logos/${item.logo}.svg`)} alt="" width={20} height={20} loading="lazy" />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
