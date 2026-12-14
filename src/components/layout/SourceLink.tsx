import { sourceRepository } from "@/content/site";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function SourceLink() {
  return (
    <div className="source-links">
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
