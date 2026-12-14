import Image from "next/image";
import { HienlntSignature } from "@/components/motion/HienlntSignature";
import { Reveal } from "@/components/motion/Reveal";
import { CredentialList } from "@/components/sections/CredentialList";
import { profile, resume, timelineGroups } from "@/content/site";

export function AboutSection() {
  return (
    <section id="about" className="about section-light" data-theme="light">
      <div className="site-shell">
        <Reveal>
          <header className="section-heading about-heading">
            <p className="section-eyebrow heading-tagline">02 / 옮기고, 지키고, 운영합니다.</p>
            <h2>소개</h2>
          </header>
        </Reveal>
        <div className="about-grid">
          <Reveal delay={0.1}>
            <div className="portrait-frame">
              <Image
                className="portrait-image"
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                fill
                sizes="(max-width: 900px) calc(100vw - 36px), 38vw"
                priority={false}
                style={{ "--portrait-position": profile.portrait.objectPosition, "--portrait-position-mobile": profile.portrait.mobileObjectPosition } as React.CSSProperties}
              />
              <span className="portrait-vignette" aria-hidden="true" />
            </div>
            <div className="portrait-meta">
              <div className="portrait-meta-name">
                <strong>{profile.displayName}</strong>
                <span>{profile.role}</span>
              </div>
              <a className="about-cv" href={resume.href} download={resume.fileName} data-cursor="interactive">
                {resume.label} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.2} className="about-copy">
            <p className="about-lead">안녕하세요,<br />클라우드 엔지니어 맹한수입니다.</p>
            <div className="about-bio">
              {profile.shortBio.split("\n").map((line) => <p key={line}>{line}</p>)}
            </div>
            <blockquote>{profile.principle}</blockquote>
            <div className="about-signoff">
              <span>Built with intent,</span>
              <HienlntSignature />
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div id="activities">
            {timelineGroups.map((group) => (
              <CredentialList key={group.id} heading={group.title} items={group.items} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

