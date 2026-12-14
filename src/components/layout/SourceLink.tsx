import { resume, sourceRepository } from "@/content/site";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function SourceLink() {
  return (
    <div className="source-links">
      <a
        className="source-link source-link-pdf"
        href={resume.href}
        download={resume.fileName}
        aria-label="포트폴리오 PDF 다운로드"
        data-cursor="interactive"
      >
        <SocialIcon label="PDF" />
        <span>PDF</span>
      </a>
      <a
        className="source-link"
        href={sourceRepository.href}
        target="_blank"
        rel="noreferrer"
        aria-label="View portfolio source code on GitHub"
        data-cursor="interactive"
      >
        <SocialIcon label="GitHub" />
        <span>{sourceRepository.label}</span>
      </a>
    </div>
  );
}
