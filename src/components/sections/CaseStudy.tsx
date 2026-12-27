"use client";

import { Fragment, useRef, useState, type ReactNode } from "react";
import { DiagramView } from "@/components/sections/Diagram";
import type { CaseFigure, CaseSection, CaseTab, CaseVisual } from "@/content/site";

export function CaseStudy({ tabs, back, head }: { tabs: readonly CaseTab[]; back: ReactNode; head: ReactNode }) {
  const [active, setActive] = useState(0);
  const [part, setPart] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);
  const tab = tabs[active];
  const shown = tab.split ? [tab.sections[part]] : tab.sections;

  // 긴 내용을 읽다가 탭을 바꾸면 새 내용의 처음부터 보이게 한다.
  function show(nextTab: number, nextPart: number) {
    setActive(nextTab);
    setPart(nextPart);
    const top = topRef.current;
    if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: "instant", block: "start" });
  }

  return (
    <div className="case-study case-layout">
      <div className="case-side">
        {back}
        <nav className="case-tabs" aria-label="프로젝트 상세 항목">
          {tabs.map((item, index) => (
            <Fragment key={item.title}>
              <button
                type="button"
                aria-current={index === active ? "true" : undefined}
                className={index === active ? "is-active" : undefined}
                onClick={() => show(index, 0)}
              >
                {item.title}
              </button>
              {index === active && item.split ? (
                <div className="case-subtabs" role="group" aria-label={`${item.title} 세부 항목`}>
                  {item.sections.map((section, sectionIndex) => (
                    <button
                      key={section.title}
                      type="button"
                      aria-current={sectionIndex === part ? "true" : undefined}
                      className={sectionIndex === part ? "is-active" : undefined}
                      onClick={() => show(index, sectionIndex)}
                    >
                      {section.title}
                    </button>
                  ))}
                </div>
              ) : null}
            </Fragment>
          ))}
        </nav>
      </div>
      <div className="case-main">
        {head}
        <div className="case-top" ref={topRef} />
        <div className="case-body" key={`${tab.title}-${tab.split ? part : 0}`}>
        {shown.map((section) => (
          <section key={section.title} className="case-section">
            {shown.length > 1 ? <h2>{section.title}</h2> : null}
            <CaseSectionView section={section} />
          </section>
        ))}
      </div>
      </div>
    </div>
  );
}

function CaseSectionView({ section }: { section: CaseSection }) {
  return (
    <>
      {section.lead ? <CaseVisualView visual={section.lead} /> : null}
      {section.intro ? <p className="case-intro">{section.intro}</p> : null}
      {section.figure ? <CaseFigureView figure={section.figure} /> : null}
      {section.visuals?.map((visual, index) => <CaseVisualView key={`${visual.kind}-${index}`} visual={visual} />)}
      {section.items ? <VisualLabel text={section.itemsLabel} /> : null}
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
    </>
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

function VisualLabel({ text }: { text?: string }) {
  return text ? <p className="cv-label">{text}</p> : null;
}

function CaseVisualView({ visual }: { visual: CaseVisual }) {
  switch (visual.kind) {
    case "screens":
      return (
        <figure className="cv cv-screens">
          <ol>
            {visual.items.map((item, index) => (
              <li key={item.src}>
                <div className="cv-phone">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.src} alt={item.alt} loading="lazy" width={269} height={586} />
                </div>
                <span><b>{String(index + 1).padStart(2, "0")}</b> {item.label}</span>
              </li>
            ))}
          </ol>
          {visual.caption ? <figcaption>{visual.caption}</figcaption> : null}
        </figure>
      );
    case "flow":
      return (
        <div className="cv cv-flow-wrap">
          <VisualLabel text={visual.label} />
          <ol className="cv-flow">
            {visual.steps.map((step, index) => (
              <li key={step.title}>
                <strong><span>{index + 1}</span>{step.title}</strong>
                <small>{step.body}</small>
              </li>
            ))}
          </ol>
        </div>
      );
    case "table":
      return (
        <div className="cv">
          <VisualLabel text={visual.label} />
          <div className="cv-table-scroll">
            <table className="cv-table">
              <thead>
                <tr>{visual.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
              </thead>
              <tbody>
                {visual.rows.map((row) => (
                  <tr key={row.join("|")}>
                    {row.map((cell, index) =>
                      index === 0 ? (
                        <th key={index} scope="row">{cell}</th>
                      ) : (
                        <td key={index} className={index === visual.codeColumn ? "is-code" : undefined}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case "diagram":
      return <DiagramView diagram={visual.diagram} />;
    case "list":
      return (
        <div className="cv">
          <VisualLabel text={visual.label} />
          <ul className="cv-list">
            {visual.items.map((item) => (
              <li key={item.head}><strong>{item.head}</strong><span>{item.body}</span></li>
            ))}
          </ul>
        </div>
      );
    case "versions":
      return (
        <figure className="cv cv-versions">
          <VisualLabel text={visual.label} />
          <div className="cv-versions-scroll">
            <ol style={{ "--cv-count": visual.items.length } as React.CSSProperties}>
              {visual.range ? (
                <li className="cv-range" style={{ gridColumn: `${visual.range.from} / ${visual.range.to + 1}` }}>{visual.range.text}</li>
              ) : null}
              {visual.items.map((item, index) => (
                <li key={item.code} style={{ gridColumn: index + 1, gridRow: 2 }}><b>{item.code}</b><span>{item.title}</span></li>
              ))}
            </ol>
          </div>
          {visual.caption ? <figcaption>{visual.caption}</figcaption> : null}
        </figure>
      );
    case "bars":
      return (
        <figure className="cv cv-bars">
          <div className="cv-bar-groups">
            {visual.groups.map((group) => (
              <section key={group.title} className="cv-bar-group">
                <h3>{group.title}</h3>
                {group.unit ? <p className="cv-unit">{group.unit}</p> : null}
                <ul>
                  {group.rows.map((row, index) => (
                    <li key={`${row.label}-${index}`}>
                      <span className="cv-bar-label">{row.label}{row.sub ? <small>{row.sub}</small> : null}</span>
                      <span className="cv-bar-track"><span className={`cv-bar is-${row.tone ?? "dark"}`} style={{ width: `${row.pct}%` }} /></span>
                      <b>{row.display}</b>
                    </li>
                  ))}
                </ul>
                {group.note ? <p className="cv-unit">{group.note}</p> : null}
              </section>
            ))}
          </div>
          {visual.caption ? <figcaption>{visual.caption}</figcaption> : null}
        </figure>
      );
  }
}
