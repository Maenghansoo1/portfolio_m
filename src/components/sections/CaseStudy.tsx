"use client";

import { useId, useState } from "react";
import type { CaseFigure, CaseSection } from "@/content/site";

export function CaseStudy({
  sections,
  open,
  onOpenChange,
}: {
  sections: readonly CaseSection[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [active, setActive] = useState(0);
  const panelId = useId();
  const section = sections[active];

  return (
    <div className={`case-study${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="case-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onOpenChange(!open)}
        data-cursor="interactive"
      >
        <span>{open ? "접기" : "자세히 보기"}</span>
        <svg viewBox="0 0 12 8" aria-hidden="true"><path d="m1.5 1.5 4.5 4 4.5-4" /></svg>
      </button>
      <div id={panelId} className="case-panel" role="region" aria-hidden={!open}>
        <div className="case-panel-inner">
          <div className="case-tabs" role="tablist" aria-label="프로젝트 상세 항목">
            {sections.map((item, index) => (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={index === active}
                tabIndex={open ? 0 : -1}
                className={index === active ? "is-active" : undefined}
                onClick={() => setActive(index)}
              >
                {item.title}
              </button>
            ))}
          </div>
          <div className="case-body" role="tabpanel" key={section.title}>
            {section.intro ? <p className="case-intro">{section.intro}</p> : null}
            {section.figure ? <CaseFigureView figure={section.figure} /> : null}
            {section.items ? (
              <ul className="case-items">
                {section.items.map((item, itemIndex) => (
                  <li key={`${item.head ?? ""}-${itemIndex}`}>
                    {item.head ? <strong>{item.head}</strong> : null}
                    {item.body ? <span>{item.body}</span> : null}
                    {item.points ? (
                      <ul className="case-points">
                        {item.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    ) : null}
                    {item.figure ? <CaseFigureView figure={item.figure} /> : null}
                  </li>
                ))}
              </ul>
            ) : null}
            {section.note ? <p className="case-note">{section.note}</p> : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseFigureView({ figure }: { figure: CaseFigure }) {
  return (
    <figure className="case-figure">
      <a href={figure.src} target="_blank" rel="noreferrer noopener" aria-label={`${figure.alt} (원본 크기로 보기)`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={figure.src} alt={figure.alt} loading="lazy" width={figure.width} height={figure.height} />
      </a>
      {figure.caption ? (
        <figcaption>{figure.caption} <span>/ 클릭하면 크게 볼 수 있습니다</span></figcaption>
      ) : null}
    </figure>
  );
}
